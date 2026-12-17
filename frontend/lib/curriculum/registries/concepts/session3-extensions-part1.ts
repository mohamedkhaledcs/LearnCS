import type { LearningSession } from "../../schema/concept";

export const SESSION3_EXTENSIONS_PART1: Record<string, LearningSession[]> = {
  "unit-computer-basics-foundations": [
    {
      id: "sess-cb-io-boot-hierarchy",
      title: {
        en: "Memory Hierarchy Speeds, Interrupts & Boot Sequence",
        ar: "تسلسل الذاكرة المخبئية، المقاطعات، وتسلسل إقلاع النظام"
      },
      description: {
        en: "Master concrete nanosecond-to-millisecond storage latencies, trace hardware IRQ interrupts across CPU cycles, and walk through UEFI initialization down to kernel handoff.",
        ar: "أتقن الفوارق الزمنية الفعلية بين مستويات الذاكرة من النانوثانية إلى المللي ثانية، وتتبّع مقاطعات العتاد وخطوات الإقلاع من UEFI إلى تسليم التحكم للنواة."
      },
      objectives: {
        en: [
          "Compare latency ratios across CPU Registers, L1/L2/L3 SRAM caches, DRAM, NVMe SSD, and HDD",
          "Explain how hardware interrupt requests (IRQs) avoid wasteful CPU busy-waiting during slow I/O",
          "Trace the boot chain: Power-On Self-Test (POST), UEFI firmware, bootloader, kernel init, and user shell"
        ],
        ar: [
          "مقارنة أزمنة الوصول الفعلية بين المسجلات وذاكرة الكاش وDRAM وأقراص NVMe وHDD",
          "شرح كيف تتجنب مقاطعات العتاد إهدار دورات المعالج أثناء انتظار الإدخال والإخراج",
          "تتبّع سلسلة الإقلاع من الفحص الأولي POST وUEFI ومحمل الإقلاع حتى النواة"
        ]
      },
      displayOrder: 3,
      estimatedMinutes: 30,
      requiresAssessment: true,
      assessmentQuestionCount: 5,
      passPercentage: 60,
      externalReferences: [
        {
          title: "OSDev Wiki: Boot Sequence Overview",
          url: "https://wiki.osdev.org/Boot_Sequence",
          type: "documentation",
          source: "OSDev Wiki",
          category: "Hardware & Boot",
          language: "bilingual",
          description: {
            en: "Detailed technical reference covering firmware handoff, bootloader stages, and protected mode initialization.",
            ar: "مرجع تقني يشرح مراحل الإقلاع من العتاد الثابت حتى تحميل النواة."
          }
        },
        {
          title: "Computer Latency Numbers Every Programmer Should Know",
          url: "https://roadmap.sh/computer-science",
          type: "roadmap",
          source: "roadmap.sh",
          category: "Computer Architecture",
          language: "bilingual",
          description: {
            en: "Visual architecture perspective linking CPU registers, cache hierarchies, RAM buses, and NVMe storage.",
            ar: "خارطة معمارية تربط المسجلات والذاكرة المخبئية والذاكرة الرئيسية والتخزين."
          }
        }
      ],
      sections: [
        {
          id: "sec-cb-s3-theory",
          type: "theory",
          isRequired: true,
          title: {
            en: "Why Storage Tiers Exist: Latency Ratios & The Boot Pipeline",
            ar: "لماذا تتعدد طبقات الذاكرة؟ نسب السرعة ومسار الإقلاع الكامل"
          },
          content: {
            en: `Engineers build a **Memory Hierarchy** because physics forces a strict trade-off between **speed per bit** and **cost per gigabyte**:

| Memory Tier | Typical Capacity | Access Latency | Key Hardware Role |
| :--- | :--- | :--- | :--- |
| CPU Registers | ~KB (tens of words) | ~0.3 - 0.5 ns (1 cycle) | Immediate ALU operands |
| L1 / L2 SRAM Cache | 64 KB - 2 MB/core | ~1 - 4 ns | Hot instructions & array blocks |
| Main DRAM (RAM) | 8 GB - 64 GB | ~60 - 100 ns | Active process heaps, stacks, OS |
| NVMe SSD Flash | 512 GB - 4 TB | ~50,000 ns (50 us) | Persistent files & swap backing |

Notice the dramatic orders-of-magnitude gap: a single uncached **DRAM access (~100 ns)** costs roughly as much time as **200 register instructions**, and an **SSD page read (~50,000 ns)** takes **500x longer than RAM**. Because the CPU cannot stall idle waiting milliseconds for a disk or network packet, peripherals raise an electrical **Hardware Interrupt (IRQ)** once data arrives. The CPU pauses its current user thread, jumps to the Interrupt Vector Table entry in Kernel Mode, drains the buffer, and resumes cleanly.

### How the Computer Awakens on Power-On
1. **Firmware (BIOS / UEFI)** executes from motherboard flash ROM, runs hardware diagnostics (**POST**), and enumerates PCIe/storage controllers.
2. **Bootloader** (e.g., GRUB or Windows Boot Manager) loads the compressed **OS Kernel image** from the EFI System Partition into DRAM.
3. **Kernel Initialization** switches the CPU to protected/long mode with virtual paging enabled, probes drivers, mounts the root filesystem, and launches **PID 1** (\`init\` / \`systemd\`) to start user space.`,
            ar: `تصمّم الحواسيب **هرم الذاكرة (Memory Hierarchy)** لأن الفيزياء والتصنيع يفرضان موازنة صارمة بين السرعة والتكلفة لكل بايت:

| طبقة الذاكرة | السعة المعتادة | زمن الوصول | الدور الهندسي |
| :--- | :--- | :--- | :--- |
| سجلات المعالج | بضع عشرات من الكلمات | ~0.3 - 0.5 نانو ثانية | المعاملات الفورية لوحدة ALU |
| كاش L1 / L2 (SRAM) | 64 KB - 2 MB للنواة | ~1 - 4 نانو ثانية | الأوامر والبيانات المتكررة |
| الذاكرة الرئيسية DRAM | 8 GB - 64 GB | ~60 - 100 نانو ثانية | البرامج النشطة ونظام التشغيل |
| قرص NVMe SSD | 512 GB - 4 TB | ~50,000 نانو ثانية | التخزين الدائم للملفات |

القراءة من **DRAM** أبطأ بنحو **200 مرة** من السجلات، وقراءة صفحة من **SSD** أبطأ بمئات المرات من RAM. لذلك بدلاً من إهدار وقت المعالج في فحص الجهاز بشكل متكرر، يُرسل الجهاز **مقاطعة عتاد (Hardware Interrupt / IRQ)** فور جاهزية البيانات، فيعلّق المعالج البرنامج الحالي مؤقتاً، وينتقل لروتين النواة المخصص في جدول المقاطعات، ثم يعود لمتابعة التنفيذ دون خسارة.

### تسلسل الإقلاع عند الضغط على زر التشغيل
1. **البرنامج الثابت (UEFI/BIOS)** ينفذ فحص العتاد **POST** ويهيئ وحدات التخزين.
2. **محمل الإقلاع (Bootloader)** يحمّل ملف النواة من قرص النظام إلى DRAM.
3. **تهيئة النواة (Kernel Init)** تفعّل عنونة الذاكرة الافتراضية وتشغل برامج التشغيل ثم تطلق أول عملية **PID 1** لبدء بيئة المستخدم.`
          }
        },
        {
          id: "sec-cb-s3-code",
          type: "code",
          isRequired: true,
          title: {
            en: "Modeling Cache Locality & Interrupt-Driven I/O Cycles",
            ar: "نمذجة زمن الوصول المخبئي والمقاطعات في دورات التنفيذ"
          },
          codeLanguage: "python",
          codeSnippet: `def simulate_access_cost(hits_l1: int, hits_ram: int, disk_irqs: int) -> dict:
    # Latency in nanoseconds (approx modern hardware)
    l1_ns = hits_l1 * 1
    ram_ns = hits_ram * 100
    irq_setup_ns = disk_irqs * 1_500   # trap + context save
    ssd_ns = disk_irqs * 50_000
    total_ns = l1_ns + ram_ns + irq_setup_ns + ssd_ns
    return {
        "total_us": round(total_ns / 1000, 2),
        "ram_share_pct": round((ram_ns / total_ns) * 100, 1),
        "io_share_pct": round(((ssd_ns + irq_setup_ns) / total_ns) * 100, 1),
    }

print(simulate_access_cost(hits_l1=5000, hits_ram=200, disk_irqs=2))`,
          expectedOutput: `{'total_us': 128.0, 'ram_share_pct': 15.6, 'io_share_pct': 80.5}`,
          content: {
            en: `Notice how even **2 single SSD disk reads** out of 5,202 operations consume **80.5% of total elapsed time** (\`103 us\` vs only \`5 us\` for 5,000 L1 cache accesses). Each step teaches two durable engineering intuitions:
1. Keep hot inner loops working inside **contiguous arrays** so hardware prefetchers pull consecutive elements into L1/L2 cache before the CPU even requests them.
2. Buffer disk and network transfers in large chunks (for example 4 KB blocks or 64 KB batches) so the fixed kernel IRQ + trap overhead is amortized over thousands of bytes rather than paid per byte.`,
            ar: `لاحظ أن عمليتي قراءة فقط من القرص **SSD** وسط 5,200 عملية ذاكرة استهلكتا **80.5% من إجمالي الزمن الكلي** (\`103\` ميكروثانية مقابل \`5\` ميكروثانٍ فقط لخمسة آلاف عملية من كاش L1). نستخلص قاعدتين أساسيتين لأداء الأنظمة:
1. نظّم بيانات الحلقات المتكررة في مصفوفات متجاورة كي تستفيد وحدة الجلب المسبق في المعالج من السطر المخبئي (Cache Line).
2. جمّع عمليات القراءة والكتابة في مخازن كبيرة (مثل 4 KB أو 64 KB) لتوزيع تكلفة مقاطعة العتاد وتبديل الوضع على آلاف البايتات بدلاً من دفعها لكل بايت منفرد.`
          },
          questions: [
            {
              id: "chk-cb-s3-a",
              question: {
                en: "Which event hands hardware control directly from motherboard firmware (UEFI/BIOS) toward starting the OS?",
                ar: "ما الخطوة التي تنقل التحكم مباشرة من البرنامج الثابت على اللوحة الأم (UEFI/BIOS) نحو تشغيل نظام التشغيل؟"
              },
              options: [
                { id: "a", text: { en: "Launching interactive user-space GUI browser windows immediately", ar: "تشغيل نوافذ المتصفح في وضع المستخدم قبل فحص الذاكرة" } },
                { id: "b", text: { en: "Loading the bootloader from the EFI partition to load the kernel", ar: "تشغيل محمل الإقلاع من قسم النظام لتحميل نواة التشغيل إلى RAM" } },
                { id: "c", text: { en: "Moving persistent user documents out of SSD into CPU registers", ar: "نقل ملفات المستخدم الدائمة مباشرة من SSD إلى سجلات المعالج" } },
                { id: "d", text: { en: "Disabling virtual memory translation for the entire OS session", ar: "تعطيل ترجمة الذاكرة الافتراضية طوال فترة تشغيل الجهاز" } }
              ],
              correctAnswerId: "b",
              explanation: {
                en: "After POST checks hardware, UEFI invokes the Bootloader on the EFI System Partition, which reads the OS kernel image into DRAM and transfers control to it.",
                ar: "بعد نجاح فحص POST، يشغل UEFI محمل الإقلاع لقراءة نواة النظام إلى الذاكرة RAM وتسليم التحكم لها."
              }
            }
          ]
        },
        {
          id: "sec-cb-s3-lab",
          type: "interactive",
          interactiveModuleId: "cpu-cycle-visualizer",
          isRequired: true,
          title: {
            en: "Interactive Experiment: Stepping Fetch-Decode-Execute Under Latency Gaps",
            ar: "تجربة تفاعلية: مراقبة دورات الجلب والتنفيذ وفجوة السرعة"
          },
          content: {
            en: `Use the CPU Cycle Visualizer to inspect how memory reads interact with instruction throughput:
- **Step 1**: Watch an arithmetic instruction operating purely between CPU registers complete without waiting on external buses.
- **Step 2**: Observe a \`LOAD\` instruction stalling until the memory controller returns bytes over the DRAM bus into the destination register.
- **Step 3**: Compare the Register File state before and after Kernel Trap/Return transitions: every register must reflect the interrupted task cleanly upon restore.`,
            ar: `استخدم محاكي دورة المعالج لاستكشاف تفاعل قراءة الذاكرة مع تدفق الأوامر:
- **الخطوة 1**: تتبّع تعليمة حسابية تعمل بالكامل بين السجلات دون انتظار نواقل الذاكرة الخارجية.
- **الخطوة 2**: لاحظ تعليمة \`LOAD\` وانتظار استجابة الذاكرة الرئيسية عبر الناقل.
- **الخطوة 3**: راقب حالة السجلات وعدّاد البرنامج \`PC\` وتأكد من حفظها واسترجاعها بدقة أثناء المقاطعة.`
          }
        },
        {
          id: "sec-cb-s3-summary",
          type: "summary",
          isRequired: true,
          title: {
            en: "Architecture & Boot Mastery Checklist",
            ar: "قائمة الإتقان لمعمارية الحاسوب والإقلاع"
          },
          content: {
            en: `- **Speed vs Capacity**: Registers (~0.5 ns) -> L1/L2 (~2 ns) -> DRAM (~100 ns) -> NVMe SSD (~50 us).
- **Interrupt Efficiency**: Hardware IRQs prevent spinning CPU loops while disks/NICs operate slowly in the background.
- **Clean Privilege Separation**: User applications request disk, sockets, or memory via explicit **System Calls**, never by writing hardware ports directly.
- **Cold Boot Chain**: Power -> Firmware POST -> Bootloader -> Kernel Init & Drivers -> User Processes.`,
            ar: `- **الموازنة الفيزيائية**: السجلات (~0.5 ns) ثم الكاش (~2 ns) ثم DRAM (~100 ns) ثم SSD (~50 us).
- **كفاءة المقاطعات**: تمنع مقاطعات العتاد استنزاف المعالج بالانتظار المتكرر (Polling).
- **حماية النواة**: تطلب التطبيقات الموارد عبر نداءات النظام System Calls وليس بالتخاطب المباشر مع العتاد.
- **سلسلة الإقلاع**: الطاقة ثم POST ثم محمل الإقلاع ثم النواة ثم عمليات المستخدم.`
          },
          questions: [
            {
              id: "chk-cb-s3-b",
              question: {
                en: "Why are Hardware Interrupts (IRQs) superior to tight polling loops when waiting 10 ms for a network packet?",
                ar: "لماذا تتفوق مقاطعات العتاد (IRQs) على حلقات الانتظار المستمر عند انتظار حزمة شبكة لمدة 10 مللي ثانية؟"
              },
              options: [
                { id: "a", text: { en: "Polling requires resetting UEFI firmware after every incoming packet", ar: "يتطلب الانتظار المستمر إعادة تشغيل UEFI مع كل حزمة واردة" } },
                { id: "b", text: { en: "IRQs bypass encryption checks permanently inside user applications", ar: "تلغي المقاطعات الحاجة لفحص الصلاحيات والتشفير نهائياً" } },
                { id: "c", text: { en: "IRQs let the CPU run other tasks until hardware signals readiness", ar: "تتيح المقاطعات للمعالج تنفيذ مهام أخرى حتى يعلن العتاد الجاهزية" } },
                { id: "d", text: { en: "Interrupts physically store packets directly inside ALU flip-flops", ar: "تخزن المقاطعات حزم الشبكة فعلياً داخل وحدة الحساب ALU" } }
              ],
              correctAnswerId: "c",
              explanation: {
                en: "During 10 ms of wait time, a 3 GHz CPU could run ~30 million clock cycles on other threads; IRQs let the OS schedule useful work instead of burning energy polling.",
                ar: "في 10 مللي ثانية يستطيع المعالج تنفيذ عشرات الملايين من الدورات لمهام أخرى بدلاً من إهدارها في فحص متكرر بلا فائدة."
              }
            }
          ]
        }
      ]
    }
  ],

  "unit-binary-arithmetic-encoding": [
    {
      id: "sess-bin-half-full-adder-alu",
      title: {
        en: "Half Adders, Ripple Carry ALU & Bitwise Overflow Detection",
        ar: "الجامع النصفي والكامل ومضاعف الحمل واكتشاف التجاوز الثنائي"
      },
      description: {
        en: "Bridge Boolean logic gates directly into arithmetic silicon: wire Half Adders into Full Adders, track carry propagation, and detect signed vs unsigned overflow flags in ALUs.",
        ar: "اربط البوابات المنطقية مباشرة بتصنيع دوائر الجمع داخل المعالج: من الجامع النصفي والكامل إلى تعاقب الحمل واكتشاف تجاوز السعة الموقع وغير الموقع."
      },
      objectives: {
        en: [
          "Derive Half Adder Sum (A XOR B) and Carry (A AND B) using fundamental logic gates",
          "Chain 1-bit Full Adders via Carry-In / Carry-Out signals to perform N-bit binary addition",
          "Distinguish Unsigned Carry-Out overflow from Signed Two's Complement overflow conditions"
        ],
        ar: [
          "استنتاج معادلتي الجامع النصفي المجموع والحمل باستخدام بوابتي XOR وAND",
          "ربط الجامعات الكاملة عبر إشارات الحمل لتنفيذ جمع الأعداد متعددة البتات",
          "التمييز الدقيق بين تجاوز الأعداد غير الموقعة وتجاوز الأعداد الموقعة (Two's Complement)"
        ]
      },
      displayOrder: 3,
      estimatedMinutes: 30,
      requiresAssessment: true,
      assessmentQuestionCount: 5,
      passPercentage: 60,
      externalReferences: [
        {
          title: "NAND2Tetris: Boolean Arithmetic & ALU Design",
          url: "https://www.nand2tetris.org/",
          type: "documentation",
          source: "NAND2Tetris",
          category: "Digital Logic",
          language: "bilingual",
          description: {
            en: "Classic build-from-scratch architecture course constructing adders and full ALUs purely out of NAND gates.",
            ar: "منهج لبناء الجامع الثنائي ووحدة ALU بالكامل انطلاقاً من البوابات الأساسية."
          }
        },
        {
          title: "cppreference: Bit Manipulation Utilities (<bit>)",
          url: "https://en.cppreference.com/w/cpp/header/bit",
          type: "documentation",
          source: "cppreference",
          category: "Bitwise Systems",
          language: "bilingual",
          description: {
            en: "Standard C++ bitwise counting, power-of-two checks, and safe bit rotation utilities.",
            ar: "مرجع دوال التعامل مع البتات القياسية في لغة C++."
          }
        }
      ],
      sections: [
        {
          id: "sec-bin-s3-theory",
          type: "theory",
          isRequired: true,
          title: {
            en: "From Gates to Silicon Arithmetic: Adders & Overflow Flags",
            ar: "من البوابات المنطقية إلى المعالج: دوائر الجمع وأعلام التجاوز"
          },
          content: {
            en: `Every integer addition executed inside a processor starts from **two simple logic circuits**:

### 1. Half Adder vs Full Adder
- **Half Adder** adds two single bits \`A, B\`: \`Sum = A XOR B\`, \`Carry = A AND B\`. It has no input for a carry arriving from a less-significant bit column.
- **Full Adder** accepts three inputs \`(A, B, Cin)\`: \`Sum = (A XOR B) XOR Cin\` and \`Cout = (A AND B) OR ((A XOR B) AND Cin)\`. Chaining 64 Full Adders side by side forms a 64-bit **Ripple-Carry Adder**. (Real CPUs accelerate carry propagation with **Carry-Lookahead** gates to avoid waiting linearly across 64 stages.)

### 2. Two Separate Types of Integer Overflow
Hardware ALUs update **two distinct status flags** on every addition because hardware does not guess whether your code treats bits as signed or unsigned:
- **Carry Flag (CF) - Unsigned Overflow**: Triggered when a \`Cout = 1\` spills out of the highest MSB bit (for example in 8-bit unsigned: \`250 + 10 = 4\` with \`CF = 1\`).
- **Overflow Flag (OF) - Signed Two's Complement Overflow**: Occurs ONLY when **adding two same-sign numbers produces the opposite sign** (e.g., two positives yielding negative: \`+100 + +50 -> -106\` in 8-bit \`int8\`). Adding a positive and negative signed number can **never** overflow!`,
            ar: `كل عملية جمع صحيحة داخل وحدة الحساب والمنطق تتشكل من تركيب دائرتين منطقيتين أساسيتين:

### 1. الجامع النصفي مقابل الجامع الكامل
- **الجامع النصفي (Half Adder)** يجمع بتّين \`A, B\` فقط: المجموع \`A XOR B\` والحمل \`A AND B\`. لكنه لا يقبل حملاً قادماً من المرتبة الأقل.
- **الجامع الكامل (Full Adder)** يقبل ثلاثة مدخلات \`(A, B, Cin)\`: المجموع \`(A XOR B) XOR Cin\` والحمل الخارج \`(A AND B) OR ((A XOR B) AND Cin)\`. بربط 64 وحدة متتالية نحصل على جامع 64 بت، وتستخدم المعالجات الحديثة دوائر استباق الحمل (Carry-Lookahead) لتسريع الانتشار.

### 2. علم التجاوز غير الموقع مقابل التجاوز الموقع
تحدّث وحدة الحساب علمين منفصلين لأنها تنفذ جمع البتات دون افتراض التفسير:
- **علم الحمل (CF)**: يرتفع عند خروج حمل من البت الأعلى للأعداد غير الموقعة (مثال: \`250 + 10 = 4\` في 8 بت).
- **علم التجاوز الموقع (OF)**: يحدث حصراً عندما **يُنتج جمع عددين من نفس الإشارة نتيجةً بإشارة مخالفة** (مثل \`+100 + +50 = -106\` في \`int8\`). جمع عدد موجب مع سالب لا يسبب تجاوزاً أبداً.`
          }
        },
        {
          id: "sec-bin-s3-code",
          type: "code",
          isRequired: true,
          title: {
            en: "Simulating a 4-Bit Ripple-Carry Adder & Overflow Check",
            ar: "محاكاة جامع 4 بت بالكود واكتشاف تجاوز الإشارة"
          },
          codeLanguage: "python",
          codeSnippet: `def full_adder(a: int, b: int, cin: int) -> tuple[int, int]:
    axb = a ^ b
    return axb ^ cin, (a & b) | (axb & cin)

def add_4bit(x: int, y: int) -> dict:
    cin = 0
    result = 0
    last_two_carries = [0, 0]
    for bit in range(4):
        a, b = (x >> bit) & 1, (y >> bit) & 1
        s, cout = full_adder(a, b, cin)
        result |= (s << bit)
        if bit == 2:
            last_two_carries[0] = cout
        if bit == 3:
            last_two_carries[1] = cout
        cin = cout
    signed_val = result - 16 if (result & 8) else result
    return {
        "bits": format(result, "04b"),
        "unsigned": result,
        "signed": signed_val,
        "CF_unsigned_overflow": last_two_carries[1] == 1,
        "OF_signed_overflow": (last_two_carries[0] ^ last_two_carries[1]) == 1,
    }

print("5 + 4 (int4):", add_4bit(5, 4))    # +5 + +4 overflows signed int4 range [-8..7]!`,
          expectedOutput: `5 + 4 (int4): {'bits': '1001', 'unsigned': 9, 'signed': -7, 'CF_unsigned_overflow': False, 'OF_signed_overflow': True}`,
          content: {
            en: `Study the exact silicon trick revealed by \`last_two_carries[0] ^ last_two_carries[1]\` (\`Cin_MSB XOR Cout_MSB\`):
1. Adding \`5 (0101) + 4 (0100)\` produces bit pattern \`1001\`: completely valid as unsigned \`9\` (\`CF = False\`), YET interpreted as signed \`int4\` (\`[-8..7]\`) the answer wrapped to \`-7\` (\`OF = True\`)!
2. Notice why \`Cin_into_sign_bit XOR Cout_from_sign_bit\` detects Two's Complement overflow in 1 gate across ANY bit-width without checking signs manually!`,
            ar: `تأمل القاعدة الذهبية المستخدمة في المعالجات: \`Cin_MSB XOR Cout_MSB\` (مقارنة الحمل الداخل إلى بت الإشارة بالحمل الخارج منه):
1. عند جمع \`5 (0101) + 4 (0100)\` ينتج \`1001\`؛ هذا صحيح تماماً كعدد غير موقع \`9\` (\`CF = False\`)، لكنه يتجاوز مدى \`int4\` الموقع (\`[-8..7]\`) فينقلب إلى \`-7\` ويرتفع \`OF = True\`.
2. اختلاف الحمل الداخل للبت الأخير عن الحمل الخارج منه يكشف فوراً تجاوز Two's Complement ببوابة XOR واحدة بغض النظر عن عرض البتات.`
          },
          questions: [
            {
              id: "chk-bin-s3-a",
              question: {
                en: "Which logic gate combination computes BOTH Sum and Carry bits in a binary Half Adder?",
                ar: "أي زوج من البوابات المنطقية يحسب كلاً من المجموع (Sum) والحمل (Carry) في الجامع النصفي؟"
              },
              options: [
                { id: "a", text: { en: "Sum = A XOR B and Carry = A AND B", ar: "المجموع A XOR B والحمل A AND B" } },
                { id: "b", text: { en: "Sum = A OR B and Carry = A NAND B", ar: "المجموع A OR B والحمل A NAND B" } },
                { id: "c", text: { en: "Sum = A AND B and Carry = A NOR B", ar: "المجموع A AND B والحمل A NOR B" } },
                { id: "d", text: { en: "Sum = NOT A and Carry = A OR B", ar: "المجموع NOT A والحمل A OR B" } }
              ],
              correctAnswerId: "a",
              explanation: {
                en: "1 + 1 yields Sum = 0 (1 XOR 1) and Carry = 1 (1 AND 1); all other bit pairs agree cleanly.",
                ar: "لأن جمع 1 + 1 يعطي مجموعاً 0 عبر بوابة XOR وحملاً 1 عبر بوابة AND، وتنطبق نفس المعادلة على باقي الحالات."
              }
            }
          ]
        },
        {
          id: "sec-bin-s3-lab",
          type: "interactive",
          interactiveModuleId: "truth-table-visualizer",
          isRequired: true,
          title: {
            en: "Interactive Lab: Verifying Half Adder & De Morgan Gates",
            ar: "التجربة التفاعلية: التحقق من بوابات الجامع النصفي وقانون دي مورغان"
          },
          content: {
            en: `Open the Truth Table Visualizer above and test these hardware identities:
- **Check 1 (XOR Difference)**: Verify \`A XOR B\` equals \`1\` strictly when \`A\` and \`B\` differ - forming the exact single-bit addition \`Sum\` column.
- **Check 2 (AND Carry)**: Observe \`A AND B\` activating solely when \`A = 1\` and \`B = 1\`, generating the hardware carry signal.
- **Check 3 (NAND Universality)**: Notice \`NAND\` can rebuild \`NOT\`, \`AND\`, and \`OR\` gates, which is why real CMOS chips minimize transistor counts via NAND/NOR topologies.`,
            ar: `استخدم محاكي جدول الصواب لاختبار البوابات المكوّنة لوحدة الحساب:
- **التجربة 1**: تحقق أن بوابة \`XOR\` تخرج \`1\` فقط عند اختلاف المدخلين، وهي نفس عمود المجموع الثنائي.
- **التجربة 2**: لاحظ أن \`AND\` تعطي \`1\` فقط عند \`1 + 1\`، وهي نفس عمود الحمل.
- **التجربة 3**: راقب كيف تبني بوابات \`NAND\` أي بوابة منطقية أخرى في الشرائح السيليكونية.`
          }
        },
        {
          id: "sec-bin-s3-summary",
          type: "summary",
          isRequired: true,
          title: {
            en: "Digital Logic & Hardware Arithmetic Summary",
            ar: "خلاصة المنطق الرقمي والحساب داخل المعالج"
          },
          content: {
            en: `- **Half vs Full Adder**: Full Adders propagate Carry-In from previous columns cleanly to build arbitrarily wide word adders.
- **Signed Overflow Rule**: Adding two numbers of opposite signs NEVER overflows; same-sign additions overflow whenever \`Sign(result) != Sign(inputs)\`.
- **Subtractor Trick**: Subtracting \`A - B\` uses the exact same Adder hardware by inverting \`B\` and setting \`Cin = 1\` (\`A + (~B + 1)\`).`,
            ar: `- **الجامع النصفي والكامل**: يدعم الجامع الكامل إشارة \`Cin\` لبناء جامعات 32 و64 بت متصلة.
- **قاعدة التجاوز الموقع**: جمع مختلفَي الإشارة لا يتجاوز أبداً، بينما يرتفع \`OF\` إذا تغيرت إشارة مجموع متشابهَي الإشارة.
- **وحدة الطرح**: تُنفّذ العملية \`A - B\` داخل نفس دائرة الجمع عبر عكس بتات \`B\` وإدخال \`Cin = 1\`.`
          },
          questions: [
            {
              id: "chk-bin-s3-b",
              question: {
                en: "How does a CPU ALU typically compute A - B without dedicating a completely separate subtraction adder circuit?",
                ar: "كيف تنفذ وحدة ALU عملية الطرح A - B غالباً دون بناء دائرة طرح مستقلة بالكامل؟"
              },
              options: [
                { id: "a", text: { en: "By dividing both values inside L2 cache before resetting all signed bits", ar: "بقسمة القيمتين في ذاكرة L2 قبل تصفير جميع بتات الإشارة" } },
                { id: "b", text: { en: "By inverting bits of B (NOT B) and feeding Cin = 1 into the existing adder", ar: "بعكس بتات B وإدخال حمل أولي Cin = 1 إلى نفس دائرة الجمع" } },
                { id: "c", text: { en: "By disabling Overflow flags so unsigned wrap behaves like division", ar: "بتعطيل أعلام التجاوز كي يعمل الالتفاف غير الموقع كعملية قسمة" } },
                { id: "d", text: { en: "By executing two software OS syscalls inside user space loops", ar: "بتشغيل نداءين للنظام في وضع المستخدم داخل حلقة تكرارية" } }
              ],
              correctAnswerId: "b",
              explanation: {
                en: "In Two's Complement arithmetic, -B = (~B) + 1. Inverting B through XOR gates controlled by a Subtract flag and setting initial Cin = 1 computes A - B on the exact same adder.",
                ar: "في نظام المتمم الثنائي فإن `-B = (~B) + 1`؛ لذا يعكس المعالج بتات `B` ويضبط `Cin = 1` ليعمل نفس الجامع كطارح."
              }
            }
          ]
        }
      ]
    }
  ],

  "unit-internet-web-basics": [
    {
      id: "sess-iwb-tls-cookies-cors",
      title: {
        en: "HTTPS Encryption, Browser Caching, Cookies & DevTools",
        ar: "تشفير HTTPS، التخزين المؤقت في المتصفح، الكوكيز، وأدوات الفحص"
      },
      description: {
        en: "Connect basic HTTP transport to modern web engineering: trace why TLS shields credentials, configure Cache-Control headers, secure session cookies (HttpOnly/SameSite), and inspect waterfalls.",
        ar: "اربط أساسيات HTTP بهندسة الويب الحديثة: لماذا يحمي TLS كلمات المرور، وكيف تعمل ترويسات Cache-Control، وحماية جلسات الكوكيز، وقراءة مخطط الشبكة."
      },
      objectives: {
        en: [
          "Explain what HTTPS (HTTP over TLS) encrypts vs what metadata (IP/SNI domain) remains visible",
          "Apply Cache-Control directives (max-age, no-store, ETag) to minimize redundant bandwidth",
          "Secure authentication cookies with HttpOnly, Secure, and SameSite attributes against XSS and CSRF"
        ],
        ar: [
          "توضيح ما يشفره HTTPS عبر طبقة TLS مقابل ما يبقى ظاهراً كعنوان IP واسم النطاق SNI",
          "استخدام ترويسات Cache-Control وETag لتقليل التحميل المتكرر للملفات",
          "تأمين الكوكيز عبر خصائص HttpOnly وSecure وSameSite ضد هجمات XSS وCSRF"
        ]
      },
      displayOrder: 3,
      estimatedMinutes: 30,
      requiresAssessment: true,
      assessmentQuestionCount: 5,
      passPercentage: 60,
      externalReferences: [
        {
          title: "MDN: HTTP Caching & ETag Validation",
          url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching",
          type: "documentation",
          source: "MDN",
          category: "Web HTTP",
          language: "bilingual",
          description: {
            en: "Official browser cache freshness rules, max-age, no-store, and conditional 304 Not Modified revalidation.",
            ar: "المرجع الرسمي لآليات التخزين المؤقت في المتصفحات وإعادة التحقق 304."
          }
        },
        {
          title: "MDN: Using HTTP Cookies Securely",
          url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies",
          type: "documentation",
          source: "MDN",
          category: "Web Security",
          language: "bilingual",
          description: {
            en: "Cookie attributes explained: HttpOnly, Secure, SameSite, and session hygiene.",
            ar: "شرح خصائص الكوكيز الأمنية وحماية الجلسات."
          }
        }
      ],
      sections: [
        {
          id: "sec-iwb-s3-theory",
          type: "theory",
          isRequired: true,
          title: {
            en: "Securing & Accelerating Every Web Request: TLS, Cache & Cookies",
            ar: "تأمين وتسريع طلبات الويب: TLS والتخزين المؤقت والكوكيز"
          },
          content: {
            en: `Plain \`HTTP\` sends URLs, query parameters, cookies, and form passwords in **cleartext** across Wi-Fi routers and ISP switches. Wrapping HTTP inside **TLS (\`HTTPS\`)** locks confidentiality, server authenticity (via signed X.509 certificates), and tamper detection while leaving only TCP/IP addresses and destination hostname (SNI) visible on the wire.

### 1. Browser Caching Strategies
- \`Cache-Control: public, max-age=31536000, immutable\`: Ideal for hashed JS/CSS bundles (\`app.9f3a.js\`). Zero network round-trips for repeated visits!
- \`ETag: "v42"\` + \`If-None-Match\`: Browser asks server whether content changed; server responds with tiny **\`304 Not Modified\`** (no body transferred) when still fresh.
- \`Cache-Control: no-store\`: Mandatory for private banking receipts or auth tokens so shared browsers never write responses to disk.

### 2. Securing State Over Stateless HTTP
Because HTTP carries no built-in memory between requests, servers issue session cookies via \`Set-Cookie\`:
- **\`HttpOnly\`**: Blocks client JavaScript (\`document.cookie\`) from stealing the token during an XSS attack.
- **\`Secure\`**: Ensures the browser only attaches the cookie over encrypted \`HTTPS\` links.
- **\`SameSite=Lax\` / \`Strict\`**: Defends against Cross-Site Request Forgery (CSRF) by restricting automatic cookie attachment from third-party sites.`,
            ar: `يرسل بروتوكول \`HTTP\` غير المشفر المسارات والكوكيز وكلمات المرور كنص واضح عبر الشبكة. بينما يغلف **\`HTTPS\`** الاتصالات بطبقة **TLS** لضمان التشفير ومنع التعديل والتحقق من شهادة الخادم، ولا يظهر للمتطفلين سوى عنوان IP واسم النطاق.

### 1. ترويسات تسريع التحميل (Browser Caching)
- \`max-age=31536000, immutable\`: مثالية للملفات الثابتة ذات البصمة الفريدة لمنع إعادة تحميلها نهائياً.
- \`ETag\` مع \`If-None-Match\`: يتحقق المتصفح بخفة، فيرد الخادم برمز **\`304 Not Modified\`** دون إعادة إرسال المحتوى.
- \`no-store\`: ضرورية للبيانات الحساسة لمنع حفظ أي نسخة على القرص المحلي.

### 2. تأمين الكوكيز للحفاظ على الجلسة
لأن HTTP عديم الحالة (Stateless)، تحفظ الخوادم الجلسات عبر \`Set-Cookie\`:
- **\`HttpOnly\`**: تمنع شيفرات JavaScript من قراءة الكوكيز لحمايتها من سرقة XSS.
- **\`Secure\`**: تلزم المتصفح بإرسال الكوكي عبر قنوات HTTPS المشفرة فقط.
- **\`SameSite=Lax\`**: تقلل خطر هجمات CSRF بمنع الإرسال التلقائي من مواقع خارجية غير موثوقة.`
          }
        },
        {
          id: "sec-iwb-s3-code",
          type: "code",
          isRequired: true,
          title: {
            en: "Auditing Secure Response Headers & Conditional ETag Responses",
            ar: "فحص ترويسات الأمان والتخزين المؤقت 304 في استجابة الخادم"
          },
          codeLanguage: "text",
          codeSnippet: `HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
Cache-Control: private, no-cache
ETag: "user-profile-88a1c"
Set-Cookie: sid=9xF4pQ2k; Path=/; HttpOnly; Secure; SameSite=Lax
Strict-Transport-Security: max-age=31536000; includeSubDomains

--- Next Browser Request ---
GET /api/me HTTP/1.1
If-None-Match: "user-profile-88a1c"

--- Cache Hit Validation ---
HTTP/1.1 304 Not Modified`,
          expectedOutput: `304 Not Modified saves JSON payload transfer while HttpOnly + Secure shield sid cookie.`,
          content: {
            en: `Inspect every line in this HTTP exchange carefully:
1. Notice \`no-cache\` does NOT mean "never store"! It means "store locally, but **revalidate with ETag** before reusing cached bytes". Only \`no-store\` forbids writing any cached copy at all.
2. Putting \`HttpOnly; Secure; SameSite=Lax\` on the session token ensures even if a third-party script executes on a sub-widget, \`document.cookie\` yields nothing about \`sid\`.
3. \`Strict-Transport-Security (HSTS)\` prevents TLS downgrade attacks by forcing future visits straight to \`https://\`.`,
            ar: `تأمل كل سطر في هذا التبادل القياسي بين المتصفح والخادم:
1. الترويسة \`no-cache\` لا تمنع التخزين تماماً، بل تعني أعد التحقق عبر \`ETag\` قبل استخدام النسخة المخزنة (بينما \`no-store\` تمنع التخزين كلياً).
2. جمع خصائص \`HttpOnly; Secure; SameSite=Lax\` في الكوكي يمنع سرقته عبر \`document.cookie\` ويحمي من الإرسال غير المصرح به.
3. ترويسة \`HSTS\` تجبر المتصفح على استخدام \`https://\` تلقائياً لمنع هجمات خفض مستوى التشفير.`
          },
          questions: [
            {
              id: "chk-iwb-s3-a",
              question: {
                en: "Which Set-Cookie attribute specifically prevents client-side JavaScript (`document.cookie`) from reading an authentication token?",
                ar: "أي خاصية في الكوكي تمنع شيفرات JavaScript من قراءة رمز الجلسة عبر document.cookie؟"
              },
              options: [
                { id: "a", text: { en: "Path=/ only", ar: "تحديد المسار Path=/ فقط" } },
                { id: "b", text: { en: "Max-Age=3600", ar: "ضبط مدة الصلاحية Max-Age" } },
                { id: "c", text: { en: "HttpOnly", ar: "الخاصية HttpOnly" } },
                { id: "d", text: { en: "Expires header", ar: "تحديد تاريخ الانتهاء Expires" } }
              ],
              correctAnswerId: "c",
              explanation: {
                en: "The HttpOnly flag instructs browsers to transmit the cookie solely in HTTP requests while hiding it completely from the DOM JavaScript environment.",
                ar: "تجعل خاصية HttpOnly المتصفح يرفض كشف الكوكي لبيئة JavaScript مع استمرار إرساله في طلبات الخادم فقط."
              }
            }
          ]
        },
        {
          id: "sec-iwb-s3-lab",
          type: "interactive",
          interactiveModuleId: "network-packet-visualizer",
          isRequired: true,
          title: {
            en: "Interactive Lab: Comparing Cleartext HTTP vs Encrypted TLS Packets",
            ar: "المختبر التفاعلي: مقارنة حزم HTTP العادية مع حزم TLS المشفرة"
          },
          content: {
            en: `Run the Network Packet Visualizer above and trace every encapsulation step:
- **Step 1**: Watch DNS lookup resolve the hostname before TCP establishes its 3-way connection handshake.
- **Step 2**: Observe TLS negotiating cryptographic keys immediately after TCP \`ACK\` and before any HTTP application payload leaves the browser.
- **Step 3**: Notice how repeated HTTP transfers benefit from warm TCP + TLS sessions and cache hits compared to cold initial connections.`,
            ar: `شغّل محاكي حزم الشبكة لتتبّع طبقات التغليف والنقل:
- **الخطوة 1**: لاحظ استعلام DNS للحصول على عنوان IP قبل بدء مصافحة TCP.
- **الخطوة 2**: شاهد تفاوض TLS لتأمين القناة قبل إرسال بيانات HTTP الفعلية.
- **الخطوة 3**: قارن كلفة تأسيس الاتصال لأول مرة بسرعة الطلبات اللاحقة الدافئة.`
          }
        },
        {
          id: "sec-iwb-s3-summary",
          type: "summary",
          isRequired: true,
          title: {
            en: "Web Transport, Caching & Security Checklist",
            ar: "خلاصة أمان وأداء اتصالات الويب"
          },
          content: {
            en: `- **Encryption Always**: Prefer HTTPS everywhere; remember DNS/IP metadata still reveals *which domain* is visited, while TLS protects paths, headers, and payloads.
- **Smart Caching**: Use \`max-age + immutable\` for content-hashed static files, \`ETag\` for fast \`304\` checks, and \`no-store\` for sensitive responses.
- **Cookie Defense**: Combine \`HttpOnly\` (XSS resistance), \`Secure\` (TLS-only), and \`SameSite\` (CSRF mitigation) cleanly on auth tokens.`,
            ar: `- **التشفير الدائم**: استخدم HTTPS لحماية الترويسات وكلمات المرور والمحتوى، وتذكر أن اسم النطاق يبقى ظاهراً في البداية.
- **كفاءة التخزين المؤقت**: فعّل \`immutable\` للملفات المرقمة بالبصمة، و\`ETag\` لردود 304، و\`no-store\` للبيانات السرية.
- **أمان الكوكيز**: اجمع بين \`HttpOnly\` و\`Secure\` و\`SameSite\` لحماية الجلسة.`
          },
          questions: [
            {
              id: "chk-iwb-s3-b",
              question: {
                en: "A server returns `HTTP 304 Not Modified` after checking the client's `If-None-Match` ETag header. What does this achieve?",
                ar: "عندما يرد الخادم برمز `304 Not Modified` بعد فحص `ETag` من المتصفح، ماذا يتحقق؟"
              },
              options: [
                { id: "a", text: { en: "It bypasses all local authentication checks permanently across origins", ar: "يلغي فحص الصلاحيات والمصادقة تماماً في الطلبات القادمة" } },
                { id: "b", text: { en: "It deletes the entire browser storage cache for security", ar: "يمسح كل بيانات التخزين المؤقت في المتصفح لدواعي الأمان" } },
                { id: "c", text: { en: "It confirms the cached asset is still valid without re-sending its body", ar: "يؤكد صلاحية النسخة المخزنة لدى المتصفح دون إعادة إرسال الجسم" } },
                { id: "d", text: { en: "It switches the browser transport protocol from TCP to raw UDP", ar: "يحول قناة الاتصال في المتصفح من TCP إلى UDP تلقائياً" } }
              ],
              correctAnswerId: "c",
              explanation: {
                en: "304 Not Modified signals that the browser's cached copy matches the server's current ETag, saving bandwidth by omitting the response body.",
                ar: "يعني الرمز 304 أن النسخة المحلية ما زالت مطابقة لنسخة الخادم، فيعيد المتصفح استخدامها فوراً ويوفر استهلاك الشبكة."
              }
            }
          ]
        }
      ]
    }
  ],

  "unit-programming-concepts-foundations": [
    {
      id: "sess-prg-linkers-runtimes-debug",
      title: {
        en: "Linkers, Runtimes, Call Stacks & Systematic Debugging",
        ar: "الرابط البرمجي وبيئة التشغيل ومكدس الاستدعاءات والتنقيح المنهجي"
      },
      description: {
        en: "Follow compiled object files through static/dynamic linking, inspect managed VMs vs native runtimes, read crash stack traces cleanly, and replace random prints with scientific debugging.",
        ar: "تتبّع ملفات الكائنات خلال مرحلة الربط الثابت والديناميكي، وقارن الآلات الافتراضية بالتنفيذ الأصلي، وتعلم قراءة مكدس الأخطاء والتنقيح المنهجي."
      },
      objectives: {
        en: [
          "Distinguish compiler syntax/type errors from linker undefined-reference errors",
          "Explain how bytecode runtimes (JVM, .NET CLR) use JIT compilation and garbage collection",
          "Read call stack traces and apply binary-search / hypothesis-driven debugging over guesswork"
        ],
        ar: [
          "التمييز بين أخطاء المترجم النحوية وأخطاء الرابط (Undefined Reference)",
          "شرح عمل الآلات الافتراضية (JVM / .NET) والترجمة اللحظية JIT وجامع القمامة",
          "قراءة تتبع المكدس Stack Trace واستخدام التنقيح المنهجي القائم على الفرضيات"
        ]
      },
      displayOrder: 3,
      estimatedMinutes: 30,
      requiresAssessment: true,
      assessmentQuestionCount: 5,
      passPercentage: 60,
      externalReferences: [
        {
          title: "Harvard CS50: Compilation Pipeline (Preprocess, Compile, Assemble, Link)",
          url: "https://cs50.harvard.edu/x/",
          type: "article",
          source: "Harvard CS50",
          category: "Compilers & Linking",
          language: "bilingual",
          description: {
            en: "Clear breakdown of the four compilation stages turning C source files into executable binaries.",
            ar: "شرح واضح لمراحل التحويل الأربع من الشيفرة المصدرية إلى الملف التنفيذي."
          }
        },
        {
          title: "roadmap.sh: Computer Science Toolchains & Runtimes",
          url: "https://roadmap.sh/computer-science",
          type: "roadmap",
          source: "roadmap.sh",
          category: "Foundations",
          language: "bilingual",
          description: {
            en: "How compilers, linkers, virtual machines, and OS loaders collaborate cleanly.",
            ar: "كيف تتكامل المترجمات والروابط والآلات الافتراضية ومحملات نظام التشغيل."
          }
        }
      ],
      sections: [
        {
          id: "sec-prg-s3-theory",
          type: "theory",
          isRequired: true,
          title: {
            en: "From Object Files to Executables: Linking, Bytecode JIT & Stack Traces",
            ar: "من الملفات الوسيطة إلى التنفيذ: الربط وبيئات التشغيل وتتبّع الأخطاء"
          },
          content: {
            en: `Beginner programmers often treat clicking **Build & Run** as one single opaque button, yet **three distinct specialists** run behind the scenes:

1. **Compiler & Assembler**: Validates grammar and static types per individual source file, translating it into an intermediate **Object File** (\`.o\` / \`.obj\`). If you declare a function signature without writing its body, compilation still succeeds because the compiler trusts another file supplies it!
2. **Linker (\`ld\` / \`link.exe\`)**: Stitches your object files together with math, string, or I/O libraries into one final executable binary. Forgetting a library or misnaming an implementation triggers a **Linker Error (\`undefined reference\`)**, NOT a syntax error.
3. **Runtime / Managed VM (JVM, .NET CLR, V8)**: Instead of compiling directly for one CPU chip, bytecode runtimes verify memory bounds, invoke a **Just-In-Time (JIT)** compiler on hot loops to achieve near-native machine speed, and periodically reclaim unused objects via **Garbage Collection (GC)**.

### Systematic Debugging Method
Never scatter random guesses across your codebase. Follow the scientific loop: **Reproduce deterministically** -> **Read the bottom-to-top Stack Trace** -> **Isolate the smallest failing input** -> **Inspect variable values with breakpoints/watchpoints** before changing any code.`,
            ar: `يظن المبتدئ أن زر التشغيل خطوة واحدة غامضة، لكن الحقيقة أن **ثلاث مراحل متخصصة** تتعاون خلف الكواليس:

1. **المترجم والمجمّع (Compiler & Assembler)**: يتحقق من القواعد النحوية والأنواع لكل ملف على حدة، ويخرجه كملف كائن (\`.o\`). حتى لو استدعيت دالة أُعلن عنها فقط دون كتابة جسمها في هذا الملف، ينجح التجميع مؤقتاً انتظاراً للرابط.
2. **الرابط (Linker)**: يجمع ملفات الكائنات مع مكتبات النظام القياسية في ملف تنفيذي واحد. نسيان تضمين مكتبة أو كتابة تعريف دالة يؤدي إلى **خطأ رابط (Undefined Reference)** وليس خطأً نحوياً.
3. **بيئات التشغيل المدارة (CLR / JVM / V8)**: تشغّل شيفرة وسطية مستقلة عن المعالج، وتستخدم مترجم **JIT** لتحويل الأجزاء المتكررة إلى لغة آلة سريعة مع تنظيف الذاكرة آلياً.

### منهجية التنقيح العلمي للأخطاء
بدلاً من التعديل العشوائي: **أعد إنتاج الخطأ بنفس المدخلات** -> **اقرأ تسلسل الاستدعاءات Stack Trace** -> **قلّص الإدخال لأصغر حالة تفشل** -> **راقب القيم بنقاط التوقف (Breakpoints)** قبل كتابة الإصلاح.`
          }
        },
        {
          id: "sec-prg-s3-code",
          type: "code",
          isRequired: true,
          title: {
            en: "Decoding a Multi-Frame Stack Trace & Linker Symbol Mismatch",
            ar: "تفسير مكدس الاستدعاءات Stack Trace وتمييز أخطاء الربط"
          },
          codeLanguage: "text",
          codeSnippet: `--- 1. Linker Error Example ---
/usr/bin/ld: main.o: in function 'main':
main.cpp:8: undefined reference to 'calculateTax(double)'
collect2: error: ld returned 1 exit status

--- 2. Runtime Exception Stack Trace ---
ZeroDivisionError: division by zero
  at computeAverage (stats.py:14)     <-- exact crash site
  at buildReport    (report.py:29)    <-- caller frame
  at main           (app.py:42)       <-- program entry`,
          expectedOutput: `Read crash site stats.py:14 first, then walk backward to callers report.py:29 and app.py:42.`,
          content: {
            en: `Learn how each diagnostic output pinpoints a completely different toolchain stage:
- **In Output 1 (\`/usr/bin/ld\`)**: \`main.cpp\` compiled syntactically without issue because a header promised \`calculateTax(double)\` existed. Yet the **Linker** could not find its compiled machine body anywhere in the linked object files!
- **In Output 2 (Stack Trace)**: When \`computeAverage\` crashes on empty arrays, inspecting only \`stats.py:14\` might tempt a sloppy patch returning \`0\`. Walking back up to \`report.py:29\` lets you catch empty inputs at the real caller boundary cleanly.`,
            ar: `تعلّم قراءة كل نوع من هذه الرسائل بسرعة ودقة:
- **في المثال الأول (\`ld\`)**: الملف \`main.cpp\` خالٍ من الأخطاء النحوية لأن الترويسة وعدت بوجود الدالة، لكن **الرابط Linker** فشل لأنه لم يعثر على جسم الدالة المترجم ضمن الملفات المربوطة!
- **في المثال الثاني (Stack Trace)**: نبدأ القراءة من السطر الذي وقع فيه الخلل مباشرة (\`stats.py:14\`) ثم نصعد لأعلى عبر الدوال المستدعية لمعرفة أي دالة مررت مصفوفة فارغة منذ البداية.`
          },
          questions: [
            {
              id: "chk-prg-s3-a",
              question: {
                en: "Which toolchain stage emits an `undefined reference to computeTotal()` error when a header prototype exists without a compiled function body?",
                ar: "أي مرحلة في أدوات البناء تُصدر خطأ `undefined reference` عندما يوجد تصريح الدالة في ملف الترويسة دون جسم الدالة؟"
              },
              options: [
                { id: "a", text: { en: "The Linker stage merging object files", ar: "مرحلة الرابط Linker أثناء دمج ملفات الكائنات" } },
                { id: "b", text: { en: "The Lexer tokenizing string comments", ar: "مرحلة المحلل اللفظي عند قراءة التعليقات" } },
                { id: "c", text: { en: "The UEFI BIOS POST check on boot", ar: "فحص العتاد POST داخل برنامج UEFI" } },
                { id: "d", text: { en: "DNS hostname resolution in the OS", ar: "عملية ترجمة أسماء النطاقات عبر DNS" } }
              ],
              correctAnswerId: "a",
              explanation: {
                en: "Individual object files compile cleanly using only declarations; only during final symbol resolution does the Linker verify every referenced function body exists.",
                ar: "تنجح ترجمة كل ملف كائن بالاعتماد على التصريح فقط، ثم يكتشف الرابط Linker غياب جسم الدالة الفعلي أثناء ربط الملفات."
              }
            }
          ]
        },
        {
          id: "sec-prg-s3-lab",
          type: "interactive",
          interactiveModuleId: "cpu-cycle-visualizer",
          isRequired: true,
          title: {
            en: "Interactive Lab: Watching Compiled Instructions Execute on Hardware",
            ar: "المختبر التفاعلي: متابعة تنفيذ التعليمات المترجمة على المعالج"
          },
          content: {
            en: `Use the CPU Cycle Visualizer to verify what a compiled binary produces at runtime:
- **Inspect 1**: Observe high-level assignments converted into discrete machine \`LOAD\`, arithmetic, and \`STORE\` opcodes in memory.
- **Inspect 2**: Step instruction by instruction - exactly how a native debugger (\`gdb\` / VS Code breakpoint stepper) pauses execution inside a compiled call frame.`,
            ar: `استخدم محاكي المعالج لمشاهدة النتيجة النهائية بعد مرحلتي الترجمة والربط:
- **الملاحظة 1**: شاهد كيف تتحول العبارات البرمجية العالية إلى تعليمات آلة متسلسلة مثل الجلب والجمع والتخزين.
- **الملاحظة 2**: تتبّع التنفيذ خطوة بخطوة كما يفعل المنقّح Debugger عند وضع نقاط التوقف.`
          }
        },
        {
          id: "sec-prg-s3-summary",
          type: "summary",
          isRequired: true,
          title: {
            en: "Toolchain & Debugging Mastery Summary",
            ar: "خلاصة سلسلة البناء والتنقيح المنهجي"
          },
          content: {
            en: `- **Compiler vs Linker**: Syntax & type checks happen per file in Compilation; cross-file symbol resolution happens in Linking.
- **AOT vs JIT**: Native ahead-of-time compilers target one CPU ABI directly; JIT VMs balance portability with hot-path native speed.
- **Stack Traces**: Start at the innermost failing line, inspect frames upward to locate bad input origins, and test edge cases deterministically.`,
            ar: `- **المترجم والرابط**: المترجم يراجع النحو والأنواع في كل ملف، بينما يحل الرابط مراجع الدوال عبر الملفات والمكتبات.
- **الترجمة المسبقة مقابل JIT**: الترجمة المسبقة تعطي شيفرة أصلية فوراً، والآلة الافتراضية تحوّل الأجزاء الساخنة عبر JIT أثناء العمل.
- **تتبّع المكدس**: اقرأ من موضع الانهيار صعوداً لتحديد الجذر الحقيقي للبيانات الخاطئة.`
          },
          questions: [
            {
              id: "chk-prg-s3-b",
              question: {
                en: "Why do managed platforms like .NET CLR and JVM combine initial bytecode with a Just-In-Time (JIT) compiler?",
                ar: "لماذا تجمع منصات مثل .NET CLR وJVM بين الشيفرة الوسطية ومترجم JIT اللحظي؟"
              },
              options: [
                { id: "a", text: { en: "To completely avoid all RAM and CPU register hardware", ar: "لتجنب استخدام الذاكرة RAM وسجلات المعالج بالكامل" } },
                { id: "b", text: { en: "To disable type safety checks in user applications", ar: "لتعطيل فحوصات أمان الأنواع في جميع البرامج" } },
                { id: "c", text: { en: "To gain portable binaries while still optimizing hot loops natively", ar: "لتحقيق سهولة النقل مع تسريع الحلقات المتكررة بتعليمات الآلة الأصلية" } },
                { id: "d", text: { en: "To allow CSS stylesheets to directly modify kernel space", ar: "للسماح لملفات التنسيق بتعديل مساحة نواة النظام مباشرة" } }
              ],
              correctAnswerId: "c",
              explanation: {
                en: "Bytecode distributes identically across machines, and the JIT compiles frequently executed functions to native CPU instructions at runtime.",
                ar: "الشيفرة الوسطية تعمل على أي منصة، ومترجم JIT يحوّل الأجزاء الأكثر تنفيذاً إلى تعليمات معالج أصلية فائقة السرعة."
              }
            }
          ]
        }
      ]
    }
  ],

  "unit-variables-foundations": [
    {
      id: "sess-var-precision-float-const",
      title: {
        en: "Floating-Point Precision Limits, Immutability & Conversion Matrix",
        ar: "حدود دقة الأعداد العشرية العائمة، الثبات، ومصفوفة التحويل"
      },
      description: {
        en: "Uncover why 0.1 + 0.2 !== 0.3 in binary IEEE-754 arithmetic, handle financial decimals safely, and master explicit narrowing casts + const-by-default discipline.",
        ar: "اكتشف سبب عدم مساواة 0.1 + 0.2 للقيمة 0.3 في تمثيل IEEE-754، وتعلم حماية الحسابات المالية، واستخدام الثوابت والتحويل الصريح بأمان."
      },
      objectives: {
        en: [
          "Explain why repeating base-10 fractions like 0.1 cannot be stored with exact precision in IEEE-754 floats",
          "Select integer cents / fixed-point / decimal types for currency and epsilon tolerances for physics",
          "Prevent silent precision loss during widening vs narrowing conversions and favor immutable constants"
        ],
        ar: [
          "تفسير سبب عدم دقة تمثيل كسور مثل 0.1 تماماً في نظام IEEE-754 الثنائي",
          "اختيار الوحدات الصحيحة (مثل القروش) أو الأنواع المالية الدقيقة بدلاً من float في الماليات",
          "تجنب فقدان البيانات عند التحويل التضييقي واعتماد الثوابت كخيار افتراضي"
        ]
      },
      displayOrder: 3,
      estimatedMinutes: 30,
      requiresAssessment: true,
      assessmentQuestionCount: 5,
      passPercentage: 60,
      externalReferences: [
        {
          title: "0.30000000000000004.com: Floating Point Math Explained",
          url: "https://0.30000000000000004.com/",
          type: "article",
          source: "0.30000000000000004",
          category: "Floating Point",
          language: "bilingual",
          description: {
            en: "Visual explanation and cross-language demonstration of IEEE-754 binary rounding behavior.",
            ar: "توضيح عملي لسبب تقريب الكسور العشرية في مختلف لغات البرمجة."
          }
        },
        {
          title: "MDN: Number Precision & Safe Integers",
          url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_SAFE_INTEGER",
          type: "documentation",
          source: "MDN",
          category: "Data Types",
          language: "bilingual",
          description: {
            en: "Understand 53-bit significand boundaries and exact integer representation limits in IEEE-754 doubles.",
            ar: "فهم حدود الأعداد الصحيحة الآمنة في تمثيل double ذي 53 بت للدلالة."
          }
        }
      ],
      sections: [
        {
          id: "sec-var-s3-theory",
          type: "theory",
          isRequired: true,
          title: {
            en: "Why 0.1 + 0.2 Is Not Exactly 0.3 & Safe Conversion Rules",
            ar: "سر عدم مساواة 0.1 + 0.2 لـ 0.3 وقواعد التحويل الآمن"
          },
          content: {
            en: `Just as base-10 cannot write \`1 / 3\` finitely (\`0.33333...\`), **base-2 floating point (IEEE-754)** cannot represent \`1 / 10\` (\`0.1\`) in finite binary fractions (\`0.0001100110011..._2\`). A 64-bit \`double\` rounds that infinite binary fraction to 53 significand bits, producing \`0.1 + 0.2 == 0.30000000000000004\`.

### 1. Three Engineering Rules for Numbers
- **Rule A (Money & Invoices)**: Never store dollars/pounds in \`float\` or \`double\`. Store **integer minor units** (e.g. \`long cents = 1999\` for \$19.99) or dedicated arbitrary-decimal types (\`decimal\` in C#, \`BigDecimal\` in Java).
- **Rule B (Floating Comparisons)**: Never test \`a == b\` on floats after arithmetic; test \`Math.abs(a - b) < 1e-9\` (epsilon tolerance).
- **Rule C (Widening vs Narrowing Casts)**: Converting \`int32 -> int64\` or \`float -> double\` (**widening**) keeps all bits intact. Going \`double -> int\` or \`int64 -> int32\` (**narrowing**) drops fractional digits or upper bits silently unless explicitly guarded!

### 2. Default to \`const\` / \`readonly\`
Declaring \`const\` wherever mutation isn't required prevents accidental aliasing reassignments and helps both readers and optimizing compilers reason locally.`,
            ar: `تماماً كما يعجز النظام العشري عن كتابة الكسر \`1/3\` بعدد محدود من الخانات (\`0.3333...\`)، يعجز النظام الثنائي **IEEE-754** عن تمثيل \`0.1\` تمثيلاً منتهياً؛ فيقرّب القيمة إلى أقرب 53 بت دلالة، مما يجعل \`0.1 + 0.2\` يساوي فعلياً \`0.30000000000000004\`.

### 1. ثلاث قواعد هندسية للأعداد
- **الماليات والفواتير**: لا تخزن المبالغ في \`float\` أو \`double\`. استخدم الأعداد الصحيحة بأصغر وحدة (مثل القروش/السنتات) أو نوع \`decimal\` العشري الدقيق.
- **مقارنة الأعداد العائمة**: استبدل \`a == b\` باختبار المسافة المطلقة \`abs(a - b) < 1e-9\`.
- **التحويل الموسّع مقابل المضيّق**: التحويل من \`int32\` إلى \`int64\` آمن تماماً، أما من \`double\` إلى \`int\` فيبتر الجزء العشري وقد يفقد قيماً كبيرة بصمت ما لم تفحص الحدود.

### 2. اعتماد الثوابت (\`const\` / \`readonly\`) افتراضياً
استخدام الثوابت لكل قيمة لا يُفترض تغيرها يحمي شيفرتك من التعديلات الجانبية غير المقصودة ويزيد وضوح البرامج.`
          }
        },
        {
          id: "sec-var-s3-code",
          type: "code",
          isRequired: true,
          title: {
            en: "Comparing Binary Float Drift Against Exact Integer Minor Units",
            ar: "مقارنة انحراف الأعداد العائمة بالدقة الصحيحة للمعاملات المالية"
          },
          codeLanguage: "typescript",
          codeSnippet: `const naiveSum = 0.1 + 0.2;
console.log("naive equality:", naiveSum === 0.3, naiveSum);

const EPS = 1e-9;
console.log("epsilon check:", Math.abs(naiveSum - 0.3) < EPS);

// Production money math in integer cents (never binary float!)
const priceCents: number = 1995; // $19.95
const qty: number = 3;
const totalCents = priceCents * qty;
console.log("exact total USD:", (totalCents / 100).toFixed(2));`,
          expectedOutput: `naive equality: false 0.30000000000000004\nepsilon check: true\nexact total USD: 59.85`,
          content: {
            en: `Walk through the three checks printed above:
1. \`0.1 + 0.2 === 0.3\` returns \`false\` in JS, Python, C++, Java, and C# alike - because IEEE-754 hardware rules govern all mainstream CPUs identically!
2. Using \`Math.abs(a - b) < EPS\` tolerates tiny representation noise in geometry/physics calculations cleanly.
3. Operating purely in integer \`priceCents\` guarantees exact \$59.85 arithmetic across millions of ledger rows without penny rounding leaks.`,
            ar: `تتبّع القيم الثلاث المطبوعة:
1. التعبير \`0.1 + 0.2 === 0.3\` يعطي \`false\` في جميع اللغات الحديثة التي تعتمد معيار IEEE-754 في المعالج!
2. اختبار \`EPS\` مناسب لمقارنة الإحداثيات والحسابات الفيزيائية والهندسية.
3. الحساب بوحدات صحيحة (\`cents\`) يضمن مطابقة محاسبية تامة دون أي ضياع لأجزاء مئوية.`
          },
          questions: [
            {
              id: "chk-var-s3-a",
              question: {
                en: "Which representation eliminates rounding drift completely when summing thousands of e-commerce invoice line items?",
                ar: "أي تمثيل يزيل أخطاء التقريب تماماً عند جمع آلاف بنود الفواتير في المتاجر الإلكترونية؟"
              },
              options: [
                { id: "a", text: { en: "Storing prices as 32-bit binary floats", ar: "تخزين الأسعار في متغيرات float ثنائية 32 بت" } },
                { id: "b", text: { en: "Integer minor units (cents) or base-10 decimal types", ar: "الأعداد الصحيحة لأصغر وحدة (السنت/القرش) أو نوع عشري decimal" } },
                { id: "c", text: { en: "Casting every price dynamically through boolean arrays", ar: "تحويل كل سعر إلى مصفوفة قيم منطقية عند الجمع" } },
                { id: "d", text: { en: "Bit-shifting floating exponents randomly per item", ar: "إزاحة بتات الأس العائم عشوائياً لكل منتج" } }
              ],
              correctAnswerId: "b",
              explanation: {
                en: "Minor integer units (e.g. cents) or dedicated base-10 decimal representations store 0.10 and 0.20 without IEEE-754 binary fraction approximation.",
                ar: "الأعداد الصحيحة للوحدات الصغرى أو النوع العشري base-10 تمثل القيم المالية بدقة تامة دون تقريب ثنائي."
              }
            }
          ]
        },
        {
          id: "sec-var-s3-lab",
          type: "interactive",
          interactiveModuleId: "variables-visualizer",
          isRequired: true,
          title: {
            en: "Interactive Lab: Observing Immutability & Type Width Transitions",
            ar: "المختبر التفاعلي: مراقبة الثبات وتحولات عرض الأنواع في الذاكرة"
          },
          content: {
            en: `Open the Variables Visualizer and run three quick checks:
- **Check 1**: Step through creating \`const\` values and confirm immutability preserves a locked value across subsequent expressions.
- **Check 2**: Inspect how integer division (\`7 / 2 = 3\`) discards remainders differently from floating-point division (\`7.0 / 2.0 = 3.5\`).
- **Check 3**: Track string-vs-number storage slots carefully to avoid accidental string concatenationbugs (\`"5" + 2 -> "52"\`).`,
            ar: `استخدم محاكي المتغيرات لتنفيذ ثلاث تجارب عملية:
- **التجربة 1**: تتبّع تعريف متغيرات \`const\` وتأكد من بقاء قيمتها ثابتة في الذاكرة.
- **التجربة 2**: لاحظ فرق القسمة الصحيحة (\`7 / 2 = 3\`) عن القسمة العائمة (\`3.5\`).
- **التجربة 3**: ميّز خانات النصوص عن الأرقام لتفادي خطأ دمج النصوص غير المقصود.`
          }
        },
        {
          id: "sec-var-s3-summary",
          type: "summary",
          isRequired: true,
          title: {
            en: "Types, Precision & Casting Checklist",
            ar: "خلاصة الأنواع والدقة والتحويل"
          },
          content: {
            en: `- **Never test \`==\` on computed floats**: Compare \`abs(a - b) < eps\`.
- **Never store money in \`float\`/\`double\`**: Always store minor integer units (cents) or base-10 \`decimal\`.
- **Audit narrowing casts**: Casting \`double\` -> \`int\` truncates silently; clamp or validate range before converting.
- **Start with \`const\`**: Unlock mutability only when state truly changes across steps.`,
            ar: `- **تجنب \`==\` مع الأعداد العائمة**: قارن ضمن هامش خطأ \`eps\`.
- **احمِ الأرقام المالية**: استخدم وحدات صحيحة صغرى أو نوع \`decimal\`.
- **راقب التحويل المضيّق**: راجع الحدود قبل التحويل من \`double\` إلى \`int\`.
- **ابدأ بـ \`const\`**: ولا تسمح بالتعديل إلا عند الضرورة الفعلية.`
          },
          questions: [
            {
              id: "chk-var-s3-b",
              question: {
                en: "In statically typed languages like C++ or C#, what happens when casting double x = 9.87 directly into int y = (int)x?",
                ar: "في لغات مثل C++ وC#، ماذا يحدث عند التحويل المباشر للقيمة `double x = 9.87` إلى `int y = (int)x`؟"
              },
              options: [
                { id: "a", text: { en: "It rounds mathematically upward to store 10", ar: "يتم التقريب الرياضي للأعلى ليخزن القيمة 10" } },
                { id: "b", text: { en: "It truncates toward zero and silently stores 9", ar: "يُبتر الجزء العشري باتجاه الصفر ويخزن 9 بصمت" } },
                { id: "c", text: { en: "It triggers a hardware reboot from the UEFI BIOS", ar: "يعيد تشغيل الجهاز تلقائياً من BIOS" } },
                { id: "d", text: { en: "It promotes int automatically into a 128-bit float", ar: "يرقي نوع int تلقائياً إلى عدد عشري بحجم 128 بت" } }
              ],
              correctAnswerId: "b",
              explanation: {
                en: "Integer casting truncates toward zero rather than rounding to nearest, dropping .87 completely unless Math.round() is invoked explicitly first.",
                ar: "التحويل إلى عدد صحيح يبتر الفاصلة العشرية دون تقريب، فيضيع الجزء `.87` وتبقى `9`."
              }
            }
          ]
        }
      ]
    }
  ],

  "unit-conditions-foundations": [
    {
      id: "sess-cond-truth-tables-state",
      title: {
        en: "Exhaustive Matching, De Morgan Refactors & Lookup Dispatch",
        ar: "التفرع الشامل، تبسيط دي مورغان، وجداول التوجيه البديلة"
      },
      description: {
        en: "Refactor deeply nested conditional pyramids into crisp truth-table partitions, simplify negated boolean guards via De Morgan's Laws, and replace giant if/else chains with clean lookup tables.",
        ar: "حوّل الشروط المتداخلة المعقدة إلى حواجز واضحة ومغطاة كلياً، وبسّط النفي المنطقي بقوانين دي مورغان، واستبدل سلاسل الشروط الطويلة بجداول التوجيه."
      },
      objectives: {
        en: [
          "Simplify complex negated compound conditions cleanly using De Morgan's equivalences",
          "Guarantee mutually exclusive, collectively exhaustive branch partitioning with zero dead cases",
          "Replace repetitive 10-branch value-mapping `if/else` ladders with O(1) dictionary/lookup tables"
        ],
        ar: [
          "تبسيط شروط النفي المركبة بوضوح عبر قوانين دي مورغان",
          "ضمان تغطية جميع الحالات الممكنة دون ثغرات صامتة أو فروع ميتة",
          "استبدال سلاسل التفرع الطويلة المخصصة للربط المباشر بجداول القاموس O(1)"
        ]
      },
      displayOrder: 3,
      estimatedMinutes: 30,
      requiresAssessment: true,
      assessmentQuestionCount: 5,
      passPercentage: 60,
      externalReferences: [
        {
          title: "Refactoring Guru: Guard Clauses & Simplifying Conditionals",
          url: "https://refactoring.guru/replace-nested-conditional-with-guard-clauses",
          type: "article",
          source: "Refactoring Guru",
          category: "Control Flow",
          language: "bilingual",
          description: {
            en: "Practical patterns for flattening deep conditional pyramids using early-return guard clauses.",
            ar: "أنماط عملية لتسطيح التفرعات العميقة عبر عبارات الحماية المبكرة."
          }
        },
        {
          title: "MDN: Switch Exhaustiveness & Block Scoping",
          url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/switch",
          type: "documentation",
          source: "MDN",
          category: "Branching",
          language: "bilingual",
          description: {
            en: "Understanding break behavior, default fallback handling, and lexical block braces inside switch cases.",
            ar: "فهم التحكم بجمل التفرع switch وحالات default."
          }
        }
      ],
      sections: [
        {
          id: "sec-cond-s3-theory",
          type: "theory",
          isRequired: true,
          title: {
            en: "Flattening Branch Pyramids: De Morgan, Exhaustiveness & Map Dispatch",
            ar: "تسطيح الشروط المعقدة: دي مورغان والتغطية الشاملة وجداول التوجيه"
          },
          content: {
            en: `Deep nested \`if\` blocks (\`if { if { if { ... } } }\`) multiply cognitive load and hide edge bugs where a fallback path was forgotten. Senior engineers tame complex logic with **three clean transformations**:

1. **Invert & Guard Early**: Instead of wrapping the happy path inside 4 positive nested \`if\` conditions, validate invalid states upfront (\`if (!user) return;\`) so normal business logic stays at column indent 0!
2. **Apply De Morgan's Laws to Untangle Negations**: Humans easily misread \`!(isAdmin || isVerified)\`. Rewriting it as \`!isAdmin && !isVerified\` makes failure conditions immediately crystal clear. Remember:
   - \`!(A || B)\` === \`!A && !B\`
   - \`!(A && B)\` === \`!A || !B\`
3. **Replace Value-Mapping Ladders with Lookup Tables**: If you find 8 \`else if (role === "...") return ...\` lines returning constant rates or labels, a declarative dictionary map \`RATES[role] ?? defaultRate\` removes 20 lines of branching noise, executes in \`O(1)\`, and makes adding roles a 1-line data edit.`,
            ar: `تضاعف الشروط المتداخلة بعمق صعوبة قراءة الشيفرة وتُخفي حالات حافة منسية. يعالج المهندسون تعقيد الشروط عبر **ثلاث تقنيات عملية**:

1. **عبارات الحماية المبكرة (Early Return Guards)**: افحص شروط الرفض في بداية الدالة واخرج مبكراً كي يبقى المسار الطبيعي في مستوى واحد غير متداخل.
2. **تطبيق قانوني دي مورغان لتفكيك النفي**: يربك النفي المجمّع القارئ؛ فالتعبير \`!(isAdmin || isVerified)\` يسهل فهمه فوراً كـ \`!isAdmin && !isVerified\`. تذكر دائماً:
   - \`!(A || B)\` تعادل \`!A && !B\`
   - \`!(A && B)\` تعادل \`!A || !B\`
3. **استبدال السلاسل الطويلة بالخرائط (Lookup Tables)**: عند ربط رموز أو أدوار ثابته بقيم مقابلة، فإن القاموس \`RATES[role]\` يغني عن 10 فروع \`else if\` ويعمل بزمن O(1) وسهولة صيانة عالية.`
          }
        },
        {
          id: "sec-cond-s3-code",
          type: "code",
          isRequired: true,
          title: {
            en: "Refactoring Nested Branching into Clean Guards + Lookup Dispatch",
            ar: "إعادة هيكلة التفرع المتداخل إلى حواجز وجدول توجيه نظيف"
          },
          codeLanguage: "typescript",
          codeSnippet: `const ROLE_QUOTAS: Record<string, number> = {
  free: 5,
  pro: 50,
  enterprise: 500,
};

function canCreateProject(isSuspended: boolean, emailVerified: boolean, role: string, currentCount: number): boolean {
  // Flattened De Morgan guard: deny if suspended OR not verified
  if (isSuspended || !emailVerified) {
    return false;
  }
  const quota = ROLE_QUOTAS[role] ?? 0;
  return currentCount < quota;
}

console.log(canCreateProject(false, true, "pro", 12));
console.log(canCreateProject(false, false, "enterprise", 0));`,
          expectedOutput: `true\nfalse`,
          content: {
            en: `Compare this 8-line function against a tangled 4-level \`if/else\` pyramid:
1. Checking \`if (isSuspended || !emailVerified) return false;\` handles invalid accounts in one shallow exit, eliminating an extra nesting level around the quota computation.
2. Nullish coalescing \`?? 0\` guarantees unknown/unrecognized role strings cleanly default to zero quota instead of crashing or returning \`undefined\`.`,
            ar: `قارن بساطة هذه الدالة من 8 أسطر بشجرة تفرع من 4 مستويات:
1. حارس الإرجاع المبكر في السطر الأول يعالج الحسابات الموقوفة أو غير المؤكدة فوراً.
2. الجدول \`ROLE_QUOTAS\` مع المعامل الافتراضي \`?? 0\` يحمي من أي دور غير معروف بأمان تام دون الحاجة لعبارات \`if\` إضافية.`
          },
          questions: [
            {
              id: "chk-cond-s3-a",
              question: {
                en: "Which boolean expression is logically identical to `!(isLocked || isExpired)` according to De Morgan's Laws?",
                ar: "أي تعبير منطقي يطابق تماماً `!(isLocked || isExpired)` حسب قوانين دي مورغان؟"
              },
              options: [
                { id: "a", text: { en: "!isLocked || !isExpired", ar: "!isLocked || !isExpired" } },
                { id: "b", text: { en: "!isLocked && !isExpired", ar: "!isLocked && !isExpired" } },
                { id: "c", text: { en: "isLocked && !isExpired", ar: "isLocked && !isExpired" } },
                { id: "d", text: { en: "!(isLocked) || isExpired", ar: "!(isLocked) || isExpired" } }
              ],
              correctAnswerId: "b",
              explanation: {
                en: "Distributing logical NOT over OR flips the operator to AND: neither locked nor expired equals !isLocked && !isExpired.",
                ar: "توزيع النفي على عامل OR يقلبه إلى AND: أي غير مقفل وَ غير منتهي الصلاحية."
              }
            }
          ]
        },
        {
          id: "sec-cond-s3-lab",
          type: "interactive",
          interactiveModuleId: "truth-table-visualizer",
          isRequired: true,
          title: {
            en: "Interactive Lab: Auditing Every Truth Row Under De Morgan",
            ar: "المختبر التفاعلي: التحقق من كل صفوف الصواب لقوانين دي مورغان"
          },
          content: {
            en: `Use the Truth Table Visualizer above to test predicate equivalence visually:
- Compare all 4 combinations of \`(P, Q)\` across \`!(P && Q)\` vs \`!P || !Q\` and confirm 100% row-by-row identity.
- Test edge cases where \`P = false\`: verify how **short-circuit evaluation** skips evaluating \`Q\` completely during \`P && Q\`, making null-checks like \`user && user.isActive\` crash-safe!`,
            ar: `استخدم محاكي جدول الصواب لاختبار تكافؤ التعبيرات المنطقية:
- قارن الحالات الأربع للمدخلات \`(P, Q)\` بين \`!(P && Q)\` و\`!P || !Q\` للتأكد من تطابقها التام.
- راقب حالة \`P = false\` لتفهم آلية التقييم المختصر التي تحمي مثل \`user && user.isActive\` من أخطاء Null.`
          }
        },
        {
          id: "sec-cond-s3-summary",
          type: "summary",
          isRequired: true,
          title: {
            en: "Clean Control-Flow Refactoring Checklist",
            ar: "قائمة تحسينات الشروط والتفرع"
          },
          content: {
            en: `- **Order matters in ordered ranges**: In score brackets (\`>= 90\`, \`>= 80\`, \`>= 70\`), put strictest threshold first; otherwise the loosest branch steals everything!
- **Exhaustiveness**: Always test the \`default\` fallback or unrecognized enum state explicitly.
- **Avoid negative double-negatives**: Positive flags (\`isEnabled\`) read twice as cleanly as \`!isNotDisabled\`.`,
            ar: `- **ترتيب النطاقات**: في درجات التقييم المتدرجة ابدأ بالشرط الأعلى (\`>= 90\`) قبل الأدنى لكي لا يلتقط الشرط الأوسع كل القيم.
- **الشمولية**: وفّر دائماً مسار \`default\` أو معالجة صريحة للحالات غير المتوقعة.
- **تجنب النفي المزدوج**: الأسماء الموجبة (\`isActive\`) أسهل فهماً من \`!isNotInactive\`.`
          },
          questions: [
            {
              id: "chk-cond-s3-b",
              question: {
                en: "If a developer checks `if (score >= 50) return 'Pass'; else if (score >= 90) return 'A';`, what occurs when `score = 95`?",
                ar: "إذا كتب المطور `if (score >= 50) return 'Pass'; else if (score >= 90) return 'A';` فما النتيجة لقيمة `score = 95`؟"
              },
              options: [
                { id: "a", text: { en: "It triggers a syntax compilation failure immediately", ar: "يفشل المترجم وتظهر رسالة خطأ نحوي فورية" } },
                { id: "b", text: { en: "Both branches return sequentially creating two strings", ar: "يتنفذ الفرعان معاً ويعيدان قيمتين نصيتين" } },
                { id: "c", text: { en: "It hits the first branch (>= 50) and wrongly returns 'Pass'", ar: "يدخل الفرع الأول (>= 50) ويعيد 'Pass' بالخطأ ولن يصل للفرع الثاني" } },
                { id: "d", text: { en: "It enters an infinite switch fallthrough loop", ar: "يدخل في حلقة تكرارية لا نهائية في switch" } }
              ],
              correctAnswerId: "c",
              explanation: {
                en: "Because 95 >= 50 evaluates true first, the `if/else if` chain exits early on `'Pass'`, rendering the `>= 90` branch unreachable dead code.",
                ar: "لأن `95 >= 50` صائب، يخرج الشرط من الفرع الأول ويصبح الفرع الثاني (`>= 90`) شيفرة ميتة لا تصل إليها أي قيمة."
              }
            }
          ]
        }
      ]
    }
  ],

  "unit-loops-foundations": [
    {
      id: "sess-loop-complexity-sliding",
      title: {
        en: "Iteration Budgets, Nested Loop Math & Linear Refactoring",
        ar: "ميزانية التكرارات، رياضيات الحلقات المتداخلة، وتفادي التعقيد التربيعي"
      },
      description: {
        en: "Count exact loop execution frequencies across independent, dependent (triangular), and logarithmic loops, and turn O(N^2) nested loops into O(N) single-pass invariants.",
        ar: "احسب عدد التكرارات الفعلي في الحلقات المتداخلة والمثلثية واللوغاريتمية، وتعلّم تحويل الحلقات التربيعية O(N^2) إلى مسح خطي O(N) بكفاءة."
      },
      objectives: {
        en: [
          "Compute iteration counts for triangular inner loops (`j = i + 1` -> `N*(N-1)/2` = O(N^2))",
          "Recognize logarithmic loops (`i *= 2` or `n /= 2`) that complete in ~20 steps even for N = 1,000,000",
          "Replace naive nested loops checking running states with O(N) running accumulators or hash lookups"
        ],
        ar: [
          "حساب عدد الخطوات الدقيق في الحلقات المثلثية (`j = i + 1` تعطي N(N-1)/2 أي O(N^2))",
          "تمييز الحلقات اللوغاريتمية (`i *= 2` أو `n /= 2`) التي تنتهي في ~20 خطوة حتى لمليون عنصر",
          "استبدال الحلقات المتداخلة البطيئة بمجاميع متراكمة أو جداول تجزئة O(N)"
        ]
      },
      displayOrder: 3,
      estimatedMinutes: 30,
      requiresAssessment: true,
      assessmentQuestionCount: 5,
      passPercentage: 60,
      externalReferences: [
        {
          title: "USACO Guide: Simulation & Time Complexity Patterns",
          url: "https://usaco.guide/bronze/time-comp",
          type: "article",
          source: "USACO Guide",
          category: "Loops & Complexity",
          language: "bilingual",
          description: {
            en: "Practical examples relating loop structure to exact operations per second budgets.",
            ar: "أمثلة عملية لربط شكل الحلقات التكرارية بعدد العمليات في الثانية."
          }
        },
        {
          title: "MDN: Loops & Iteration Semantics",
          url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration",
          type: "documentation",
          source: "MDN",
          category: "Iteration",
          language: "bilingual",
          description: {
            en: "Loop syntax, break/continue labels, and iteration termination conditions.",
            ar: "مرجع صيغ التكرار وشروط الإيقاف والتحكم."
          }
        }
      ],
      sections: [
        {
          id: "sec-loop-s3-theory",
          type: "theory",
          isRequired: true,
          title: {
            en: "Reading Loops Like a Performance Engineer",
            ar: "قراءة الحلقات التكرارية بعين مهندس الأداء"
          },
          content: {
            en: `Every loop carries a mathematical **iteration count** determined by how its state variable advances toward the stopping boundary:

| Loop Shape | Typical Step Rule | Steps for N = 1,000,000 | Big-O |
| :--- | :--- | :--- | :--- |
| Logarithmic | \`i *= 2\` or \`n /= 2\` | **20 iterations** | \`O(log N)\` |
| Single Pass | \`i++\` up to \`N\` | **1,000,000 iterations** | \`O(N)\` |
| Triangular Nested | \`i: 0..N\`, \`j: i+1..N\` | **~500,000,000,000 ops** | \`O(N^2)\` |

A common trap is thinking \`for (j = i + 1; j < n; j++)\` runs fast because \`j\` starts near \`n\`. In reality it executes \`(N-1) + (N-2) + ... + 1 = N(N-1)/2\` times, which is still **quadratic \`O(N^2)\`** and hangs for minutes once \`N >= 100,000\`! Often tracking a single **running prefix maximum or seen set** cuts that entire inner loop away into one linear \`O(N)\` pass.`,
            ar: `لكل حلقة تكرارية **ميزانية خطوات رياضية** تتحدد بسرعة اقتراب المتغير من شرط التوقف:

| نمط الحلقة | تغير المتغير | الخطوات عند مليون عنصر | التعقيد |
| :--- | :--- | :--- | :--- |
| لوغاريتمية | \`i *= 2\` أو \`n /= 2\` | **20 تكراراً فقط** | \`O(log N)\` |
| مسح خطي | \`i++\` حتى \`N\` | **مليون تكرار** | \`O(N)\` |
| متداخلة مثلثية | \`j = i + 1 .. N\` | **~500 مليار خطوة** | \`O(N^2)\` |

يقع البعض في وهم أن بدء الحلقة الداخلية من \`i + 1\` يجعلها سريعة، لكن مجموع \`(N-1) + (N-2) + ... + 1\` يساوي \`N(N-1)/2\`، وهو تعقيد تربيعي يتجمد تماماً عند \`N >= 100,000\`! غالباً ما يكفي حفظ أعلى قيمة سابقة أو مجموعة قيم مُشاهَدة لتحويلها إلى حلقة مفردة \`O(N)\`.`
          }
        },
        {
          id: "sec-loop-s3-code",
          type: "code",
          isRequired: true,
          title: {
            en: "Eliminating a Quadratic Nested Loop Using a Running Minimum",
            ar: "إزالة حلقة متداخلة O(N^2) عبر متغير الحد الأدنى المتراكم O(N)"
          },
          codeLanguage: "python",
          codeSnippet: `# O(N^2) Naive: tests every earlier buy price inside an inner loop
def max_profit_slow(prices: list[int]) -> int:
    best = 0
    for j in range(len(prices)):
        for i in range(j):
            best = max(best, prices[j] - prices[i])
    return best

# O(N) Optimal: maintain the lowest buy price seen so far in 1 pass
def max_profit_fast(prices: list[int]) -> int:
    min_so_far = float("inf")
    best = 0
    for price in prices:
        min_so_far = min(min_so_far, price)
        best = max(best, price - min_so_far)
    return int(best)

sample = [7, 1, 5, 3, 6, 4]
print("Slow:", max_profit_slow(sample), "Fast:", max_profit_fast(sample))`,
          expectedOutput: `Slow: 5 Fast: 5`,
          content: {
            en: `Notice what replaced the entire \`for i in range(j)\` inner scan:
- For any fixed sell day \`j\`, the best profit only depends on the **single smallest value \`prices[i]\` with \`i < j\`**!
- Keeping \`min_so_far\` updated incrementally as \`j\` advances transforms \`50,000,000,000\` iterations at \`N = 10^5\` into just \`100,000\` fast steps - under **2 milliseconds**!`,
            ar: `لاحظ ماذا أغنى عن الحلقة الداخلية بالكامل:
- في أي يوم بيع \`j\`، يعتمد أقصى ربح فقط على **أقل سعر شراء ظهر قبله**.
- بتحديث \`min_so_far\` خطوة بخطوة أثناء المرور، يتحول العمل من مليارات الدورات عند \`N = 100,000\` إلى مائة ألف خطوة تنفذ في أقل من 2 مللي ثانية.`
          },
          questions: [
            {
              id: "chk-loop-s3-a",
              question: {
                en: "Approximately how many times does the loop `for (int x = n; x > 0; x /= 2)` execute when `n = 1,048,576` (2^20)?",
                ar: "كم مرة تقريباً تدور الحلقة `for (int x = n; x > 0; x /= 2)` عندما تكون `n = 1,048,576` (أي 2^20)؟"
              },
              options: [
                { id: "a", text: { en: "About 21 iterations", ar: "نحو 21 تكراراً" } },
                { id: "b", text: { en: "About 524,288 iterations", ar: "نحو 524,288 تكراراً" } },
                { id: "c", text: { en: "Exactly 1,048,576 iterations", ar: "بالضبط 1,048,576 تكراراً" } },
                { id: "d", text: { en: "It overflows into an infinite loop", ar: "تتجاوز الحد وتدخل حلقة لا نهائية" } }
              ],
              correctAnswerId: "a",
              explanation: {
                en: "Halving x by 2 each beat reduces 2^20 -> 2^19 -> ... -> 1 -> 0 in just log2(n) + 1 = 21 steps.",
                ar: "قسمة x على 2 في كل دورة تقلص `2^20` إلى الصفر في `21` خطوة لوغاريتمية فقط."
              }
            }
          ]
        },
        {
          id: "sec-loop-s3-lab",
          type: "interactive",
          interactiveModuleId: "loops-visualizer",
          isRequired: true,
          title: {
            en: "Interactive Lab: Inspecting Termination Conditions & Loop Counters",
            ar: "المختبر التفاعلي: فحص شروط التوقف وعدادات التكرار"
          },
          content: {
            en: `Run the Loops Visualizer above and inspect the iteration states closely:
- Compare **\`i < n\` vs \`i <= n\`** on zero-indexed arrays so off-by-one overrun bugs never touch index \`n\`.
- Watch **\`continue\`** jump back up to update the loop counter directly, whereas **\`break\`** exits the entire enclosing loop block immediately.`,
            ar: `استخدم محاكي الحلقات لمراقبة حالة العداد خطوة بخطوة:
- قارن الشرط **\`i < n\` مقابل \`i <= n\`** مع المصفوفات المفهرسة من الصفر لتجنب تجاوز آخر عنصر.
- راقب قفزة **\`continue\`** إلى تحديث العداد مقارنة بالخروج الفوري عند **\`break\`**.`
          }
        },
        {
          id: "sec-loop-s3-summary",
          type: "summary",
          isRequired: true,
          title: {
            en: "Loop Optimization & Safety Checklist",
            ar: "خلاصة أمان وكفاءة الحلقات التكرارية"
          },
          content: {
            en: `- **Never mutate iteration count sloppily inside \`for\` loops**: Keep step progress predictable so termination proofs remain obvious.
- **Avoid \`O(N)\` hidden work inside \`O(N)\` loops**: Calling string concatenation or \`arr.shift()\` inside a loop silently scales execution into \`O(N^2)\`.
- **Track invariants**: Ask "what running metric (sum, min, lastIndex) already summarizes everything before index \`i\`?"`,
            ar: `- **حافظ على وضوح شرط التوقف**: تجنب تعديل عداد الحلقة عشوائياً داخل جسمها.
- **احذر العمليات الخفية O(N) داخل الحلقة**: مثل الحذف من بداية مصفوفة أو تجميع نصوص غير متحول، لأنها ترفع التعقيد خفية إلى \`O(N^2)\`.
- **استخدم المتغيرات المتراكمة**: اسأل ما المعلومة التراكمية التي تغنيك عن حلقة داخلية إضافية.`
          },
          questions: [
            {
              id: "chk-loop-s3-b",
              question: {
                en: "Why can calling `array.shift()` (remove index 0) inside a `while (array.length > 0)` loop make a program unexpectedly slow on 200,000 items?",
                ar: "لماذا يؤدي استدعاء `array.shift()` (حذف العنصر الأول) داخل حلقة مسح على 200,000 عنصر إلى بطء شديد مفاجئ؟"
              },
              options: [
                { id: "a", text: { en: "Because clearing index 0 resets network socket ports inside OS kernels", ar: "لأن حذف العنصر الأول يعيد تعيين منافذ الشبكة داخل نواة النظام" } },
                { id: "b", text: { en: "Because shifting trailing elements right-to-left on every pop costs O(N^2) overall", ar: "لأن إزاحة العناصر المتبقية في كل تكرار تحوّل التكلفة الكلية إلى O(N^2)" } },
                { id: "c", text: { en: "Because shift() automatically runs a full sorting pass on all remaining numbers", ar: "لأن الدالة تُشغّل خوارزمية فرز كاملة تلقائياً بعد كل حذف" } },
                { id: "d", text: { en: "Because contiguous arrays allow O(1) instant zero-cost element deletion at index 0", ar: "لأن المصفوفات المتجاورة تسمح بالحذف من الفهرس 0 في زمن O(1) دوماً" } }
              ],
              correctAnswerId: "b",
              explanation: {
                en: "Each contiguous array shift slides all remaining elements left by one slot, causing N + (N-1) + ... + 1 = O(N^2) moves unless a head index or deque is used.",
                ar: "كل عملية حذف من بداية المصفوفة تزيح بقية العناصر خانة لليسار، مما يسبب عدداً تربيعياً من النقل ما لم يُستخدم مؤشر أمامي أو طابور حقيقي."
              }
            }
          ]
        }
      ]
    }
  ]
};
