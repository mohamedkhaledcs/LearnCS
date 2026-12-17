import type { LearningSession } from "../../schema/concept";

export const SESSION3_EXTENSIONS_PART3: Record<string, LearningSession[]> = {
  "unit-os-protection-security": [
    {
      id: "sess-os-sec-cgroups-selinux-audit",
      title: {
        en: "Linux Capabilities, Seccomp-BPF Filtering, Cgroups & Security Audits",
        ar: "قدرات لينكس الدقيقة، تصفية Seccomp-BPF، مجموعات Cgroups والتدقيق الأمني"
      },
      description: {
        en: "Replace all-powerful root permissions with granular POSIX Linux Capabilities (`CAP_NET_BIND_SERVICE`), lock down kernel syscall surfaces with seccomp-BPF profiles, and enforce cgroup CPU/RAM isolation.",
        ar: "استبدل صلاحيات الجذر المطلقة بقدرات لينكس المجزأة، وأغلق سطح نداءات النواة عبر مرشحات Seccomp-BPF، وطبّق عزل الموارد بـ Cgroups."
      },
      objectives: {
        en: [
          "Split monolithic UID 0 root power into scoped Linux Capabilities (e.g., CAP_NET_BIND_SERVICE only)",
          "Configure syscall allowlists with seccomp-BPF so compromised apps cannot spawn shells",
          "Combine Namespaces (visibility isolation) with Cgroups v2 (resource quotas) for secure multi-tenant containers"
        ],
        ar: [
          "تفكيك صلاحيات الجذر الشاملة إلى قدرات لينكس محددة مثل ربط المنافذ فقط",
          "تقليص نداءات النواة المتاحة عبر قوائم السماح في Seccomp-BPF لمنع تنفيذ قذائف خطرة",
          "الدمج بين فضاءات الأسماء لعزل الرؤية ومجموعات Cgroups لتحديد استهلاك المعالج والذاكرة"
        ]
      },
      displayOrder: 3,
      estimatedMinutes: 30,
      requiresAssessment: true,
      assessmentQuestionCount: 5,
      passPercentage: 60,
      externalReferences: [
        {
          title: "Linux Man Pages: capabilities(7)",
          url: "https://man7.org/linux/man-pages/man7/capabilities.7.html",
          type: "documentation",
          source: "Linux man7",
          category: "OS Security",
          language: "bilingual",
          description: {
            en: "Granular root privilege partitions separating port binding, network admin, and time modification.",
            ar: "توثيق تقسيم صلاحيات الجذر إلى قدرات دقيقة مستقلة."
          }
        },
        {
          title: "Linux Kernel Docs: Seccomp BPF Syscall Filtering",
          url: "https://www.kernel.org/doc/html/latest/userspace-api/seccomp_filter.html",
          type: "documentation",
          source: "Kernel.org",
          category: "Kernel Hardening",
          language: "bilingual",
          description: {
            en: "Official kernel specification on trapping unauthorized process system calls before dispatch.",
            ar: "المرجع الرسمي لتصفية نداءات النظام وحظر الاستدعاءات الخطرة في النواة."
          }
        }
      ],
      sections: [
        {
          id: "sec-os-sec-s3-theory",
          type: "theory",
          isRequired: true,
          title: {
            en: "Defense-in-Depth Inside Linux: Capabilities, Seccomp & Cgroups v2",
            ar: "الدفاع المتعمق داخل النواة: القدرات وSeccomp-BPF وCgroups v2"
          },
          content: {
            en: `Traditional Unix treated UID 0 (\`root\`) as an all-or-nothing master key: a web server just wanting port \`443\` had to start as full \`root\`, letting any remote code execution exploit take over raw disks and kernel modules! Modern Linux breaks absolute root apart cleanly using **three kernel mechanisms**:

1. **Linux Capabilities (\`capabilities(7)\`)**: Splits root into 40+ independent tokens. Giving an Nginx binary solely \`CAP_NET_BIND_SERVICE\` lets it listen on TCP ports \`80/443\` as an unprivileged user without holding \`CAP_SYS_ADMIN\` or file-override powers!
2. **Seccomp-BPF (Secure Computing)**: Attaches a tiny kernel filter inspecting every system call + arguments before execution. Even if an attacker compromises a sandboxed Chromium renderer or container worker, \`execve("/bin/sh")\` or \`ptrace()\` is blocked by the kernel with \`EPERM\` or immediate \`SIGKILL\`.
3. **Namespaces vs Cgroups v2**: **Namespaces** control *what a process can see* (PID tree, virtual NICs, mount mounts), while **Cgroups v2** control *how much physical CPU/RAM/IOPS* a process can consume - defeating fork bombs and OOM noisy-neighbor attacks.`,
            ar: `تعامل نظام يونكس التقليدي مع \`root\` كمفتاح سحري مطلق؛ مما يتيح لأي ثغرة في خادم ويب يستمع على المنفذ \`443\` السيطرة على كامل الأقراص والنواة! يُفكك لينكس الحديث هذه الصلاحية المطلقة عبر **ثلاث آليات متكاملة**:

1. **القدرات الدقيقة (Capabilities)**: تقسم صلاحيات الجذر لأكثر من 40 إذناً منفصلاً. بمنح الخادم قدرة \`CAP_NET_BIND_SERVICE\` فقط، يفتح المنفذ \`443\` كمستخدم عادي دون امتلاك صلاحية قراءة ملفات الآخرين!
2. **مرشح Seccomp-BPF**: يفحص كل نداء نظام \`syscall\` قبل تنفيذه في النواة. حتى لو اختُرق تطبيق الويب، تمنع النواة استدعاءات \`execve\` أو \`ptrace\` وتقتل العملية المخالفة فوراً.
3. **الفرق بين Namespaces وCgroups v2**: تحدّد \`Namespaces\` **ما تراه العملية** (مجلداتها ومعرفاتها)، بينما تفرض \`Cgroups\` **حصص المعالج والذاكرة** لمنع استنزاف موارد الخادم وهجمات الإغراق.`
          }
        },
        {
          id: "sec-os-sec-s3-code",
          type: "code",
          isRequired: true,
          title: {
            en: "Applying Least Privilege Container Policies (Capabilities + Seccomp)",
            ar: "تطبيق سياسة أقل صلاحية في إعدادات أمان الحاويات"
          },
          codeLanguage: "text",
          codeSnippet: `# Hardened Container Security Context (Least Privilege)
securityContext:
  runAsNonRoot: true
  runAsUser: 10001
  allowPrivilegeEscalation: false
  readOnlyRootFilesystem: true
  capabilities:
    drop: ["ALL"]
    add: ["NET_BIND_SERVICE"]
  seccompProfile:
    type: RuntimeDefault`,
          expectedOutput: `Process binds TCP 80/443 cleanly yet cannot exec setuid shells or mutate /etc.`,
          content: {
            en: `Audit each line of this hardened deployment specification:
- \`capabilities.drop: ["ALL"]\` strips all 40 Linux capabilities upfront, then \`add: ["NET_BIND_SERVICE"]\` grants solely privileged TCP/UDP binding (< 1024).
- \`allowPrivilegeEscalation: false\` sets the kernel \`PR_SET_NO_NEW_PRIVS\` bit, rendering setuid binaries powerless!
- \`readOnlyRootFilesystem: true\` prevents attackers from downloading backdoors or tampering with config files on disk.`,
            ar: `راجع كل بند في مواصفة الأمان هذه:
- إسقاط جميع القدرات عبر \`drop: ["ALL"]\` ثم إضافة \`NET_BIND_SERVICE\` يضمن أقل سطح صلاحيات ممكن.
- \`allowPrivilegeEscalation: false\` يفعّل علم النواة \`PR_SET_NO_NEW_PRIVS\` فيُبطل خطر ملفات \`setuid\`.
- جعل نظام الملفات الجذري للقراءة فقط يمنع المهاجم من كتابة أي برمجيات خبيثة أو تعديل ملفات الضبط.`
          },
          questions: [
            {
              id: "chk-os-sec-s3-a",
              question: {
                en: "Which Linux kernel mechanism limits how much physical RAM and CPU quota a process group can consume, preventing noisy-neighbor or fork-bomb crashes?",
                ar: "أي آلية في نواة لينكس تقيّد كمية الذاكرة RAM وحصة المعالج المتاحة لمجموعة عمليات لمنع استهلاك كل موارد الخادم؟"
              },
              options: [
                { id: "a", text: { en: "Control Groups (Cgroups v2)", ar: "مجموعات التحكم في الموارد Control Groups (Cgroups v2)" } },
                { id: "b", text: { en: "DNS MX Reverse Records", ar: "سجلات البريد العكسية في نظام DNS" } },
                { id: "c", text: { en: "TCP Window Scaling Options", ar: "خيارات توسيع نافذة بروتوكول TCP" } },
                { id: "d", text: { en: "ASCII Unicode Normalization", ar: "توحيد ترميز محارف ASCII وUnicode" } }
              ],
              correctAnswerId: "a",
              explanation: {
                en: "Namespaces hide other processes/networks (visibility isolation), whereas Cgroups govern hard hardware ceilings on memory, CPU shares, and I/O bandwidth.",
                ar: "بينما تعزل Namespaces الرؤية والأسماء، تفرض Cgroups الحدود الفعلية لاستهلاك الذاكرة والمعالج والطاقة."
              }
            }
          ]
        },
        {
          id: "sec-os-sec-s3-lab",
          type: "interactive",
          interactiveModuleId: "cpu-cycle-visualizer",
          isRequired: true,
          title: {
            en: "Interactive Lab: Syscall Filter Interception Before Kernel Execution",
            ar: "المختبر التفاعلي: فحص نداءات النظام قبل دخولها حيز التنفيذ"
          },
          content: {
            en: `Inspect the CPU Cycle Visualizer to anchor seccomp-BPF conceptually onto privilege rings:
- Whenever a user application triggers a \`SYSCALL\` trap from Ring 3 to Ring 0, the kernel runs any attached **seccomp-BPF filter** *before* dispatching the kernel handler!
- If the syscall number is disallowed, execution short-circuits directly back with an error or kills the offending thread cleanly.`,
            ar: `استخدم محاكي المعالج لربط مرشح seccomp بمراحل التنفيذ:
- عند انتقال التطبيق عبر مصيدة \`SYSCALL\` من وضع المستخدم إلى النواة، يفحص مرشح \`seccomp-BPF\` رقم النداء ومعاملاته قبل توجيهه لوظائف النواة.
- إذا كان النداء محظوراً يُرفض فوراً دون تنفيذ أي عمل مميّز داخل النواة.`
          }
        },
        {
          id: "sec-os-sec-s3-summary",
          type: "summary",
          isRequired: true,
          title: {
            en: "System Hardening & Isolation Checklist",
            ar: "ملخص تحصين النظام وعزل الصلاحيات"
          },
          content: {
            en: `- **Never run apps as full \`root\`**: Drop \`ALL\` capabilities cleanly and grant back only exact minimal capabilities required.
- **Shrink syscall surface**: Enable default seccomp allowlists + \`NO_NEW_PRIVS\` on every containerized backend service.
- **Namespace + Cgroup pairing**: Combine visibility isolation (namespaces) with resource limits (cgroups v2) and read-only rootfs.`,
            ar: `- **تجنب تشغيل الخدمات بصلاحيات الجذر الكاملة**: أسقط كل القدرات وأعد فقط ما تحتاجه الخدمة بدقة.
- **تقليص نداءات النظام**: فعّل قوائم Seccomp و\`allowPrivilegeEscalation: false\`.
- **الاقتران الكامل**: اجمع بين عزل الرؤية (Namespaces) وحدود الاستهلاك (Cgroups) وتثبيت ملفات الجذر للقراءة فقط.`
          },
          questions: [
            {
              id: "chk-os-sec-s3-b",
              question: {
                en: "Why is granting `CAP_NET_BIND_SERVICE` better security hygiene than launching an entire API server as UID 0 root?",
                ar: "لماذا يعد منح قدرة `CAP_NET_BIND_SERVICE` أفضل أمنياً من تشغيل خادم الويب بالكامل كمستخدم جذر (UID 0)؟"
              },
              options: [
                { id: "a", text: { en: "Because CAP_NET_BIND_SERVICE forces external attackers to use HTTP/3 exclusively", ar: "لأنه يجبر أي مهاجم خارجي على استخدام بروتوكول HTTP/3 حصراً" } },
                { id: "b", text: { en: "Because it grants low-port binding without handing over filesystem bypass or kernel powers", ar: "لأنه يسمح بربط المنفذ المحجوز دون تسليم صلاحيات اختراق الملفات أو النواة" } },
                { id: "c", text: { en: "Because it automatically disables RAM paging inside kernel page tables", ar: "لأنه يعطل نظام تقسيم صفحات الذاكرة تلقائياً في النواة" } },
                { id: "d", text: { en: "Because it replaces all TLS certificates with plain unencrypted ports", ar: "لأنه يستبدل شهادات التشفير TLS بمنافذ غير مشفرة تلقائياً" } }
              ],
              correctAnswerId: "b",
              explanation: {
                en: "Capabilities isolate single privileged duties cleanly: an exploited server holding only CAP_NET_BIND_SERVICE still cannot overwrite root files or load kernel modules.",
                ar: "تفصل القدرات المهام الدقيقة؛ فحتى لو اختُرق الخادم لا يستطيع تعديل ملفات النظام الحساسة أو تحميل وحدات نواة."
              }
            }
          ]
        }
      ]
    }
  ],

  "unit-net-security-sockets": [
    {
      id: "sess-net-zerotrust-tls-hardening",
      title: {
        en: "Zero-Trust Segmentation, TLS Certificate Chains, Rate Limiting & Packet Capture",
        ar: "معمارية Zero-Trust، سلسلة شهادات TLS، تحديد المعدل، وفحص الحزم"
      },
      description: {
        en: "Protect internal networks assuming breach via Zero-Trust mTLS identity, validate X.509 intermediate certificate chains, deploy edge Token-Bucket rate limiting, and inspect live sockets.",
        ar: "أمّن الشبكات الداخلية باعتماد مبدأ Zero-Trust ومصادقة mTLS المتبادلة، وتحقق من سلاسل شهادات X.509، وطبّق خوارزمية Token Bucket ضد الإغراق، واستخدم أدوات فحص الحزم."
      },
      objectives: {
        en: [
          "Contrast traditional perimeter 'castle-and-moat' firewalls against Zero-Trust per-request verification",
          "Trace full TLS X.509 verification (Hostname SAN check, expiry, intermediate chain up to trusted Root CA)",
          "Use Token Bucket / Sliding Window rate limiters + `tcpdump`/`ss` socket diagnostics cleanly"
        ],
        ar: [
          "مقارنة نموذج الحماية المحيطي التقليدي بنموذج الثقة الصفرية (Zero-Trust) لكل طلب",
          "تتبّع خطوات التحقق من شهادة X.509: اسم النطاق والصلاحية وسلسلة الثقة حتى Root CA",
          "تطبيق تحديد المعدل عبر Token Bucket وتشخيص الاتصالات عبر أدوات `ss` و`tcpdump`"
        ]
      },
      displayOrder: 3,
      estimatedMinutes: 30,
      requiresAssessment: true,
      assessmentQuestionCount: 5,
      passPercentage: 60,
      externalReferences: [
        {
          title: "OWASP API Security Top 10",
          url: "https://owasp.org/API-Security/",
          type: "documentation",
          source: "OWASP",
          category: "Network & API Security",
          language: "bilingual",
          description: {
            en: "Industry guidelines on broken authentication, unrestricted resource consumption, and SSRF defense.",
            ar: "مرجع OWASP لحماية واجهات البرمجة من استنزاف الموارد وثغرات المصادقة."
          }
        },
        {
          title: "Beej's Guide: Advanced Socket Polling & Diagnostics",
          url: "https://beej.us/guide/bgnet/",
          type: "documentation",
          source: "Beej's Guide",
          category: "Socket Engineering",
          language: "bilingual",
          description: {
            en: "Authoritative TCP/UDP socket timeout, select/poll, and wire-level troubleshooting guide.",
            ar: "المرجع الموثوق لحل مشاكل المقابس والشبكات والمهل الزمنية."
          }
        }
      ],
      sections: [
        {
          id: "sec-net-sec-s3-theory",
          type: "theory",
          isRequired: true,
          title: {
            en: "Zero-Trust Networks, Certificate Verification & Rate-Limiting Defenses",
            ar: "شبكات الثقة الصفرية، التحقق من الشهادات، وصد هجمات الإغراق"
          },
          content: {
            en: `Old corporate networks assumed **"anyone already inside our VPN/LAN subnet is trusted"**. If a single attacker phished one laptop, they moved laterally across unencrypted internal databases freely! **Zero-Trust Architecture** enforces **"Never trust, always verify"** - every microservice connection authenticates identity via **mutual TLS (mTLS)** and short-lived scoped tokens regardless of IP location.

### 1. How Browsers & SDKs Verify a TLS Server Certificate
Never disable TLS verification (\`rejectUnauthorized: false\`) in production! Proper clients verify all **four** properties:
1. **Valid Signature Chain**: Leaf certificate -> Intermediate CA -> Trusted Root CA baked into OS trust store.
2. **Hostname SAN Match**: Subject Alternative Name strictly matches the dialed hostname.
3. **Time Window**: Current UTC falls cleanly between \`NotBefore\` and \`NotAfter\`.
4. **Revocation Status**: Not blacklisted via CRL / OCSP stapling.

### 2. Token-Bucket Rate Limiting at the Edge
To survive credential-stuffing or layer-7 spikes, reverse proxies run a **Token Bucket**: each client IP refills tokens steadily at rate \`R\` up to burst capacity \`B\`. Burst traffic consumes tokens smoothly, while abusive floods hit \`429 Too Many Requests\` + \`Retry-After\`.`,
            ar: `افترضت الشبكات القديمة أن كل من يقع داخل الشبكة الداخلية أو VPN موثوق تماماً؛ وبمجرد اختراق حاسوب واحد كان المهاجم يتحرك بحرية نحو قواعد البيانات! يطبّق نموذج **الثقة الصفرية (Zero-Trust)** قاعدة "لا تثق، تحقّق دائماً" عبر تشفير ومصادقة كل اتصال داخلي باستخدام **mTLS** مهما كان مصدر الشبكة.

### 1. شروط التحقق الصارمة من شهادة TLS
لا تعطّل التحقق من الشهادات أبداً في الإنتاج! يفحص العميل الصحيح أربعة بنود:
1. **سلسلة التوقيع**: من شهادة الخادم عبر الوسيط حتى شهادة الجذر الموثوقة (Root CA).
2. **مطابقة اسم النطاق (SAN)**: مطابقة الشهادة للاسم المطلوب بدقة.
3. **الصلاحية الزمنية**: أن يكون التاريخ الحالي ضمن نافذة الصلاحية.
4. **عدم الإلغاء**: ألا تكون الشهادة ملغاة أمنياً عبر OCSP/CRL.

### 2. تحديد المعدل بخوارزمية Token Bucket
تُزوّد بوابات العبور العكسية كل عميل بدلو رموز يتجدد بمعدل ثابت ويسمح بدفعة محدودة، فتمتص الذروة الطبيعية وترد على الإغراق برمز \`429 Too Many Requests\`.`
          }
        },
        {
          id: "sec-net-sec-s3-code",
          type: "code",
          isRequired: true,
          title: {
            en: "Implementing a Clean Token-Bucket Rate Limiter & Inspecting Sockets",
            ar: "تطبيق خوارزمية Token Bucket وفحص المقابس النشطة"
          },
          codeLanguage: "python",
          codeSnippet: `import time

class TokenBucket:
    def __init__(self, capacity: float, refill_per_sec: float):
        self.capacity = capacity
        self.rate = refill_per_sec
        self.tokens = capacity
        self.last = time.monotonic()

    def allow(self) -> bool:
        now = time.monotonic()
        self.tokens = min(self.capacity, self.tokens + (now - self.last) * self.rate)
        self.last = now
        if self.tokens >= 1.0:
            self.tokens -= 1.0
            return True
        return False

bucket = TokenBucket(capacity=3, refill_per_sec=1.0)
print([bucket.allow() for _ in range(5)])`,
          expectedOutput: `[True, True, True, False, False]`,
          content: {
            en: `Notice why \`time.monotonic()\` is crucial instead of \`time.time()\`:
- Wall-clock system clocks can step backward or jump on NTP updates, breaking naive rate limit math (\`(now - last) < 0\`). \`time.monotonic()\` always increases smoothly!
- Notice also how \`capacity=3\` lets a legitimate user click rapidly 3 times in a tight burst, while immediately rejecting automated rapid hits 4 and 5 until new tokens drip in cleanly.`,
            ar: `انتبه لاستخدام \`time.monotonic()\` بدلاً من وقت النظام العادي؛ لأن تحديثات الساعة قد ترجع الوقت للخلف وتُفسد حساب الفرق الزمني! وتسمح سعة \`3\` في الدلو للمستخدم العادي بثلاث نقرات متقاربة قبل رفض الهجمات المتسارعة فوراً لحين تجدّد الرموز.`
          },
          questions: [
            {
              id: "chk-net-sec-s3-a",
              question: {
                en: "Why must production TLS clients never set `rejectUnauthorized: false` (or `InsecureSkipVerify: true`) when dialing external APIs?",
                ar: "لماذا يجب عدم تفعيل خيار تجاوز التحقق من الشهادات (`InsecureSkipVerify: true`) في عملاء TLS الإنتاجيين؟"
              },
              options: [
                { id: "a", text: { en: "Because skipping validation forces every packet to travel via DNS UDP only", ar: "لأن تجاوز التحقق يجبر جميع الحزم على المرور عبر UDP فقط" } },
                { id: "b", text: { en: "Because active Man-in-the-Middle attackers can present forged certificates undetected", ar: "لأن مهاجم الرجل في المنتصف يمكنه تقديم شهادة مزيفة وقراءة البيانات دون كشفه" } },
                { id: "c", text: { en: "Because Linux capabilities automatically kill any encrypted HTTP connection", ar: "لأن قدرات لينكس تقتل تلقائياً أي اتصال ويب مشفر" } },
                { id: "d", text: { en: "Because it deletes intermediate CA roots across the entire browser cache", ar: "لأنه يحذف شهادات الجذر الوسيطة من متصفح العميل نهائياً" } }
              ],
              correctAnswerId: "b",
              explanation: {
                en: "Encryption alone without identity verification gives attackers a trivial Man-in-the-Middle interception slot using any self-signed fake cert.",
                ar: "التشفير وحده بلا تحقق من هوية الشهادة يسمح للمهاجم بالوقوف في المنتصف وتقديم شهادة مزورة لقراءة كل البيانات."
              }
            }
          ]
        },
        {
          id: "sec-net-sec-s3-lab",
          type: "interactive",
          interactiveModuleId: "network-packet-visualizer",
          isRequired: true,
          title: {
            en: "Interactive Lab: Tracing Zero-Trust Packet Headers & Handshakes",
            ar: "المختبر التفاعلي: تتبع ترويسات الحزم والمصافحة المؤمنة"
          },
          content: {
            en: `Use the Network Packet Visualizer above to follow layered inspection:
- Watch **TCP 3-way handshake -> TLS/mTLS identity proof -> HTTP encrypted application transfer**.
- Notice why **firewall rules inspect Layer 3/4 IP+Port headers**, while only TLS-terminating reverse proxies/WAFs can inspect Layer 7 URL paths and HTTP verbs cleanly!`,
            ar: `استخدم محاكي الحزم لتتبع مراحل التغليف والفحص الأمني:
- شاهد انتقال الحزمة من مصافحة TCP ثم إثبات هوية TLS/mTLS ثم طبقة HTTP المشفرة.
- لاحظ أن جدران الحماية في الطبقة 3/4 تفحص IP والمنفذ فقط، بينما تحتاج قواعد الطبقة 7 (WAF) إلى فك التشفير عند البوابة العكسية.`
          }
        },
        {
          id: "sec-net-sec-s3-summary",
          type: "summary",
          isRequired: true,
          title: {
            en: "Zero-Trust & Network Hardening Summary",
            ar: "خلاصة أمان الشبكات ومبدأ الثقة الصفرية"
          },
          content: {
            en: `- **Never trust the subnet alone**: Authenticate service-to-service hops via mTLS + scoped tokens.
- **Full Certificate Validation**: Keep Root + Intermediate chain verification and SAN hostname checks ON everywhere.
- **Layer Defenses**: Combine L3/4 firewalls + Token-Bucket \`429\` rate limiters + L7 validation cleanly.`,
            ar: `- **لا تثق بالشبكة الداخلية وحدها**: صَادِق الاتصالات الداخلية عبر mTLS.
- **التحقق الكامل من الشهادات**: أبقِ فحص الجذر واسم النطاق SAN مفعّلاً في كل البيئات.
- **تعدد طبقات الدفاع**: اجمع جدران الشبكة مع محدّد المعدل Token Bucket وحماية الطبقة السابعة.`
          },
          questions: [
            {
              id: "chk-net-sec-s3-b",
              question: {
                en: "In a Token Bucket limiter with capacity = 10 and refill = 2 tokens/sec, what distinguishes it from a rigid fixed per-minute counter?",
                ar: "بماذا تتميز خوارزمية Token Bucket بسعة 10 وتجدد 2 في الثانية مقارنة بعداد الدقائق الثابت؟"
              },
              options: [
                { id: "a", text: { en: "It drops all requests permanently after the first minute finishes", ar: "ترفض جميع الطلبات للأبد فور انتهاء الدقيقة الأولى" } },
                { id: "b", text: { en: "It smooths short legitimate bursts up to 10 tokens while capping sustained rate", ar: "تسمح بدفعات قصيرة طبيعية حتى السعة مع ضبط المعدل المستمر بسلاسة" } },
                { id: "c", text: { en: "It converts incoming IPv6 packets strictly into unencrypted UDP frames", ar: "تحول حزم IPv6 الواردة تلقائياً إلى إطارات UDP غير مشفرة" } },
                { id: "d", text: { en: "It stores unlimited user tokens permanently on kernel RAID drives", ar: "تخزن عدداً لا نهائياً من الرموز على مصفوفات RAID للأبد" } }
              ],
              correctAnswerId: "b",
              explanation: {
                en: "Fixed minute counters allow 2x spikes right across minute boundaries (`xx:59` + `yy:00`), whereas Token Bucket caps both instantaneous burst (`capacity`) and steady refill rate cleanly.",
                ar: "يمنح Token Bucket مرونة لدفعة قصيرة محكومة بالسعة مع ضمان عدم تجاوز المعدل التراكمي على الحدود الزمنية."
              }
            }
          ]
        }
      ]
    }
  ],

  "unit-se-requirements": [
    {
      id: "sess-se-req-modeling-bdd-change",
      title: {
        en: "BDD Scenarios (Given-When-Then), Conflict Resolution & Change Impact",
        ar: "سيناريوهات BDD وحل تعارض المتطلبات وتحليل أثر التغيير"
      },
      description: {
        en: "Bridge stakeholder ambiguity directly into executable Behavior-Driven scenarios (`Given-When-Then`), arbitrate competing NFR conflicts analytically, and evaluate scope-change ripple effects.",
        ar: "حوّل المتطلبات الغامضة إلى سيناريوهات سلوك قابلة للاختبار (`Given-When-Then`)، وتعلم حسم تعارضات الجودة بين الأطراف وتقييم الأثر المالي والزمني لطلبات التغيير."
      },
      objectives: {
        en: [
          "Author crisp Given-When-Then BDD acceptance scenarios exposing missing boundary rules upfront",
          "Detect and trade off competing NFR pairs (e.g., strict 2FA security vs 1-click checkout latency)",
          "Run structured Change Impact Analysis (engineering + QA + schema + timeline) before accepting late scope changes"
        ],
        ar: [
          "صياغة سيناريوهات القبول الدقيقة `Given-When-Then` لكشف الحالات الحافة مبكراً",
          "تشخيص التعارض بين السمات غير الوظيفية المتنافسة وحلّه بموازنة صريحة",
          "تقييم أثر التغيير على الشيفرة وقاعدة البيانات والاختبارات والجدول قبل الموافقة"
        ]
      },
      displayOrder: 3,
      estimatedMinutes: 30,
      requiresAssessment: true,
      assessmentQuestionCount: 5,
      passPercentage: 60,
      externalReferences: [
        {
          title: "Martin Fowler: Given-When-Then Specification Pattern",
          url: "https://martinfowler.com/bliki/GivenWhenThen.html",
          type: "article",
          source: "Martin Fowler",
          category: "Requirements & BDD",
          language: "bilingual",
          description: {
            en: "How separating Precondition (Given), Action (When), and Observable Outcome (Then) prevents vague user stories.",
            ar: "كيف يمنع فصل الشرط المسبق والفعل والنتيجة القابلة للقياس غموض قصص المستخدم."
          }
        },
        {
          title: "Wiegers & Beatty: Software Requirements Best Practices",
          url: "https://roadmap.sh/software-design-architecture",
          type: "roadmap",
          source: "roadmap.sh",
          category: "Requirements Engineering",
          language: "bilingual",
          description: {
            en: "Engineering workflows for stakeholder conflict negotiation and requirement baselines.",
            ar: "خطوات هندسة المتطلبات والتفاوض وحفظ خط الأساس."
          }
        }
      ],
      sections: [
        {
          id: "sec-se-req-s3-theory",
          type: "theory",
          isRequired: true,
          title: {
            en: "Turning Ambiguous Wishes into Testable BDD Rules & Conflict Trades",
            ar: "تحويل الرغبات الغامضة إلى عقود BDD وحل تعارض الأولويات"
          },
          content: {
            en: `Even after MoSCoW prioritization, stakeholder groups frequently hold **hidden mutually conflicting desires**: Sales demands **"instant 1-click signup"**, Legal demands **"explicit identity KYC + OTP confirmation"**, and Finance demands **"zero fraudulent chargebacks"**. Leaving that conflict unresolved pushes the contradiction straight onto an overwhelmed developer mid-sprint!

### 1. Given-When-Then Forces Edge Decisions Upfront
Rewriting prose into structured **Behavior-Driven Development (BDD)** clauses eliminates hand-waving immediately:
- **\`Given\`** exact precondition state (inventory count, user balance, role).
- **\`When\`** concrete trigger event happens (user submits coupon code twice).
- **\`Then\`** observable, verifiable outcome (\`409 Conflict\` returned + balance untouched).
Asking *"What happens in \`Then\` if balance equals exact price vs 1 cent short?"* solves half of QA bugs *before a single line of code is written*!

### 2. Formal Change Impact Checklist
Every mid-project request must price four downstream ripples: **UI/API changes + Database migration safety + Test suite rewrite + Regression window** before getting approved or deferred cleanly to Phase 2.`,
            ar: `حتى بعد ترتيب الأولويات بأسلوب MoSCoW، تتصادم مطالب الأقسام في الخفاء: يطلب التسويق **تسجيلاً بنقرة واحدة** بينما يشترط القانون **توثيقاً ثنائياً KYC**. ترك هذا التعارض دون حسم يدفعه مباشرة إلى طاولة المبرمج في منتصف العمل!

### 1. صيغة \`Given-When-Then\` لكشف الفجوات قبل البرمجة
تفكّك سيناريوهات السلوك (BDD) الغموض فوراً عبر ثلاثة أجزاء محددة:
- **\`Given\` (الحالة المسبقة)**: وضع الرصيد أو المخزون أو الصلاحية.
- **\`When\` (الحدث المشغّل)**: إرسال الطلب أو إعادة المحاولة.
- **\`Then\` (النتيجة القابلة للتحقق)**: الرد الفعلي والتغيير المؤكد في الحالة.

### 2. تحليل أثر التغيير (Impact Analysis)
قبل الموافقة على إضافة متأخرة، احسب الكلفة المركبة على أربع جبهات: **الواجهات والمنطق** + **ترحيل قاعدة البيانات** + **تحديث الاختبارات** + **فترة الاختبار الانحداري**.`
          }
        },
        {
          id: "sec-se-req-s3-code",
          type: "code",
          isRequired: true,
          title: {
            en: "Executable Given-When-Then Acceptance Scenario (Gherkin)",
            ar: "صياغة سيناريو قبول قابل للأتمتة بصيغة Gherkin"
          },
          codeLanguage: "text",
          codeSnippet: `Feature: Promo Code Redemption Caps
  Scenario: Enforce global promo redemption limit cleanly under concurrency
    Given promo code "RAMADAN20" has remainingLimit = 1 and discountPct = 20
    And user "A" submits an order checkout of 500 EGP
    When user "B" attempts checkout with promo code "RAMADAN20" immediately after
    Then user "A" receives discounted total 400 EGP cleanly
    And user "B" receives status 409 "Promo usage limit exhausted"`,
          expectedOutput: `Clear deterministic pass/fail contract aligning Product, Backend DB locking, and QA tests.`,
          content: {
            en: `Notice how this 6-line Gherkin specification serves **three roles simultaneously**:
1. **Product Manager / Sponsor** validates exact rounding/error expectations in plain business terms.
2. **Backend Developer** immediately sees \`remainingLimit = 1\` under concurrent requests demands an **atomic SQL update** (\`WHERE used_count < max_uses\`), not a naive select-then-increment race!
3. **QA Engineer** maps each line 1-to-1 into automated integration tests.`,
            ar: `تأمل كيف يخدم هذا السيناريو القصير **ثلاثة تخصصات معاً**:
1. يتفق **مدير المنتج** على السلوك المتوقع عند نفاد البرومو بلغة واضحة.
2. يدرك **مطور الباك إند** فوراً ضرورة التحديث الذري في قاعدة البيانات لمنع حالة السباق (Race Condition).
3. يحوّل **مهندس الجودة QA** هذه الخطوات مباشرة لاختبار تكامل آلي.`
          },
          questions: [
            {
              id: "chk-se-req-s3-a",
              question: {
                en: "Which element of a BDD Given-When-Then specification specifically captures the observable business result verified by automated tests?",
                ar: "أي جزء في سيناريو `Given-When-Then` يحدد النتيجة القابلة للقياس والملاحظة للتحقق منها في الاختبار الآلي؟"
              },
              options: [
                { id: "a", text: { en: "The `Given` initial context preconditions only", ar: "قسم Given الخاص بشروط البداية المسبقة فقط" } },
                { id: "b", text: { en: "The `When` HTTP route parameter parsing step", ar: "قسم When الخاص بالحدث المثير للتنفيذ" } },
                { id: "c", text: { en: "The `Then` verifiable expected outcome assertions", ar: "قسم Then الخاص بالنتائج المتوقعة القابلة للتحقق" } },
                { id: "d", text: { en: "The stakeholder email CC header inside minutes", ar: "قائمة البريد الإلكتروني المرفقة في محضر الاجتماع" } }
              ],
              correctAnswerId: "c",
              explanation: {
                en: "`Given` configures initial preconditions, `When` performs the action, and `Then` asserts verifiable system state and response outcomes.",
                ar: "يضبط `Given` حالة البدء، وينفذ `When` الإجراء، بينما يؤكد `Then` النتيجة الفعلية التي يفحصها الاختبار."
              }
            }
          ]
        },
        {
          id: "sec-se-req-s3-lab",
          type: "interactive",
          interactiveModuleId: "system-analysis-visualizer",
          isRequired: true,
          title: {
            en: "Interactive Lab: Evaluating Scope Change Feasibility via TELOS",
            ar: "المختبر التفاعلي: فحص جدوى طلبات التغيير عبر مصفوفة TELOS"
          },
          content: {
            en: `Open the System Analysis Workbench above to test requirement feasibility impacts:
- Adjust **Technical, Economic, Legal, Operational, and Schedule** scores to mimic receiving a major mid-sprint compliance requirement.
- Verify how dropping even **one mandatory Legal or Schedule pillar cleanly triggers a hard GO/NO-GO review gate** rather than invisible deadline crunch!`,
            ar: `استخدم أداة تحليل الأنظمة لفحص تأثير التغييرات الطارئة:
- جرّب تعديل محاور **TELOS** الخمسة (التقني والاقتصادي والقانوني والتشغيلي والزمني) عند ورود متطلب مفاجئ.
- لاحظ أن هبوط محور قانوني أو زمني يطلق تنبيه توقف فوراً لإعادة التفاوض بدلاً من الضغط العشوائي.`
          }
        },
        {
          id: "sec-se-req-s3-summary",
          type: "summary",
          isRequired: true,
          title: {
            en: "Requirements Precision & Change Control Summary",
            ar: "ملخص دقة المتطلبات وإدارة التغيير"
          },
          content: {
            en: `- **Never ship conflicting NFRs implicitly**: Surface latency vs security vs cost tensions upfront with decision owners.
- **Concrete Scenarios**: Pair every complex functional requirement with boundary \`Given-When-Then\` examples.
- **Price Every Scope Change**: Measure DB + API + QA cost before adjusting committed baselines.`,
            ar: `- **لا تترك تعارضات الجودة معلقة**: اطرح الموازنات (الأمان مقابل السرعة والتكلفة) لحسمها مع أصحاب القرار مبكراً.
- **سيناريوهات ملموسة**: أرفق أمثلة \`Given-When-Then\` للحالات الاستثنائية والحدية.
- **تسعير كل تغيير**: قِس الكلفة الخلفية والزمنية قبل قبول أي طلب إضافي.`
          },
          questions: [
            {
              id: "chk-se-req-s3-b",
              question: {
                en: "Before approving a late scope change requesting a brand-new multi-currency wallet mid-milestone, what must an engineer conduct first?",
                ar: "قبل الموافقة على طلب متأخر بإضافة محفظة متعددة العملات في منتصف المرحلة، ما الخطوة الواجبة أولاً؟"
              },
              options: [
                { id: "a", text: { en: "Disable automated tests temporarily to squeeze shipping cleanly on Friday", ar: "تعطيل الاختبارات الآلية مؤقتاً لإتمام الإطلاق في الموعد المحدد" } },
                { id: "b", text: { en: "Perform Change Impact Analysis covering schema, FX rounding, QA & schedule", ar: "إجراء تحليل أثر التغيير شاملاً قاعدة البيانات والحسابات المالية والاختبار والجدول" } },
                { id: "c", text: { en: "Rewrite the production frontend framework from Next.js into C", ar: "إعادة كتابة الواجهة الأمامية من جديد بلغة أخرى" } },
                { id: "d", text: { en: "Keep client prices in binary floats without rounding rules", ar: "تخزين قيم العملات في float ثنائية دون أي قواعد تقريب" } }
              ],
              correctAnswerId: "b",
              explanation: {
                en: "Multi-currency alters database ledgers, invoice immutability, rounding tests, and compliance checks - requiring explicit Change Impact evaluation before commitment.",
                ar: "تعديل نظام العملات يمس الجداول المالية والاختبارات والتقريب والجدول الزمني، مما يوجب تحليل الأثر قبل الالتزام به."
              }
            }
          ]
        }
      ]
    }
  ],

  "unit-se-srs": [
    {
      id: "sess-se-srs-inspection-evolution",
      title: {
        en: "Formal SRS Peer Inspection, Versioning & Test-Linked RTM",
        ar: "مراجعة وثيقة SRS المنهجية، إدارة الإصدارات، وربط التتبع بالاختبارات"
      },
      description: {
        en: "Catch costly requirement defects before code starts via structured Fagan SRS peer inspections, manage living spec versioning without drift, and bind every atomic REQ-ID directly to CI test cases.",
        ar: "اصطد أخطاء المواصفات مبكراً عبر المراجعة المهيكلة (Fagan Inspection)، وأدر إصدارات وثيقة SRS دون تضارب، واربط كل معرف متطلب (`REQ-ID`) مباشرة باختبار آلي في CI."
      },
      objectives: {
        en: [
          "Explain Fagan Inspection entry/exit criteria verifying SRS completeness, testability, and zero `TBD` leaks",
          "Maintain Requirements Traceability Matrices (RTM) mapping `Business Goal -> REQ-ID -> Code PR -> Automated Test`",
          "Keep living specifications synced in version control alongside implementation PRs rather than stale PDFs"
        ],
        ar: [
          "تطبيق معايير المراجعة المهيكلة للوثيقة لكشف التناقض والعبارات غير القابلة للاختبار والبنود الناقصة TBD",
          "بناء مصفوفة التتبع الثنائية من هدف العمل حتى معرف المتطلب والاختبار الآلي المرتبط به",
          "حفظ مواصفات النظام في نظام التحكم بالنسخ لتتطور مع الشيفرة بدلاً من ملفات PDF ميتة"
        ]
      },
      displayOrder: 3,
      estimatedMinutes: 30,
      requiresAssessment: true,
      assessmentQuestionCount: 5,
      passPercentage: 60,
      externalReferences: [
        {
          title: "IEEE 29148: Systems and Software Engineering Requirements Reference",
          url: "https://roadmap.sh/software-architect",
          type: "roadmap",
          source: "roadmap.sh",
          category: "Specifications",
          language: "bilingual",
          description: {
            en: "Architectural workflow integrating verifiable requirements cleanly into software design and verification.",
            ar: "توظيف المواصفات القابلة للتحقق ضمن التصميم المعماري والاختبارات."
          }
        },
        {
          title: "Martin Fowler: Specification by Example",
          url: "https://martinfowler.com/bliki/SpecificationByExample.html",
          type: "article",
          source: "Martin Fowler",
          category: "Living Documentation",
          language: "bilingual",
          description: {
            en: "Keeping requirements specs alive by pairing atomic rules directly with passing automated examples.",
            ar: "ربط مواصفات المتطلبات بأمثلة اختبار آلية تضمن حداثة التوثيق باستمرار."
          }
        }
      ],
      sections: [
        {
          id: "sec-se-srs-s3-theory",
          type: "theory",
          isRequired: true,
          title: {
            en: "Inspecting SRS Quality & Living Traceability Matrix (RTM)",
            ar: "مراجعة جودة المواصفات ومصفوفة التتبع الحية"
          },
          content: {
            en: `Fixing a misunderstood requirement inside an **SRS document** takes minutes; fixing that same misunderstanding after deploying DB schemas and frontend flows costs **50x to 100x more**. Structured **Peer Inspection (Fagan style)** brings a Product Owner, Tech Lead, and QA Tester together for a focused 60-minute line check using explicit quality gates:
- Are any clauses hiding ambiguous words like *"fast"*, *"flexible"*, *"user-friendly"*, or *"TBD"*?
- Does EVERY error state define what HTTP status, retry policy, and user message occur?
- Are negative requirements explicitly stated (e.g., *"Anonymous users MUST NEVER read private billing exports"*)?

### Why Markdown + Git Beats Unversioned Word/PDF Specs
Storing static Word files inside email chains guarantees specifications rot the week coding begins. Modern teams track modular SRS / ADR docs right next to source code in **Git**, updating \`REQ-PAY-012\` in the exact PR that updates its test case in the **Requirements Traceability Matrix (RTM)**.`,
            ar: `إصلاح متطلب ملتبس داخل **وثيقة SRS** يستغرق دقائق، بينما إصلاحه بعد بناء جداول البيانات والواجهات يضاعف الكلفة بعشرات المرات! تجمع **المراجعة المنهجية (Fagan Inspection)** مالك المنتج والقائد التقني ومهندس الجودة لفحص قائمة تحقق صارمة:
- هل تسللت عبارات مبهمة مثل *"سريع"* أو *"مرن"* أو بنود مؤجلة *\`TBD\`*؟
- هل حُدد سلوك الفشل ورموز الخطأ لكل حالة استثنائية؟
- هل ذُكرت القيود السلبية صراحةً (ما يجب ألا يفعله النظام أبداً)؟

### المستندات الحية داخل Git بدلاً من ملفات Word الراكدة
إرسال ملفات PDF ثابتة عبر البريد يجعلها قديمة بعد أسبوع واحد؛ بينما يضمن وضع المواصفات كملفات نصية داخل **Git** أن يتحدث البند \`REQ-PAY-012\` مع الشيفرة واختباراته في نفس طلب الدمج PR.`
          }
        },
        {
          id: "sec-se-srs-s3-code",
          type: "code",
          isRequired: true,
          title: {
            en: "Linking Atomic `REQ-*` IDs Directly Inside Test Suites & RTM",
            ar: "ربط معرفات المتطلبات الذرية مباشرة في مصفوفة التتبع والاختبارات"
          },
          codeLanguage: "typescript",
          codeSnippet: `// Bidirectional Traceability Matrix (RTM) binding SRS atomic clauses to real tests:
const RTM_LINKS = [
  { reqId: "REQ-AUTH-004", clause: "Lock account 15m after 5 wrong OTP attempts", testId: "AuthLockout_TriggersAtAttempt5" },
  { reqId: "REQ-BILL-011", clause: "Reject negative coupon amounts with HTTP 400", testId: "PromoController_RejectsNegativeDiscount" }
];

// Example Test Annotation ensuring Orphan-Free Coverage
function describeReq(reqId: string, name: string) {
  return \`[\${reqId}] \${name}\`;
}

console.log(describeReq("REQ-AUTH-004", "Locks OTP strictly after 5 bad submissions"));`,
          expectedOutput: `[REQ-AUTH-004] Locks OTP strictly after 5 bad submissions`,
          content: {
            en: `Notice how Bidirectional Traceability protects against **two opposite failures**:
1. **Forward Traceability check** ensures NO written \`REQ-*\` requirement slips into production completely untested.
2. **Backward Traceability check** prevents engineers from sneaking in unrequested "Gold Plating" features without a linked business goal or acceptance test!`,
            ar: `تحمي مصفوفة التتبع ثنائية الاتجاه (Bidirectional RTM) المشروع من خطأين متعاكسين:
1. **التتبع الأمامي**: يؤكد أن كل متطلب مكتوب لديه شيفرة واختبار يغطيه ولم يُنسَ في الإصدار.
2. **التتبع الخلفي**: يكشف الشيفرة الزائدة (Gold Plating) التي كُتبت دون متطلب عمل حقيقي معتمد.`
          },
          questions: [
            {
              id: "chk-se-srs-s3-a",
              question: {
                en: "Which failure does Forward Traceability inside a Requirements Traceability Matrix (RTM) primarily catch before release?",
                ar: "أي ثغرة يكتشفها التتبع الأمامي داخل مصفوفة تتبع المتطلبات (RTM) قبل إطلاق النسخة؟"
              },
              options: [
                { id: "a", text: { en: "CPU L1 cache line bouncing during multithreaded sorting", ar: "تزاحم سطور ذاكرة L1 أثناء الفرز متعدد الخيوط" } },
                { id: "b", text: { en: "Approved SRS requirements missing linked implementation or automated tests", ar: "وجود متطلب معتمد في SRS بدون شيفرة منفذة أو اختبار آلي يغطيه" } },
                { id: "c", text: { en: "Subprocess socket ports overflowing signed 16-bit bounds", ar: "تجاوز أرقام منافذ المقابس لحدود 16 بت الموقعة" } },
                { id: "d", text: { en: "Static CSS fonts failing to cache inside Safari localStorage", ar: "فشل تخزين الخطوط مؤقتاً داخل متصفح Safari" } }
              ],
              correctAnswerId: "b",
              explanation: {
                en: "Forward traceability links every atomic REQ-ID forward to design, code, and test IDs, highlighting orphan unimplemented or untested requirements instantly.",
                ar: "يربط التتبع الأمامي كل معرف متطلب بالتنفيذ والاختبار الخاص به؛ فيكشف فوراً أي متطلب يتيم منسي قبل الإطلاق."
              }
            }
          ]
        },
        {
          id: "sec-se-srs-s3-lab",
          type: "interactive",
          interactiveModuleId: "system-analysis-visualizer",
          isRequired: true,
          title: {
            en: "Interactive Lab: Cross-Checking DFD Boundaries & Spec Completeness",
            ar: "المختبر التفاعلي: فحص اكتمال حدود النظام ومسارات البيانات"
          },
          content: {
            en: `Open the System Analysis Workbench above and trace data stores carefully:
- Verify every **External Entity -> Process -> Data Store** flow in the DFD maps cleanly to concrete functional + error clauses in your SRS!
- Notice "black-hole" outputs (no inputs) or "miracle" outputs immediately warn of missing data-capture steps in the written spec.`,
            ar: `استخدم أداة تحليل الأنظمة لفحص تطابق مخططات البيانات مع المواصفة:
- تأكد من أن كل مسار بين الكيان الخارجي والعملية ومخزن البيانات يقابله بند واضح في وثيقة SRS مع معالجة أخطائه.
- اكتشف الثقوب السوداء (مخرجات بلا مدخلات) لتلافي النقص قبل بدء البرمجة.`
          }
        },
        {
          id: "sec-se-srs-s3-summary",
          type: "summary",
          isRequired: true,
          title: {
            en: "SRS Inspection & Living Documentation Summary",
            ar: "خلاصة مراجعة المواصفات واستدامة التوثيق"
          },
          content: {
            en: `- **Zero \`TBD\` escape**: Unresolved \`TBD\` placeholders must hold an owner and due date before Sprint kickoff or remain explicitly excluded from scope.
- **Keep Specs Next to Code**: Update living Markdown/RTM files in Git alongside feature PRs.
- **Audit Ambiguity**: Replace subjective words with quantitative metrics and error codes before signing off.`,
            ar: `- **لا تسمح ببقاء \`TBD\` مجهولة المصير**: إما تحديد المسؤول والموعد أو استبعاد البند صراحةً من النطاق الحالي.
- **التوثيق بجانب الشيفرة**: حدّث المواصفات داخل Git مع نفس طلبات الدمج.
- **استبدل الصفات بأرقام**: اقضِ على العبارات الغامضة بمعايير قبول قابلة للقياس.`
          },
          questions: [
            {
              id: "chk-se-srs-s3-b",
              question: {
                en: "Why do modern engineering teams increasingly store SRS rules and ADRs as Markdown inside Git next to source code rather than static emailed Word docs?",
                ar: "لماذا تفضل الفرق الحديثة حفظ المواصفات وقرارات العمارة بصيغة Markdown داخل مستودع Git بدلاً من ملفات Word عبر البريد؟"
              },
              options: [
                { id: "a", text: { en: "Because Word documents bypass CPU instruction pipelining caches", ar: "لأن ملفات Word تتجاوز ذاكرة التعليمات داخل المعالج" } },
                { id: "b", text: { en: "Because specs stay diff-reviewed and updated inside the same PRs as code changes", ar: "لأن المواصفات تخضع للمراجعة وتتحدث في نفس طلب الدمج PR مع الشيفرة فلا تشيخ" } },
                { id: "c", text: { en: "Because Markdown files automatically generate RAID 5 parity bits", ar: "لأن ملفات Markdown تولّد تلقائياً بتات تكافؤ RAID 5" } },
                { id: "d", text: { en: "Because Git permanently deletes test suites whenever specs change", ar: "لأن Git يحذف الاختبارات تلقائياً عند أي تعديل في الوثيقة" } }
              ],
              correctAnswerId: "b",
              explanation: {
                en: "Living specs stored alongside code share atomic PR history, code review comments, and CI diff visibility cleanly across the entire team.",
                ar: "حفظ المواصفات بجانب الشيفرة يربط التعديلات والاختبارات بتاريخ Git واحد ومراجعة موحدة في كل PR."
              }
            }
          ]
        }
      ]
    }
  ],

  "unit-se-agile-scrum": [
    {
      id: "sess-se-agile-scaling-estimation",
      title: {
        en: "Empirical Probabilistic Forecasting, Trunk Delivery & Scaling Teams",
        ar: "التنبؤ الاحتمالي التجريبي، التسليم عبر الجذع، وتوسيع فرق Agile"
      },
      description: {
        en: "Move past distorted velocity targets using Monte Carlo throughput forecasting, keep branches short-lived via Trunk-Based Delivery + Feature Flags, and coordinate multi-team dependencies cleanly.",
        ar: "تجاوز تشويه مقياس Velocity عبر التنبؤ الاحتمالي القائم على معدل الإنجاز الفعلي، وحافظ على دمج سريع عبر Trunk-Based Development وأعلام الميزات، ونظّم الاعتماديات بين عدة فرق."
      },
      objectives: {
        en: [
          "Spot Goodhart's Law velocity inflation and replace story-point pressure with cycle-time / throughput forecasting",
          "Connect short-lived branches (< 1-2 days) + Feature Flags to continuous Sprint Definition of Done",
          "Minimize cross-team handoff waits by structuring autonomous stream-aligned squads rather than siloed handoffs"
        ],
        ar: [
          "اكتشاف أثر قانون غودهارت في تضخم النقاط واستبداله بالتنبؤ المبني على معدل الإنجاز الحقيقي",
          "ربط التطوير المدمج السريع مع أعلام الميزات لضمان جاهزية المنتج في نهاية كل سبرنت",
          "تقليل انتظار الاعتماديات عبر فرق متكاملة المسار بدلاً من التسليمات المجزأة بين التخصصات"
        ]
      },
      displayOrder: 3,
      estimatedMinutes: 30,
      requiresAssessment: true,
      assessmentQuestionCount: 5,
      passPercentage: 60,
      externalReferences: [
        {
          title: "The Official Scrum Guide (Empiricism & Self-Management)",
          url: "https://scrumguides.org/scrum-guide.html",
          type: "documentation",
          source: "Scrum Guides",
          category: "Agile & Scrum",
          language: "bilingual",
          description: {
            en: "Primary reference for Sprint Goals, empirical inspection/adaptation, and cross-functional Done increments.",
            ar: "الدليل الرسمي لإطار Scrum ومبادئ التجريبية والفرق متعددة التخصصات."
          }
        },
        {
          title: "Team Topologies / DORA: Trunk-Based Development Capabilities",
          url: "https://dora.dev/capabilities/trunk-based-development/",
          type: "article",
          source: "DORA",
          category: "Agile Engineering",
          language: "bilingual",
          description: {
            en: "Research linking small daily merges and reduced handoffs directly to higher software delivery stability.",
            ar: "أبحاث DORA التي تربط الدمج اليومي المصغر بارتفاع سرعة واستقرار التسليم."
          }
        }
      ],
      sections: [
        {
          id: "sec-se-agile-s3-theory",
          type: "theory",
          isRequired: true,
          title: {
            en: "Beyond Velocity Theater: Throughput Forecasting & Trunk Delivery",
            ar: "ما بعد مسرح النقاط: التنبؤ بمعدل الإنجاز والدمج المستمر السريع"
          },
          content: {
            en: `Once managers judge teams by *"increasing Story Points every Sprint"*, **Goodhart's Law** kicks in immediately: teams quietly re-estimate 3-point tasks as 8 points, split trivial chores to boost counts, and look faster on charts while shipping zero extra user value!

### 1. Throughput & Cycle-Time Forecasting (No Estimation Theater)
Instead of endless estimation debates, count **how many well-sliced PBIs finished per week (Throughput)** over the last 8-12 sprints. Simulating 1,000 random samples from real historical weekly throughput (**Monte Carlo Simulation**) generates honest answers stakeholders trust: *"We hold an **85% probability** of shipping the remaining 22 items within 4 weeks."*

### 2. True Cross-Functional Squads & Trunk-Based Flow
Agile collapses if Backend, Frontend, and QA sit in isolated departments passing tickets over a wall every 2 weeks (**mini-Waterfalls inside Sprints**). Cross-functional squads own UI, API, and tests together, merging small backward-compatible PRs behind **Feature Flags** straight to \`main\` daily!`,
            ar: `بمجرد استخدام "زيادة النقاط كل سبرنت" كأداة ضغط إدارية يضرب **قانون غودهارت**: يبدأ الفريق بتضخيم تقدير المهمة البسيطة لترتفع الأرقام ظاهرياً دون قيمة فعلية للمستخدم!

### 1. التنبؤ بالإنتاجية الفعلية وزمن الدورة (Throughput)
بدلاً من الجدال الطويل حول النقاط النسبية، يُعدّ الفريق ببساطة **كم قصة عمل حقيقية اكتملت كل أسبوع**. ومحاكاة آلاف السيناريوهات من الأداء التاريخي الفعلي (Monte Carlo) تعطي جواباً إحصائياً صادقاً مثل: *"لدينا احتمال 85% لإنجاز العناصر الـ 22 المتبقية خلال 4 أسابيع"*.

### 2. الفرق المتكاملة بدلاً من السلال المائية المصغّرة
تفشل الرشاقة عندما يعمل الخلفي ثم الأمامي ثم الاختبار كأقسام منفصلة في طابور. الفريق المتكامل يُنهي الميزة كاملة، ويدمج تغييرات يومية صغيرة محمية بـ **أعلام الميزات (Feature Flags)** في الفرع الرئيسي \`main\`.`
          }
        },
        {
          id: "sec-se-agile-s3-code",
          type: "code",
          isRequired: true,
          title: {
            en: "Decoupling Code Deploy From Release Using Feature Flags",
            ar: "فصل وقت النشر عن وقت الإطلاق باستخدام أعلام الميزات (Feature Flags)"
          },
          codeLanguage: "typescript",
          codeSnippet: `export function selectPricingEngine(userId: string, enabledBuckets: Set<string>): "v2" | "legacy" {
  // Deterministic canary cohort without long-lived unmerged feature branches!
  const cohort = \`cohort-\${userId.charCodeAt(userId.length - 1) % 10}\`;
  return enabledBuckets.has(cohort) ? "v2" : "legacy";
}

// Ship daily behind flag off; flip "cohort-0" -> all cohorts gradually in production
console.log("User #101 routes to:", selectPricingEngine("user-101", new Set(["cohort-9"])));
console.log("User #109 routes to:", selectPricingEngine("user-109", new Set(["cohort-9"])));`,
          expectedOutput: `User #101 routes to: legacy\nUser #109 routes to: v2`,
          content: {
            en: `Notice how Feature Flags empower **true Sprint agility**:
- Unfinished multi-week work doesn't rot on a 6-week long-lived branch waiting for giant merge conflicts at Sprint End!
- Developers merge tested slices continuously to \`main\` safely disabled by default, then flip cohorts incrementally at runtime without emergency hotfix builds.`,
            ar: `تمنحك أعلام الميزات مرونة حقيقية في السبرنت:
- بدلاً من إبقاء فرع جانبي لأسابيع ثم الغرق في تعارضات الدمج في آخر يوم، يُدمج الكود يومياً في \`main\` وهو مُغلق افتراضياً للعامة.
- يُفتح للمجموعة التجريبية لحظياً وقت التشغيل ويمكن إيقافه فوراً دون إعادة بناء التطبيق.`
          },
          questions: [
            {
              id: "chk-se-agile-s3-a",
              question: {
                en: "Why does tying developer bonuses directly to Story Point Velocity harm planning accuracy under Goodhart's Law?",
                ar: "لماذا يؤدي ربط مكافآت وتقييم المطورين برقم Story Point Velocity إلى إفساد دقة التخطيط حسب قانون غودهارت؟"
              },
              options: [
                { id: "a", text: { en: "Because compilers start counting git commit timestamps negatively", ar: "لأن المترجمات تبدأ باحتساب أوقات الالتزام في Git بالسالب" } },
                { id: "b", text: { en: "Because teams inflate point estimates over time without shipping more real value", ar: "لأن الفرق تميل لتضخيم تقدير النقاط مع الوقت دون زيادة القيمة المنجزة فعلياً" } },
                { id: "c", text: { en: "Because Kanban boards drop all explicit WIP ceiling policies immediately", ar: "لأن لوحات Kanban تلغي حدود العمل قيد التنفيذ تلقائياً" } },
                { id: "d", text: { en: "Because Scrum teams stop holding 15-minute daily coordination standups", ar: "لأن الفرق تتوقف عن عقد الاجتماع اليومي القصير تماماً" } }
              ],
              correctAnswerId: "b",
              explanation: {
                en: "\"When a measure becomes a target, it ceases to be a good measure\": velocity turns into inflated relative numbers rather than an honest capacity planning signal.",
                ar: "حين يصبح المقياس هدفاً بحد ذاته يفقد مصداقيته؛ فتتضخم النقاط مع بقاء المخرجات الفعلية ثابتة."
              }
            }
          ]
        },
        {
          id: "sec-se-agile-s3-lab",
          type: "interactive",
          interactiveModuleId: "pm-scheduler-visualizer",
          isRequired: true,
          title: {
            en: "Interactive Lab: Simulating WIP Caps, Cycle Time & Flow Speed",
            ar: "المختبر التفاعلي: محاكاة أثر حدود العمل قيد التنفيذ على زمن الدورة"
          },
          content: {
            en: `Open the PM / Flow Scheduler Visualizer above to observe Little's Law dynamics:
- Compare starting **8 parallel stories simultaneously** vs strictly capping WIP at **3 items until finished**.
- Notice individual Cycle Time drops drastically and Sprint completion certainty climbs cleanly when teams focus on finishing started cards!`,
            ar: `استخدم محاكي التدفق والجدولة لمراقبة أثر التوازي الزائد:
- قارن بدء **8 قصص معاً** مع قصر العمل على **3 قصص فقط** حتى تكتمل.
- لاحظ انخفاض زمن إنجاز كل قصة وارتفاع فرص إنهاء أهداف السبرنت بانتظام.`
          }
        },
        {
          id: "sec-se-agile-s3-summary",
          type: "summary",
          isRequired: true,
          title: {
            en: "Empirical Agile Delivery Checklist",
            ar: "ملخص التسليم الرشيق التجريبي"
          },
          content: {
            en: `- **Never weaponize Velocity**: Use story points / throughput strictly for *the team's own* Sprint capacity planning.
- **Keep Definition of Done uncompromised**: Unreviewed or untested cards do NOT count as completed Sprint progress.
- **Slice Vertically & Flag Safely**: Deliver thin end-to-end increments daily behind clean feature flags.`,
            ar: `- **لا تجعل Velocity سلاح تقييم**: استخدمه للتخطيط الداخلي فقط، واعتمد Throughput وزمن الدورة للتنبؤ الصادق.
- **حماية تعريف الإنجاز DoD**: الميزة غير المختبرة ليست منجزة أبداً.
- **تقسيم شرائح رأسية**: أطلق شريحة متكاملة صغيرة أفضل من 5 مكونات نصف مكتملة.`
          },
          questions: [
            {
              id: "chk-se-agile-s3-b",
              question: {
                en: "If a 10-day Sprint finishes on Day 10 with 4 features coded but none deployed or QA-verified under Definition of Done, how much Done increment exists?",
                ar: "إذا انتهى سبرنت من 10 أيام وقد كُتبت 4 ميزات برمجياً ولكن أياً منها لم يمر بالاختبار المطلوب في Definition of Done، فما حجم الإنجاز الفعلي؟"
              },
              options: [
                { id: "a", text: { en: "100% velocity credit because backend endpoints compiled cleanly", ar: "إنجاز كامل لأن الواجهات الخلفية تُرجمت بنجاح" } },
                { id: "b", text: { en: "Zero usable Done increment; work carries to next Sprint until DoD passes", ar: "صفر إنجاز جاهز، وتُرحّل البنود حتى تستوفي معايير DoD كاملة" } },
                { id: "c", text: { en: "80% partial credit awarded in every Sprint Retrospective", ar: "تُحتسب نسبة 80% تلقائياً كرصيد جزئي في جلسة المراجعة" } },
                { id: "d", text: { en: "QA checks are silently deleted from Scrum Backlog policies", ar: "تُحذف اختبارات الجودة تلقائياً من سياسة العمل القادمة" } }
              ],
              correctAnswerId: "b",
              explanation: {
                en: "Scrum's transparency requires counting ONLY increments meeting the shared Definition of Done - exposing the bottleneck early rather than accumulating hidden unfinished inventory.",
                ar: "تُظهر شفافية Scrum أن الشيفرة غير المختبرة ليست قابلة للإطلاق بعد، فيعالج الفريق عنق الزجاجة بدلاً من مراكمة عمل نصف منجز."
              }
            }
          ]
        }
      ]
    }
  ],

  "unit-se-quality-assurance": [
    {
      id: "sess-se-qa-chaos-contracts-slo",
      title: {
        en: "Consumer Contract Testing, Chaos Drills & Automated Release Gates",
        ar: "اختبارات العقود، هندسة الفوضى، وأتمتة بوابات جودة الإطلاق"
      },
      description: {
        en: "Prevent silent breaking API drifts across distributed teams using Consumer-Driven Contracts, rehearse dependency outages cleanly via Chaos Fault Injection, and enforce non-bypassable CI quality gates.",
        ar: "امنع كسر عقود الواجهات الصامت بين الفرق باختبارات العقود، واختبر صمود النظام أمام الأعطال عبر حقن الأخطاء (Chaos Testing)، وأتمت بوابات الجودة في خطوط البناء."
      },
      objectives: {
        en: [
          "Verify producer/consumer JSON compatibility offline in seconds via Consumer-Driven Contract Tests",
          "Rehearse realistic partial failures cleanly (timeouts, 503 latency spikes, Redis down) in staging chaos drills",
          "Combine SAST, coverage trends, flaky-test quarantine, and error-budget checks into automated release gates"
        ],
        ar: [
          "التحقق السريع من توافق عقود API بين المستهلك والمنتج دون تشغيل منظومة متشابكة بالكامل",
          "اختبار الأعطال الواقعية كمهل الاتصال وتعطل Redis عبر تمارين هندسة الفوضى",
          "دمج التحليل الساكن SAST ومراقبة الاختبارات المتقلبة وميزانية الأخطاء في بوابة إطلاق آلية"
        ]
      },
      displayOrder: 3,
      estimatedMinutes: 30,
      requiresAssessment: true,
      assessmentQuestionCount: 5,
      passPercentage: 60,
      externalReferences: [
        {
          title: "Martin Fowler: Consumer-Driven Contracts Pattern",
          url: "https://martinfowler.com/articles/consumerDrivenContracts.html",
          type: "article",
          source: "Martin Fowler",
          category: "Contract Testing",
          language: "bilingual",
          description: {
            en: "Decoupling microservice test speed from brittle full-cluster end-to-end staging dependencies.",
            ar: "تحرير سرعة اختبارات الخدمات المصغرة من بطء وهشاشة بيئات التجمع الكاملة."
          }
        },
        {
          title: "Google SRE Book: Embracing Risk & Error Budgets",
          url: "https://sre.google/sre-book/embracing-risk/",
          type: "documentation",
          source: "Google SRE",
          category: "Quality & SLOs",
          language: "bilingual",
          description: {
            en: "How objective SLO availability targets govern feature velocity vs reliability freezes cleanly.",
            ar: "كيف تضبط ميزانية الأخطاء ومؤشرات SLO التوازن بين سرعة الإطلاق والموثوقية."
          }
        }
      ],
      sections: [
        {
          id: "sec-se-qa-s3-theory",
          type: "theory",
          isRequired: true,
          title: {
            en: "Catching Distributed Regressions Fast: Contracts, Chaos & Gates",
            ar: "اصطياد الأعطال الموزعة باكراً: اختبارات العقود وحقن الفوضى"
          },
          content: {
            en: `Classic QA relies heavily on giant shared Staging environments wiring 20 services together for slow E2E suites. One broken service team blocks all 19 other teams for hours! **Modern QA shifts verification leftward and isolates contracts**:

### 1. Consumer-Driven Contract Testing
Instead of spinning up live frontend + payments + auth containers for every PR, the **Consumer** (frontend/mobile app) publishes a compact **Contract file** (\`"GET /api/orders/12 expects fields { id: string, totalCents: number }"\`). The **Provider API** runs that contract test directly against its own local controllers on every PR! Renaming \`totalCents\` to \`amount\` fails **Producer CI in 4 seconds**, never after breaking Staging!

### 2. Chaos & Fault-Injection Testing
Systems rarely fail cleanly; downstream payment APIs hang for **30 seconds** instead of rejecting immediately! Staging fault-injection drills verify **timeouts, circuit breakers, and fallback degrades** act gracefully under partial outage rather than cascading into global thread exhaustion.`,
            ar: `تعتمد الأساليب التقليدية على بيئات تجريبية مشتركة بطيئة تربط 20 خدمة معاً؛ فتعطيل خدمة واحدة يجمّد اختبارات باقي الفرق! يتجه ضمان الجودة الحديث إلى العزل والتحقق السريع:

### 1. اختبارات العقود المدفوعة بالمستهلك (Contract Testing)
بدلاً من تشغيل جميع الحاويات مع كل تعديل، ينشر الطرف المستهلك عقداً صغيراً يحدد الحقول والأنواع المتوقعة (مثلاً \`totalCents: number\`). ثم يختبر الخادم الموفّر هذا العقد محلياً في **ثوانٍ معدودة** عند كل PR! فأي تغيير يكسر اسم حقل يفشل فوراً قبل الدمج.

### 2. اختبارات الفوضى وحقن الأعطال (Chaos Engineering)
لا تنهار الخدمات الخارجية بصمت دائماً؛ بل قد تتأخر 30 ثانية وتُغرق خيوط خادمك! تختبر تجارب حقن الأعطال تفعيل المهل الزمنية الصارمة (Timeouts) وقواطع الدائرة لضمان التدهور الآمن للخدمة.`
          }
        },
        {
          id: "sec-se-qa-s3-code",
          type: "code",
          isRequired: true,
          title: {
            en: "Lightweight API Contract Schema Guard & Automated Timeout Test",
            ar: "اختبار عقد استجابة API والتحقق من المهلة الزمنية في الاختبارات"
          },
          codeLanguage: "typescript",
          codeSnippet: `interface OrderSummaryContract {
  id: string;
  totalCents: number;
  currency: "USD" | "EGP";
}

function assertOrderContract(payload: unknown): asserts payload is OrderSummaryContract {
  const p = payload as Record<string, unknown>;
  if (typeof p?.id !== "string" || typeof p?.totalCents !== "number") {
    throw new Error("Contract violation: id (string) and totalCents (number) are mandatory!");
  }
  if (p.currency !== "USD" && p.currency !== "EGP") {
    throw new Error("Contract violation: unsupported currency enum");
  }
}

assertOrderContract({ id: "ord-71", totalCents: 4500, currency: "EGP" });
console.log("Producer satisfies consumer contract cleanly.");`,
          expectedOutput: `Producer satisfies consumer contract cleanly.`,
          content: {
            en: `Notice how running \`assertOrderContract\` inside fast producer CI unit tests guarantees schema compatibility **without any fragile 20-container HTTP orchestration**:
- Dropping or mistyping \`totalCents\` fails the exact PR that broke compatibility.
- Treating **flaky tests** seriously (quarantine or root-cause immediately, never blindly re-run red pipelines!) keeps engineers trusting green CI signals completely.`,
            ar: `تشغيل دالة \`assertOrderContract\` ضمن اختبارات الخادم السريعة يمنع انحراف الحقول والأنواع قبل الدمج بثوانٍ معدودة ودون انتظار بيئة متكاملة. والحفاظ على موثوقية الاختبارات (بعزل أي اختبار متذبذب ومعالجة جذره فوراً بدلاً من إعادة التشغيل الأعمى) يصون ثقة الفريق في إشارات CI.`
          },
          questions: [
            {
              id: "chk-se-qa-s3-a",
              question: {
                en: "How does Consumer-Driven Contract Testing save time over running massive shared E2E staging suites on every pull request?",
                ar: "كيف توفّر اختبارات العقود وقتاً هائلاً مقارنة بتشغيل حزم اختبارات E2E المشتركة الثقيلة مع كل طلب دمج؟"
              },
              options: [
                { id: "a", text: { en: "It lets the API provider verify expected JSON field contracts locally in seconds", ar: "تتيح للخادم المنتج التحقق محلياً من توافق الحقول المتوقعة في ثوانٍ دون تشغيل كل الخدمات" } },
                { id: "b", text: { en: "It permanently disables TypeScript and unit assertions in production builds", ar: "تعطل فحص الأنواع واختبارات الوحدة تماماً في بناء الإنتاج" } },
                { id: "c", text: { en: "It routes user traffic directly onto raw database storage engines", ar: "توجّه حركة المستخدمين مباشرة نحو محرك تخزين القاعدة دون طبقات وسيطة" } },
                { id: "d", text: { en: "It turns every failed regression automatically into a passing mark", ar: "تحول أي اختبار فاشل تلقائياً إلى علامة نجاح لتسريع الإطلاق" } }
              ],
              correctAnswerId: "a",
              explanation: {
                en: "Consumer contracts freeze exact schema/status expectations so producer teams verify compatibility deterministically in fast local/CI integration runs.",
                ar: "تحصر اختبارات العقود صيغة الاستجابة المتفق عليها ليختبرها المنتج منفرداً بسرعة وحتمية عالية قبل الدمج."
              }
            }
          ]
        },
        {
          id: "sec-se-qa-s3-lab",
          type: "interactive",
          interactiveModuleId: "testing-qa-visualizer",
          isRequired: true,
          title: {
            en: "Interactive Lab: Balancing Test Pyramid Ratios & Fast CI Feedback",
            ar: "المختبر التفاعلي: موازنة نسب هرم الاختبارات وسرعة استجابة CI"
          },
          content: {
            en: `Use the Testing & QA Visualizer above to test pipeline health trade-offs:
- Inspect the cost of flipping into an **Ice-Cream Cone anti-pattern** (80% slow brittle UI E2E clicks vs 15% unit/contract tests).
- Compare replacing fragile UI assertions with **fast unit + contract + focused API tests** - dropping CI wait time from 45 minutes down to ~3 minutes!`,
            ar: `استخدم مختبر الاختبارات وضمان الجودة أعلاه لاختبار توازن الهرم:
- راقب خطر الهرم المقلوب عندما تطغى اختبارات الواجهة البطيئة على اختبارات الوحدة والعقود.
- اختبر التحول إلى قاعدة صلبة من اختبارات الوحدة والعقود السريعة مع إبقاء E2E للمسارات الحيوية فقط.`
          }
        },
        {
          id: "sec-se-qa-s3-summary",
          type: "summary",
          isRequired: true,
          title: {
            en: "QA Automation & Release Gate Summary",
            ar: "خلاصة أتمتة الجودة وبوابات الإطلاق"
          },
          content: {
            en: `- **Enforce Contracts Early**: Catch breaking field renames at the Producer PR before cross-team chaos strikes.
- **Zero Tolerance for Flaky Suites**: Either fix timing races (\`waitFor\`) or quarantine cleanly; flaky green-by-retry culture masks real bugs.
- **Respect Error Budgets**: When production incidents burn through monthly error budget, pause risky feature launches and harden reliability!`,
            ar: `- **التقاط كسر العقود مبكراً**: احسم توافق الحقول عند PR المنتج قبل مرحلة التكامل.
- **صفر تسامح مع الاختبارات المتذبذبة**: عالج سباقات التوقيت فوراً كي تبقى إشارة الفشل موثوقة.
- **احترام ميزانية الأخطاء**: عند استنزاف حد الأعطال الشهري، جمد الميزات الخطرة وركز على الاستقرار.`
          },
          questions: [
            {
              id: "chk-se-qa-s3-b",
              question: {
                en: "If your service exhausted 100% of its monthly SLO Error Budget by Day 18 due to bad releases, what should the release gate enforce cleanly?",
                ar: "إذا استنفد تطبيقك 100% من ميزانية الأخطاء الشهرية في اليوم الثامن عشر بسبب إطلاقات غير مستقرة، ما القرار الصحيح؟"
              },
              options: [
                { id: "a", text: { en: "Freeze non-critical feature rollouts and focus sprints on reliability & tests", ar: "إيقاف إطلاق الميزات الجديدة مؤقتاً والتركيز على إصلاح الاستقرار والاختبارات" } },
                { id: "b", text: { en: "Delete all monitoring metrics so error alerts stop firing dashboards", ar: "حذف جميع مؤشرات المراقبة لتتوقف لوحة التحكم عن إصدار التنبيهات" } },
                { id: "c", text: { en: "Remove all automated CI checks permanently to increase deployment counts", ar: "إزالة بوابات الفحص الآلي لزيادة عدد عمليات النشر" } },
                { id: "d", text: { en: "Turn all database isolation levels down to Read Uncommitted", ar: "خفض مستوى عزل قاعدة البيانات بالكامل إلى Read Uncommitted" } }
              ],
              correctAnswerId: "a",
              explanation: {
                en: "An exhausted error budget is the objective circuit-breaker signal to shift engineering effort from new features to reliability, testing, and root-cause remediation.",
                ar: "استنفاد ميزانية الأخطاء هو جرس إنذار موضوعي لإيقاف التغييرات الجديدة مؤقتاً وتقوية موثوقية المنصة."
              }
            }
          ]
        }
      ]
    }
  ]
};
