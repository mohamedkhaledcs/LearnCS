import { CanonicalConcept } from "../../schema/concept";
import { defineConcept, defineUnit, recommendUnit, requireUnit } from "./helpers";

export const NEW_SYSTEMS_CONCEPTS: Record<string, CanonicalConcept> = {
  "concept-cpu-architecture": defineConcept({
    id: "concept-cpu-architecture",
    title: {
      en: "CPU Internals, Cache Hierarchy & Pipelining",
      ar: "بنية المعالج والذاكرة المخبئية وخط الأنابيب"
    },
    description: {
      en: "Inside the CPU core: Fetch-Decode-Execute cycles, memory wall latency gaps, L1/L2/L3 cache locality, and 5-stage pipeline hazards.",
      ar: "أعماق المعالج الحديث: دورة الجلب والتنفيذ، فجوة سرعة الذاكرة، استغلال الكاش المحلي، وخط أنابيب التعليمات ومخاطره."
    },
    units: [
      defineUnit({
        id: "unit-cpu-architecture-cache",
        version: 1,
        isFreeTier: true,
        title: {
          en: "CPU Internals, Cache Hierarchy & Pipelining",
          ar: "بنية المعالج والذاكرة المخبئية وخط الأنابيب"
        },
        description: {
          en: "Understand how modern CPUs fetch, decode, and execute instructions, optimize memory access via L1/L2/L3 caches, and boost throughput via instruction pipelining.",
          ar: "افهم كيف يجلب المعالج التعليمات ويفك شفرتها وينفذها، وكيف تسرّع الذاكرة المخبئية L1/L2/L3 الوصول للبيانات ويزيد خط الأنابيب الإنتاجية."
        },
        difficulty: "intermediate",
        estimatedMinutes: 75,
        tags: ["cpu", "cache", "pipelining", "architecture"],
        prerequisites: [recommendUnit("unit-computer-basics-foundations")],
        objectives: {
          en: [
            "Trace instruction execution through PC, IR, Control Unit, ALU, and Registers.",
            "Calculate cache hit impact and exploit spatial & temporal locality in code.",
            "Explain 5-stage pipelining and structural, data, and control hazards."
          ],
          ar: [
            "تتبع تنفيذ التعليمات عبر عداد البرنامج PC ووحدة التحكم وALU والسجلات.",
            "حساب أثر إصابة الذاكرة المخبئية واستغلال المحلية المكانية والزمنية في الشيفرة.",
            "شرح خط الأنابيب خماسي المراحل ومخاطر التنافس والبيانات والتحكم."
          ]
        },
        interactiveModuleIds: ["cpu-cycle-visualizer"],
        externalReferences: [
          { title: "GeeksforGeeks: Computer Organization & Architecture", url: "https://www.geeksforgeeks.org/computer-organization-and-architecture-tutorials/", type: "article", source: "GeeksforGeeks" },
          { title: "OSTEP: Hardware & Execution Foundations", url: "https://pages.cs.wisc.edu/~remzi/OSTEP/", type: "documentation", source: "UW-Madison OSTEP" },
          { title: "roadmap.sh: Computer Science Roadmap", url: "https://roadmap.sh/computer-science", type: "roadmap", source: "roadmap.sh" }
        ],
        sessions: [
          {
            id: "sess-arch-instruction-cycle",
            title: { en: "Instruction Cycle, Registers & ALU", ar: "دورة التعليمات والسجلات ووحدة الحساب" },
            description: {
              en: "Trace the CPU register file, MAR/MDR memory bus handshake, Control Unit decoding, and ALU flags during every machine instruction.",
              ar: "تتبع ملف السجلات وتواصل MAR/MDR على ناقل الذاكرة وفك شفرة وحدة التحكم وضبط أعلام ALU في كل تعليمة."
            },
            estimatedMinutes: 25,
            objectives: {
              en: ["Distinguish Program Counter (PC), Instruction Register (IR), MAR, and MDR.", "Explain why RISC Load/Store pipelines outperform variable CISC encodings in latency."],
              ar: ["التمييز بين عداد البرنامج PC ومسجل التعليمات IR وMAR وMDR.", "فهم سبب سرعة معماريات RISC في خطوط الأنابيب."]
            },
            sections: [
              {
                id: "sec-arch-cycle-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Inside One Clock Tick: Fetch, Decode, Execute", ar: "داخل دورة الساعة الواحدة: الجلب وفك التشفير والتنفيذ" },
                content: {
                  en: "Think of a CPU core as a surgical assembly station wired to external RAM over three motherboard buses:\n- **Address Bus (MAR)**: Carries the physical memory address the CPU wants.\n- **Data Bus (MDR)**: Transfers the instruction or data bytes back and forth.\n- **Control Bus**: Signals Read, Write, Clock sync, and Interrupt lines.\n\nStep-by-step cycle:\n1. **Fetch**: CPU sends `PC` via `MAR` -> RAM puts machine bytes into `MDR` -> stored inside `IR`. `PC` increments to the next instruction.\n2. **Decode**: The Control Unit (`CU`) splits the opcode and selects source registers or ALU operations.\n3. **Execute**: The `ALU` performs math/bitwise ops and updates Status Flags (`ZF=1` zero, `CF` carry, `OF` signed overflow), letting branches inspect those flags right afterward.\n4. **Memory / Writeback**: Optionally reads/writes RAM and saves the result back into a destination register.",
                  ar: "تخيل نواة المعالج كمحطة جراحية متصلة بالذاكرة RAM عبر ثلاثة نواقل:\n- **ناقل العناوين (MAR)**: يحمل العنوان المطلوب قراءته أو كتابته.\n- **ناقل البيانات (MDR)**: ينقل البايتات ذهابا وإيابا.\n- **ناقل التحكم**: يحمل إشارات القراءة والكتابة والنبضة والمقاطعات.\n\nخطوات كل تعليمة:\n1. **الجلب Fetch**: يضع المعالج عداد البرنامج `PC` في `MAR` فترد RAM التعليمة إلى `MDR` ثم إلى `IR` ويتقدم `PC`.\n2. **فك الشفرة Decode**: تحلل وحدة التحكم `CU` شيفرة العملية وتحدد السجلات المطلوبة.\n3. **التنفيذ Execute**: تجري `ALU` العمليات الحسابية والمنطقية وتضبط أعلام الحالة (`ZF=1` للصفر أو `OF` للطفح) كي تقرأها تعليمات القفز `if`.\n4. **الكتابة Writeback**: تحفظ النتيجة في السجل الهدف."
                },
                questions: [
                  {
                    id: "q-arch-alu-flags",
                    question: { en: "What triggers a conditional jump like `JE` (Jump if Equal) right after a `CMP a, b` instruction?", ar: "ما الذي تفحصه تعليمة القفز الشرطي `JE` مباشرة بعد `CMP a, b`؟" },
                    options: [
                      { id: "a", text: { en: "The Zero Flag (`ZF`) inside the CPU Status/Flags register", ar: "علم الصفر (`ZF`) داخل سجل الحالة في المعالج" } },
                      { id: "b", text: { en: "Operating system filesystem metadata stored on SSD", ar: "بيانات نظام الملفات المخزنة على القرص" } }
                    ],
                    correctAnswerId: "a",
                    explanation: { en: "`CMP a, b` computes `a - b` updating Flags without overwriting operands; if equal, `ZF = 1` triggers `JE` cleanly.", ar: "تحسب `CMP` ناتج الطرح وتضبط الأعلام؛ وإذا تساويا يصبح `ZF = 1` فتقفز التعليمة." }
                  }
                ]
              },
              {
                id: "sec-arch-cycle-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "cpu-cycle-visualizer",
                title: { en: "Interactive CPU Instruction Lab", ar: "مختبر محاكاة دورة المعالج التفاعلي" },
                content: {
                  en: "Step single clock cycles forward in the CPU Visualizer and watch PC, IR, Control Unit, Registers, and ALU light up live!",
                  ar: "حرّك نبضات الساعة خطوة بخطوة في المحاكي وشاهد حركة العناوين عبر السجلات ووحدة الحساب."
                }
              }
            ]
          },
          {
            id: "sess-arch-memory-cache",
            title: { en: "Memory Hierarchy, Locality & Cache Misses", ar: "هرم الذاكرة والمحلية وإخفاقات الكاش" },
            description: {
              en: "Beat the Von Neumann memory bottleneck using Temporal & Spatial Locality, 64-byte cache lines, Write-Through vs Write-Back, and associative mapping.",
              ar: "تغلّب على عنق زجاجة الذاكرة عبر المحلية الزمنية والمكانية، وأسطر الكاش (64 بايت)، وسياسات الكتابة."
            },
            estimatedMinutes: 25,
            objectives: {
              en: ["Explain why row-major array loops outrun linked-list pointer chasing by 10x.", "Contrast Compulsory, Capacity, and Conflict misses (The 3 Cs) and Write-Back dirty bits."],
              ar: ["تفسير سبب تفوق المصفوفات المتصلة في الكاش بأضعاف على القوائم المترابطة.", "التمييز بين إخفاقات الكاش الثلاثة (الإجباري والسعة والتصادم)."]
            },
            sections: [
              {
                id: "sec-arch-cache-theory",
                type: "theory",
                isRequired: true,
                title: { en: "The Memory Wall & The 3 Cs of Cache Misses", ar: "جدار الذاكرة وأسباب إخفاق الكاش الثلاثة" },
                content: {
                  en: "A CPU executes an instruction in ~0.3 ns, while reading DRAM takes ~80-100 ns (~250+ wasted wait cycles!). L1/L2/L3 SRAM caches bridge this Memory Wall using two laws:\n1. **Temporal Locality**: Recently used instructions/counters will likely be used again soon (loops!).\n2. **Spatial Locality**: Reading `arr[0]` fetches an entire 64-byte **Cache Line** (`arr[0..15]`), giving the next 15 reads near-zero latency!\n\nWhy misses happen (The 3 Cs):\n- **Compulsory (Cold) Miss**: Very first load of a cache block.\n- **Capacity Miss**: Active working set exceeds total cache size.\n- **Conflict Miss**: Two active addresses hash into the exact same cache set in direct/low-associative caches.\n\n**Write-Back vs Write-Through**: Write-Back updates ONLY the cache line (`dirty=1`) and delays RAM writes until eviction, drastically cutting memory-bus saturation.",
                  ar: "ينفذ المعالج تعليمة في ~0.3 نانوثانية، بينما يأخذ الوصول للـ RAM نحو ~80 نانوثانية (مئات الدورات من الانتظار الفارغ!). هنا ينقذنا الكاش عبر مبدأين:\n1. **المحلية الزمنية**: ما استُخدم الآن سيتكرر استخدامه قريبا (مثل عداد الحلقة).\n2. **المحلية المكانية**: عند قراءة `arr[0]`، يجلب المعالج سطرا كاملا بحجم **64 بايت**، فتكون القراءات التالية شبه مجانية في L1!\n\nأسباب إخفاق الكاش الثلاثة (The 3 Cs):\n- **إجباري (Compulsory)**: أول قراءة لكتلة بيانات جديدة.\n- **سعة (Capacity)**: البيانات النشطة أكبر من سعة الكاش كله.\n- **تصادم (Conflict)**: تزاحم عنوانين على نفس الخانة داخل الكاش رغم وجود فراغ بغيرها.\n\n**Write-Back**: يعدل الكاش فقط ويوسم السطر بـ `dirty=1` ولا يكتب للـ RAM إلا عند طرد السطر، مما يوفر عرض نطاق الناقل."
                }
              },
              {
                id: "sec-arch-cache-code",
                type: "code",
                isRequired: true,
                title: { en: "Row-Major vs Column-Major Cache Locality Benchmark", ar: "تأثير ترتيب المرور على المصفوفة في إصابات الكاش" },
                codeLanguage: "cpp",
                codeSnippet: `// FAST: sequential spatial locality inside 64-byte cache lines\nlong long sumRowMajor(const int grid[2048][2048]) {\n  long long total = 0;\n  for (int r = 0; r < 2048; ++r)\n    for (int c = 0; c < 2048; ++c) total += grid[r][c];\n  return total;\n}\n\n// SLOW: striding +8192 bytes every single step thrashes cache lines!\nlong long sumColMajor(const int grid[2048][2048]) {\n  long long total = 0;\n  for (int c = 0; c < 2048; ++c)\n    for (int r = 0; r < 2048; ++r) total += grid[r][c];\n  return total;\n}`,
                codeExplanation: {
                  en: "Even though both functions touch all `2048 * 2048` integers (`O(N^2)` identically!), `sumRowMajor` hits L1 cache on 15 out of 16 reads while `sumColMajor` suffers constant cache misses!",
                  ar: "كلا الدالتين تزوران نفس عدد العناصر تماما (`O(N^2)`!)، لكن `sumRowMajor` تصيب الكاش 15 مرة من كل 16، بينما تقفز `sumColMajor` 8 كيلوبايت كل خطوة مسببة إخفاقا مستمرا!"
                }
              }
            ]
          },
          {
            id: "sess-arch-pipelining-hazards",
            title: { en: "Instruction Pipelining & Pipeline Hazards", ar: "خط أنابيب التعليمات ومخاطر التنفيذ" },
            description: {
              en: "Increase throughput toward 1 completed instruction per cycle using 5-stage overlap, and mitigate Structural, RAW Data, and Control hazards.",
              ar: "ارفع الإنتاجية إلى تعليمة لكل دورة عبر تداخل المراحل الخمس، وعالج مخاطر العتاد والبيانات والتحكم."
            },
            estimatedMinutes: 25,
            objectives: {
              en: ["Distinguish instruction latency vs throughput in 5-stage pipelines.", "Solve RAW Data Hazards via Forwarding and Control Hazards via Branch Prediction."],
              ar: ["التمييز بين كمون التعليمة الواحدة والإنتاجية الكلية في خط الأنابيب.", "حل مخاطر البيانات RAW بالتمرير المباشر وحل مخاطر التحكم بالتنبؤ بالتفرع."]
            },
            sections: [
              {
                id: "sec-arch-pipe-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Laundry Analogy & The Three Pipeline Hazards", ar: "تشبيه غسيل الملابس ومخاطر خط الأنابيب الثلاثة" },
                content: {
                  en: "Pipelining overlaps 5 independent stages (Fetch -> Decode -> Execute -> Memory -> Writeback) just like running washer, dryer, and folder simultaneously on different batches: individual batch latency doesn't drop, yet **throughput jumps ~5x** (~1 instruction/cycle!).\n\nWhat breaks this perfection? Three Hazards:\n1. **Structural Hazard**: Two stages fight over one single piece of hardware (e.g., 1 shared memory port for both instruction fetch and data write). Fix: split I-Cache and D-Cache!\n2. **Data Hazard (RAW)**: `SUB R4, R1, R3` immediately needs `R1` computed just ahead by `ADD R1, R2, R5` before `Writeback` finishes! Fix: **Forwarding / Bypassing** wires ALU output straight back into the next instruction's ALU input!\n3. **Control Hazard (Branches)**: `if (x > 0)` changes where `PC` jumps! Waiting stalls empty stages. Fix: hardware **Branch Predictor** guesses the likely path (e.g., sorted data hits ~99.9%!), only flushing on misprediction.",
                  ar: "تداخل المراحل يشبه تشغيل الغسالة والمجفف والطي بالتوازي لدفعات مختلفة: زمن غسلة واحدة لا ينقص، لكن عدد الغسلات المنجزة بالساعة يتضاعف 5 مرات!\n\nثلاث مخاطر تعرقل التدفق:\n1. **مخاطر العتاد (Structural)**: تنافس تعليمتين على منفذ ذاكرة واحد؛ وتُحل بفصل كاش التعليمات I-Cache عن كاش البيانات D-Cache.\n2. **مخاطر البيانات (RAW)**: تعليمة تطلب قراءة `R1` فورا قبل أن تكمل التعليمة السابقة كتابته؛ وتُحل بالتمرير المباشر (**Forwarding**) من مخرج ALU مباشرة لمدخل التعليمة التالية!\n3. **مخاطر التحكم (Control)**: التفرع الشرطي `if` قد يغير مسار `PC`؛ وتُحل عبر **متنبئ التفرع (Branch Predictor)** الذي يتخمن المسار المرجح بدقة هائلة خاصة على البيانات المرتبة."
                }
              },
              {
                id: "sec-arch-pipe-pitfalls",
                type: "pitfalls",
                isRequired: true,
                title: { en: "Pipelining Performance Myths", ar: "مغالطات شائعة في أداء المعالج" },
                pitfalls: [
                  { en: "Higher GHz clock frequency alone is not everything: IPC (Instructions Per Clock via caches, out-of-order pipelines, branch prediction, SIMD) plus multiple cores dominate modern speed.", ar: "سرعة التردد GHz وحدها ليست كل شيء؛ عدد التعليمات في كل دورة (IPC) وجودة الكاش والتنبؤ بالتفرع وتعدد الأنوية تحكم السرعة الحديثة." }
                ]
              }
            ]
          }
        ]
      })
    ]
  }),

  "concept-oop-abstraction": defineConcept({
    id: "concept-oop-abstraction",
    title: {
      en: "Abstraction, Abstract Classes & Contracts",
      ar: "التجريد والفئات المجردة وعقود البرمجة"
    },
    description: {
      en: "Separate what an object guarantees from how it executes underneath using Abstract Classes, clean small Interfaces, and Dependency Inversion.",
      ar: "افصل ما يضمنه الكائن عن تفاصيل تنفيذه الداخلية عبر الأصناف المجردة والواجهات الصغيرة نظيفة العقد."
    },
    units: [
      defineUnit({
        id: "unit-oop-abstraction-interfaces",
        version: 1,
        isFreeTier: false,
        title: {
          en: "Abstraction, Abstract Classes & Interface Contracts",
          ar: "التجريد والفئات المجردة وعقود الواجهات البرمجية"
        },
        description: {
          en: "Design resilient extensible software by modeling clean abstractions: compare abstract classes vs interfaces, avoid leaky contracts, and invert dependencies cleanly.",
          ar: "صمم برمجيات قابلة للتوسع بنمذجة التجريد الصحيح: قارن بين الأصناف المجردة والواجهات، وتجنب العقود المسربة، وطبق مبدأ عكس الاعتمادية."
        },
        difficulty: "intermediate",
        estimatedMinutes: 60,
        tags: ["abstraction", "abstract-class", "interfaces", "contracts", "oop"],
        prerequisites: [requireUnit("unit-oop-inheritance-polymorphism")],
        objectives: {
          en: [
            "Explain information hiding vs OOP abstraction and prevent leaky abstractions.",
            "Choose accurately between an Abstract Class (shared state/template method) and an Interface (capability contract).",
            "Decouple high-level business policies from low-level payment/storage drivers using interface contracts."
          ],
          ar: [
            "التمييز بين التجريد وتغليف البيانات ومنع تسرب تفاصيل التنفيذ الداخلي.",
            "الاختيار الواعي بين الصنف المجرد (للحالة المشتركة) والواجهة Interface (لتعريف القدرات المستقلة).",
            "فصل منطق الأعمال العالي عن تفاصيل مزودي الدفع أو قواعد البيانات عبر العقود."
          ]
        },
        interactiveModuleIds: ["oop-dispatch-visualizer"],
        externalReferences: [
          { title: "Refactoring Guru: Program to an Interface", url: "https://refactoring.guru/design-patterns", type: "article", source: "Refactoring Guru" },
          { title: "MDN: TypeScript / OOP Classes & Contracts", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Advanced_JavaScript_objects/Classes_in_JavaScript", type: "documentation", source: "MDN" }
        ],
        sessions: [
          {
            id: "sess-oop-abstract-classes",
            title: { en: "Abstract Classes, Template Methods & Shared State", ar: "الأصناف المجردة ومنهج القالب والحالة المشتركة" },
            description: {
              en: "Share invariant state and partial base lifecycle workflows in abstract classes while forcing subclasses to supply specialized abstract steps cleanly.",
              ar: "مشاركة الحالة المشتركة وخطوات التنفيذ الأساسية في الصنف المجرد مع إلزام الأبناء بتنفيذ الخطوات المتخصصة."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Enforce the invariant rule why `new AbstractClass()` fails at compile time.", "Design a clean Template Method workflow delegating custom hooks to subclasses."],
              ar: ["تفسير سبب منع إنشاء كائن مباشر من الصنف المجرد وقت الترجمة.", "تطبيق نمط Template Method داخل صنف مجرد بأمان."]
            },
            sections: [
              {
                id: "sec-oop-abs-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Why Abstract Classes Exist (And Why You Cannot Instantiate Them)", ar: "لماذا نحتاج الصنف المجرد ولماذا يُمنع إنشاؤه مباشرة؟" },
                content: {
                  en: "Think of a TV remote vs circuit board: Abstraction exposes clean buttons (`volumeUp()`, `mute()`) while hiding raw voltage signals. In OOP, an **Abstract Class** represents an intentionally incomplete concept - like `Shape` or `PaymentProcessor`.\n\nBecause an abstract class can declare `abstract calculateArea(): number` WITHOUT a method body (and hold shared protected fields like `currency` or a common `auditLog()` helper), calling `new Shape()` is illegal at compile time: it lacks complete execution instructions!\n\nWhenever multiple closely related classes share **both** common mutable state and a fixed multi-step algorithm (Template Method: `validate() -> executeGateway() -> recordReceipt()`), an abstract base class eliminates duplicate boilerplate.",
                  ar: "التجريد يعني إظهار الواجهة المفيدة فقط وإخفاء التعقيد الداخلي (مثل أزرار التلفاز مقابل لوحة الدوائر). والصنف المجرد **Abstract Class** يمثل مفهوما ناقص التنفيذ عمدا مثل `Shape` أو `PaymentProcessor`.\n\nيستطيع الصنف المجرد الجمع بين حقول محمية مشتركة ودوال مكتملة مع دوال مجردة بلا جسم برمجي يُلزم الأبناء بتنفيذها. لذلك يرفض المترجم `new Shape()` تماما لأن التعريف ناقص ولا يصح تشغيله مباشرة!\n\nاستخدم الصنف المجرد عندما تتشارك عدة فئات شقيقة في علاقة (Is-a) حالةً مشتركة وخوارزمية هيكلية موحدة مع اختلاف خطوة واحدة فقط (نمط Template Method)."
                }
              },
              {
                id: "sec-oop-abs-code",
                type: "code",
                isRequired: true,
                title: { en: "Template Method Pattern Inside an Abstract Base Class", ar: "نمط منهج القالب في صنف مجرد بلغة TypeScript" },
                codeLanguage: "typescript",
                codeSnippet: `abstract class ReportExporter {\n  constructor(protected readonly tenantId: string) {}\n\n  // Fixed invariant workflow for ALL exporters\n  public export(rows: string[]): string {\n    const header = \`[Tenant: \${this.tenantId}] rows=\${rows.length}\\n\`;\n    return header + this.formatBody(rows);\n  }\n\n  protected abstract formatBody(rows: string[]): string;\n}\n\nclass CsvExporter extends ReportExporter {\n  protected formatBody(rows: string[]): string {\n    return rows.join("\\n");\n  }\n}\n\n// const bad = new ReportExporter("t1"); // Compile Error!\nconsole.log(new CsvExporter("acme").export(["a,1", "b,2"]));`,
                expectedOutput: `[Tenant: acme] rows=2\na,1\nb,2`,
                codeExplanation: {
                  en: "`ReportExporter` owns the shared `tenantId` state and guarantees every export carries the header invariant, forcing `CsvExporter` only to customize `formatBody`.",
                  ar: "يمتلك الصنف المجرد حالة `tenantId` ويضمن وجود الترويسة في كل تصدير، ويلزم الابن فقط بكتابة تفاصيل `formatBody`."
                }
              },
              {
                id: "sec-oop-abs-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "oop-dispatch-visualizer",
                title: { en: "Inspect Vtable Dispatch Across Abstract Subclasses", ar: "تتبّع جدول الدوال الافتراضية عبر الفئات المشتقة" },
                content: {
                  en: "See how calling an abstract method dynamically routes via the concrete subclass vtable entry at runtime.",
                  ar: "شاهد كيف يوجّه النداء وقت التشغيل إلى التنفيذ الفعلي داخل جدول Vtable للصنف الابن."
                }
              }
            ]
          },
          {
            id: "sess-oop-interfaces-contracts",
            title: { en: "Interfaces, Role Capabilities & Avoiding Leaky Contracts", ar: "الواجهات وعقود القدرات وتجنب تسرب التفاصيل" },
            description: {
              en: "Contrast abstract base classes vs multiple-interface composition, enforce small cohesive role interfaces (ISP), and hide storage engines behind non-leaky ports.",
              ar: "قارن بين الصنف المجرد والواجهات المتعددة، وطبّق عقود الأدوار الصغيرة النظيفة التي لا تسرب تفاصيل قاعدة البيانات."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Model unrelated classes sharing a capability (`Payable`, `Serializable`) via interfaces.", "Spot and fix leaky abstractions (e.g., throwing `SQLException` from a `UserRepository` contract)."],
              ar: ["ربط أصناف غير متشابهة بقدرة مشتركة عبر الواجهات (`Serializable`, `Retryable`).", "اكتشاف وإصلاح تسرب تفاصيل التنفيذ داخل توقيع الواجهة."]
            },
            sections: [
              {
                id: "sec-oop-iface-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Abstract Class vs Interface + The Leaky Abstraction Trap", ar: "متى أختار الواجهة مقابل الصنف المجرد؟ وفخ تسرب التجريد" },
                content: {
                  en: "Most OOP languages restrict classes to single parent inheritance (`extends`), while allowing implementing MANY independent **Interfaces** (`implements Printable, Auditable, Exportable`).\n\nRule of thumb:\n- Use **Abstract Class** for an `is-a` family sharing common fields or partial concrete state.\n- Use **Interface** for a `can-do` capability contract shared even by completely unrelated types (an `Invoice` and a `PassportPhoto` both implement `Printable`).\n\n**Watch out for Leaky Abstractions**: If your domain `OrderRepository` interface exposes `findById(conn: PgPoolClient)` or throws vendor `SqlConstraintError`, changing from PostgreSQL to MongoDB or an In-Memory Fake breaks every caller! Keep contracts domain-pure (`findById(id: OrderId): Promise<Order | null>`).",
                  ar: "تسمح لغات البرمجة الكائنية غالبا بالوراثة من أب واحد فقط، لكنها تفتح المجال لتطبيق عدد غير محدود من **الواجهات (Interfaces)** لتحديد الأدوار المستقلة!\n\nالقاعدة العملية:\n- **الصنف المجرد Abstract Class**: لعلاقة أبناء متقاربين يشتركون في بيانات وحالة فعلية.\n- **الواجهة Interface**: لوصف قدرة سلوكية `can-do` حتى بين كائنات لا صلة قرابة بينها (الفاتورة والصور كلاهما `Printable`).\n\n**احذر تسرب التجريد (Leaky Abstraction)**: إذا عرّفت واجهة `UserRepository` ثم طلبت معامل `SqlConnection` أو أطلقت استثناء خاصا بمحرك محدد، فقد فضحت تفاصيل التنفيذ وكسرت إمكانية استبدالها مستقبلا أو اختبارها ببديل في الذاكرة!"
                }
              },
              {
                id: "sec-oop-iface-pitfalls",
                type: "pitfalls",
                isRequired: true,
                title: { en: "Fat Interfaces & Dummy `throw new NotImplementedError()`", ar: "الواجهات المتضخمة والدوال الوهمية الفارغة" },
                pitfalls: [
                  { en: "If an implementer leaves methods throwing `UnsupportedOperationException`, your interface violates Interface Segregation (ISP) - split it into smaller cohesive contracts!", ar: "إذا اضطر صنف لترك دالة في واجهة ترمي استثناء 'غير مدعوم'، فهذا مؤشر على تضخم الواجهة ووجوب تقسيمها لعقود أصغر." }
                ]
              }
            ]
          }
        ]
      })
    ]
  }),

  "concept-heaps": defineConcept({
    id: "concept-heaps",
    title: {
      en: "Heaps, Priority Queues & Prefix Tries",
      ar: "الكومات وطوابير الأولوية وأشجار البادئات Tries"
    },
    description: {
      en: "Implicit Complete Binary Trees inside flat arrays, O(N) Floyd heapify, Priority Queues for Top-K & Dijkstra, Heapsort, and O(L) Trie indexing.",
      ar: "تمثيل الشجرة الثنائية المكتملة داخل مصفوفة، وبناء الكومة في O(N)، وطوابير الأولوية لمسائل Top-K وديكسترا، وأشجار البحث بالبادئة Tries."
    },
    units: [
      defineUnit({
        id: "unit-heaps-priority-queues",
        version: 1,
        isFreeTier: true,
        title: {
          en: "Heaps, Priority Queues & Prefix Tries",
          ar: "الكومات وطوابير الأولوية وأشجار البادئات Tries"
        },
        description: {
          en: "Master array-backed binary heaps, O(N) Floyd heap construction, priority queues, in-place Heapsort, top-k streaming algorithms, and Trie prefix indexing.",
          ar: "أتقن الكومات الثنائية المخزنة في المصفوفات وبناءها في O(N) وطوابير الأولوية وخوارزمية Heapsort ومسائل Top-K وأشجار البادئات Tries."
        },
        difficulty: "intermediate",
        estimatedMinutes: 75,
        tags: ["heap", "priority-queue", "heapsort", "trie"],
        prerequisites: [requireUnit("unit-trees-foundations")],
        objectives: {
          en: [
            "Map complete binary heap parent/child indices cleanly inside a 0-indexed array.",
            "Implement sift-up, sift-down, and linear O(N) bottom-up heapify.",
            "Contrast priority queues with BSTs and build Trie nodes for fast prefix search."
          ],
          ar: [
            "تمثيل علاقات الأب والابن داخل مصفوفة الكومة الثنائية بدقة.",
            "تطبيق عمليات Sift-Up وSift-Down وبناء الكومة بزمن خطي O(N).",
            "توظيف طوابير الأولوية وأشجار Tries في مسائل أعلى K عناصر والبحث بالبادئات."
          ]
        },
        interactiveModuleIds: ["tree-bst-visualizer"],
        externalReferences: [
          { title: "GeeksforGeeks: Binary Heap Data Structure", url: "https://www.geeksforgeeks.org/heap-data-structure/", type: "article", source: "GeeksforGeeks" },
          { title: "VisuAlgo: Binary Heap Visualizer", url: "https://visualgo.net/en/heap", type: "article", source: "VisuAlgo" },
          { title: "cppreference: std::priority_queue", url: "https://en.cppreference.com/w/cpp/container/priority_queue", type: "documentation", source: "cppreference" }
        ],
        sessions: [
          {
            id: "sess-hp-binary-heap",
            title: { en: "Binary Heap Array Representation & Sift-Up/Down", ar: "تمثيل الكومة في مصفوفة وعمليتا الرفع والخفض" },
            description: {
              en: "Store complete binary trees in cache-friendly arrays without child pointers and restore the heap invariant in O(log N) via sift-up and sift-down.",
              ar: "تخزين الشجرة المكتملة داخل مصفوفة بلا مؤشرات واستعادة شرط الكومة عبر الرفع والهبوط بزمن لوغاريتمي."
            },
            estimatedMinutes: 25,
            objectives: {
              en: ["Compute parent `(i-1)/2`, left `2*i+1`, and right `2*i+2` cleanly in 0-based arrays.", "Preserve compactness by swapping deleted roots with the final array leaf `[size - 1]`."],
              ar: ["حساب فهارس الأب والابنين بدقة في مصفوفة تبدأ من 0.", "تفسير سبب استبدال الجذر بآخر عنصر عند السحب للحفاظ على اكتمال الشجرة."]
            },
            sections: [
              {
                id: "sec-hp-array-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Why Heaps Need Zero Pointers (Array Arithmetic!)", ar: "لماذا لا تحتاج الكومة أي مؤشرات؟ حسابات المصفوفة!" },
                content: {
                  en: "A **Binary Heap** maintains two simple invariants:\n1. **Shape Invariant**: A Complete Binary Tree (every level full except possibly the bottom, filled strictly left-to-right!).\n2. **Heap-Order Invariant** (Min-Heap): Every parent key `<=` both its children (no ordering requirement between siblings or uncles! So root `[0]` holds the global minimum in `O(1)`!).\n\nBecause there are NO gaps in the Complete Binary Tree, pointers waste zero RAM! For 0-indexed array index `i`:\n- `parent(i) = Math.floor((i - 1) / 2)`\n- `left(i)   = 2 * i + 1`\n- `right(i)  = 2 * i + 2`\n\n**Push**: Append to `[size]`, then **sift-up** swapping with smaller/larger parent until heap-order holds (`O(log N)`).\n**Pop Min**: Save `[0]`, move last leaf `[size - 1]` to `[0]` (keeping zero array holes!), pop last, then **sift-down** swapping with the smaller child (`O(log N)`).",
                  ar: "تفرض **الكومة الثنائية** شرطين بسيطين فقط:\n1. **شرط الشكل**: شجرة ثنائية مكتملة (كل المستويات ممتلئة عدا الأخير الذي يُملأ من اليسار لليمين دون أي فجوات!).\n2. **شرط الترتيب** (في الكومة الصغرى Min-Heap): قيمة كل أب `<=` قيمة ابنيه معا (ولا يُشترط ترتيب معين بين الأبناء والعمومة!). لذا يقف أصغر عنصر دائما في الجذر `[0]` بزمن `O(1)`.\n\nبما أن الشجرة متراصة بلا فجوات، تُخزن في مصفوفة بسيطة بلا مؤشرات:\n- الأب = `(i - 1) / 2`\n- الابن الأيسر = `2 * i + 1` والأيمن = `2 * i + 2`\n\n**الإدراج Push**: ضع العنصر في النهاية وارفعه (**Sift-Up**) مقابل أبيه (`O(log N)`).\n**السحب Pop**: احفظ الجذر `[0]`، ضع مكانَه آخر عنصر في المصفوفة للحفاظ على التراص بلا ثقوب، ثم أهبطه (**Sift-Down**) نحو الابن الأصغر."
                }
              },
              {
                id: "sec-hp-array-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "tree-bst-visualizer",
                title: { en: "Explore Tree Level Order vs Search Ordering", ar: "استكشاف بنية الشجرة مقارنة بالكومة" },
                content: {
                  en: "Compare strict left < root < right BST ordering with Heap level-complete invariant inside the tree lab.",
                  ar: "قارن بين ترتيب شجرة البحث الثنائية وشرط الكومة الأب <= الأبناء في محاكي الأشجار."
                }
              }
            ]
          },
          {
            id: "sess-hp-build-priority-queue",
            title: { en: "O(N) Build-Heap & Priority Queue Operations", ar: "بناء الكومة بزمن O(N) وطوابير الأولوية" },
            description: {
              en: "Prove why Floyd's bottom-up heapify builds a heap in O(N) linear time instead of O(N log N), and contrast Priority Queues with Balanced BSTs.",
              ar: "أثبت لماذا يُبنى الكومة من الأسفل للأعلى بزمن خطي O(N) لا O(N log N)، وقارن طوابير الأولوية بالأشجار المتوازنة."
            },
            estimatedMinutes: 25,
            objectives: {
              en: ["Derive why bottom-up `siftDown` sums `sum (N / 2^(h+1)) * h <= 2N = O(N)`.", "Know `peek: O(1)`, `push/pop: O(log N)`, and `contains(x): O(N)` limits."],
              ar: ["إثبات أن البناء من الأسفل للأعلى يحقق تعقيدا خطيا `O(N)`.", "التفريق الدقيق بين تعقيد القراءة العلوية `O(1)` والبحث العشوائي `O(N)` في الكومة."]
            },
            sections: [
              {
                id: "sec-hp-build-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Why Bottom-Up Heapify Runs in O(N) (Floyd's Trick)", ar: "كيف نبني كومة كاملة في زمن خطي O(N) لا O(N log N)؟" },
                content: {
                  en: "Inserting `N` items one-by-one from empty via `siftUp` takes `O(N log N)` worst-case because half of all elements sit at bottom leaves (`log N` distance from root!).\n\nFlip it! Put all `N` raw numbers directly into the array and call `siftDown` backward from `floor(N/2) - 1` down to index `0`:\n- `N/2` nodes are leaves -> `0` sift steps!\n- `N/4` nodes sit 1 step from bottom -> at most `1` swap!\n- `N/8` nodes -> at most `2` swaps!\nTotal work = `sum (N / 2^(h+1)) * h <= 2 * N = O(N)`!\n\nAlso remember: A Binary Heap excels at `peekMin` (`O(1)`) and `push/popMin` (`O(log N)`), yet checking arbitrary `contains(x)` requires an `O(N)` linear array scan (use a HashMap + Heap index map or Balanced BST if random delete/range scan is needed).",
                  ar: "لو أدرجت العناصر واحدا تلو الآخر بالرفع من الصفر، فسيكلفك ذلك `O(N log N)` لأن نصف العناصر تقبع في القاع وستصعد كل المسافة!\n\nالحيلة الذكية (خوارزمية فلويد): نضع المصفوفة كما هي، ثم ننفذ الهبوط (**Sift-Down**) عكسيا بدءا من منتصف المصفوفة وحتى الجذر `0`:\n- نصف العقد أوراق لا تتحرك خطوة واحدة!\n- الربع يتحرك خطوة واحدة على الأكثر!\n- الثمن خطوتين على الأكثر!\nالمجموع الرياضي لهذه المتسلسلة أقل من `2N` أي **زمن خطي O(N) بالكامل**!\n\nتذكر أيضا: الكومة ليست بديلا للبحث العشوائي؛ فالبحث عن قيمة عشوائية `contains(x)` يظل `O(N)`."
                }
              },
              {
                id: "sec-hp-build-pitfalls",
                type: "pitfalls",
                isRequired: true,
                title: { en: "Priority Queue Mistakes in Contests & Interviews", ar: "أخطاء شائعة في طوابير الأولوية" },
                pitfalls: [
                  { en: "Thinking a Min-Heap's internal array is sorted! Only index `0` is guaranteed global minimum; the rest is partially ordered.", ar: "الظن بأن مصفوفة الكومة مرتبة كليا! المضمون هو الجذر `[0]` فقط، أما بقية العناصر فمرتبة جزئيا بين الآباء والأبناء فحسب." }
                ]
              }
            ]
          },
          {
            id: "sess-hp-heapsort-tries",
            title: { en: "Heapsort, Top-K Selection & Prefix Tries", ar: "الفرز بالكومة Heapsort وTop-K وأشجار Tries" },
            description: {
              en: "Combine O(N log N) in-place Heapsort, size-K Min-Heap Top-K streaming, and O(L) Trie dictionary autocomplete prefix indexing.",
              ar: "طبّق فرز Heapsort بذاكرة O(1)، واستخدم الكومة الصغرى بحجم K لمسائل أعلى K عنصر، وابنِ شجرة البادئات Tries."
            },
            estimatedMinutes: 25,
            objectives: {
              en: ["Maintain a size-K Min-Heap to track Top-K largest elements in `O(N log K)` time & `O(K)` RAM.", "Build Trie prefix trees marking exact `isEndOfWord` flags for `O(L)` autocomplete."],
              ar: ["استخدام كومة صغرى بحجم K لاستخلاص أكبر K عناصر بزمن `O(N log K)` وذاكرة `O(K)` فقط.", "بناء شجرة Tries مع علم نهاية الكلمة `isEndOfWord` للبحث بالبادئات بـ `O(L)`."]
            },
            sections: [
              {
                id: "sec-hp-trie-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Top-K Streaming Paradox & Prefix Tries", ar: "مفارقة Top-K وأشجار البحث بالبادئة Tries" },
                content: {
                  en: "**Top-K Pattern**: Suppose millions of game scores stream past and you only keep the Top 10 highest scores! Counter-intuitively, use a **size-10 MIN-Heap** (NOT a Max-Heap!): its root `minHeap.peek()` holds the weakest threshold among your Top 10. Whenever a newcomer beats `peek()`, pop the weakest root and push the newcomer (`O(log K)` per score, tiny `O(K)` RAM!).\n\n**Heapsort**: Build Max-Heap (`O(N)`), repeatedly swap `[0]` to the unsorted end and `siftDown` -> strict worst-case `O(N log N)` and `O(1)` extra RAM (great fallback inside C++ Introsort when Quicksort recurses too deep!), though unstable and weaker L1 cache locality.\n\n**Prefix Trie**: Unlike HashSet (which can't search `'app*'` prefixes without scanning everything), a Trie indexes character-by-character edges checking prefix length `L` in `O(L)` independent of word count `N` - using explicit `isEndOfWord` booleans so `'cat'` inside `'caterpillar'` stays unambiguous!",
                  ar: "**خدعة Top-K**: لإيجاد أكبر 10 درجات وسط ملايين اللاعبين، نستخدم **كومة صغرى MIN-Heap** بحجم 10 فقط (لا كبرى!)؛ لماذا؟ لأن جذرها هو 'أضعف الفائزين العشرة'، فكلما جاءت درجة أكبر من الجذر نطرد الجذر وندخل الجديدة بزمن `O(log K)` وذاكرة ضئيلة!\n\n**الفرز بالكومة Heapsort**: يضمن `O(N log N)` دائما وبذاكرة إضافية `O(1)` فقط (لذا تعتمدها `std::sort` كشبكة أمان داخل Introsort)، رغم أنها غير مستقرة وضعيفة المحلية في الكاش.\n\n**شجرة البادئات Trie**: مثالية للإكمال التلقائي؛ تفحص بادئة بطول `L` في `O(L)` مستقلا عن حجم القاموس، مع علم `isEndOfWord` في كل عقدة لتمييز انتهاء كلمة صالحة عن مجرد حرف عابر."
                }
              },
              {
                id: "sec-hp-topk-code",
                type: "code",
                isRequired: true,
                title: { en: "Prefix Trie Implementation in Python", ar: "تنفيذ عملي لشجرة البادئات Trie في Python" },
                codeLanguage: "python",
                codeSnippet: `class TrieNode:\n    def __init__(self):\n        self.children = {}\n        self.is_end = False\n\nclass Trie:\n    def __init__(self):\n        self.root = TrieNode()\n\n    def insert(self, word: str) -> None:\n        node = self.root\n        for ch in word:\n            node = node.children.setdefault(ch, TrieNode())\n        node.is_end = True\n\n    def starts_with(self, prefix: str) -> bool:\n        node = self.root\n        for ch in prefix:\n            if ch not in node.children:\n                return False\n            node = node.children[ch]\n        return True\n\nt = Trie()\nt.insert("caterpillar")\nprint(t.starts_with("cat"), "cat_word?", t.root.children["c"].children["a"].children["t"].is_end)`,
                expectedOutput: `True cat_word? False`,
                codeExplanation: {
                  en: "`starts_with('cat')` returns `True` in `O(3)` steps, while `is_end` cleanly stays `False` because `'cat'` itself was never inserted as a standalone word.",
                  ar: "`starts_with('cat')` تعيد صح في ثلاث خطوات فقط، بينما يظل `is_end` خطأ لأن كلمة `'cat'` وحدها لم تُدرج."
                }
              }
            ]
          }
        ]
      })
    ]
  }),

  "concept-os-architecture": defineConcept({
    id: "concept-os-architecture",
    title: {
      en: "OS Introduction & Kernel Architecture",
      ar: "مقدمة نظم التشغيل ومعمارية النواة"
    },
    description: {
      en: "How operating systems virtualize CPU/RAM safely, enforce hardware User/Kernel rings via traps, and structure monolithic vs microkernel designs.",
      ar: "دور نظام التشغيل في حماية ومشاركة العتاد، آلية الوضع المزدوج ونداءات النظام، ومقارنة النواة المتكاملة والمجهرية."
    },
    units: [
      defineUnit({
        id: "unit-os-intro-architecture",
        version: 1,
        isFreeTier: true,
        title: { en: "OS Introduction & Kernel Architecture", ar: "مقدمة نظم التشغيل ومعمارية النواة" },
        description: {
          en: "Understand why operating systems exist, how hardware runs without an OS, kernel vs user modes, system call traps, and monolithic vs microkernel designs.",
          ar: "افهم لماذا نحتاج أنظمة التشغيل، وكيف يعمل الحاسوب دون نظام تشغيل، ووضع النواة مقابل المستخدم، ونداءات النظام، وتصاميم النواة."
        },
        difficulty: "beginner",
        estimatedMinutes: 70,
        tags: ["os-intro", "kernel", "syscalls", "architecture"],
        prerequisites: [recommendUnit("unit-cpu-architecture-cache")],
        objectives: {
          en: [
            "Explain how an OS virtualizes CPU, memory, and devices safely across competing programs.",
            "Trace dual-mode execution, hardware timer interrupts, and system call traps.",
            "Compare monolithic, microkernel, hybrid, and layered kernel architectures."
          ],
          ar: [
            "توضيح كيف يشارك نظام التشغيل موارد المعالج والذاكرة والأجهزة بأمان بين البرامج.",
            "تتبع آلية الوضع الثنائي User/Kernel والمقاطعات ونداءات النظام System Calls.",
            "المقارنة بين النواة المتكاملة Monolithic والمجهرية Microkernel والهجينة."
          ]
        },
        interactiveModuleIds: ["cpu-cycle-visualizer"],
        externalReferences: [
          { title: "OSTEP: Introduction to Operating Systems", url: "https://pages.cs.wisc.edu/~remzi/OSTEP/", type: "documentation", source: "UW-Madison OSTEP" },
          { title: "GeeksforGeeks: Operating Systems Overview", url: "https://www.geeksforgeeks.org/operating-systems/", type: "article", source: "GeeksforGeeks" },
          { title: "The Linux Kernel Documentation", url: "https://docs.kernel.org/", type: "documentation", source: "Linux Kernel" }
        ],
        sessions: [
          {
            id: "sess-os-intro-purpose",
            title: { en: "Why Operating Systems Exist & Hardware Without OS", ar: "دور نظام التشغيل وتشغيل العتاد بدونه" },
            description: {
              en: "See how bare-metal firmware boots the OS kernel and why the OS acts simultaneously as a virtualizer, resource manager, and hardware guardian.",
              ar: "تتبع إقلاع النواة من البرامج الثابتة ولماذا يعمل نظام التشغيل كمنظم للموارد ومدير للمحاكاة الافتراضية وحارس للعتاد."
            },
            estimatedMinutes: 22,
            objectives: {
              en: ["Trace BIOS/UEFI -> Bootloader -> OS Kernel boot sequence.", "Explain the 3 OS roles: CPU/Memory/Storage virtualization across untrusted apps."],
              ar: ["تتبع تسلسل الإقلاع من BIOS/UEFI إلى محمل الإقلاع ثم النواة.", "تحديد الأركان الثلاثة: تجريد المعالج والذاكرة والتخزين الدائم."]
            },
            sections: [
              {
                id: "sec-os-intro-roles",
                type: "theory",
                isRequired: true,
                title: { en: "Life Without an OS vs The OS Trifecta", ar: "الحاسوب بلا نظام تشغيل مقابل أعمدة النظام الثلاثة" },
                content: {
                  en: "Before operating systems, a program had to carry its own floppy drivers, directly juggle raw RAM bytes, and crash completely when two apps touched the same printer! You might still write bare-metal code on a tiny microwave microcontroller, yet on laptops and cloud servers you need an OS.\n\nEvery general-purpose OS delivers three illusions simultaneously:\n1. **Virtualizing CPU**: Gives 200 programs the illusion of private CPU cores via millisecond time-sharing.\n2. **Virtualizing RAM**: Gives every process its own zero-based private address space mapped safely by the MMU.\n3. **Persisting Storage**: Abstracts billions of raw disk blocks into friendly directories, permissions, and crash-safe files.\n\nAt power-on: Firmware (**BIOS/UEFI**) tests hardware -> runs the **Bootloader** -> loads the **OS Kernel** into RAM and hands over control.",
                  ar: "في بدايات الحاسوب، كان كل برنامج يضطر لتضمين تعريفات الشاشة والقرص بنفسه والوصول المباشر لعناوين الذاكرة الفيزيائية! ولا يزال هذا مناسبا في أجهزة التكييف أو الميكروويف (Bare-Metal)، أما في حاسوبك وخوادم السحابة فوجود نظام التشغيل حتمي.\n\nيقدم نظام التشغيل ثلاثة تجريدات متزامنة:\n1. **تجريد المعالج (Processes/Threads)**: يوهم مئات البرامج بامتلاك المعالج بالكامل عبر التشارك الزمني.\n2. **تجريد الذاكرة (Virtual Memory)**: يمنح كل عملية خريطة عناوين مستقلة معزولة عبر MMU.\n3. **تجريد التخزين (Files/Directories)**: يحول قطاعات القرص المبعثرة لملفات ومجلدات مؤمنة.\n\nعند التشغيل: تفحص برمجيات BIOS/UEFI العتاد -> تستدعي محمل الإقلاع Bootloader -> فيحمّل نواة النظام Kernel إلى الذاكرة ويسلمها زمام الأمور."
                }
              },
              {
                id: "sec-os-intro-pitfalls",
                type: "pitfalls",
                isRequired: true,
                title: { en: "Boot & Shell Misconceptions", ar: "مفاهيم خاطئة حول الصدفة والنواة" },
                pitfalls: [
                  { en: "Your terminal shell (`bash`, `zsh`, PowerShell) and Desktop GUI are NOT the kernel! They are normal User-Mode applications invoking kernel system calls on your behalf.", ar: "الطرفية (`bash`, PowerShell) وواجهة سطح المكتب ليست هي النواة! بل هي برامج عادية في وضع المستخدم تطلب خدمات النواة عبر نداءات النظام." }
                ]
              }
            ]
          },
          {
            id: "sess-os-intro-modes-syscalls",
            title: { en: "User Mode vs Kernel Mode, Traps & System Calls", ar: "وضع المستخدم مقابل النواة والمقاطعات ونداءات النظام" },
            description: {
              en: "Examine hardware privilege rings (Ring 3 vs Ring 0), timer interrupts pre-empting infinite loops, and how libc wrappers invoke kernel System Calls cleanly.",
              ar: "افحص حلقات الحماية العتادية (Ring 3 مقابل Ring 0)، ومقاطعات المؤقت لإيقاف الحلقات، وكيفية عبور نداءات النظام للنواة بأمان."
            },
            estimatedMinutes: 25,
            objectives: {
              en: ["Explain why Ring 3 apps cannot directly write disk ports or disable interrupts.", "Trace a `read()` call across libc -> trap instruction -> Kernel Ring 0 ISR -> return."],
              ar: ["تفسير منع برامج Ring 3 من لمس العتاد أو تعطيل المقاطعات مباشرة.", "تتبع رحلة استدعاء `read()` من مكتبة C نحو النواة والعودة."]
            },
            sections: [
              {
                id: "sec-os-modes-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Hardware Rings (0 vs 3) & Crossing the System Call Boundary", ar: "حلقات المعالج (Ring 0 و Ring 3) وعبر بوابة نداءات النظام" },
                content: {
                  en: "If untrusted JavaScript or a buggy C program could execute `HLT` or read arbitrary physical RAM frames, one bug or script could crash the OS or read everyone's passwords! So modern CPUs enforce a hardware **Mode Bit**:\n- **User Mode (Ring 3)**: Normal apps (`browser`, `python`, `bash`) run restricted here. Privileged instructions (writing page tables, touching disk controllers, muting IRQs) trigger instant CPU faults.\n- **Kernel Mode (Ring 0)**: Trusted OS Kernel code runs with full hardware access.\n\nHow do apps open a file or allocate memory legitimately? Via a **System Call (`syscall` / software trap)**:\n1. Your Python/C code calls standard wrapper `open()`/`read()`.\n2. The wrapper puts arguments + syscall ID in registers and executes a special `syscall` trap instruction.\n3. Hardware atomically switches CPU privilege to **Ring 0**, jumps to the kernel's trusted **Interrupt Descriptor / Vector Table** handler, validates permissions, checks pointers (`copy_from_user`), performs I/O, and safely drops back to **Ring 3**.",
                  ar: "لو استطاع برنامج عادي تنفيذ تعليمات حساسة أو قراءة كل RAM مباشرة، لسرق كلمات المرور وأسقط الجهاز! لذا يفرض المعالج العتادي وضعي تشغيل:\n- **وضع المستخدم (Ring 3)**: تعمل فيه برامجنا مقيدة؛ أي محاولة للعبث بالعتاد أو جدول الصفحات تُوقَف فورا.\n- **وضع النواة (Ring 0)**: تعمل فيه نواة نظام التشغيل بصلاحيات عتادية كاملة.\n\nكيف يطلب برنامجك قراءة ملف إذن؟ عبر **نداء النظام (System Call)**:\n1. تستدعي لغتك غلاف مكتبة النظام (`read()`).\n2. يضع الغلاف رقم الخدمة في مسجل خاص وينفذ تعليمة فخ (`syscall` Trap).\n3. يرفع المعالج الصلاحية عتاديا إلى **Ring 0**، ويقفز لعنوان موثوق داخل جدول المتجهات بالـ Kernel، فتتحقق النواة من الصلاحيات وتنفذ القراءة ثم تعيد التحكم إلى **Ring 3**.\n4. كذلك تفرض مقاطعات **المؤقت ولوحة المفاتيح** (`Ctrl+C`) عودة المعالج للنواة لكسر أي حلقة لا نهائية!"
                }
              },
              {
                id: "sec-os-modes-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "cpu-cycle-visualizer",
                title: { en: "Watch Privilege Traps Inside the CPU Simulator", ar: "محاكاة دورة التنفيذ وفخ نداءات النظام" },
                content: {
                  en: "Use the CPU Cycle Visualizer to trace instruction pointer transitions and interrupt vector jumps cleanly.",
                  ar: "استخدم المحاكي لتتبع انتقال مؤشر التعليمات عند المقاطعات وعودة التنفيذ."
                }
              }
            ]
          },
          {
            id: "sess-os-intro-kernel-designs",
            title: { en: "Monolithic, Microkernel & Hybrid OS Designs", ar: "معماريات النواة المتكاملة والمجهرية والهجينة" },
            description: {
              en: "Evaluate Monolithic kernels (Linux), Microkernels (MINIX/seL4), Hybrid architectures (Windows NT/macOS XNU), and dynamically loadable Kernel Modules (LKMs).",
              ar: "قارن بين النواة المتكاملة Linux والمجهرية Microkernel والهجينة Windows/macOS ووحدات النواة القابلة للتحميل LKM."
            },
            estimatedMinutes: 23,
            objectives: {
              en: ["Contrast direct function-call speed in Monolithic kernels vs IPC fault-isolation in Microkernels.", "Explain how Linux Loadable Kernel Modules (LKMs) add drivers live without rebooting."],
              ar: ["الموازنة بين سرعة النداء المباشر بالنواة المتكاملة وعزل الأعطال عبر IPC بالمجهرية.", "فهم دور وحدات LKM في تحميل التعريفات وقت التشغيل دون إعادة تشغيل."]
            },
            sections: [
              {
                id: "sec-os-kernel-compare",
                type: "theory",
                isRequired: true,
                title: { en: "Kernel Architecture Spectrum: Speed vs Isolation", ar: "طيف تصاميم النواة: السرعة أم العزل الأقصى؟" },
                content: {
                  en: "1. **Monolithic Kernel (Linux, traditional Unix)**: Virtual memory, scheduler, filesystems, network stack, and drivers all run together inside Ring 0 sharing one kernel address space. Pros: super-fast zero-copy function calls! Cons: one buggy printer driver bug can kernel-panic the whole OS. Mitigated smoothly via **Loadable Kernel Modules (LKMs)** allowing drivers to load dynamically without rebooting.\n2. **Microkernel (seL4, QNX, MINIX)**: Strips Ring 0 down to minimal essentials (basic IPC messaging, CPU threads, raw memory mapping). Filesystems, USB drivers, and networking run as isolated **User-Space servers**! If a Wi-Fi driver crashes, it cleanly restarts without panicking the kernel - trading slightly more IPC context switches for extreme reliability.\n3. **Hybrid Kernel (Windows NT, Apple XNU)**: Modular architecture balancing speed (keeping key subsystems inside kernel space cleanly layered) with user-mode components.",
                  ar: "1. **النواة المتكاملة (Monolithic مثل Linux)**: تسكن فيها إدارة الذاكرة والمجدول ونظم الملفات والشبكة والتعريفات معا في Ring 0. الميزة: سرعة هائلة بنداءات دوال مباشرة بلا نسخ IPC! العيب: خطأ في تعريف جهاز قد يُسقط النواة كلها (Kernel Panic). وتعالج المرونة عبر **وحدات النواة الديناميكية (LKM)** التي تضيف تعريفا وقت التشغيل دون إعادة إقلاع.\n2. **النواة المجهرية (Microkernel مثل seL4)**: تُبقي في Ring 0 الحد الأدنى فقط (الخيوط، خرائط الذاكرة، وتمرير الرسائل IPC)، وتنقل أنظمة الملفات والتعريفات لعمليات مستخدم معزولة! لو تعطل تعريف الصوت يُعاد تشغيله وحده دون إسقاط الجهاز، مقابل كلفة إضافية بسيطة لرسائل IPC.\n3. **النواة الهجينة (Hybrid مثل Windows NT و macOS)**: تجمع بين التنظيم الهيكلي وسرعة إبقاء الأجزاء الحرجة داخل النواة."
                }
              },
              {
                id: "sec-os-kernel-summary",
                type: "summary",
                isRequired: true,
                title: { en: "Architecture Takeaway Table", ar: "خلاصة المقارنة المعمارية لأنظمة التشغيل" },
                content: {
                  en: "- Monolithic = Highest syscall/driver throughput; mitigated by LKMs.\n- Microkernel = Minimal Trusted Computing Base (TCB), high fault containment via user-space drivers.\n- Hybrid = Pragmatic middle ground mixing layered user services and fast kernel-resident subsystems.",
                  ar: "- النواة المتكاملة = أعلى سرعة أداء، وتزداد مرونتها بوحدات LKM.\n- النواة المجهرية = أصغر قاعدة شيفرة موثوقة وأعلى أمان وعزل للأعطال عبر IPC.\n- النواة الهجينة = حل وسط يجمع التنظيم المعياري وسرعة النواة للخدمات الحرجة."
                }
              }
            ]
          }
        ]
      })
    ]
  }),

  "concept-os-synchronization": defineConcept({
    id: "concept-os-synchronization",
    title: {
      en: "Process Synchronization & Concurrency Control",
      ar: "تزامن العمليات والتحكم بالتوازي"
    },
    description: {
      en: "Eliminate data races with critical-section rules, atomic CAS/Futex locks, Mutexes, Semaphores, Monitors, and classic concurrency patterns.",
      ar: "القضاء على حالات السباق عبر شروط المنطقة الحرجة والعمليات الذرية وأقفال Mutex/Spinlocks والسيمافور والمراقبات."
    },
    units: [
      defineUnit({
        id: "unit-os-synchronization",
        version: 1,
        isFreeTier: false,
        title: { en: "Process Synchronization & Concurrency Control", ar: "تزامن العمليات والتحكم بالتوازي" },
        description: {
          en: "Eliminate race conditions using critical-section protocols, hardware atomic CAS/Test-And-Set, mutexes, spinlocks, counting semaphores, and monitors.",
          ar: "اقضِ على حالات السباق باستخدام قواعد المنطقة الحرجة والعمليات الذرية والأقفال Mutex وSpinlocks والسيمافور والمراقبات."
        },
        difficulty: "advanced",
        estimatedMinutes: 85,
        tags: ["synchronization", "mutex", "semaphore", "concurrency"],
        prerequisites: [requireUnit("unit-os-cpu-scheduling")],
        objectives: {
          en: [
            "Explain Mutual Exclusion, Progress, and Bounded Waiting requirements for critical sections.",
            "Compare spinning atomics (Test-And-Set/CAS) with sleeping OS mutexes and condition variables.",
            "Solve Producer-Consumer, Readers-Writers, and Dining Philosophers with semaphores."
          ],
          ar: [
            "شرح شروط الاستبعاد المتبادل والتقدم والانتظار المحدود للمنطقة الحرجة.",
            "المقارنة بين الأقفال النشطة Spinlocks وأقفال النواة Mutex ومتغيرات الشرط.",
            "توظيف السيمافور في مسائل المنتج-المستهلك والقراء-الكتاب والفلاسفة."
          ]
        },
        interactiveModuleIds: ["os-scheduler-visualizer"],
        externalReferences: [
          { title: "OSTEP: Concurrency & Locks", url: "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf", type: "documentation", source: "UW-Madison OSTEP" },
          { title: "OSTEP: Semaphores & Classic Sync Problems", url: "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-sema.pdf", type: "documentation", source: "UW-Madison OSTEP" },
          { title: "GeeksforGeeks: Operating Systems Concurrency", url: "https://www.geeksforgeeks.org/operating-systems/", type: "article", source: "GeeksforGeeks" }
        ],
        sessions: [
          {
            id: "sess-os-sync-critical-section",
            title: { en: "Race Conditions & Critical Section Criteria", ar: "حالات السباق وشروط المنطقة الحرجة الثلاثة" },
            description: {
              en: "See why `balance += 1` is non-atomic across registers and why any valid Critical Section protocol must uphold Mutual Exclusion, Progress, and Bounded Waiting.",
              ar: "تعرّف على سبب عدم ذرية `balance += 1` بين المسجلات ولماذا تشترط أي خوارزمية تزامن الاستبعاد المتبادل والتقدم والانتظار المحدود."
            },
            estimatedMinutes: 25,
            objectives: {
              en: ["Trace interleaved register updates causing lost writes in `count++`.", "Check any solution against Mutual Exclusion, Progress, and Bounded Waiting."],
              ar: ["تتبع ضياع الكتابات عند تداخل `count++` في المسجلات.", "فحص أي حل تزامن وفق المعايير الثلاثة للمنطقة الحرجة."]
            },
            sections: [
              {
                id: "sec-os-sync-race-theory",
                type: "theory",
                isRequired: true,
                title: { en: "The `count++` Lost Update & 3 Critical Section Laws", ar: "خدعة `count++` وضياع التحديثات + الشروط الثلاثة للصحة" },
                content: {
                  en: "One C/JS line `balance++` compiles into THREE CPU instructions: `LOAD R1, [balance]` -> `ADD R1, 1` -> `STORE [balance], R1`. If Thread A reads `100` and gets timer-preempted BEFORE writing, Thread B also reads `100` and writes `101`; then A wakes up and writes `101` too -> **one deposit vanished into thin air (Race Condition)**!\n\nAny lock or software protocol defending a **Critical Section** MUST prove ALL three properties:\n1. **Mutual Exclusion**: At most ONE thread runs inside the critical section at once.\n2. **Progress**: If nobody is inside and waiting threads want in, ONLY interested threads participate in picking who goes next without infinite delay.\n3. **Bounded Waiting**: A finite limit exists on how many times competitors can jump ahead once a thread requests entry (zero starvation!).",
                  ar: "سطر واحد مثل `balance++` يتحول في المعالج لثلاث خطوات: قراءة من الذاكرة إلى مسجل -> زيادة 1 -> إعادة الكتابة للذاكرة! لو قاطعت الجدولةُ الخيط A بعد القراءة مباشرة (`100`)، فسيقرأ B القيمة `100` أيضا ويكتب `101`، ثم يعود A ويكتب `101` بدوره فيضيع إيداع كامل!\n\nأي حل صحيح لحماية **المنطقة الحرجة (Critical Section)** يجب أن يثبت ثلاث ركائز:\n1. **الاستبعاد المتبادل (Mutual Exclusion)**: خيط واحد فقط داخل المقطع الحرج في أي لحظة.\n2. **التقدم (Progress)**: عند خلو المقطع، يشارك الراغبون فقط في الحسم سريعا دون أن تعطلهم خيوط خامدة خارجه.\n3. **الانتظار المحدود (Bounded Waiting)**: يوجد سقف أقصى لعدد المرات التي يسبقك فيها الآخرون بعد طلبك للدخول لمنع التجويع."
                }
              },
              {
                id: "sec-os-sync-race-pitfalls",
                type: "pitfalls",
                isRequired: true,
                title: { en: "Why Peterson's Software Flag Algorithm Breaks on Modern CPUs", ar: "لماذا تفشل حلول الأعلام البرمجية بدون دعم العتاد حديثا؟" },
                pitfalls: [
                  { en: "Modern multi-core CPUs use Store Buffers & compiler instruction reordering, causing two threads to miss each other's `flag`/`turn` stores unless using hardware Memory Barriers / Atomics!", ar: "المعالجات متعددة الأنوية الحديثة ومُحسّنات المترجم تعيد ترتيب القراءة والكتابة (Store Buffers)، لذا تفشل خوارزمية بيترسون البرمجية ما لم تُحمَ بحواجز الذاكرة العتادية." }
                ]
              }
            ]
          },
          {
            id: "sess-os-sync-mutex-atomics",
            title: { en: "Hardware Atomics, Spinlocks, Mutexes & Monitors", ar: "العمليات الذرية وSpinlocks وMutex والمراقبات" },
            description: {
              en: "Contrast busy-waiting Spinlocks vs sleeping OS Mutexes/Futexes, understand Compare-And-Swap (CAS), and prevent Mesa wakeup bugs in Condition Variables.",
              ar: "قارن بين أقفال الدوران Spinlocks وأقفال النوم Mutex/Futex، وافهم تعليمة CAS، وتجنب أخطاء `if` مع متغيرات الشرط."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Explain how `CAS(ptr, expected, next)` runs as one uninterruptible hardware bus/cache op.", "Choose Spinlock (sub-microsecond kernel list) vs Mutex (long critical sections) and always wrap `wait()` in `while()`."],
              ar: ["فهم عمل تعليمة CAS العتادية كخطوة ذرية واحدة.", "التمييز بين متى يناسب Spinlock ومتى يلزم Mutex، ولماذا نكتب `while` لا `if` حول `wait()`."]
            },
            sections: [
              {
                id: "sec-os-sync-atomics-theory",
                type: "theory",
                isRequired: true,
                title: { en: "CAS, Spinlocks, Futexes & Condition Variables (`while` Rule)", ar: "تعليمة CAS وSpinlocks وFutex وقاعدة `while` في المراقبات" },
                content: {
                  en: "CPUs provide indivisible atomic instructions like `CompareAndSwap(addr, expected, newVal)`: reading, comparing, and swapping occur in ONE hardware memory transaction nobody can split!\n\nHow locks build atop atomics:\n- **Spinlock**: Loops running `CAS` repeatedly (`busy-waiting`) until acquiring lock. **Use ONLY when lock hold duration < 2 OS context switches** on multi-core machines (never on single-core or long disk I/O!).\n- **Mutex (Futex in Linux)**: Fast uncontended acquire stays 1 user-space atomic `CAS`; only upon contention does the thread trap to Kernel sleep queue yielding CPU cores cleanly to peers!\n- **Monitor / Condition Variable**: Bundles `mutex + wait/signal`. **GOLDEN RULE**: Always re-check `while (!condition)` instead of `if (!condition)` around `wait()`, because another awakened competitor may grab the resource before you re-lock (Mesa semantics + spurious wakeups!).",
                  ar: "يوفر العتاد تعليمات ذرية غير قابلة للانقسام مثل `CompareAndSwap (CAS)`: تنفذ القراءة والمقارنة والكتابة المشروطة كعملية ذاكرة واحدة محمية!\n\nكيف تُبنى الأقفال فوقها:\n- **Spinlock (القفل الدوار)**: يدور الخيط مفحوصا القفل دون نوم. مناسب فقط عندما تكون مدة الإمساك أقصر من تبديلي سياق داخل النواة متعددة الأنوية، وخطير عند المهام الطويلة أو المعالج أحادي النواة.\n- **Mutex / Futex**: يحاول الاقتناء بـ `CAS` سريعة في مساحة المستخدم دون استدعاء نظام؛ وإن وجد القفل مشغولا ينام في طابور النواة محررا المعالج لغيره.\n- **المراقبات ومتغيرات الشرط (Condition Variables)**: القاعدة الذهبية: ضع شرط الانتظار داخل حلقة **`while` لا `if`**! لأن خيطا مستيقظا آخر قد يسبقك لاستهلاك المورد قبل أن تستعيد القفل (دلالات Mesa والاستيقاظ الزائف)."
                }
              },
              {
                id: "sec-os-sync-cond-code",
                type: "code",
                isRequired: true,
                title: { en: "Safe Bounded Buffer Monitor Pattern (`while` Loop Guard)", ar: "نمط المراقب الصحيح بحلقة `while` مع قفل ومتغير شرط" },
                codeLanguage: "cpp",
                codeSnippet: `std::mutex mtx;\nstd::condition_variable cv;\nstd::queue<int> q;\n\nint popSafe() {\n  std::unique_lock<std::mutex> lock(mtx);\n  // NEVER use if(q.empty()): Mesa semantics & spurious wakeups require while!\n  while (q.empty()) {\n    cv.wait(lock);\n  }\n  int item = q.front();\n  q.pop();\n  return item;\n}`,
                codeExplanation: {
                  en: "`cv.wait(lock)` atomically releases `mtx` and sleeps until signaled, then re-acquires `mtx` before returning to re-test `while (q.empty())`.",
                  ar: "تحرر `wait(lock)` القفل وتنام ذريا، وعند الاستيقاظ تستعيد القفل ثم تعيد فحص `while (q.empty())` للتأكد قبل القراءة."
                }
              }
            ]
          },
          {
            id: "sess-os-sync-semaphores-classic",
            title: { en: "Semaphores & Classic Synchronization Problems", ar: "السيمافور ومسائل التزامن الكلاسيكية" },
            description: {
              en: "Solve bounded-buffer Producer-Consumer, Readers-Writers fairness, and Dining Philosophers symmetry breaking using counting semaphores cleanly.",
              ar: "حل مسائل المنتج-المستهلك والقراء-الكتاب والفلاسفة الآكلين عبر السيمافور دون الوقوع في الاختناق."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Avoid the classic `wait(mutex)`-before-`wait(empty)` Producer-Consumer deadlock inversion!", "Break Circular Wait in Dining Philosophers cleanly via asymmetric fork acquisition."],
              ar: ["تجنب عكس ترتيب أقفال المنتج-المستهلك المسبب للاختناق.", "كسر التناظر في مسألة الفلاسفة لمنع الاختناق الدائري."]
            },
            sections: [
              {
                id: "sec-os-sync-sema-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Counting Semaphores & Classic Concurrency Traps", ar: "السيمافور العداد وأفخاخ التزامن الثلاثة الكلاسيكية" },
                content: {
                  en: "A **Semaphore** `S` maintains an integer counter via two atomic ops:\n- `wait(S)` (`P`): Decrements `S`; if `S < 0` (or `0`), sleeps until positive.\n- `signal(S)` (`V`): Increments `S`, waking one waiting thread.\nUnlike Mutexes (which carry single-thread ownership: only the locker unlocks), ANY thread can `signal` a semaphore (ideal for signaling empty slots / item counts!).\n\nClassic Patterns:\n1. **Producer-Consumer (Bounded Buffer)**: Uses `empty=N`, `full=0`, `mutex=1`. ALWAYS acquire resource slots **FIRST** (`wait(empty)` BEFORE `wait(mutex)`)! Reversing them deadlocks when buffer hits full and Producer sleeps while holding `mutex`!\n2. **Readers-Writers**: Concurrent readers read together; a writer requires exclusive access. Simple reader-preference starves waiting writers; fair turnstiles prevent starvation.\n3. **Dining Philosophers**: If all 5 grab left chopstick first, instant cycle deadlock! Fix: odd/even asymmetric pickup order (or max 4 diners allowed), breaking Circular Wait.",
                  ar: "السيمافور **Semaphore** عداد محمي بعمليتين ذريتين: `wait(S)` ينقصه وينام عند النقص، و `signal(S)` يزيده ويوقظ منتظرا. وبخلاف Mutex الذي يملكه الخيط القافل وحده، يمكن لأي خيط تنفيذ `signal` للتنسيق بين المنتج والمستهلك.\n\nأهم المسائل القياسية:\n1. **المنتج والمستهلك (Bounded Buffer)**: نحتاج `empty=N` و `full=0` و `mutex=1`. القاعدة القاتلة: اطلب `wait(empty)` **قبل** `wait(mutex)` دائما! لو عكستهما وامتلأ المخزن، سينام المنتج وهو قابض على `mutex` فيُمنع المستهلك للأبد!\n2. **القراء والكتاب**: القراء يقرؤون بالتوازي، والكاتب يتفرد وحيدا (والنسخ البسيطة بدون بوابة دور قد تجوّع الكتاب).\n3. **الفلاسفة الخمسة**: إذا التقط الجميع عودهم الأيسر معا وقع اختناق دائري! والحل بكسر التناظر (عكس ترتيب أحد الفلاسفة ليأخذ الأيمن أولا)."
                }
              },
              {
                id: "sec-os-sync-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "os-scheduler-visualizer",
                title: { en: "Observe Thread Preemption & Blocking States", ar: "محاكاة تداخل الخيوط وحالات الحجب والانتظار" },
                content: {
                  en: "Experiment with preemptive thread turns in the OS Scheduler Visualizer to feel how context switches happen between arbitrary critical-section lines.",
                  ar: "استكشف في المحاكي كيف يبدّل المجدول بين الخيوط في أي لحظة مما يجعل الترتيب غير مضمون بدون أقفال."
                }
              }
            ]
          }
        ]
      })
    ]
  }),

  "concept-os-deadlocks": defineConcept({
    id: "concept-os-deadlocks",
    title: {
      en: "Deadlocks: Prevention, Avoidance & Recovery",
      ar: "حالات الاختناق: الوقاية والتجنب والتعافي"
    },
    description: {
      en: "Diagnose Coffman's 4 deadlock conditions, detect cycles in Resource Allocation Graphs, trace Banker's Algorithm, and choose recovery vs prevention.",
      ar: "شخّص شروط كوفمان الأربعة، اكتشف الدورات في رسوم الموارد، طبّق خوارزمية المصرفي Banker، وقارن بين المنع والتجاهل العملي."
    },
    units: [
      defineUnit({
        id: "unit-os-deadlocks",
        version: 1,
        isFreeTier: false,
        title: { en: "Deadlocks: Prevention, Avoidance & Recovery", ar: "حالات الاختناق: الوقاية والتجنب والتعافي" },
        description: {
          en: "Analyze the 4 Coffman deadlock conditions, Resource Allocation Graphs, deadlock prevention by lock ordering, Banker's safe-state algorithm, and recovery.",
          ar: "حلل شروط كوفمان الأربعة ورسوم تخصيص الموارد وطرق منع الاختناق وخوارزمية المصرفي الآمنة وآليات التعافي."
        },
        difficulty: "advanced",
        estimatedMinutes: 75,
        tags: ["deadlocks", "coffman", "bankers-algorithm"],
        prerequisites: [requireUnit("unit-os-synchronization")],
        objectives: {
          en: [
            "Verify all 4 Coffman conditions required simultaneously for a deadlock to occur.",
            "Detect cycles and safe paths using Resource Allocation Graphs (RAG).",
            "Execute Banker's Algorithm safety checks and design lock-ordering prevention."
          ],
          ar: [
            "التحقق من شروط كوفمان الأربعة اللازمة لحدوث الاختناق.",
            "كشف الاختناق باستخدام مخططات تخصيص الموارد RAG.",
            "تطبيق خوارزمية المصرفي للتحقق من الحالة الآمنة وترتيب الأقفال."
          ]
        },
        interactiveModuleIds: ["os-scheduler-visualizer"],
        externalReferences: [
          { title: "GeeksforGeeks: Introduction of Deadlock in OS", url: "https://www.geeksforgeeks.org/introduction-of-deadlock-in-operating-system/", type: "article", source: "GeeksforGeeks" },
          { title: "OSTEP: Common Concurrency Bugs & Deadlocks", url: "https://pages.cs.wisc.edu/~remzi/OSTEP/", type: "documentation", source: "UW-Madison OSTEP" },
          { title: "Linux Kernel Locking & Deadlock Validation", url: "https://docs.kernel.org/", type: "documentation", source: "Linux Kernel" }
        ],
        sessions: [
          {
            id: "sess-os-dl-coffman-rag",
            title: { en: "Coffman Conditions & Resource Allocation Graphs", ar: "شروط كوفمان الأربعة ورسوم تخصيص الموارد" },
            description: {
              en: "Prove all 4 Coffman prerequisites and trace single-instance vs multi-instance Resource Allocation Graphs (RAG) for guaranteed cycles.",
              ar: "افحص شروط كوفمان الأربعة وتتبّع مخططات تخصيص الموارد RAG ذات النسخة الواحدة ومتعددة النسخ."
            },
            estimatedMinutes: 25,
            objectives: {
              en: ["Name all 4 Coffman conditions: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait.", "Know why a cycle in RAG = guaranteed deadlock ONLY for single-instance resources."],
              ar: ["ذكر شروط كوفمان الأربعة بدقة.", "تفسير لماذا تعني الدورة اختناقا حتميا فقط في الموارد أحادية النسخة لا متعددة النسخ."]
            },
            sections: [
              {
                id: "sec-os-dl-coffman-theory",
                type: "theory",
                isRequired: true,
                title: { en: "The 4 Coffman Pillars & Reading RAG Graphs", ar: "أركان كوفمان الأربعة وتحليل رسوم الموارد RAG" },
                content: {
                  en: "Deadlock requires **ALL FOUR** Coffman conditions holding simultaneously (breaking even ONE stops deadlock cold!):\n1. **Mutual Exclusion**: Resource is unsharable (e.g., Mutex or Printer).\n2. **Hold and Wait**: A thread already holding Mutex A waits blocked while requesting Mutex B.\n3. **No Preemption**: Kernel cannot forcibly yank Mutex A away mid-update.\n4. **Circular Wait**: `P1 waits on P2 -> P2 waits on ... -> Pn waits on P1`.\n\n**Resource Allocation Graph (RAG)**:\n- Request edge `Pi -> Rj` (waiting); Assignment edge `Rj -> Pi` (held).\n- **Single-instance resource per box**: Cycle in RAG = **100% Deadlock**!\n- **Multi-instance resource (2+ dots inside Rj)**: Cycle is *necessary* yet **NOT sufficient** (another thread P3 outside the cycle might finish cleanly and release its dot, breaking the wait!).",
                  ar: "لا يقع الاختناق الدائم إلا باجتماع **الشروط الأربعة كلها معا** (كسر شرط واحد يكفي لمنع الاختناق للأبد!):\n1. **الاستبعاد المتبادل**: المورد غير قابل للمشاركة الآمنة.\n2. **الاحتجاز والانتظار**: عملية تمسك قفلا A وتطلب قفلا B منتظرة.\n3. **عدم الاستباق**: لا يُنتزع المورد قسرا من مالكه أثناء تعديل حساس.\n4. **الانتظار الدائري**: حلقة مغلقة من الانتظار `P1 -> P2 -> ... -> P1`.\n\n**رسم تخصيص الموارد RAG**:\n- إذا احتوى كل مورد على نسخة واحدة فقط -> وجود **دورة** يعني **اختناقا حتميا 100%**.\n- أما إن احتوى المورد على عدة نسخ متماثلة -> فالدورة تحذير فقط وليست اختناقا مؤكدا (لأن عملية خارج الحلقة قد تُنهي وتفرج عن نسخة تفك العقدة!)."
                }
              },
              {
                id: "sec-os-dl-rag-example",
                type: "example",
                isRequired: true,
                title: { en: "AB-BA Mutex Deadlock Trace", ar: "مثال عملي لاختناق AB-BA المتقابل" },
                examples: [
                  {
                    title: { en: "Two Bank Transfer Threads Crossing Accounts", ar: "خيطا تحويل بنكي يتقاطعان على حسابين" },
                    description: {
                      en: "Thread 1 runs transfer(A, B) -> locks(A), pauses. Thread 2 runs transfer(B, A) -> locks(B), requests lock(A) [blocked!]. Thread 1 resumes and requests lock(B) [blocked!]. Instant cycle: T1 waits on T2 waits on T1!",
                      ar: "يحوّل الخيط الأول من A إلى B فيقفل A، بالتزامن يحول الثاني من B إلى A فيقفل B! ثم يطلب الأول B والثاني A فتتوقف العمليتان للأبد في انتظار متبادل!"
                    }
                  }
                ]
              }
            ]
          },
          {
            id: "sess-os-dl-prevention-banker",
            title: { en: "Prevention Techniques & Banker's Safe-State Algorithm", ar: "منع الاختناق وخوارزمية المصرفي Banker" },
            description: {
              en: "Enforce canonical lock ordering to abolish Circular Wait cleanly in production systems, and trace Dijkstra's Banker Safety Algorithm.",
              ar: "فرض ترتيب تصاعدي موحد للأقفال لكسر الانتظار الدائري عمليا، وتطبيق خوارزمية المصرفي لفحص الحالة الآمنة."
            },
            estimatedMinutes: 25,
            objectives: {
              en: ["Enforce global lock acquisition ordering (`min(id) -> max(id)`) in code.", "Compute `Need = Max - Allocation` and trace Banker's Safe Sequence step-by-step."],
              ar: ["تطبيق فرض ترتيب الأقفال العالمي (`الأصغر ثم الأكبر`).", "حساب مصفوفة الاحتياج المتبقي في خوارزمية المصرفي وإيجاد تسلسل إكمال آمن."]
            },
            sections: [
              {
                id: "sec-os-dl-banker-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Prevention by Lock Ordering & Banker's Safety Algorithm", ar: "الوقاية بترتيب الأقفال وخوارزمية المصرفي" },
                content: {
                  en: "How do real systems stop deadlocks?\n- **Best Prevention Pattern (Break Circular Wait)**: Assign every lock a strict total order ID (`lock(min(acc1, acc2)); lock(max(acc1, acc2));`). Since locks are ALWAYS acquired ascending, a backward cycle edge `high -> low` is mathematically impossible!\n- **TryLock Backoff (Break Hold & Wait / No Preemption)**: If `tryLock(B)` fails while holding `A`, release `A` immediately, back off randomly, and retry.\n\n**Deadlock Avoidance (Banker's Algorithm)**: Requires knowing every process's `Max` future need upfront.\n- `Need[i] = Max[i] - Allocation[i]`\n- When `Pi` requests `R`, pretend granting it -> check whether a **Safe Sequence** exists where `Need[k] <= Work` runs `Pk` and adds `Allocation[k]` back to `Work` until ALL `N` finish! Warning: an **Unsafe State** does NOT guarantee deadlock already happened; it merely loses the OS guarantee that processes won't deadlock if they claim remaining Max claims!",
                  ar: "**أقوى حيلة عملية لمنع الاختناق** هي كسر الانتظار الدائري بفرض **ترتيب قياسي تصاعدي للأقفال**: قفل الحساب الأصغر رقما أولا ثم الأكبر دائما (`min(A, B)` ثم `max(A, B)`)! وبذلك يستحيل رياضيا تكوّن دورة عكسية.\n\n**التجنب (خوارزمية المصرفي Banker)**: يشترط معرفة أقصى احتياج مستقبلي `Max` لكل عملية مسبقا:\n1. نحسب المتبقي: `Need[i] = Max[i] - Allocation[i]`.\n2. عند كل طلب، نتأكد من وجود **تسلسل آمن (Safe Sequence)** يتيح لكل عملية استلام حاجتها وإنهاء عملها لتُرجع مواردها إلى `Available` حتى ينجح الجميع.\nتنبيه: **الحالة غير الآمنة (Unsafe)** لا تعني وقوع الاختناق بعد، بل تعني فقط أن النظام فقد ضمان السلامة إن طلبت العمليات كامل حدها الأقصى."
                }
              },
              {
                id: "sec-os-dl-order-code",
                type: "code",
                isRequired: true,
                title: { en: "Deadlock-Free Dual-Account Transfer in C++", ar: "منع اختناق التحويل بين حسابين بترتيب الأقفال (`std::scoped_lock`)" },
                codeLanguage: "cpp",
                codeSnippet: `struct Account { int id; std::mutex mtx; long balance; };\n\nvoid safeTransfer(Account& from, Account& to, long amount) {\n  // C++17 scoped_lock acquires both mutexes deadlock-free (ordered internally)\n  std::scoped_lock guard(from.mtx, to.mtx);\n  if (from.balance >= amount) {\n    from.balance -= amount;\n    to.balance += amount;\n  }\n}`,
                codeExplanation: {
                  en: "Locking both accounts via canonical address ordering (`std::scoped_lock`) makes AB-BA cycles impossible across thousands of concurrent threads.",
                  ar: "استخدام `std::scoped_lock` يطبق خوارزمية تجنب الاختناق عتاديا وبرمجيا بترتيب موحد عند الاستحواذ على قفلين معًا."
                }
              }
            ]
          },
          {
            id: "sess-os-dl-detection-recovery",
            title: { en: "Deadlock Detection, Livelock & Recovery Strategies", ar: "اكتشاف الاختناق والاختناق الحي والتعافي" },
            description: {
              en: "Collapse Wait-For Graphs to detect stalls, pick minimal-cost victim termination vs rollback, contrast Deadlock vs Livelock vs Starvation, and explain the Ostrich approach.",
              ar: "تحليل رسوم الانتظار Wait-For لالتقاط الاختناق، واختيار الضحية عند التعافي، والتمييز بين Deadlock وLivelock والمجاعة، وفلسفة النعامة العملية."
            },
            estimatedMinutes: 25,
            objectives: {
              en: ["Convert RAG into a process-only Wait-For Graph `Pi -> Pj`.", "Contrast Deadlock (blocked sleep), Livelock (active busy backoff loop), and Starvation (low scheduling turn), plus why Linux/Windows often ignore rare deadlocks (Ostrich)."],
              ar: ["تحويل RAG إلى رسم الانتظار بين العمليات `Pi -> Pj`.", "التمييز الدقيق بين الجمود Deadlock والجمود الحي Livelock والمجاعة Starvation وسياسة النعامة."]
            },
            sections: [
              {
                id: "sec-os-dl-recovery-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Wait-For Graphs, Victim Selection, Livelock & The Ostrich Trade-off", ar: "رسم Wait-For والتعافي وLivelock ولماذا تتجاهله أنظمة التشغيل أحيانا؟" },
                content: {
                  en: "1. **Wait-For Graph (Single-Instance Detection)**: Strip resource boxes and draw direct `Pi -> Pj` edges (`Pi` awaits a resource held by `Pj`). Any cycle flags deadlock! DBs run this check periodically (and abort the cheapest/newest victim).\n2. **Victim Criteria**: Lowest priority, least accumulated runtime so far, fewest held locks, cheap rollback, and ensuring one victim isn't picked repeatedly (starvation).\n3. **Deadlock vs Livelock vs Starvation**:\n   - *Deadlock*: Threads sleep **blocked** forever holding locks.\n   - *Livelock*: Threads stay **runnable burning 100% CPU**, repeatedly stepping aside politely in the hallway like two people dodging left-right in lockstep without progress! (Fix: randomized exponential backoff!).\n   - *Starvation*: Thread IS runnable yet neglected by biased priority scheduling.\n4. **Ostrich Algorithm**: General OSs (Linux, Windows, macOS) rarely run global Banker/Deadlock checks because continuous lock-tracking overhead slows every app constantly, whereas OS-level deadlocks happen rarely and are easy to inspect/kill when apps stall.",
                  ar: "1. **رسم الانتظار (Wait-For Graph)**: تحذف عقد الموارد وتوصل العمليات مباشرة (`Pi -> Pj` إن انتظرت `Pi` موردا عند `Pj`) فتكتشف أي دورة فورا، وتختار محركات قواعد البيانات أرخص ضحية للتراجع.\n2. **معايير اختيار الضحية**: أدنى أولوية، وأقل عمل منجز حتى الآن، وأقل موارد محتجزة، مع منع تكرار قتل نفس العملية.\n3. **الفرق الجوهري بين الثلاثة**:\n   - **Deadlock**: الخيوط **نائمة محجوزة** للأبد.\n   - **Livelock**: الخيوط **نشطة وتستهلك المعالج** في التنازل المتكرر بلا تقدم (كشخصين يتفاديان بعضهما في ممر ضيق بنفس اللحظة يمينا ويسارا!)، ويحل بعشوائية زمن المحاولة.\n   - **Starvation**: خيط جاهز للعمل يهمله المجدول.\n4. **خوارزمية النعامة (Ostrich)**: أنظمة مثل Linux وWindows لا تفرض منعا شاملا مكلفا في النواة لأن كلفة فحص الأقفال الدائم تبطئ كل البرامج في حين يندر الاختناق."
                }
              },
              {
                id: "sec-os-dl-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "os-scheduler-visualizer",
                title: { en: "Scheduler Context Inspection", ar: "محاكاة تفاعل العمليات والانتظار" },
                content: {
                  en: "Inspect runnable vs waiting queues inside the scheduler visualizer cleanly.",
                  ar: "راقب حالات العمليات في الطوابير داخل محاكي الجدولة."
                }
              }
            ]
          }
        ]
      })
    ]
  }),

  "concept-os-memory-management": defineConcept({
    id: "concept-os-memory-management",
    title: {
      en: "OS Memory Management, Allocation & Segmentation",
      ar: "إدارة الذاكرة الفيزيائية والتخصيص والتقسيم"
    },
    description: {
      en: "Address binding stages, MMU base/limit relocation, First/Best/Worst Fit, Internal vs External Fragmentation, compaction cost, and segmentation.",
      ar: "مراحل ربط العناوين ومسجلات الحماية، واستراتيجيات First/Best/Worst Fit، والتجزؤ الداخلي والخارجي والتقسيم المنطقي."
    },
    units: [
      defineUnit({
        id: "unit-os-memory-management",
        version: 1,
        isFreeTier: false,
        title: { en: "OS Memory Management, Allocation & Segmentation", ar: "إدارة الذاكرة الفيزيائية والتخصيص والتقسيم" },
        description: {
          en: "Learn address binding stages, MMU base/limit relocation, contiguous partitions, First/Best/Worst Fit, internal vs external fragmentation, and segmentation.",
          ar: "تعلّم مراحل ربط العناوين ومسجلات الحماية والتخصيص المتجاور وأنواع التجزؤ الداخلي والخارجي والتقسيم المنطقي."
        },
        difficulty: "intermediate",
        estimatedMinutes: 75,
        tags: ["memory-management", "fragmentation", "segmentation"],
        prerequisites: [requireUnit("unit-os-processes-threads")],
        objectives: {
          en: [
            "Trace compile-time, load-time, and execution-time logical-to-physical binding.",
            "Compare First Fit, Best Fit, Worst Fit, and Buddy allocation.",
            "Contrast internal vs external fragmentation and segment descriptor translation."
          ],
          ar: [
            "تتبع تحويل العنوان المنطقي إلى الفيزيائي عبر مراحل الترجمة والتحميل والتنفيذ.",
            "المقارنة بين استراتيجيات First Fit وBest Fit وWorst Fit.",
            "التمييز بين التجزؤ الداخلي والخارجي وآلية جداول المقاطع Segmentation."
          ]
        },
        interactiveModuleIds: ["memory-heap-visualizer"],
        externalReferences: [
          { title: "GeeksforGeeks: Memory Management in OS", url: "https://www.geeksforgeeks.org/memory-management-in-operating-system/", type: "article", source: "GeeksforGeeks" },
          { title: "OSTEP: Address Spaces & Memory API", url: "https://pages.cs.wisc.edu/~remzi/OSTEP/", type: "documentation", source: "UW-Madison OSTEP" },
          { title: "Linux Memory Management Docs", url: "https://docs.kernel.org/", type: "documentation", source: "Linux Kernel" }
        ],
        sessions: [
          {
            id: "sess-os-mm-address-binding",
            title: { en: "Address Binding, Base/Limit Registers & MMU", ar: "ربط العناوين ومسجلات الحماية ووحدة MMU" },
            description: {
              en: "See how logical CPU pointers become protected physical RAM slots dynamically at runtime via the hardware Memory Management Unit (MMU) and Base/Limit registers.",
              ar: "تعلّم كيف تتحول العناوين المنطقية لعناوين فيزيائية محمية وقت التنفيذ عبر وحدة MMU ومسجلي Base و Limit."
            },
            estimatedMinutes: 25,
            objectives: {
              en: ["Contrast Compile-Time, Load-Time, and Execution-Time address binding.", "Translate logical addresses using `Physical = Base + Logical` and `Logical < Limit` hardware traps."],
              ar: ["التمييز بين ربط العناوين وقت الترجمة ووقت التحميل ووقت التنفيذ.", "حساب العنوان الفيزيائي والتقاط أخطاء الخروج عن الحد via MMU."]
            },
            sections: [
              {
                id: "sec-os-mm-bind-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Three Binding Moments & Dynamic Relocation via MMU", ar: "لحظات ربط العناوين الثلاث وحماية الـ MMU الفيزيائية" },
                content: {
                  en: "Programs use Logical/Virtual addresses starting at `0x0000`, yet twenty processes cannot all sit physically at RAM byte `0`!\n\n- **Compile-Time**: Hardcodes absolute addresses (must recompile to move! Only used in simple MS-DOS `.com` or firmware).\n- **Load-Time**: Generates relocatable code finalized once when the loader picks an address, yet still immovable afterward.\n- **Execution-Time (Modern OSs)**: CPU keeps issuing logical address `L`, and the **hardware MMU** checks & translates on every memory cycle:\n  1. Check `0 <= L < Limit` -> if false, **Trap immediately to OS (Segmentation Fault!)** protecting neighboring processes!\n  2. Compute `Physical = Base + L` -> allowing the OS to relocate processes safely in RAM anytime!",
                  ar: "تبدأ برامجنا من العنوان المنطقي `0`، لكن عشرات البرامج المفتوحة تستحيل إقامتها جميعا في البايت رقم `0` من RAM الفيزيائية!\n\nمراحل ربط العناوين:\n- **وقت الترجمة**: يثبت العناوين الفيزيائية سلفا (يستحيل تحريك البرنامج لاحقا إلا بإعادة ترجمته!).\n- **وقت التحميل**: تحدد عند الإطلاق وتثبت بعده.\n- **وقت التنفيذ (الحديث)**: يظل المعالج يصدر عناوين منطقية `L`، وتترجمها وحدة العتاد **MMU** حيا في كل دورة:\n  1. تفحص `L < Limit`: فإن تجاوز الحد تُطلق مقاطعة خطأ فورية **Segmentation Fault** حماية لبقية البرامج!\n  2. تحسب `العنوان الفيزيائي = Base + L`، مما يسمح للنظام بنقل العملية في RAM ديناميكيا!"
                }
              },
              {
                id: "sec-os-mm-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "memory-heap-visualizer",
                title: { en: "Visualize Base/Limit Bounds & Memory Blocks", ar: "استكشاف كتل الذاكرة في المحاكي" },
                content: {
                  en: "Experiment with dynamic memory allocations, block placements, and fragmentation holes in the Memory Heap Visualizer.",
                  ar: "جرّب حجز وتحرير الكتل ومراقبة تجزئة الذاكرة في محاكي الذاكرة."
                }
              }
            ]
          },
          {
            id: "sess-os-mm-contiguous-fit",
            title: { en: "Contiguous Allocation, Fit Strategies & Fragmentation", ar: "التخصيص المتجاور واستراتيجيات الملاءمة والتجزؤ" },
            description: {
              en: "Evaluate First Fit, Best Fit, Worst Fit, and the 50%-Rule under External vs Internal Fragmentation and Dynamic Library memory sharing.",
              ar: "قارن استراتيجيات First وBest وWorst Fit وقاعدة 50% للتجزؤ الخارجي مقابل الداخلي وتوفير الذاكرة بالربط الديناميكي."
            },
            estimatedMinutes: 25,
            objectives: {
              en: ["Trace First Fit, Best Fit (leaves tiny useless slivers!), and Worst Fit.", "Distinguish Internal vs External Fragmentation and apply the 50% rule cleanly."],
              ar: ["تتبع اختيار الفراغات عبر First وBest وWorst Fit.", "التمييز الدقيق بين التجزئة الداخلية (داخل الكتلة) والخارجية (فجوات بين الكتل)."]
            },
            sections: [
              {
                id: "sec-os-mm-fit-theory",
                type: "theory",
                isRequired: true,
                title: { en: "First vs Best vs Worst Fit & Internal vs External Fragmentation", ar: "خوارزميات الملاءمة وأنواع التجزؤ وقاعدة الـ 50%" },
                content: {
                  en: "When processes receive variable-sized contiguous RAM partitions:\n- **First Fit**: Grab the FIRST free hole >= size. Surprisingly fast & clean!\n- **Best Fit**: Search all holes for the smallest fit >= size. Leaves behind tiny microscopic slivers so small no future job fits!\n- **Worst Fit**: Pick the LARGEST hole, attempting to leave a large reusable remainder chunk!\n\n**Fragmentation Contrast**:\n- **External Fragmentation**: Total free RAM sums to 500 MB across 50 scattered 10 MB holes, yet a single 100 MB app FAILS because none is contiguous! (Knuth's **50% Rule**: under First Fit with `N` allocated blocks, ~`0.5*N` blocks - roughly 1/3 of RAM - gets stranded as holes!).\n- **Internal Fragmentation**: Unused leftover bytes *inside* a fixed block assigned to a job (e.g., allocating a 4096-byte page for a 10-byte demand wastes 4086 bytes inside).\n- Also note: **Dynamic Shared Libraries** (`.dll`/`.so`) save huge RAM by loading ONE read-only physical copy shared across all 20 processes!",
                  ar: "عند البحث عن خانة فراغ لعملية في التخصيص المتجاور:\n- **First Fit**: يأخذ أول فراغ يكفي؛ سريع وعالي الكفاءة عمليا.\n- **Best Fit**: يبحث عن أصغر فراغ يكفي، فيترك خلفه شظايا مجهرية لا تصلح لأي شيء!\n- **Worst Fit**: يختار أكبر فراغ ليترك باقيا كبيرا مفيدا للآخرين.\n\n**الفرق الذهبي بين التجزئتين**:\n- **التجزئة الخارجية (External)**: لديك 500 MB متفرقة كـ 50 فجوة صغيرة فتفشل بتشغيل برنامج 100 MB! (وحسب **قاعدة 50%** تتبعثر قرابة ثلث الذاكرة كفجوات مع First Fit!).\n- **التجزئة الداخلية (Internal)**: مساحة ضائعة **داخل** الكتلة المخصصة بالفعل (مثل حجز إطار ثابت 4 KB لبرنامج احتاج 4.1 KB فتهدر 3.9 KB داخل الإطار الثاني!)."
                }
              },
              {
                id: "sec-os-mm-fit-example",
                type: "example",
                isRequired: true,
                title: { en: "Worked Partition Trace: Holes `[100, 500, 200, 300, 600]`", ar: "مثال تطبيقي على تخصيص فراغات `[100, 500, 200, 300, 600]`" },
                examples: [
                  {
                    title: { en: "Allocating `212, 417, 112, 426` Under First vs Best Fit", ar: "مقارنة First Fit و Best Fit" },
                    description: {
                      en: "Under First Fit: 212->500 (leaves 288), 417->600 (leaves 183), 112->288, and 426 FAILS! Under Best Fit: 212->300, 417->500, 112->200, and 426 FITS into 600 cleanly!",
                      ar: "في First Fit تفشل 426 في النهاية رغم بقاء مساحات متناثرة؛ بينما تنجح في Best Fit لأن كل طلب أخذ أصغر خانة ملائمة فبقي الفراغ الكبير 600 للطلب الأكبر!"
                    }
                  }
                ]
              }
            ]
          },
          {
            id: "sess-os-mm-segmentation",
            title: { en: "Memory Compaction, Swapping & Logical Segmentation", ar: "ضغط الذاكرة والتبديل والتقسيم المنطقي Segmentation" },
            description: {
              en: "See why runtime Compaction is prohibitively slow, how logical Segmentation aligns hardware protection to Code/Data/Stack modules, and how Segment Tables detect limit faults.",
              ar: "افهم لماذا يُعد ضغط الذاكرة مكلفا، وكيف يطابق التقسيم المنطقي Segmentation حماية الكود والبيانات والمكدس، وحساب العنوان الفيزيائي من جدول المقاطع."
            },
            estimatedMinutes: 25,
            objectives: {
              en: ["Explain why Compaction needs dynamic relocation and burns memory bus bandwidth.", "Translate `<segNum, offset>` via a Segment Table (`Base, Limit`), trapping when `offset >= Limit`."],
              ar: ["بيان كلفة ضغط الذاكرة في التوقف والنسخ بالغيغابايتات.", "ترجمة `<رقم المقطع، الإزاحة>` عبر جدول المقاطع مع فحص التجاوز `offset >= Limit`."]
            },
            sections: [
              {
                id: "sec-os-mm-seg-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Compaction Overhead vs Logical Segmentation Tables", ar: "تكلفة ضغط الذاكرة مقابل جداول المقاطع المنطقية" },
                content: {
                  en: "Can Compaction cure External Fragmentation by shuffling all live jobs together? Technically only with execution-time relocation, yet in practice sliding 64 GB of active RAM pauses applications terribly and saturates memory buses!\n\n**Segmentation** models memory the way programmers view programs - separate logical segments (`0: Code/Text` Read+Exec, `1: Globals/Heap`, `2: Stack` growing downward). Each logical pointer is `<segment_number, offset>`. The **Segment Table** stores `[Base, Limit, Flags]` per segment:\n- First verify `offset < Limit` (note: strict `<`, so `segment = 0, base = 1400, limit = 500` with `offset = 520` traps immediately as a **Segmentation Fault**!).\n- Otherwise `Physical = Base + offset`. Bonus: sharing a read-only Code segment across processes takes just one shared entry in their Segment Tables!",
                  ar: "قد يخطر ببالك: لماذا لا نزحف جميع العمليات لتتلاصق ونجمع الفراغ (Compaction)؟ ذلك يشترط ربطا ديناميكيا وقت التنفيذ ويستهلك نطاقا ووقتا هائلا بتجميد البرامج لنسخ الغيغابايتات!\n\nلذا يفضل التقسيم المنطقي (**Segmentation**) تقسيم الذاكرة تماما كما يتصورها المبرمج: مقطع للشيفرة (قراءة/تنفيذ فقط، يسهل مشاركته بين العمليات!)، ومقطع للـ Heap، ومقطع للـ Stack.\nيُترجم العنوان `<رقم المقطع، الإزاحة>` عبر **جدول المقاطع** المحتوي على `[Base, Limit]`:\n- نفحص أولا: هل `offset < Limit`؟ (فلو كان الحد `500` والإزاحة `520` -> يطلق المعالج فخا فوريا `Segmentation Fault`!).\n- وإن صحت، يكون `العنوان الفيزيائي = Base + offset`."
                },
                questions: [
                  {
                    id: "q-os-seg-trap",
                    question: { en: "Segment 2 has `Base = 4000, Limit = 600`. What happens for logical `<2, 600>`?", ar: "المقطع 2 يملك `Base = 4000` و `Limit = 600`. ما نتيجة العنوان `<2, 600>`؟" },
                    options: [
                      { id: "a", text: { en: "Traps to OS (Segmentation Fault) because valid offsets are `0..599`", ar: "فخ لنظام التشغيل (Segmentation Fault) لأن الإزاحات الصالحة `0..599` فقط" } },
                      { id: "b", text: { en: "Reads physical RAM byte 4600 smoothly", ar: "يقرأ البايت 4600 في الذاكرة الفيزيائية بسلام" } }
                    ],
                    correctAnswerId: "a",
                    explanation: { en: "Size `Limit = 600` covers indices `0` through `Limit - 1 = 599`, so offset `600` strictly violates `offset < Limit`.", ar: "حجم المقطع 600 يغطي الفهارس من `0` إلى `599`، لذا فالإزاحة `600` خارجة عن الحدود." }
                  }
                ]
              },
              {
                id: "sec-os-mm-seg-pitfalls",
                type: "pitfalls",
                isRequired: true,
                title: { en: "Why Pure Segmentation Needed Paging Next", ar: "لماذا احتاجت أنظمة التشغيل إلى دمج Paging لاحقا؟" },
                pitfalls: [
                  { en: "Pure variable-sized Segments STILL suffer External Fragmentation between segment allocations in RAM - which Paging cures cleanly via fixed-size 4 KB frames!", ar: "المقاطع المتغيرة الأحجام لا تزال تعاني من التجزئة الخارجية بين القطع في RAM - ولذلك انتقلت الأنظمة لتقسيمها لصفحات ثابتة الحجم (Paging)!" }
                ]
              }
            ]
          }
        ]
      })
    ]
  }),

  "concept-os-file-systems": defineConcept({
    id: "concept-os-file-systems",
    title: {
      en: "File Systems, Inodes & Crash Journaling",
      ar: "أنظمة الملفات وبنية Inodes وسجل التصحيح"
    },
    description: {
      en: "Deep non-interactive visual mastery of VFS layers, hard vs symbolic links, contiguous/FAT/Unix Inode disk allocation, page cache fsync, and WAL journaling.",
      ar: "فهم عميق ومبسط لطبقات VFS والروابط الصلبة والرمزية وتخصيص الكتل في FAT وUnix Inodes وذاكرة الصفحات وسجل التصحيح WAL."
    },
    units: [
      defineUnit({
        id: "unit-os-file-systems",
        version: 1,
        isFreeTier: false,
        title: { en: "File Systems, Inodes & Crash Journaling", ar: "أنظمة الملفات وبنية Inodes وسجل التصحيح" },
        description: {
          en: "Understand file abstractions, directory graphs, hard/soft links, contiguous vs FAT vs Unix inode block pointers, free-space bitmaps, and crash recovery.",
          ar: "افهم بنية الملفات والأدلة والروابط الصلبة والرمزية وطرق التخصيص من FAT إلى Inodes وحفظ السلامة عند الانهيار عبر Journaling."
        },
        difficulty: "intermediate",
        estimatedMinutes: 80,
        tags: ["file-systems", "inodes", "fat", "journaling"],
        prerequisites: [requireUnit("unit-os-memory-management")],
        objectives: {
          en: [
            "Compare hard links vs symbolic links and tree/DAG directory lookup paths.",
            "Analyze contiguous, linked/FAT, and indexed inode direct/indirect block pointers.",
            "Explain free-space management, page caches, and write-ahead metadata journaling."
          ],
          ar: [
            "التمييز بين الروابط الصلبة والرمزية وطرق تنظيم الأدلة.",
            "تحليل التخصيص المتجاور وFAT وبنية المؤشرات المباشرة وغير المباشرة في Inode.",
            "شرح خرائط المساحة الحرة والذاكرة المخبئية للأقراص وJournaling."
          ]
        },
        interactiveModuleIds: [],
        externalReferences: [
          { title: "GeeksforGeeks: File Systems in OS", url: "https://www.geeksforgeeks.org/file-systems-in-operating-system/", type: "article", source: "GeeksforGeeks" },
          { title: "OSTEP: Persistence & File Systems", url: "https://pages.cs.wisc.edu/~remzi/OSTEP/", type: "documentation", source: "UW-Madison OSTEP" },
          { title: "Linux VFS & Filesystems", url: "https://docs.kernel.org/", type: "documentation", source: "Linux Kernel" }
        ],
        sessions: [
          {
            id: "sess-os-fs-files-dirs",
            title: { en: "File Descriptors, Directories & Hard vs Symbolic Links", ar: "واصفات الملفات والأدلة والروابط الصلبة والرمزية" },
            description: {
              en: "See why `fopen()` works identically on ext4/NTFS/USB via VFS, how Open File Tables isolate offsets, and what happens when deleting targets behind hard vs soft links.",
              ar: "تعرّف على طبقة VFS، وجدول الملفات المفتوحة، وما يحدث تماما عند حذف الملف الأصلي خلف رابط صلب مقابل رابط رمزي."
            },
            estimatedMinutes: 25,
            objectives: {
              en: ["Explain how VFS abstracts ext4/FAT32/NFS behind uniform open/read/write calls.", "Predict hard link survival vs dangling symlink failure after `unlink(original)`."],
              ar: ["توضيح دور طبقة VFS في توحيد التعامل مع أنظمة الأقراص المختلفة.", "التنبؤ بمصير الرابط الصلب مقابل الرمزي عند حذف اسم الملف الأصلي."]
            },
            sections: [
              {
                id: "sec-os-fs-vfs-theory",
                type: "theory",
                isRequired: true,
                title: { en: "VFS Abstraction, Open File Descriptors & Hard vs Symbolic Links", ar: "طبقة VFS، واصفات الملفات، والروابط الصلبة والرمزية" },
                content: {
                  en: "Why does the exact same `cat report.txt` work on your ext4 SSD, FAT32 USB stick, and network NFS drive? Because the **Virtual File System (VFS)** exposes universal objects (`superblock`, `inode`, `dentry`, `file`) implemented by each driver underneath!\n\nWhen two independent `open()` calls read the same file, the Kernel keeps an **Open-File Table** storing each handle's separate `read/write offset` & access flags (while `fork()`/`dup()` deliberately share one open entry!).\n\n**Hard Link vs Symbolic (Soft) Link**:\nSuppose `A` points to `Inode 402` (`link_count = 1`).\n- `ln A B` (**Hard Link**): Creates directory entry `B -> Inode 402` (`link_count` rises to `2`!). Both names are equal co-owners!\n- `ln -s A C` (**Symbolic Link**): Creates a tiny separate `Inode 915` containing purely the path string `'A'`!\nNow run `rm A` (`unlink('A')`):\n- `link_count` on `402` drops `2 -> 1`, so data stays 100% safe and **`B` opens cleanly!**\n- **`C` turns into a broken/dangling symlink** because the pathname `'A'` it pointed to no longer resolves!",
                  ar: "كيف يفتح أمر `open()` ملفا من قرص داخلي ext4 أو فلاشة FAT32 أو شبكة NFS بالكود نفسه؟ بفضل طبقة **نظام الملفات الافتراضي VFS** التي توحّد الواجهة (`superblock`, `inode`, `dentry`, `file`) فوق التعريفات المختلفة!\n\nعند استدعاء `open()` مرتين مستقلتين، ينشئ النظام مدخلين في جدول الملفات المفتوحة ليتتبع كل قارئ مؤشر موضعه المستقل (بينما تتشاركه العمليات المنسوخة بـ `fork()`).\n\n**الفرق الذهبي بين الرابط الصلب والرمزي**:\nلنفترض أن الملف `A` يشير إلى `Inode 402` (عداد الروابط = 1).\n- **الرابط الصلب (`B`)**: مدخل جديد يشير مباشرة إلى **نفس `Inode 402`**! يرتفع العداد إلى `2` ولا يوجد أصل وتابع.\n- **الرابط الرمزي (`C` Symlink)**: ملف صغير له `Inode` مستقل لا يحمل سوى **النص `'A'`** (كالاختصار Shortcut على سطح المكتب).\nلو حذفت `A`: ينقص عداد `402` من `2` إلى `1` فتظل البيانات حية ويُقرأ **`B` بلا مشكلة**، بينما يصبح **`C` رابطا مكسورا (Dangling)** لأن المسار `'A'` اختفى!"
                }
              },
              {
                id: "sec-os-fs-link-example",
                type: "example",
                isRequired: true,
                title: { en: "ASCII Link Diagram & Inode Reference Counting", ar: "مخطط توضيحي لعلاقة الأسماء بالـ Inode" },
                examples: [
                  {
                    title: { en: "Directory Entries vs Inode Lifetime", ar: "متى تتحرر كتل القرص فعليا؟" },
                    description: {
                      en: "Dir: ['A'->#402, 'B'->#402, 'C'->#915(\"/dir/A\")]. Even after `rm A`, #402 keeps `links=1` and disk blocks remain intact until BOTH `rm B` reduces `links=0` AND all open File Descriptors close!",
                      ar: "لا تتحرر مساحة القرص في أنظمة يونكس بمجرد حذف الاسم فقط؛ بل فقط عندما يصل عداد الروابط `links == 0` **وبعد** إغلاق آخر برنامج فاتح للملف أيضا!"
                    }
                  }
                ]
              }
            ]
          },
          {
            id: "sess-os-fs-allocation-inodes",
            title: { en: "Contiguous, FAT Linked & Unix Inode Disk Allocation", ar: "تخصيص الكتل: المتجاور وFAT وبنية Inodes" },
            description: {
              en: "Calculate Unix Inode max file sizes via Direct + Single/Double/Triple Indirect pointers, and contrast FAT RAM caching against linked-list block seeks.",
              ar: "احسب أقصى حجم ملف في بنية Unix Inode عبر المؤشرات المباشرة وغير المباشرة، وقارن جدول FAT بالتخصيص المتجاور والمتسلسل."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Trace why Inodes support fast O(1) random `lseek` unlike plain linked blocks.", "Compute direct + indirect + double-indirect capacity for given block & pointer sizes."],
              ar: ["بيان تفوق فهرسة Inode في الوصول العشوائي السريع مقارنة بسلسلة الكتل.", "حساب أقصى حجم ملف نظري باستخدام المؤشرات المباشرة وغير المباشرة."]
            },
            sections: [
              {
                id: "sec-os-fs-alloc-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Contiguous, FAT, Linked Lists, Inodes & Extents", ar: "المتجاور، القوائم المرتبطة، جدول FAT، وعقدة Inode والـ Extents" },
                content: {
                  en: "How does a filesystem know *which* disk blocks belong to `movie.mp4`?\n1. **Contiguous (`<start, len>`)**: Blazing sequential reads, YET appending forces moving the entire file and creates awful disk fragmentation! (**Extents** in modern ext4/NTFS fix this using a compact list of `<startBlock, extentLen>` runs!).\n2. **Linked Allocation**: Every disk sector hides a pointer to the next block -> `0` external fragmentation, YET jumping to block 500 requires **500 slow sequential disk reads**!\n3. **FAT (File Allocation Table)**: Moves all those next-block pointers out of data blocks into ONE centralized table cached in RAM so random walks take nanoseconds in RAM instead of disk seeks!\n4. **Unix Inode (Indexed)**: Every file has a fixed metadata node holding 12 **Direct Pointers** (instant 1-hop read for small files!), plus **Single Indirect** (pointer to a block of pointers), **Double Indirect**, and **Triple Indirect**! Random `lseek` reaches any offset cleanly in `O(1)` hops (max 3 pointer reads!).",
                  ar: "كيف يعرف نظام التشغيل أين تقع كتل ملفك على القرص؟\n1. **المتجاور (`<البداية، الطول>`)**: أسرع قراءة تسلسلية، لكن توسيع الملف يجبر نقله ويعاني تجزئة القرص! (تعالجها أنظمة حديثة مثل ext4 عبر **Extents**: وصف كل قطعة متجاورة بـ `<بداية، طول>` بدلا من تخزين مليون رقم!).\n2. **المرتبط (Linked)**: كل كتلة تخزن عنوان الكتلة التالية؛ لا تجزئة، لكن الوصول للكتلة 500 يضطرك لـ **500 قراءة قرص متتالية**!\n3. **جدول FAT**: سحب كل المؤشرات ووضعها في جدول مركزي واحد سهل التخزين في RAM، فتجري القفزات بسرعة الذاكرة ثم يُقرأ القطاع مرة واحدة.\n4. **عقدة Inode (المفهرسة في Unix/Linux)**: تضم 12 مؤشرا مباشرا لسرعة الملفات الصغيرة، تليها مؤشرات غير مباشرة (أحادي وثنائي وثلاثي) تتيح القفز العشوائي لمليارات البايتات خلال 3 خطوات فهرسة فقط!"
                }
              },
              {
                id: "sec-os-fs-inode-calc",
                type: "example",
                isRequired: true,
                title: { en: "Worked Inode Size Calculation (4 KB Blocks, 4 B Pointers)", ar: "حساب أقصى سعة للملف عبر مؤشرات Inode" },
                examples: [
                  {
                    title: { en: "12 Direct + Single + Double Indirect Math", ar: "حساب المؤشرات المباشرة + غير المباشرة الأحادية والثنائية" },
                    description: {
                      en: "With `4 KB` blocks and `4 B` addresses, 1 indirect block holds `4096 / 4 = 1,024` block pointers! So: 12 Direct = 48 KB; Single Indirect = 1024 * 4 KB = 4 MB; Double Indirect = `1024 * 1024 * 4 KB = 4 GB`! Adding Triple Indirect reaches `4 TB` from tiny fixed inodes!",
                      ar: "إذا كان حجم الكتلة `4 KB` والمؤشر `4 B`، تتسع كتلة الفهرسة الواحدة لـ `4096 / 4 = 1024` مؤشر! وبذلك: 12 مباشر = 48 KB، غير مباشر أحادي = 4 MB، غير مباشر ثنائي = `1024 * 1024 * 4 KB = 4 GB`!"
                    }
                  }
                ]
              }
            ]
          },
          {
            id: "sess-os-fs-freespace-journaling",
            title: { en: "Free Space Bitmaps, Buffer Cache & Crash Journaling", ar: "إدارة المساحة الحرة والذاكرة المخبئية وJournaling" },
            description: {
              en: "Manage billions of blocks cleanly with bitmaps, understand RAM Page Cache flushing (`fsync()`), and prevent half-updated corrupt directories using Write-Ahead Journaling.",
              ar: "تنظيم الكتل الحرة بخرائط البتات Bitmaps، وفهم كتابة الكاش المؤجل واستدعاء `fsync()`، وحماية بنية المجلدات عند انقطاع الكهرباء بسجل WAL."
            },
            estimatedMinutes: 25,
            objectives: {
              en: ["Calculate storage size of free-space bitmaps cleanly.", "Explain why OS page cache delays disk writes and how Write-Ahead Journaling eliminates hour-long `fsck` checks."],
              ar: ["حساب حجم خريطة البتات للقرص.", "فهم أثر كاش الصفحات Page Cache وضرورة `fsync()` ودور سجل Journaling في التعافي خلال ثوان."]
            },
            sections: [
              {
                id: "sec-os-fs-journal-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Bitmaps, Dirty Page Cache & Write-Ahead Crash Journaling", ar: "خرائط البتات، كاش الصفحات، وسجل التعافي Journaling" },
                content: {
                  en: "1. **Free-Space Bitmaps**: `1` bit per disk block (`0`=free, `1`=used). For `40 GB` with `4 KB` blocks (`10^7` blocks), bitmap takes just `~1.25 MB` (easily cached in RAM and hardware-scanned for contiguous runs via fast bitwise ops!).\n2. **Buffer / Page Cache Trap**: Calling `write()` copies bytes into Kernel RAM's Page Cache and returns fast so the OS can coalesce & flush later! On sudden power outage, buffered writes vanish unless databases invoke explicit **`fsync()`** to guarantee platter/NAND flush!\n3. **Crash Consistency & Journaling (WAL)**: Appending a file touches three scattered spots (data block, bitmap, inode). Power loss halfway leaves orphaned blocks or corrupt directories! A **Journaling Filesystem (ext4, NTFS)** appends a sequential intention note (`BEGIN -> updates -> COMMIT`) to its circular **Journal Log** FIRST; on reboot, committed logs replay cleanly in seconds, skipping hour-long full-disk `fsck` scans!",
                  ar: "1. **خرائط البتات (Bitmaps)**: بت واحد لكل كتلة قرص (`0` فارغ، `1` مستخدم): لقرص 40 GB بكتل 4 KB تأخذ الخريطة `~1.25 MB` فقط وتفحص بسرعة هائلة لإيجاد فراغات متصلة!\n2. **مطب كاش الصفحات (`write()` vs `fsync()`)**: عندما تستدعي `write()` تضع النواة البيانات في ذاكرة RAM المخبئية وتعود فورا لتجميع الكتابات لاحقا؛ لذا لو انقطع التيار تضيع بيانات غير مفرغة ما لم تطلب قواعد البيانات **`fsync()`** صراحة للكتابة الفيزيائية الحقيقية!\n3. **سلامة النظام عند الانهيار (Journaling)**: إنشاء ملف يعدل 3 مواضع متفرقة (كتلة البيانات، الخريطة، عقدة Inode). إن طفت الكهرباء بالمنتصف يختل التناسق! لذا يكتب النظام النية أولا في سجل كتابة مسبقة تسلسلي (Journal / WAL)؛ وعند الإقلاع يعيد تطبيق المعاملات المكتملة في ثوان فقط دون مسح القرص كله بـ `fsck`!"
                }
              },
              {
                id: "sec-os-fs-summary",
                type: "summary",
                isRequired: true,
                title: { en: "Persistence & Recovery Key Takeaways", ar: "الخلاصة الهندسية لأنظمة الملفات" },
                content: {
                  en: "Modern filesystems unite **VFS** uniformity, **Extents/Inodes** fast offsets, **Bitmaps** compact free tracking, **Page Cache** speed paired with `fsync()` durability boundaries, and **WAL Journaling** instant crash recovery.",
                  ar: "تجمع أنظمة الملفات الحديثة بين مرونة **VFS** وسرعة الوصول عبر **Inodes/Extents** وكفاءة خرائط البتات وكاش الصفحات المقرون بـ `fsync()` وأمان **Journaling** ضد انقطاع الكهرباء."
                }
              }
            ]
          }
        ]
      })
    ]
  }),

  "concept-os-io-management": defineConcept({
    id: "concept-os-io-management",
    title: {
      en: "I/O Subsystems, DMA & Disk Scheduling",
      ar: "إدارة الإدخال والإخراج وDMA وجدولة الأقراص"
    },
    description: {
      en: "Hardware device registers, polling vs interrupts vs DMA cycle-stealing, Memory-Mapped I/O, kernel spooling/buffering, and disk scheduling on HDDs vs SSDs.",
      ar: "سجلات متحكمات الأجهزة، الاستطلاع مقابل المقاطعات مقابل DMA، عنونة الإدخال بالذاكرة، المخازن المزدوجة، وجدولة الأقراص الدوارة مقابل SSD."
    },
    units: [
      defineUnit({
        id: "unit-os-io-management",
        version: 1,
        isFreeTier: false,
        title: { en: "I/O Subsystems, DMA & Disk Scheduling", ar: "إدارة الإدخال والإخراج وDMA وجدولة الأقراص" },
        description: {
          en: "Learn how hardware buses, device controllers, polling, interrupts, DMA transfers, device drivers, buffering, and SCAN/SSTF disk scheduling work.",
          ar: "افهم متحكمات الأجهزة والاستطلاع والمقاطعات والنقل المباشر DMA وبرامج التشغيل والذاكرة المؤقتة وخوارزميات جدولة الأقراص."
        },
        difficulty: "intermediate",
        estimatedMinutes: 65,
        tags: ["io", "dma", "interrupts", "disk-scheduling"],
        prerequisites: [requireUnit("unit-os-intro-architecture")],
        objectives: {
          en: [
            "Compare programmed polling I/O, interrupt-driven I/O, and Direct Memory Access (DMA).",
            "Explain device driver layering, kernel buffering, caching, and spooling.",
            "Calculate seek distances under FCFS, SSTF, SCAN, and C-SCAN disk algorithms."
          ],
          ar: [
            "المقارنة بين الاستطلاع المبرمج والمقاطعات والوصول المباشر للذاكرة DMA.",
            "شرح طبقات برامج التشغيل والمخازن المؤقتة Buffering وSpooling.",
            "حساب حركة ذراع القرص عبر خوارزميات FCFS وSSTF وSCAN وC-SCAN."
          ]
        },
        interactiveModuleIds: ["cpu-cycle-visualizer"],
        externalReferences: [
          { title: "OSTEP: I/O Devices & Controllers", url: "https://pages.cs.wisc.edu/~remzi/OSTEP/file-devices.pdf", type: "documentation", source: "UW-Madison OSTEP" },
          { title: "GeeksforGeeks: I/O Interface, Interrupt & DMA", url: "https://www.geeksforgeeks.org/io-interface-interrupt-dma-mode/", type: "article", source: "GeeksforGeeks" },
          { title: "Linux Device Drivers Architecture", url: "https://docs.kernel.org/", type: "documentation", source: "Linux Kernel" }
        ],
        sessions: [
          {
            id: "sess-os-io-polling-interrupts-dma",
            title: { en: "Controllers, Polling vs Interrupts & DMA Engine", ar: "متحكمات الأجهزة والمقاطعات مقابل DMA" },
            description: {
              en: "Contrast Polling spin-loops, Interrupt-Driven I/O (with Coalescing/NAPI on high-speed NICs), Memory-Mapped I/O, and Direct Memory Access (DMA).",
              ar: "قارن بين الاستطلاع المتكرر Polling والمقاطعات وتجميعها (NAPI) وعنونة MMIO والنقل المباشر DMA."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Pick Polling (microsecond ultra-fast NVMe) vs Interrupts vs DMA (megabyte bulk transfer).", "Explain DMA bus cycle-stealing and Memory-Mapped I/O hardware registers."],
              ar: ["تحديد متى يفوز الاستطلاع السريع (NVMe) مقابل المقاطعات ونقل DMA للكتل الضخمة.", "فهم سرقة دورات الناقل في DMA وعنونة MMIO."]
            },
            sections: [
              {
                id: "sec-os-io-dma-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Device Controllers, MMIO, Polling vs Interrupts vs DMA", ar: "المتحكمات، MMIO، والمقارنة بين Polling وInterrupts وDMA" },
                content: {
                  en: "Hardware devices (SSD, GPU, NIC) expose three registers inside a **Device Controller**: `Status` (busy/ready/error), `Command` (start read/write), and `Data-In / Data-Out`. Under **Memory-Mapped I/O (MMIO)**, these registers map directly to physical RAM addresses protected by Kernel page tables!\n\nThree Transfer Modes:\n1. **Polling (PIO)**: CPU loops inspecting `Status` continuously. Wastes millions of cycles on slow disks/keyboards, **YET beats interrupts on microsecond NVMe devices** avoiding expensive context-switch interrupt latency! (High-speed 40Gbps NICs similarly use **Interrupt Coalescing / NAPI** to batch dozens of packets per interrupt).\n2. **Interrupt-Driven I/O**: CPU sleeps other processes until controller raises a hardware IRQ per byte/word -> still wastes CPU copying large 10 MB files byte-by-byte!\n3. **DMA (Direct Memory Access)**: CPU writes `<src, destRAM, byteCount>` once -> **DMA Controller** moves ALL megabytes straight to RAM (via brief *cycle-stealing* arbitration pauses on memory bus while CPU keeps running from Cache!) and raises just **ONE IRQ at finish!**",
                  ar: "يتواصل النظام مع الأجهزة عبر 3 سجلات في متحكم الجهاز: الحالة `Status`، والأمر `Command`، والبيانات `Data` (وتُربط غالبا بنطاق عناوين فيزيائية عبر **Memory-Mapped I/O** تحت حماية جداول الصفحات!).\n\nطرق نقل البيانات الثلاث:\n1. **الاستطلاع (Polling)**: يدور المعالج سائلا 'هل انتهيت؟'. يهدر طاقة هائلة على الأجهزة البطيئة، **لكنه يتفوق مع أجهزة الميكروثانية السريعة مثل NVMe** لتجنب كلفة تبديل سياق المقاطعة (ومثله **NAPI / Interrupt Coalescing** لدمج عشرات حزم الشبكة في مقاطعة واحدة!).\n2. **المقاطعات (Interrupts)**: ينام المعالج ويعود عند الإشعار؛ لكنه لا يزال منهكا إن قاطع كل بايت لنقل 10 MB!\n3. **الوصول المباشر للذاكرة (DMA)**: يضبط المعالج العنوان والطول مرة واحدة وينصرف لعمله؛ ويتولى متحكم DMA نقل كامل الكتلة للـ RAM (مستعيرا دورة ناقل سريعة أحيانا **Cycle Stealing** دون تعطيل عمل المعالج من الكاش!) ثم يطلق **مقاطعة واحدة عند الانتهاء فقط!**"
                }
              },
              {
                id: "sec-os-io-dma-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "cpu-cycle-visualizer",
                title: { en: "CPU Interrupts & Bus Handshake Context", ar: "دورة المعالج وعلاقتها بالمقاطعات والنقل" },
                content: {
                  en: "Inspect how CPU instruction loops yield to hardware interrupts cleanly inside the CPU cycle simulator.",
                  ar: "تتبع كيف تقطع المقاطعة تدفق التعليمات في المعالج داخل المحاكي."
                }
              }
            ]
          },
          {
            id: "sess-os-io-drivers-disk-sched",
            title: { en: "Drivers, Buffering/Spooling & Disk Scheduling", ar: "برامج التشغيل والتخزين المؤقت وجدولة الأقراص" },
            description: {
              en: "Contrast block vs character devices, double buffering & print spooling, HDD Seek + Rotational latency, and FCFS/SSTF/SCAN/C-SCAN/C-LOOK vs why SSDs skip seek ordering.",
              ar: "ميّز بين أجهزة الكتل والمحارف، والمخازن المزدوجة وSpooling، وحسبان حركة ذراع القرص في SSTF وSCAN وC-LOOK ولماذا لا تحتاجها أقراص SSD."
            },
            estimatedMinutes: 35,
            objectives: {
              en: ["Distinguish Block (`lseek` addressable) vs Character (byte-stream) devices & Non-blocking vs Async I/O.", "Calculate HDD head seek totals under FCFS, SSTF, SCAN, C-SCAN & C-LOOK, and explain why NVMe SSDs use NOOP."],
              ar: ["التمييز بين أجهزة الكتل والمحارف، والإدخال غير الحاجز مقابل غير المتزامن.", "حساب مسافة حركة ذراع القرص بدقة ولماذا لا تفيد خوارزميات المسح الميكانيكي في SSD."]
            },
            sections: [
              {
                id: "sec-os-io-disk-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Block/Char Devices, Double Buffering, Spooling & Disk Scheduling", ar: "أجهزة الكتل والمحارف، Spooling، وجدولة الأقراص الدوارة مقابل SSD" },
                content: {
                  en: "**Block Devices** transfer fixed addressable blocks supporting random `lseek()` (NVMe/SATA disks); **Character Devices** deliver sequential streams (keyboards, serial mice). **Spooling** queues full jobs (like print files) on disk so apps move on without interleaving pages on one shared printer. **Double Buffering** lets DMA fill Buffer B concurrently while CPU parses Buffer A without stalls!\n\nOn spinning HDDs, **Seek Time** (arm moving across cylinders) + **Rotational Latency** dominate ms delays. Disk Schedulers cut total head travel:\n- **FCFS**: Fair order, poor zigzag seek distance.\n- **SSTF (Shortest Seek Time First)**: Always pick nearest cylinder -> cuts travel (e.g. head at 50 with queue `[98, 183, 37, 14]`: visits `37` dist `13`, then `14` dist `23`), yet risks **starving** edge tracks!\n- **SCAN (Elevator)**: Sweeps up to edge track `199` then reverses down -> zero starvation.\n- **C-SCAN / C-LOOK**: Sweeps ONLY in one direction (`C-LOOK` reverses right at the furthest actual request instead of rolling pointlessly to empty `0/199` edges!) giving uniform wait fairness across every track!\n- **Why SSDs Ignore Disk Schedulers**: Flash chips have zero moving arms and parallel channels, so CPU seek-reordering overhead hurts throughput instead of helping!",
                  ar: "**أجهزة الكتل** تنقل قطعا عشوائية الوصول (`lseek`)؛ و**أجهزة المحارف** تبث سيل بايتات متسلسل (لوحة المفاتيح). يجمع **Spooling** المهام الكاملة في طابور قرص (كالطباعة) كي لا تتداخل صفحات المستخدمين. بينما يملأ **التخزين المزدوج Double Buffering** مخزنا عبر DMA أثناء معالجة المعالج للآخر!\n\nفي الأقراص الدوارة HDD يسيطر **زمن البحث Seek Time** وزمن الدوران؛ فتعمل خوارزميات الجدولة لتقليص حركة الذراع:\n- **FCFS**: بالترتيب، تتحرك ذهابا وإيابا بكثرة.\n- **SSTF**: الأقرب للرأس الحالي (رأس عند `50` والطابور `[98, 183, 37, 14]`: يزور `37` أولا بمسافة `13` ثم `14`!)، سريعة لكنها قد **تجوع** الأطراف البعيدة.\n- **SCAN (المصعد)**: يمسح باتجاه واحد حتى الحافة ثم يعود، مانعا التجويع.\n- **C-SCAN / C-LOOK**: يمسح باتجاه واحد فقط لعدالة موحدة (`C-LOOK` تتوقف عند أبعد طلب حقيقي لا عند الحافة الفارغة `199` أو `0`).\n- **ملاحظة SSD/NVMe**: خالية من الذراع الميكانيكي وتعمل بقنوات متوازية؛ لذا فإن فرز الطلبات جغرافيا عبء بلا فائدة!"
                }
              },
              {
                id: "sec-os-io-pitfalls",
                type: "pitfalls",
                isRequired: true,
                title: { en: "Non-Blocking vs Asynchronous I/O Nuance", ar: "الفرق الدقيق بين Non-Blocking و Asynchronous I/O" },
                pitfalls: [
                  { en: "Non-blocking `read()` returns immediately with `EAGAIN` if unready (app must still poll/select/epoll and perform the copy later), whereas true Async I/O completes the ENTIRE DMA copy into user buffer in background and notifies upon finished delivery!", ar: "الدالة غير الحاجزة (Non-Blocking) تعود فورا برمز خطأ إذا لم تجهز البيانات (ويستدعي البرنامج النقل لاحقا)، أما غير المتزامن الحقيقي (Async) فتكمل النواة نقل البيانات كاملا لمخزنك وتبلغك عند الجاهزية التامة." }
                ]
              }
            ]
          }
        ]
      })
    ]
  }),

  "concept-os-protection-security": defineConcept({
    id: "concept-os-protection-security",
    title: {
      en: "OS Protection, Access Control & System Security",
      ar: "الحماية والصلاحيات وأمن نظام التشغيل"
    },
    description: {
      en: "Protection vs Security, Principle of Least Privilege, Access Control Matrix (ACLs vs Capabilities), TOCTOU/setuid hazards, seccomp, ASLR & NX hardening.",
      ar: "الفرق بين الحماية الداخلية والأمن الخارجي، مبدأ أقل صلاحية، قوائم ACL مقابل Capabilities، ثغرات setuid وTOCTOU، وعزل النواة وNX/ASLR."
    },
    units: [
      defineUnit({
        id: "unit-os-protection-security",
        version: 1,
        isFreeTier: false,
        title: { en: "OS Protection, Access Control & System Security", ar: "الحماية والصلاحيات وأمن نظام التشغيل" },
        description: {
          en: "Study security domains, Principle of Least Privilege, Access Control Matrix, ACLs vs Capabilities, setuid risks, and kernel sandboxing.",
          ar: "ادرس نطاقات الحماية ومبدأ أقل صلاحية ومصفوفة الوصول وقوائم ACL مقابل القدرات Capabilities وعزل النواة."
        },
        difficulty: "intermediate",
        estimatedMinutes: 65,
        tags: ["protection", "security", "acl", "capabilities"],
        prerequisites: [requireUnit("unit-os-file-systems")],
        objectives: {
          en: [
            "Apply Principle of Least Privilege and hardware protection rings.",
            "Model subjects, objects, and rights via Access Matrix, ACLs, and Capability Lists.",
            "Understand authentication tokens, sandboxing, namespaces/seccomp, and privilege escalation risks."
          ],
          ar: [
            "تطبيق مبدأ أقل صلاحية وحلقات الحماية العتادية.",
            "تمثيل الأذونات عبر مصفوفة الوصول وقوائم ACL وقوائم القدرات.",
            "فهم مخاطر تصعيد الصلاحيات وعزل العمليات Sandboxing."
          ]
        },
        interactiveModuleIds: ["cpu-cycle-visualizer"],
        externalReferences: [
          { title: "OSTEP: Introduction to OS Security", url: "https://pages.cs.wisc.edu/~remzi/OSTEP/security-intro.pdf", type: "documentation", source: "UW-Madison OSTEP" },
          { title: "GeeksforGeeks: Access Matrix in OS", url: "https://www.geeksforgeeks.org/access-matrix-in-operating-system/", type: "article", source: "GeeksforGeeks" },
          { title: "Linux Security Modules Docs", url: "https://docs.kernel.org/", type: "documentation", source: "Linux Kernel" }
        ],
        sessions: [
          {
            id: "sess-os-sec-domains-rings",
            title: { en: "Least Privilege, Protection Domains & Hardware Rings", ar: "مبدأ أقل صلاحية ونطاقات الحماية وحلقات المعالج" },
            description: {
              en: "Contrast Protection vs Security, enforce Least Privilege across services and `/usr/bin/passwd`, eliminate TOCTOU symlink races, and defeat buffer overflows with ASLR & NX.",
              ar: "افصل بين الحماية والأمن، وطبّق أقل صلاحية وأذونات `/tmp` اللزجة Sticky Bit، وامنع سباقات TOCTOU وهجمات المكدس via ASLR و NX."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Enforce Principle of Least Privilege (non-root service users + minimal setuid helpers).", "Explain TOCTOU races (`access()` -> `open()`), Covert Timing Channels, ASLR, and NX bit defenses."],
              ar: ["تطبيق مبدأ أقل صلاحية (التشغيل غير الجذري وتقييد setuid).", "شرح سباق TOCTOU وقنوات التسريب الجانبية ودفاعات ASLR و NX."]
            },
            sections: [
              {
                id: "sec-os-sec-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Protection vs Security, Least Privilege, TOCTOU & Memory Hardening", ar: "الحماية مقابل الأمن، أقل صلاحية، سباق TOCTOU، وتحصين الذاكرة" },
                content: {
                  en: "**Protection** regulates internal OS mechanisms verifying process permissions to files/RAM; **Security** defends the entire system against external attackers, malware, and credential spoofing.\n\n- **Principle of Least Privilege**: Never run web APIs as `root`! Give every daemon a dedicated **Domain** (`{(object, rights)}` pairs) holding ONLY the minimum files/sockets required so compromises stay contained!\n- **Controlled Rights (`setuid` + Sticky Bit)**: Changing passwords (`passwd`) uses `setuid` temporarily so users update ONLY their own validated shadow record cleanly (instead of making `/etc/shadow` world-writable!). And `/tmp`'s **Sticky Bit (`1777`)** lets all users create files while restricting delete/rename solely to file/dir owner or root.\n- **TOCTOU Race**: Calling `if (access(path) == OK) fd = open(path)` leaves a gap where attackers swap `path` with a symlink to `/etc/passwd`! (Fix: `openat` + check the opened FD directly).\n- **Hardware Hardening**: **ASLR** scrambles stack/heap/lib base addresses on every boot/exec; **NX (No-Execute)** forbids executing injected shellcode bytes sitting on Stack/Heap data pages!",
                  ar: "**الحماية (Protection)** تضبط الآليات الداخلية لتحكم وصول العمليات للموارد؛ بينما **الأمن (Security)** يحمي النظام كله من المهاجمين الخارجيين وانتحال الهوية.\n\n- **مبدأ أقل صلاحية (Least Privilege)**: شغّل الخدمات بحساب غير جذري مقيد النطاق (`Domain`: أزواج الكائن والصلاحيات) لتضييق أثر الاختراق.\n- **الأذونات المضبوطة**: أداة `passwd` تحمل `setuid` كي يعدّل المستخدم كلمة مروره هو فقط عبر فحوصات البرنامج لا بفتح الملف للجميع؛ وبالمثل يمنع **Sticky Bit** على `/tmp` أي مستخدم من حذف ملفات غيره.\n- **سباق TOCTOU**: فحص المسار بـ `access()` ثم فتحه بـ `open()` يترك ثغرة زمنية قد يزرع فيها المهاجم رابطا رمزيا خبيثا بين السطرين!\n- **تحصين الذاكرة**: تبعثر **ASLR** عناوين المكدس والمكتبات عشوائيا عند كل تشغيل، وتمنع **NX** تنفيذ الشيفرات المحقونة داخل صفحات البيانات."
                }
              },
              {
                id: "sec-os-sec-pitfalls",
                type: "pitfalls",
                isRequired: true,
                title: { en: "Directory `r` vs `x` Trap & Kernel Pointer Spoofing", ar: "فخ أذونات المجلدات (`r` و `x`) وتزوير مؤشرات النواة" },
                pitfalls: [
                  { en: "On Linux directories, `r` lets you list filenames while `x` (traverse) lets you `cd` through & access known files inside! Also kernels MUST never blindly dereference user-space pointers via `read()` without validating boundaries!", ar: "في المجلدات: `r` لقراءة قائمة الأسماء فقط، بينما `x` (الاجتياز) يسمح بالعبور لفتح الملفات المعروف اسمها! ولا يجوز للنواة استخدام مؤشر قادم من المستخدم دون التحقق من ألا يشير لذاكرة النواة نفسها!" }
                ]
              }
            ]
          },
          {
            id: "sess-os-sec-acl-capabilities",
            title: { en: "Access Matrix, ACLs, Capabilities & Sandboxing", ar: "مصفوفة الوصول وقوائم ACL والقدرات وعزل العمليات" },
            description: {
              en: "Slice the Access Matrix into object ACLs vs domain Capability tokens, cure Confused Deputy bugs with capabilities, and isolate containers using Linux namespaces & seccomp.",
              ar: "مصفوفة الوصول (أعمدة ACL مقابل صفوف Capabilities)، وعلاج ثغرة النائب المرتبك Confused Deputy، وعزل الحاويات بـ Namespaces و cgroups و seccomp."
            },
            estimatedMinutes: 35,
            objectives: {
              en: ["Compare Access Control Lists (easy single-file revocation) vs Capabilities (cure Confused Deputy).", "Combine Linux Namespaces, cgroups, and seccomp BPF filters to build defense-in-depth sandboxes."],
              ar: ["الموازنة بين قوائم ACL (سهولة إلغاء الإذن) والقدرات Capabilities (منع إساءة استخدام الصلاحية).", "شرح تكامل Namespaces و cgroups و seccomp في عزل الحاويات."]
            },
            sections: [
              {
                id: "sec-os-acl-cap-theory",
                type: "theory",
                isRequired: true,
                title: { en: "ACLs vs Capabilities & Linux Container Sandboxing", ar: "مقارنة ACL و Capabilities وتقنيات عزل الحاويات" },
                content: {
                  en: "Imagine an **Access Control Matrix** `[Domains x Objects]`: too sparse to store whole!\n- **ACL (Column Slice)**: Stored on *each Object* listing allowed users (e.g., `rwxr-xr--`). Strength: **Instant Revocation** (remove Bob in 1 line!).\n- **Capabilities (Row Slice)**: Unforgeable object-plus-rights tokens held by *each Domain* (like a ticket stub). Strength: solves the **Confused Deputy** flaw! Instead of abusing a server's broad ambient permissions on `file='/etc/shadow'`, the server acts ONLY with the explicit capability handed by the caller!\n\n**Modern OS Sandboxing Trio**:\n- **Namespaces**: Isolate *what* you see (own PID 1 tree, private network stack, filesystem mounts).\n- **cgroups**: Cap *how much* you consume (max 2 CPUs, 1 GB RAM).\n- **seccomp**: Shrinks Kernel attack surface by whitelisting strictly needed `syscalls` and trapping `mount` or `ptrace`!",
                  ar: "مصفوفة الوصول `[النطاقات × الموارد]` ضخمة ومتناثرة، لذا نُشققها بطريقتين:\n- **قوائم ACL (الأعمدة)**: محفوظة عند **كل ملف** لتسرد المسموح لهم. قوتها: سهولة الإلغاء الفوري لشخص واحد في مكان واحد!\n- **القدرات Capabilities (الصفوف)**: بطاقات تفويض غير قابلة للتزوير يحملها **المستخدم/العملية** لكل مورد. قوتها: تقضي على ثغرة **النائب المرتبك (Confused Deputy)** لأن الخدمة تنفذ العمل فقط بمقبض الصلاحية المحدد المسلّم لها لا بصلاحياتها الواسعة!\n\n**ثلاثي العزل في الحاويات**:\n- **Namespaces**: يعزل الرؤية (عمليات، شبكة، ملفات مستقلة لكل حاوية).\n- **cgroups**: يقيد الاستهلاك (حصص المعالج والذاكرة).\n- **seccomp**: يقلص سطح هجوم النواة بحظر استدعاءات النظام الخطيرة كـ `mount` و `ptrace`."
                },
                questions: [
                  {
                    id: "q-os-sec-cap-revoke",
                    question: { en: "Why is revoking one user's access usually simpler in pure ACL systems than in pure distributed Capabilities?", ar: "لماذا يكون إلغاء صلاحية مستخدم أبسط عادة في أنظمة ACL منها في Capabilities؟" },
                    options: [
                      { id: "a", text: { en: "ACL lists sit centrally at the object (edit 1 entry), whereas capability tokens may have been copied across domains", ar: "لأن ACL محفوظة مركزيا عند المورد (تعديل موضع واحد) بينما قد نُسخت بطاقات Capabilities لعدة جهات" } },
                      { id: "b", text: { en: "Capabilities live in BIOS chips requiring hardware replacement per revoke", ar: "لأن القدرات مخزنة في شرائح BIOS غير القابلة للتعديل" } }
                    ],
                    correctAnswerId: "a",
                    explanation: { en: "Centralized per-object ACL entries can be removed in one atomic lookup without hunting duplicated capability handles.", ar: "في ACL يكفي حذف اسم المستخدم من قائمة الملف نفسه دون تتبع نسخ البطاقات الموزعة." }
                  }
                ]
              },
              {
                id: "sec-os-sec-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "cpu-cycle-visualizer",
                title: { en: "Hardware Mode Transitions in Security Calls", ar: "الانتقال بين حلقات الحماية عند النداءات الأمنية" },
                content: {
                  en: "Review hardware instruction cycles reinforcing user/kernel separation on the CPU visualizer.",
                  ar: "راجع آلية عمل المعالج وحماية المسار عند تنفيذ التعليمات داخل النواة."
                }
              }
            ]
          }
        ]
      })
    ]
  }),

  "concept-net-datalink": defineConcept({
    id: "concept-net-datalink",
    title: { en: "Data Link Layer, Ethernet, ARP & Switching", ar: "طبقة ربط البيانات وEthernet وARP والمبدلات" },
    description: {
      en: "Frames, Byte Stuffing, CRC error checks, 48-bit MAC addresses, Switch self-learning tables, ARP IP->MAC resolution, Broadcast Storms & VLAN isolation.",
      ar: "الإطارات وحشو البايتات، كشف الأخطاء CRC، عنونة MAC، جداول التعلم في المبدل Switch، بروتوكول ARP، وشبكات VLAN."
    },
    units: [
      defineUnit({
        id: "unit-net-datalink-switching",
        version: 1,
        isFreeTier: false,
        title: { en: "Data Link Layer, Ethernet, ARP & Switching", ar: "طبقة ربط البيانات وEthernet وARP والمبدلات" },
        description: {
          en: "Learn Layer-2 framing, CRC error detection, 48-bit MAC addresses, CSMA/CD vs full-duplex switches, self-learning CAM tables, ARP, and VLAN isolation.",
          ar: "تعلّم الإطارات في الطبقة الثانية وكشف الأخطاء CRC وعناوين MAC وعمل المبدلات Switches وبروتوكول ARP وشبكات VLAN."
        },
        difficulty: "intermediate",
        estimatedMinutes: 70,
        tags: ["datalink", "ethernet", "mac", "arp", "vlan"],
        prerequisites: [requireUnit("unit-networking-protocols")],
        objectives: {
          en: [
            "Explain framing, checksum/CRC detection vs correction, and MAC hardware addresses.",
            "Trace Layer-2 switch learning tables, flooding, and collision vs broadcast domains.",
            "Walk through ARP IP-to-MAC resolution and 802.1Q VLAN tagging."
          ],
          ar: [
            "شرح تقسيم الإطارات واكتشاف الأخطاء بـ CRC وعناوين MAC.",
            "تتبع جداول المبدل Switch والفرق بين نطاق التصادم ونطاق البث.",
            "فهم آلية ARP لربط IP بـ MAC وعزل الشبكات عبر VLAN."
          ]
        },
        interactiveModuleIds: ["network-packet-visualizer"],
        externalReferences: [
          { title: "GeeksforGeeks: Data Link Layer Responsibilities", url: "https://www.geeksforgeeks.org/data-link-layer/", type: "article", source: "GeeksforGeeks" },
          { title: "MDN: Web & Network Architecture Basics", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview", type: "documentation", source: "MDN" },
          { title: "roadmap.sh: Computer Networking Foundations", url: "https://roadmap.sh/backend", type: "roadmap", source: "roadmap.sh" }
        ],
        sessions: [
          {
            id: "sess-net-framing-crc-mac",
            title: { en: "Framing, CRC Error Checking & MAC Addressing", ar: "الإطارات وكشف الأخطاء CRC وعنونة MAC" },
            description: {
              en: "Delimit frames reliably with Byte Stuffing, sync PHY clocks with Ethernet preambles, validate integrity via CRC, and identify 48-bit MAC addresses.",
              ar: "تأطير البيانات وحشو البايتات Byte Stuffing، ومزامنة الساعة بالديباجة، وفحص الأخطاء بـ CRC وعناوين MAC ذات 48 بتا."
            },
            estimatedMinutes: 25,
            objectives: {
              en: ["Explain Byte Stuffing (`ESC`), Ethernet 8-byte Preamble clock sync, and 48-bit MAC addresses.", "Describe what Ethernet switches do on CRC failure: silent drop (TCP handles retries!)."],
              ar: ["فهم حشو البايتات (`ESC`) ووظيفة الديباجة وعنوان MAC (48 بت).", "تفسير تصرف المبدل عند خطأ CRC: إسقاط الإطار بصمت."]
            },
            sections: [
              {
                id: "sec-net-l2-theory",
                type: "theory",
                isRequired: true,
                title: { en: "From Raw Bits to Trusted Local Frames (Preamble, MAC, Stuffing, CRC)", ar: "من بتات السلك إلى إطارات الطبقة الثانية (الديباجة، MAC، CRC)" },
                content: {
                  en: "Layer 1 moves raw electromagnetic pulses; Layer 2 (**Data Link**) packages them into structured **Frames** for a single local hop:\n- **Ethernet Preamble (7B `10101010` + 1B `10101011`)**: Syncs receiver clock phase before bit 0 of Destination MAC begins!\n- **Byte Stuffing**: If binary PNG bytes happen to match delimiter byte `FLAG` (`0x7E`), the sender escapes payload `FLAG`/`ESC` bytes with an extra `ESC` prefix, stripped at reception.\n- **48-bit (6-byte) MAC Address**: Hardware link address (`00:1A:2B:3C:4D:5E`) used hop-by-hop within a local LAN segment.\n- **32-bit CRC FCS Trailer**: Polynomial modulo-2 math in silicon catches single-bit flips & burst noise! On mismatch, Ethernet **silently discards** the corrupt frame (reliable retransmission belongs higher up in TCP if needed!).",
                  ar: "الطبقة الفيزيائية تنقل نبضات كهربائية خام؛ بينما تغلفها **طبقة ربط البيانات (L2)** في **إطارات (Frames)** للتوصيل عبر قفزة محلية واحدة:\n- **الديباجة (Preamble)**: سلسلة بتات تزامن ساعة جهاز الاستقبال بدقة قبل أول بت من عنوان الوجهة.\n- **حشو البايتات (Byte Stuffing)**: إن ظهر بايت النهاية `FLAG` مصادفة داخل ملف صورة ثنائي، يسبقُه المرسل ببايت هروب `ESC` يزيله المستقبل.\n- **عنوان MAC (48 بت / 6 بايت)**: العنوان الفيزيائي المحلي لبطاقة الشبكة داخل الشبكة المحلية.\n- **اختبار CRC**: قسمة كثيرات حدود عتادية تكشف أخطاء البت وتلف الدفعات؛ وإن فشل الفحص يُسقط المبدل الإطار **بصمت** (وتتكفل TCP بالأعلى بإعادة الإرسال إن لزم)."
                }
              },
              {
                id: "sec-net-l2-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "network-packet-visualizer",
                title: { en: "Inspect Encapsulated Ethernet Frames & Headers", ar: "معاينة تغليف إطارات الشبكة في المحاكي" },
                content: {
                  en: "Launch the Network Packet Visualizer to inspect how L2 Frame headers wrap L3 IP packets and L4 TCP segments.",
                  ar: "استخدم محاكي الحزم لمشاهدة تغليف الإطارات في الطبقة الثانية فوق حزم IP وTCP."
                }
              }
            ]
          },
          {
            id: "sess-net-ethernet-switching",
            title: { en: "Ethernet, Switches, Hubs & Collision Domains", ar: "شبكات Ethernet والمبدلات ونطاقات التصادم" },
            description: {
              en: "Contrast legacy dumb Hubs (1 giant collision domain) vs self-learning Switches (1 collision domain per port), wired Full-Duplex vs Wi-Fi CSMA/CA, and Broadcast Storms.",
              ar: "قارن بين الموزع Hub (نطاق تصادم واحد للجميع) والمبدل Switch وجداول MAC، ولماذا تنعدم التصادمات في الكوابل الحديثة وتشتعل عواصف البث عند الحلقات."
            },
            estimatedMinutes: 22,
            objectives: {
              en: ["Count Collision vs Broadcast Domains across hubs, 24-port switches, and routers.", "Trace self-learning Switch MAC tables (Learn -> Flood unknown -> Unicast known)."],
              ar: ["حساب عدد نطاقات التصادم ونطاقات البث في شبكة مبدلة.", "تتبع تعلم المبدل لعناوين MAC في جدول CAM وإغراق الوجهات المجهولة."]
            },
            sections: [
              {
                id: "sec-net-switch-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Hubs vs Self-Learning Switches & Domain Counting", ar: "كيف يفكر المبدل Switch؟ الفرق الحاسم مع Hub ونطاقات التصادم" },
                content: {
                  en: "A legacy **Hub** blindly repeats electrical voltages out ALL ports -> `1` shared **Collision Domain** AND `1` Broadcast Domain.\nA modern **Layer-2 Switch** separates dedicated full-duplex TX/RX wire pairs so EVERY port gets its own isolated Collision Domain! (Meanwhile Wi-Fi devices still share one half-duplex radio air medium -> CSMA/CA collision avoidance!).\n\nFor a 24-host Switch linked to 1 Router: **25 Collision Domains**, and **1 Broadcast Domain** (routers break Broadcast Domains; switches do NOT!).\n\n**How a Switch Learns**: Host A on Port 1 sends to unknown Host B: Switch logs `<MAC_A -> Port 1>`, then **Floods** out all other active ports (except Port 1) until B answers on Port 7 -> next frame goes strictly to Port 7! Trap: plugging two switches in a physical loop with zero Spanning Tree Protocol (**STP**) triggers a **Broadcast Storm** because L2 frames carry ZERO TTL hop limit!",
                  ar: "**الموزع Hub** مكرر كهربائي يبث للكل في نطاق تصادم واحد مشترك. أما **المبدل Switch** فيفصل لكل منفذ سلكي إرسال واستقبال مستقلين (**Full-Duplex** بلا تصادم، بعكس Wi-Fi التي تتشارك هواء لاسلكيا واحدا!).\n\nقاعدة امتحانية: مبدل بـ 24 حاسوبا موصولا بموجه (Router) يحتوي على **25 نطاق تصادم** و**نطاق بث Broadcast واحد** (فالموجه وحده يفصل نطاقات البث!).\n\n**آلية عمل المبدل**: يقرأ مصدر الحزمة ويسجل `<MAC_A -> Port 1>` في جدوله؛ وإن جهل موضع الوجهة `MAC_B` **يغرق (Flood)** جميع المنافذ الأخرى عدا منفذ القدوم 1، وبمجرد رد B يتعلم منفذه ويرسل له مباشرة مستقبلا. تحذير: توصيل حلقة أسلاك بين المبدلات دون **STP** يشعل **عاصفة بث (Broadcast Storm)** لأن إطارات الطبقة الثانية بلا عداد TTL!"
                }
              },
              {
                id: "sec-net-switch-pitfalls",
                type: "pitfalls",
                isRequired: true,
                title: { en: "MTU Limits & Spanning Tree Traps", ar: "حدود الإطار MTU وعواصف الحلقات" },
                pitfalls: [
                  { en: "Why is standard Ethernet MTU 1500 bytes instead of 10 MB? Huge frames monopolize shared queues delaying interactive traffic, and 1 corrupted bit would waste megabytes retransmitted!", ar: "لماذا الحد القياسي للإطار 1500 بايت لا 10 ميجابايت؟ الإطارات الضخمة تؤخر الحزم التفاعلية، وخطأ بت واحد فيها يهدر إعادة إرسال ميجابايتات كاملة." }
                ]
              }
            ]
          },
          {
            id: "sess-net-arp-vlans",
            title: { en: "ARP IP-to-MAC Resolution & VLAN Segmentation", ar: "بروتوكول ARP وعزل الشبكات عبر VLANs" },
            description: {
              en: "Trace ARP requests for remote vs local IPs (Gateway MAC!), defend against ARP Spoofing, and segment broadcast domains logically via IEEE 802.1Q VLAN trunks.",
              ar: "تتبع استعلامات ARP للعناوين المحلية مقابل البعيدة (MAC البوابة الافتراضية!)، وحل ثغرة انتحال ARP، وعزل نطاقات البث عبر 802.1Q VLANs."
            },
            estimatedMinutes: 23,
            objectives: {
              en: ["Resolve Destination MAC properly when sending to a remote server IP (Default Gateway MAC!).", "Explain IEEE 802.1Q 4-byte VLAN trunk tags and ARP Spoofing vulnerability."],
              ar: ["معرفة أن الإطار المتجه لخادم خارجي يحمل عنوان MAC للموجه/البوابة الافتراضية لا للخادم البعيد.", "فهم وسم Trunk رباعي البايتات في VLAN وثغرة انتحال ARP."]
            },
            sections: [
              {
                id: "sec-net-arp-theory",
                type: "theory",
                isRequired: true,
                title: { en: "ARP Resolution, Default Gateway Trick & 802.1Q VLANs", ar: "آلية ARP وخدعة البوابة الافتراضية وعزل VLANs" },
                content: {
                  en: "To build a Layer-2 frame toward `192.168.1.50`, your OS broadcasts an **ARP Request**: `'Who has 192.168.1.50? Tell MAC_A'` -> `192.168.1.50` replies `'I am MAC_B'`. Crucially, if destination is REMOTE (`142.250.74.14` outside your subnet), your laptop puts the **remote server IP** inside Layer 3, yet places your **local Default Gateway Router's MAC (`192.168.1.1`)** inside the Layer-2 Ethernet header!\n\n- **ARP Spoofing Risk**: Plain ARP is stateless and unauthenticated - an attacker on the café Wi-Fi can send fake unsolicited ARP replies claiming to own the gateway IP, intercepting traffic!\n- **VLANs (IEEE 802.1Q)**: Carve one physical switch logically into isolated Finance vs Guest **Broadcast Domains**! Trunk links between switches insert a **4-byte 802.1Q VLAN ID tag** inside frames so traffic stays cleanly partitioned.",
                  ar: "لإرسال إطار محلي إلى `192.168.1.50`، يبث جهازك **طلب ARP**: من يملك هذا IP؟ فيرد صاحبه بعنوانه MAC. لكن انتبه! عند مراسلة خادم بعيد مثل Google خارج شبكتك، يوضع IP الخادم البعيد في الطبقة 3، بينما يوضع **عنوان MAC الخاص بالبوابة الافتراضية/الموجه المحلي** في إطار الطبقة 2!\n\n- **خطر انتحال ARP Spoofing**: لأن ARP بلا توثيق تشفيري، يمكن لمتطفل في شبكة عامة إرسال ردود مزيفة يدعي فيها امتلاك IP الموجه لاعتراض حركتك!\n- **شبكات VLAN (معيار 802.1Q)**: تقسّم المبدل الواحد منطقيا إلى نطاقات بث معزولة (المالية مقابل الضيوف)، وتضيف وصلة الجذع Trunk وسما بحجم 4 بايتات يحمل رقم VLAN."
                }
              },
              {
                id: "sec-net-l2-summary",
                type: "summary",
                isRequired: true,
                title: { en: "Layer 2 Switching & ARP Quick Recap", ar: "ملخص سريع للطبقة الثانية وبروتوكول ARP" },
                content: {
                  en: "Ethernet switches provide full-duplex isolation per port, ARP maps local same-subnet/gateway IPs to MACs, CRC drops damaged frames silently, and 802.1Q VLANs partition broadcast domains without extra hardware.",
                  ar: "تفصل المبدلات نطاقات التصادم لكل منفذ، ويربط ARP عناوين IP المحلية وبوابة التوجيه بعناوين MAC، ويسقط CRC الإطارات التالفة بصمت، وتقسم VLANs الشبكة دون أجهزة إضافية."
                }
              }
            ]
          }
        ]
      })
    ]
  }),

  "concept-net-routing": defineConcept({
    id: "concept-net-routing",
    title: { en: "Network Layer: IP Addressing, Subnetting & Routing", ar: "طبقة الشبكة: عنونة IP والتقسيم والتوجيه" },
    description: {
      en: "IPv4 headers, CIDR subnet masks, RFC1918 private IPs & NAT/PAT, IPv6 compression, Longest Prefix Match forwarding, OSPF vs BGP.",
      ar: "حزم IPv4، وحساب الشبكات الفرعية CIDR، والترجمة NAT/PAT، وIPv6، ومطابقة أطول بادئة، وبروتوكولات التوجيه OSPF وBGP."
    },
    units: [
      defineUnit({
        id: "unit-net-ip-routing",
        version: 1,
        isFreeTier: false,
        title: { en: "Network Layer: IP Addressing, Subnetting & Routing", ar: "طبقة الشبكة: عنونة IP والتقسيم والتوجيه" },
        description: {
          en: "Master IPv4/IPv6 headers, CIDR subnetting calculations, private IPs & NAT traversal, longest-prefix forwarding, and OSPF vs BGP routing protocols.",
          ar: "أتقن ترويسات IPv4/IPv6 وحساب تقسيم الشبكات CIDR والترجمة NAT والتوجيه الداخلي OSPF والخارجي BGP."
        },
        difficulty: "intermediate",
        estimatedMinutes: 85,
        tags: ["ip", "cidr", "subnetting", "nat", "ospf", "bgp"],
        prerequisites: [requireUnit("unit-net-datalink-switching")],
        objectives: {
          en: [
            "Calculate network, broadcast, usable host range, and subnet mask from CIDR notation.",
            "Distinguish Forwarding (data plane longest-prefix match) vs Routing (control plane).",
            "Explain NAT/PAT address translation and intra-AS (OSPF) vs inter-AS (BGP) routing."
          ],
          ar: [
            "حساب عنوان الشبكة والبث ونطاق المضيفين انطلاقاً من قناع CIDR.",
            "التمييز بين التمرير Forwarding وخوارزميات التوجيه Routing.",
            "توضيح عمل NAT وبروتوكولات OSPF داخل النطاق وBGP بين الأنظمة المستقلة."
          ]
        },
        interactiveModuleIds: ["network-packet-visualizer"],
        externalReferences: [
          { title: "GeeksforGeeks: Network Layer, Routing & Forwarding", url: "https://www.geeksforgeeks.org/network-layer-services-packetizing-routing-and-forwarding/", type: "article", source: "GeeksforGeeks" },
          { title: "MDN: Understanding IP & Web Transport", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview", type: "documentation", source: "MDN" },
          { title: "roadmap.sh: Backend Networking Guide", url: "https://roadmap.sh/backend", type: "roadmap", source: "roadmap.sh" }
        ],
        sessions: [
          {
            id: "sess-net-ipv4-cidr",
            title: { en: "IPv4 Packets, CIDR Masks & Subnetting Math", ar: "حزم IPv4 وأقنعة CIDR وحساب الشبكات الفرعية" },
            description: {
              en: "Calculate network ID, broadcast, and usable host counts (`2^(32 - prefix) - 2`) cleanly for any CIDR subnet.",
              ar: "احسب عنوان الشبكة، وعنوان البث، ونطاق المضيفين الصالحين لأي قناع CIDR بسهولة تامة."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Compute usable hosts `2^h - 2`, subnet masks (`255.255.255.x`), and block boundaries.", "Verify whether two IPs belong to the same subnet via bitwise AND with the mask."],
              ar: ["حساب عدد المضيفين `2^h - 2` وعناوين الشبكة والبث لأي بادئة.", "التحقق من انتماء عنوانين لنفس الشبكة الفرعية عبر عملية AND مع القناع."]
            },
            sections: [
              {
                id: "sec-net-cidr-theory",
                type: "theory",
                isRequired: true,
                title: { en: "CIDR Subnetting Step-by-Step Formula", ar: "قواعد وحسابات تقسيم الشبكات CIDR خطوة بخطوة" },
                content: {
                  en: "An IPv4 address has `32 bits = [Network Prefix p bits | Host Suffix h = (32 - p) bits]` written cleanly as `192.168.10.65/26`:\n- Total addresses in block = `2^(32 - 26) = 2^6 = 64` addresses.\n- Usable host IPs = `64 - 2 = 62` (subtract **Network Address** `.64` with all-0 host bits, and **Broadcast Address** `.127` with all-1 host bits!).\n- Subnet mask: `26` leading `1`s = `11111111.11111111.11111111.11000000` = `255.255.255.192`.\n- Subnets of block size 64 start strictly on multiples of 64: `0..63`, **`64..127`**, `128..191`, `192..255`!\nSo `192.168.10.65/26` lives in network `.64`, broadcast `.127`, usable hosts `.65`..`.126`!",
                  ar: "عنوان IPv4 طوله 32 بت: الجزء الأيسر (`p` بت) يحدد **الشبكة**، والباقي (`32 - p` بت) للمضيفين.\nلنجرب مثالا واقعيا: **`192.168.10.65/26`**:\n- بتات المضيف = `32 - 26 = 6` -> حجم الكتلة الكلي = `2^6 = 64` عنوانا.\n- العناوين الصالحة للأجهزة = `64 - 2 = 62` (نطرح أول عنوان **للشبكة** وأخر عنوان **للبث Broadcast**).\n- القناع: 26 بتا واحدا = `255.255.255.192`.\n- حدود الكتل تقفز بمضاعفات 64: `[0..63]`, **`[64..127]`**, `[128..191]`, `[192..255]`!\nإذن `192.168.10.65` يقع في شبكة `.64`، وبثها `.127`، وعناوينها القابلة للتوزيع `.65` إلى `.126`!"
                }
              },
              {
                id: "sec-net-cidr-example",
                type: "example",
                isRequired: true,
                title: { en: "Worked CIDR Check: Are `.70` and `.130` Neighbors under `/26`?", ar: "تدريب سريع: هل الجهازان في نفس الشبكة تحت `/26`؟" },
                examples: [
                  {
                    title: { en: "Bitwise Block Check", ar: "التحقق من حدود الكتلة" },
                    description: {
                      en: "Under `/26` (step 64): `192.168.10.70` belongs to `.64..127` whereas `.130` sits inside `.128..191` -> DIFFERENT subnets, so packets MUST route through the Default Gateway router!",
                      ar: "العنوان `.70` في كتلة `64..127` بينما `.130` في الكتلة التالية `128..191` -> شبكتان منفصلتان، فلا بد من المرور عبر الموجه!"
                    }
                  }
                ]
              }
            ]
          },
          {
            id: "sess-net-nat-ipv6",
            title: { en: "Private Addressing, NAT/PAT & IPv6 Structure", ar: "العناوين الخاصة ومترجم NAT ومزايا IPv6" },
            description: {
              en: "Identify RFC1918 private blocks, trace PAT/NAPT tuple translation inside home routers, and master IPv6 128-bit compression and header simplification.",
              ar: "تعرّف على نطاقات IP الخاصة RFC1918، وعمل مترجم المنافذ PAT/NAPT في الراوتر المنزلي، واختصار عناوين IPv6 ذات 128 بتا وتبسيط ترويستها."
            },
            estimatedMinutes: 25,
            objectives: {
              en: ["Recall RFC1918 private ranges (`10/8`, `172.16/12`, `192.168/16`) & PAT `<privIP, port> -> <pubIP, uniquePort>`.", "Compress IPv6 zeros cleanly (strip leading block zeros; use `::` AT MOST ONCE!) and note removed header checksums."],
              ar: ["معرفة النطاقات الخاصة وكيف يربط PAT أجهزة المنزل كلها بعنوان IP عام واحد.", "قواعد اختصار IPv6 ومزايا ترويستها الثابتة ذات 40 بايتا."]
            },
            sections: [
              {
                id: "sec-net-nat-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Private IPs, PAT/NAPT Home Routers & IPv6 Cleanups", ar: "العناوين الخاصة ومترجم PAT وإصلاحات IPv6 الجذرية" },
                content: {
                  en: "4.3 billion IPv4 addresses weren't nearly enough for every phone and sensor! Two engineering fixes:\n1. **RFC1918 Private Ranges + PAT (NAPT)**: `10.0.0.0/8`, `172.16.0.0/12` (`172.16..172.31`), `192.168.0.0/16` are unroutable on public internet! Your home router's **PAT/NAPT** maintains a translation table mapping `<192.168.1.5:51402> -> <203.0.113.9:6001>`, rewriting headers seamlessly so 20 devices share 1 public ISP IP!\n2. **IPv6 (128-bit hex)**: Enough addresses for every grain of sand! Compresses leading zeros per group and replaces ONE longest run of all-zero groups with `::` (e.g., `2001:0db8:0000:0000:0000:0000:0001:004a` -> **`2001:db8::1:4a`**; NEVER use `::` twice or ambiguity breaks!). Plus IPv6 has a **fixed 40-byte header**, drops per-hop header checksums, and stops mid-path router fragmentation!",
                  ar: "نفدت عناوين IPv4 الأربع مليارات مبكرا! فجاءت معالجتان:\n1. **العناوين الخاصة (RFC1918) + ترجمة PAT/NAPT**: النطاقات `10.0.0.0/8` و `172.16.0.0/12` (`172.16..172.31`) و `192.168.0.0/16` خاصة لا تمر عبر الإنترنت العام. يترجم راوتر منزلك عبر جدول PAT كل زوج `<IP خاص، منفذ خاص>` إلى `<IP العام، منفذ فريد>` لتشارك عشرات الأجهزة عنوانا عاما واحدا!\n2. **IPv6 (128 بت)**: عدد فلكي من العناوين، وتُختصر بحذف الأصفار البادئة واستبدال أطول سلسلة أصفار بـ **`::` مرة واحدة فقط** في العنوان (`2001:db8::1:4a`). كما ثبّت ترويسته بـ 40 بايت وألغى مجموع التحقق والتجزئة عند الموجهات الوسطية لتسريع التمرير."
                }
              },
              {
                id: "sec-net-nat-pitfalls",
                type: "pitfalls",
                isRequired: true,
                title: { en: "IPv6 `::` & RFC1918 Traps", ar: "أخطاء شائعة في اختصار IPv6 والنطاقات الخاصة" },
                pitfalls: [
                  { en: "Never write `2001:db8::1::4a` with two `::` markers - parsers wouldn't know how many zero groups each `::` expanded! Also remember `172.32.x.x` is PUBLIC, NOT inside `172.16.0.0/12`!", ar: "يُمنع كتابة `::` مرتين في عنوان IPv6 واحد وإلا ضاع عدد الكتل الصفرية! وتذكر أن النطاق الخاص ينتهي عند `172.31.255.255`!" }
                ]
              }
            ]
          },
          {
            id: "sess-net-routing-ospf-bgp",
            title: { en: "Forwarding vs Routing, OSPF & BGP Autonomous Systems", ar: "التوجيه مقابل التمرير وبروتوكولا OSPF وBGP" },
            description: {
              en: "Separate Control Plane (OSPF link-state Dijkstra, BGP inter-AS policies, Anycast) from Data Plane (FIB Longest-Prefix Match), and defeat RIP count-to-infinity.",
              ar: "افصل بين مستوى التحكم (OSPF وBGP وAnycast) ومستوى البيانات (مطابقة أطول بادئة FIB) وتجنب بطء تقارب RIP."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Resolve packet next hops cleanly via Longest Prefix Match (`10.1.4.128/25` beats `/24` & `/16`).", "Compare OSPF (intra-AS link-state Dijkstra) vs BGP (inter-AS policy path-vector + CDN Anycast)."],
              ar: ["تطبيق قاعدة أطول بادئة مطابقة في جداول التوجيه.", "المقارنة بين OSPF داخل المؤسسة وBGP بين مزودي الخدمة العالميين."]
            },
            sections: [
              {
                id: "sec-net-route-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Forwarding (Longest Prefix Match) vs OSPF & BGP Control Planes", ar: "التمرير السريع مقابل خوارزميات التوجيه OSPF وBGP" },
                content: {
                  en: "- **Data Plane (Forwarding)**: Inspects each incoming packet in **nanoseconds** looking up hardware FIB tables. Rule when multiple routes match destination IP `10.1.4.150`: **Longest Prefix Match wins!** (`/25` `10.1.4.128/25` is MORE specific than `/24` or `/16`, so `eth2` wins!).\n- **Control Plane (Routing)** computes tables over seconds:\n  - **OSPF (Intra-AS / Link-State)**: Routers flood local link costs so EVERY router holds the full network map and runs Dijkstra locally -> fast convergence, zero RIP 15-hop / count-to-infinity delays!\n  - **BGP (Inter-AS / Internet Glue)**: Connects ~100,000 Autonomous Systems using **policy path-vectors** (commercial peering agreements, transit rules, prefix aggregation) - also powering **Anycast** CDNs/DNS (`1.1.1.1`) announcing identical prefixes globally so BGP sends users to the nearest datacenter!",
                  ar: "- **مستوى البيانات (Forwarding)**: تمرير فوري في نانوثوان لكل حزمة عبر جدول FIB. القاعدة الذهبية عند تطابق عدة مسارات: **أطول بادئة مطابقة (Longest Prefix Match)** تفوز (فالقناع `/25` أدق وأطول من `/24` و `/16`).\n- **مستوى التحكم (Routing)** يبني الخرائط:\n  - **OSPF (داخل الشبكة/المؤسسة)**: كل موجه يملك الخريطة الكاملة للروابط ويشغل خوارزمية ديكسترا محليا، سريعا دون مشكلة عد الموجهات البطيء في RIP.\n  - **BGP (الإنترنت العالمي بين الأنظمة المستقلة AS)**: لا يبحث عن أقصر قفزات عشوائيا، بل يطبق **السياسات التجارية والعقود** وتجميع البادئات؛ وبفضله يعمل توجيه **Anycast** (مثل `1.1.1.1` و CDNs) لتسليم الطلب تلقائيا لأقرب مركز بيانات جغرافيا!"
                }
              },
              {
                id: "sec-net-route-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "network-packet-visualizer",
                title: { en: "Simulate Multi-Hop IP Routing & TTL Hops", ar: "محاكاة القفزات المتعددة وتناقص TTL في الشبكة" },
                content: {
                  en: "Trace packet hops through intermediate routers and observe L3 source/dest IPs staying fixed while L2 MACs swap at every hop!",
                  ar: "شاهد في المحاكي ثبات عناوين IP الأصلية أثناء تبدل عناوين MAC عند كل موجه في الطريق."
                }
              }
            ]
          }
        ]
      })
    ]
  }),

  "concept-net-transport": defineConcept({
    id: "concept-net-transport",
    title: { en: "Transport Layer: UDP, TCP Reliability & Congestion Control", ar: "طبقة النقل: UDP وموثوقية TCP والتحكم بالازدحام" },
    description: {
      en: "Port multiplexing & 4-tuples, UDP latency vs TCP Head-of-Line stalls, 3-way SYN/ISN handshakes, TIME_WAIT, rwnd Flow Control & cwnd AIMD Congestion Control.",
      ar: "المنافذ والرباعية الفريدة، مقارنة UDP وTCP، المصافحة الثلاثية وحالة TIME_WAIT، التحكم بالتدفق rwnd والتحكم بالازدحام cwnd."
    },
    units: [
      defineUnit({
        id: "unit-net-transport-tcp-udp",
        version: 1,
        isFreeTier: false,
        title: { en: "Transport Layer: UDP, TCP Reliability & Congestion Control", ar: "طبقة النقل: UDP وموثوقية TCP والتحكم بالازدحام" },
        description: {
          en: "Inspect port demultiplexing, stateless UDP datagrams, TCP 3-way handshake & tear-down states, ARQ sliding window flow control, and TCP AIMD congestion.",
          ar: "افحص المنافذ وبروتوكول UDP السريع ومصافحة TCP الثلاثية وضمان التسليم والتحكم بالتدفق والازدحام AIMD."
        },
        difficulty: "advanced",
        estimatedMinutes: 85,
        tags: ["tcp", "udp", "handshake", "congestion-control"],
        prerequisites: [requireUnit("unit-net-ip-routing")],
        objectives: {
          en: [
            "Explain 4-tuple socket demultiplexing and compare UDP vs TCP header/reliability trade-offs.",
            "Trace SYN / SYN-ACK / ACK connection setup, FIN/TIME_WAIT teardown, and sequence ACKs.",
            "Contrast receive window Flow Control with slow start and AIMD Congestion Control."
          ],
          ar: [
            "تفسير تمييز التدفقات بالمنافذ والمقارنة بين UDP وTCP في الكمون والموثوقية.",
            "تتبع مصافحة التأسيس الثلاثية وإغلاق الاتصال وأرقام التسلسل والإقرارات.",
            "التمييز بين التحكم بالتدفق rwnd والتحكم بالازدحام cwnd في TCP."
          ]
        },
        interactiveModuleIds: ["network-packet-visualizer"],
        externalReferences: [
          { title: "GeeksforGeeks: Transport Layer Responsibilities", url: "https://www.geeksforgeeks.org/transport-layer-responsibilities/", type: "article", source: "GeeksforGeeks" },
          { title: "MDN: HTTP Over TCP & QUIC Evolution", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview", type: "documentation", source: "MDN" },
          { title: "roadmap.sh: Networking & Protocols", url: "https://roadmap.sh/backend", type: "roadmap", source: "roadmap.sh" }
        ],
        sessions: [
          {
            id: "sess-net-ports-udp",
            title: { en: "Ports, Socket Multiplexing & UDP Datagrams", ar: "المنافذ وتعدد الإرسال وبروتوكول UDP" },
            description: {
              en: "Distinguish well-known vs ephemeral ports, 4-tuple socket demultiplexing (`SrcIP, SrcPort, DstIP, DstPort`), and why real-time voice/gaming pick UDP.",
              ar: "التمييز بين المنافذ القياسية والمؤقتة، والرباعية الفريدة لتفريق آلاف العملاء على المنفذ 443، ولماذا تفضل الألعاب والمكالمات UDP."
            },
            estimatedMinutes: 25,
            objectives: {
              en: ["Differentiate well-known (`0..1023`) vs ephemeral client ports and 4-tuple TCP sockets.", "Explain why VoIP and multiplayer FPS choose stateless UDP over TCP HoL stalls."],
              ar: ["التمييز بين منافذ الخادم المعروفة (`0..1023`) ومنافذ العميل المؤقتة.", "فهم اختيار UDP للبث الصوتي والألعاب تلافيا لتوقف طابور TCP."]
            },
            sections: [
              {
                id: "sec-net-udp-theory",
                type: "theory",
                isRequired: true,
                title: { en: "4-Tuple Demultiplexing & Why UDP Wins Real-Time Media", ar: "تمييز المقابس بالرباعية الفريدة ولماذا نحتاج UDP؟" },
                content: {
                  en: "If IP locates the *building*, a 16-bit **Port (`0..65535`)** locates the specific *service apartment* (`80` HTTP, `443` HTTPS, `22` SSH inside Well-Known `0..1023`, while browsers pick temporary **ephemeral ports** like `54321`).\nHow can Nginx serve 20,000 browsers simultaneously on ONE port `443`? Because the OS routes each accepted TCP socket by its complete **4-Tuple `<SrcIP, SrcPort, DstIP, DstPort>`** (every client has a unique `SrcIP:SrcPort`!).\n\n**Why UDP (`8-byte` tiny header) for Live Audio & Gaming?**\nTCP enforces ordered delivery: if packet 10 drops, TCP stalls packet 11, 12, 13 (**Head-of-Line Blocking**) waiting to retransmit 10! In a live Discord call, audio from 300ms ago is stale garbage anyway - UDP drops no-handshake datagrams at wire speed letting the app smooth glitches.",
                  ar: "إذا كان IP عنوان المبنى، فالمنفذ **Port** (16 بت) رقم الشقة للتطبيق (`80`, `443`, `22` ضمن المحجوزة `0..1023`، بينما يأخذ العميل منفذا مؤقتا عابرا).\nكيف يخدم خادم واحد آلاف الزوار عبر المنفذ `443` نفسه دون خلط؟ لأن نواة النظام تميز كل اتصال **بالرباعية الفريدة `<SrcIP, SrcPort, DstIP, DstPort>`**!\n\n**لماذا تتجنب المكالمات الصوتية والألعاب المباشرة بروتوكول TCP؟**\nلأن TCP يوقف تسليم الرزم 11 و 12 حتى يستعيد الرزمة 10 الضائعة (**Head-of-Line Blocking**)؛ وفي مكالمة حية يصبح الصوت المتأخر عديم الجدوى فيؤدي الانتظار لتقطيع مزعج، بينما يرسل **UDP** بترويسة خفيفة (8 بايت) دون تأخير مصافحة أو إعادة إرسال قسرية."
                }
              },
              {
                id: "sec-net-udp-pitfalls",
                type: "pitfalls",
                isRequired: true,
                title: { en: "The Classic TCP Byte-Stream Framing Bug", ar: "الفخ الأشهر في مقابس TCP: غياب حدود الرسائل" },
                pitfalls: [
                  { en: "Never assume 1 `send(1000B)` yields 1 `recv(1000B)` in TCP! TCP is an unstructured byte stream that may split packets (300B + 700B) or coalesce two messages together -> always add a length-prefix or `\\n` delimiter!", ar: "لا تفترض أبدا أن `send` بحجم 1000 بايت تصل ككتلة واحدة عند `recv()`! لأن TCP سيل بايتات متواصل قد يتجزأ أو يندمج فيلزم دائما وضع بادئة طول أو فاصل كـ `\\n`." }
                ]
              }
            ]
          },
          {
            id: "sess-net-tcp-handshake",
            title: { en: "TCP 3-Way Handshake, Sequence Numbers & Teardown", ar: "المصافحة الثلاثية في TCP وأرقام التسلسل والإغلاق" },
            description: {
              en: "Trace SYN -> SYN-ACK -> ACK randomized ISNs, graceful FIN/half-close vs abrupt RST aborts, and why `TIME_WAIT` prevents stale duplicate packet corruption.",
              ar: "تتبع المصافحة الثلاثية وأرقام التسلسل العشوائية ISN، والإغلاق اللطيف `FIN` مقابل القطع المفاجئ `RST`، ودور حالة `TIME_WAIT`."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Explain randomized Initial Sequence Numbers (ISN) defeating blind spoofing & stale ghosts.", "Distinguish orderly `FIN` (supporting half-close) vs `RST` abort and explain `2*MSL TIME_WAIT`."],
              ar: ["تفسير عشوائية أرقام التسلسل الابتدائية ISN لمنع الاختلاط والانتحال.", "التفريق بين `FIN` و `RST` ومعرفة سبب انتظار `TIME_WAIT`."]
            },
            sections: [
              {
                id: "sec-net-tcp-hs-theory",
                type: "theory",
                isRequired: true,
                title: { en: "3-Way Handshake, Random ISNs, FIN vs RST & `TIME_WAIT`", ar: "المصافحة الثلاثية، أرقام ISN، والإغلاق FIN/RST وحالة TIME_WAIT" },
                content: {
                  en: "**TCP 3-Way Handshake**:\n1. Client sends **`SYN`** (`seq = rand_ISN_C`).\n2. Server sends **`SYN+ACK`** (`seq = rand_ISN_S`, `ack = ISN_C + 1`).\n3. Client sends **`ACK`** (`ack = ISN_S + 1`) - and can start transmitting payload!\nRandomizing Initial Sequence Numbers prevents delayed segments from an old dead session (same 4-tuple) or blind off-path spoofing attacks from injecting valid bytes!\n\n**Teardown (`FIN` vs `RST` & `TIME_WAIT`)**:\n- **`FIN`** initiates a graceful **orderly close** (and allows *Half-Close* so the peer finishes sending remaining bytes).\n- **`RST`** aborts abruptly discarding unsent buffers immediately.\n- After sending the very final `ACK`, the active closer lingers in **`TIME_WAIT` (`2 * MSL`, ~1-2 min)** so (1) if the final ACK got lost and the peer resends `FIN`, it can re-ACK cleanly, and (2) delayed network ghosts die before reusing that same 4-tuple!",
                  ar: "**المصافحة الثلاثية في TCP**: `SYN` (من العميل برقم تسلسل عشوائي ISN) -> `SYN+ACK` (من الخادم برقمه وإقراره للعميل) -> `ACK` (تأكيد العميل). عشوائية رقم ISN تحمي الاتصال الجديد من التباس حزم قديمة تائهة وتصد هجمات الانتحال العمياء!\n\n**إنهاء الاتصال (`FIN` مقابل `RST`)**:\n- يبدأ **`FIN`** إغلاقا متدرجا لطيفا ويسمح بإكمال إرسال الطرف الآخر (**Half-Close**).\n- أما **`RST`** فيقطع الاتصال فورا بإجبار ويهمل المخازن المؤقتة.\n- لماذا ننتظر في **`TIME_WAIT`** دقيقة تقريبا بعد آخر إقرار `ACK`؟ لتأمين إعادة إرسال آخر `ACK` إن ضاع فأعاد النظير إرسال `FIN`، ولتفادي تلوث اتصال جديد بنفس المنافذ بحزم قديمة متأخرة في الشبكة!"
                }
              },
              {
                id: "sec-net-tcp-hs-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "network-packet-visualizer",
                title: { en: "Trace TCP Handshake & Retransmissions Live", ar: "تتبع المصافحة الثلاثية وإعادة الإرسال في المحاكي" },
                content: {
                  en: "Walk through SYN, SYN-ACK, ACK, data sequence increments, and FIN teardown flags in the visualizer.",
                  ar: "شاهد خطوات SYN و ACK وحالة الاتصال وتطور أرقام التسلسل في المحاكي التفاعلي."
                }
              }
            ]
          },
          {
            id: "sess-net-tcp-flow-congestion",
            title: { en: "Sliding Window Flow Control & AIMD Congestion Control", ar: "التحكم بالتدفق بالنافذة المنزلقة والتحكم بالازدحام" },
            description: {
              en: "Distinguish `rwnd` (protecting slow receiver RAM) from `cwnd` (protecting internet routers), trace Slow Start vs AIMD, and fix Nagle interactive SSH lag.",
              ar: "افصل بين نافذة `rwnd` لحماية المستقبِل ونافذة `cwnd` لحماية الشبكة، وتتبّع البداية البطيئة وAIMD وتأثير خوارزمية ناغل."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Enforce `in_flight <= min(rwnd, cwnd)` properly.", "Contrast 3-Duplicate-ACK Fast Retransmit (halve `cwnd`) vs RTO Timeout collapse (`cwnd = 1 MSS`) and Nagle + Delayed ACK lag."],
              ar: ["الجمع بين `rwnd` و `cwnd` بقاعدة `min(rwnd, cwnd)`.", "التفريق بين ردة الفعل عند تكرار 3 إقرارات ACK (خفض للنصف) مقابل انتهاء المهلة Timeout (العودة إلى 1 MSS) وفهم مشكلة خوارزمية ناغل."]
            },
            sections: [
              {
                id: "sec-net-tcp-cong-theory",
                type: "theory",
                isRequired: true,
                title: { en: "`rwnd` vs `cwnd`, Slow Start/AIMD & The Nagle SSH Trap", ar: "التحكم بالتدفق مقابل الازدحام + مشكلة ناغل مع الإقرار المؤخر" },
                content: {
                  en: "TCP bounds unacknowledged bytes in flight strictly via `min(rwnd, cwnd)`:\n- **`rwnd` (Flow Control)**: Advertised inside TCP headers by the *receiver* so a fast server won't overflow a slow app's RAM buffer.\n- **`cwnd` (Congestion Control)**: Estimated by the *sender* to protect overloaded internet routers:\n  1. **Slow Start**: Starts tiny (`~10 MSS`), doubles *exponentially* per RTT until hitting `ssthresh`.\n  2. **Congestion Avoidance (AIMD)**: Grows cautiously linear (`+1 MSS` per RTT).\n  3. **Loss Detection**: **3 Duplicate ACKs** prove *subsequent packets still arrive!* (mild congestion -> TCP **halves** `cwnd` & Fast-Retransmits). **RTO Timeout** means silence (severe congestion -> drops `cwnd` all the way to **`1 MSS`**!).\n\n**Why disable Nagle (`TCP_NODELAY`) for games/SSH?** Nagle buffers tiny 1-byte writes awaiting ACKs; when paired with the peer's **Delayed ACK** (`~40-200ms` timer), interactive keystrokes suffer awful perceptible stutter!",
                  ar: "يضبط TCP البايتات المرسلة قيد الطيران بالحد الأدنى **`min(rwnd, cwnd)`**:\n- **`rwnd` (التحكم بالتدفق)**: يعلنها **المستقبِل** لحماية ذاكرته من الامتلاء إن كان أبطأ من المرسل.\n- **`cwnd` (التحكم بالازدحام)**: يحسبها **المُرسِل** لحماية موجهات الشبكة الوسطية من الاختناق:\n  1. **البداية البطيئة (Slow Start)**: تتضاعف النافذة أسيا كل دورة RTT لاكتشاف سعة الشبكة سريعا.\n  2. **تجنب الازدحام (AIMD)**: بعد حد `ssthresh` تزيد خطيا بحذر (`+1 MSS` كل RTT).\n  3. **ردة الفعل عند الفقد**: تكرار **3 إقرارات ACK** يثبت أن الحزم اللاحقة ما زالت تصل (ازدحام طفيف -> ننصف `cwnd` فقط!)؛ أما انتهاء المهلة **Timeout** فينذر بانسداد حاد فيهوي بـ `cwnd` إلى **`1 MSS`**!\n\n**مشكلة خوارزمية ناغل (Nagle)**: تجمع الكتابات الصغيرة بانتظار ACK، ومع ميزة الإقرار المؤخر تصنع تباطؤا ملحوظا (40-200ms) عند الكتابة في SSH أو اللعب -> لذا نعطلها بـ **`TCP_NODELAY`**."
                }
              },
              {
                id: "sec-net-cong-summary",
                type: "summary",
                isRequired: true,
                title: { en: "Transport Layer Mastery Checklist", ar: "خلاصة طبقة النقل UDP و TCP" },
                content: {
                  en: "4-tuple identifies every socket, TCP swaps low overhead for ordered byte streams guarded by ISNs/`TIME_WAIT` & `min(rwnd, cwnd)`, and UDP powers latency-first apps cleanly.",
                  ar: "الرباعية الفريدة تميز كل اتصال على المنفذ نفسه، وTCP يوفر تيار بايتات موثوقا محميا بـ `ISN/TIME_WAIT` و `min(rwnd, cwnd)`، بينما ينفرد UDP بالكمون المنخفض."
                }
              }
            ]
          }
        ]
      })
    ]
  }),

  "concept-net-security": defineConcept({
    id: "concept-net-security",
    title: { en: "Sockets Programming & Network Security Defenses", ar: "برمجة المقابس وأمن الشبكات والدفاعات" },
    description: {
      en: "BSD client/server socket lifecycles, listen() backlog, epoll multiplexing, stateless/stateful vs L7 WAF firewalls, DMZ, mTLS, DNSSEC & DDoS defenses.",
      ar: "دورة حياة المقابس Socket API، طابور listen وحلقة epoll، جدران الحماية WAF، المنطقة العازلة DMZ، mTLS، DNSSEC، وصد هجمات الشبكة."
    },
    units: [
      defineUnit({
        id: "unit-net-security-sockets",
        version: 1,
        isFreeTier: false,
        title: { en: "Sockets Programming & Network Security Defenses", ar: "برمجة المقابس وأمن الشبكات والدفاعات" },
        description: {
          en: "Walk through client/server BSD socket lifecycles, stateless vs stateful firewalls, reverse proxies & VPN encryption tunnels, and common attack mitigations.",
          ar: "تعرف على دورة حياة المقابس Sockets وجدران الحماية والوكلاء العكسيين وVPN وآليات صد الهجمات الشبكية."
        },
        difficulty: "intermediate",
        estimatedMinutes: 65,
        tags: ["sockets", "firewall", "vpn", "network-security"],
        prerequisites: [requireUnit("unit-networking-http-dns")],
        objectives: {
          en: [
            "Sequence server socket -> bind -> listen -> accept vs client connect calls.",
            "Contrast packet-filtering firewalls, stateful inspection, proxies, and TLS/IPsec VPNs.",
            "Mitigate SYN floods, ARP/DNS spoofing, MITM interception, and replay attacks."
          ],
          ar: [
            "تتبع تسلسل دوال المقابس للخادم والعميل من الربط حتى القبول.",
            "المقارنة بين جدران الحماية الساكنة والذكية والوكيل العكسي وشبكات VPN.",
            "فهم آليات الحماية ضد SYN Flood وانتحال الهوية وهجمات الوسيط MITM."
          ]
        },
        interactiveModuleIds: ["network-packet-visualizer"],
        externalReferences: [
          { title: "MDN: Web Security & Transport Integrity", url: "https://developer.mozilla.org/en-US/docs/Web/Security", type: "documentation", source: "MDN" },
          { title: "MDN: Evolution of HTTP & TLS Security", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview", type: "documentation", source: "MDN" },
          { title: "GeeksforGeeks: Transport & Session Concepts", url: "https://www.geeksforgeeks.org/transport-layer-responsibilities/", type: "article", source: "GeeksforGeeks" }
        ],
        sessions: [
          {
            id: "sess-net-sockets-lifecycle",
            title: { en: "Client/Server Socket API & Multiplexed I/O", ar: "واجهة المقابس Socket API ودورة الاتصال" },
            description: {
              en: "Sequence `socket() -> bind() -> listen(backlog) -> accept()` returning a distinct `client_fd`, compare blocking vs `epoll` event loops (C10K), and convert ports with `htons()`.",
              ar: "تسلسل دوال المقابس من `bind` حتى `accept`، وفصل مقبس الإنصات عن مقبس العميل، وتفادي مشكلة 10 آلاف خيط عبر `epoll`."
            },
            estimatedMinutes: 30,
            objectives: {
              en: ["Sequence TCP server (`socket->bind->listen->accept`) vs client (`socket->connect`).", "Explain how `epoll`/`kqueue` handles 50,000+ sockets in O(ready) without thread-per-connection RAM waste."],
              ar: ["ترتيب دوال المقابس للخادم والعميل وفهم معامِل `backlog` ودور `htons()`.", "تفسير تفوق حلقة الأحداث غير الحاجزة `epoll` على إنشاء خيط لكل اتصال."]
            },
            sections: [
              {
                id: "sec-net-sock-theory",
                type: "theory",
                isRequired: true,
                title: { en: "TCP Socket Lifecycle, Endianness & Scaling via `epoll`", ar: "دورة حياة المقابس، ترتيب البايتات، وتوسع الأداء بـ `epoll`" },
                content: {
                  en: "On Linux/Windows/macOS, all network programs use the BSD **Socket API**:\n- **Server**: `socket()` -> `bind(0.0.0.0, htons(8080))` -> `listen(backlog)` (max queue of completed handshakes waiting for accept!) -> `accept()` returns a **NEW `client_fd`** so `listen_fd` stays free accepting subsequent clients!\n- **Client**: `socket()` -> `connect(serverIP, port)` -> `send()`/`recv()` -> `close()`.\nWhy call **`htons()`**? Your x86/ARM laptop stores integers in Little-Endian, whereas IP/TCP packets demand Big-Endian *Network Byte Order*!\n\n**Solving C10K (`50,000` concurrent clients)**: Spawning 50k threads wastes gigabytes of stacks & context-switch thrashing! An **`epoll` / Node.js / Nginx Event Loop** sleeps awaiting OS readiness notifications strictly for the active ready subset in **`O(ready)`** using tiny RAM!",
                  ar: "دورة حياة مقبس **TCP**:\n- **الخادم**: `socket()` -> `bind()` (يربط بالمنفذ المحول عبر `htons()` لأن الشبكة تفرض Big-Endian بخلاف x86!) -> `listen(backlog)` (يحدد طول طابور الاتصالات الجاهزة قبل السحب!) -> `accept()` التي تنشئ **واصف مقبس جديدا مستقلا للعميل `client_fd`** ليبقى `listen_fd` متفرغا للعملاء الجدد!\n- **العميل**: `socket()` -> `connect()` -> تبادل البيانات -> `close()`.\n\n**حل معضلة 50 ألف اتصال متزامن**: تشغيل 50 ألف خيط يلتهم الجيغابايتات من المكدسات وتبديلات السياق! فتعتمد خوادم مثل Nginx وNode.js على حلقة أحداث **`epoll`/`kqueue`** تنام حتى توقظها النواة للمقابس الجاهزة فعليا فقط بزمن **`O(الجهوزية)`**!"
                }
              },
              {
                id: "sec-net-sock-code",
                type: "code",
                isRequired: true,
                title: { en: "Minimal TCP Echo Server Pattern in Python", ar: "نموذج خادم مقابس TCP متكامل بلغة Python" },
                codeLanguage: "python",
                codeSnippet: `import socket\n\nwith socket.socket(socket.AF_INET, socket.SOCK_STREAM) as listen_sock:\n    listen_sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)\n    listen_sock.bind(("127.0.0.1", 8080))\n    listen_sock.listen(128)  # backlog up to 128 pending connections\n    print("Listening on 127.0.0.1:8080...")\n    # client_sock handles 1 client 4-tuple stream; listen_sock stays free!\n    # client_sock, addr = listen_sock.accept()`,
                codeExplanation: {
                  en: "`SO_REUSEADDR` avoids bind failures when sockets linger briefly in `TIME_WAIT` during rapid server restarts.",
                  ar: "خيار `SO_REUSEADDR` يمنع تعذر إعادة الربط السريع بالمنفذ إذا بقي اتصال سابق لحظات في حالة `TIME_WAIT`."
                }
              }
            ]
          },
          {
            id: "sess-net-firewalls-vpn-attacks",
            title: { en: "Firewalls, VPN Tunnels & Network Attack Mitigation", ar: "جدران الحماية وVPN ومواجهة الهجمات الشبكية" },
            description: {
              en: "Contrast L3/4 firewalls vs L7 WAFs, DMZ isolation, VPN tunnels, mTLS service auth, DNSSEC integrity, SYN Cookies, and blocking UDP reflection amplification.",
              ar: "قارن جدران الشبكة 3/4 بجدران التطبيقات WAF وDMZ، وشبكات VPN وmTLS وDNSSEC، وصد SYN Flood وتضخيم UDP."
            },
            estimatedMinutes: 35,
            objectives: {
              en: ["Explain why L3/4 firewalls miss HTTPS SQL injection and how DMZs isolate breached web hosts.", "Match SYN Flood -> SYN Cookies, UDP Amplification -> Source IP spoofing, DNSSEC integrity, and mTLS mutual certs."],
              ar: ["بيان عجز الجدار التقليدي (L3/4) عن رصد حقن SQL المشفر على المنفذ 443 والحاجة لـ WAF وDMZ.", "ربط كل هجوم بدفاعه: SYN Cookies وmTLS وDNSSEC وVPN."]
            },
            sections: [
              {
                id: "sec-net-sec-theory",
                type: "theory",
                isRequired: true,
                title: { en: "Layered Network Defenses: WAF, DMZ, mTLS, DNSSEC, VPN & DDoS", ar: "الدفاع متعدد الطبقات: WAF وDMZ وmTLS وDNSSEC وVPN وصد الإغراق" },
                content: {
                  en: "- **Why L3/4 Firewalls Miss SQL Injection on Port 443**: TCP/IP packets targeting `:443` look 100% legitimate at Network/Transport layers! Detecting malicious JSON/SQL payloads inside HTTPS demands **Layer-7 WAF inspection** plus parameterized SQL inside your app!\n- **Stateful Firewall vs Unsolicited Spoof**: Tracks active outbound sessions (`SYN->ACK`) so fake external packets claiming source port `443` without a matching local flow get dropped instantly!\n- **DMZ (Demilitarized Zone)**: Boxes internet-facing web servers cleanly away from internal DBs if compromised.\n- **mTLS vs TLS**: Standard TLS authenticates the *server* only; **mTLS** demands *both* services exchange verified X.509 certificates (ideal for microservices/Zero Trust!).\n- **VPN Tunnel Mode**: Encrypts the entire inner IP packet (private payload + header) inside an outer authenticated datagram.\n- **DDoS & Spoofing Shields**: **SYN Cookies** encode state into the ISN using `0` RAM until final `ACK`; **BCP-38 ingress filtering** stops UDP spoofing amplification (`60B request -> massive KB reply`); **DNSSEC** cryptographically signs DNS records proving authenticity!",
                  ar: "- **عجز الجدار التقليدي عن كشف حقن SQL**: الحزم المتجهة للمنفذ 443 سليمة تماما في الطبقات 3 و 4؛ ولا يكشف الاختراق إلا فحص **الطبقة السابعة WAF** مع الاستعلامات المعلمة!\n- **جدار الحالة Stateful**: يتذكر الاتصالات الخارجة ليُسقط فورا أي حزمة واردة تزعم أنها رد ولم يُفتح لها اتصال أصلا.\n- **المنطقة منزوعة السلاح (DMZ)**: تعزل الخوادم المكشوفة للإنترنت عن قواعد البيانات الحساسة بالداخل.\n- **mTLS مقابل TLS**: يثبت الطرفان معا هويتهما بشهادات X.509، وهو أساس الثقة الصفرية بين الخدمات.\n- **نفق VPN (Tunnel Mode)**: يشفر حزمة IP الداخلية كاملة داخل حزمة خارجية موثقة.\n- **صد الإغراق والتزوير**: تحمي **SYN Cookies** الطابور بتشفير الحالة في ISN بلا ذاكرة؛ ويقمع ترشيح مصدر الشبكة هجمات **تضخيم UDP**؛ ويوقّع **DNSSEC** السجلات لمنع التزوير."
                }
              },
              {
                id: "sec-net-sec-viz",
                type: "interactive",
                isRequired: true,
                interactiveModuleId: "network-packet-visualizer",
                title: { en: "Inspect Encrypted Tunnels & Firewall Rules", ar: "محاكاة تصفية الحزم ومسارات الشبكة المؤمنة" },
                content: {
                  en: "Walk through Layer-3/4 headers and TLS/routing behavior using the Network Packet Visualizer.",
                  ar: "اختبر مسار الحزم وفحص الترويسات والأمان في محاكي الشبكة التفاعلي."
                }
              }
            ]
          }
        ]
      })
    ]
  })
};
