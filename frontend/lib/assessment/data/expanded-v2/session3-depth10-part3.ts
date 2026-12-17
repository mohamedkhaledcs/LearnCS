import { buildScopedQuestions, ScopedQuestionSpec } from "./helpers";

const SPECS: ScopedQuestionSpec[] = [
  // 14. unit-os-protection-security | sess-os-sec-cgroups-selinux-audit (S3Q-131 .. S3Q-140)
  {
    id: "S3Q-131", unitId: "unit-os-protection-security", sessionId: "sess-os-sec-cgroups-selinux-audit",
    domain: "Operating Systems", topic: "Linux Security", subtopic: "Capabilities Granularity", difficulty: "medium", type: "concept", slotIndex: 0,
    question: { en: "Which Linux Capability lets an unprivileged Nginx process open TCP port 443 without full UID 0 root powers?", ar: "أي قدرة في لينكس تتيح لعملية Nginx غير جذرية فتح المنفذ 443 دون منحها كامل صلاحيات الجذر؟" },
    correct: { en: "CAP_NET_BIND_SERVICE", ar: "القدرة CAP_NET_BIND_SERVICE" },
    distractors: [
      { en: "CAP_SYS_ADMIN unlocking kernel disk partitioning directly", ar: "القدرة الشاملة CAP_SYS_ADMIN لإدارة النواة والأقراص" },
      { en: "CAP_SYS_MODULE allowing unverified kernel driver loads safely", ar: "القدرة CAP_SYS_MODULE لتحميل وحدات النواة دون تقييد" },
      { en: "CAP_DAC_OVERRIDE bypassing all file read/write permission bits", ar: "القدرة CAP_DAC_OVERRIDE لتجاوز كل قيود أذونات الملفات" }
    ],
    explanation: { en: "`CAP_NET_BIND_SERVICE` isolates privilege solely to binding ports < 1024, preventing compromised processes from seizing disks or loading rootkits.", ar: "تحصر `CAP_NET_BIND_SERVICE` الصلاحية في ربط المنافذ دون منْح حق قراءة الملفات السرية أو تعديل النواة." }
  },
  {
    id: "S3Q-132", unitId: "unit-os-protection-security", sessionId: "sess-os-sec-cgroups-selinux-audit",
    domain: "Operating Systems", topic: "Container Isolation", subtopic: "Namespaces vs Cgroups", difficulty: "easy", type: "concept", slotIndex: 1,
    question: { en: "How do Linux **Namespaces** and **Cgroups v2** divide container isolation duties?", ar: "كيف تتقاسم كل من **Namespaces** و**Cgroups v2** مهام العزل داخل الحاويات في لينكس؟" },
    correct: { en: "Namespaces control visibility; Cgroups limit CPU and RAM", ar: "تحدد Namespaces ما تراه العملية؛ بينما تقيد Cgroups حصة المعالج والرام" },
    distractors: [
      { en: "Namespaces encrypt TLS sockets; Cgroups verify browser cookie paths", ar: "تشفر Namespaces المقابس وتفحص Cgroups كوكيز المتصفح" },
      { en: "Namespaces compress RAID storage; Cgroups format disk filesystems", ar: "تضغط Namespaces أقراص RAID وتُهيئ Cgroups أنظمة الملفات" },
      { en: "Both run exclusively inside browser JavaScript engines safely", ar: "كلاهما أداتان تعملان حصراً داخل محركات JavaScript في المتصفح" }
    ],
    explanation: { en: "Namespaces hide host PIDs, mounts, and network stacks; Cgroups enforce physical resource quotas preventing fork-bomb exhaustion.", ar: "تعزل Namespaces الرؤية (معرفات العمليات والشبكة)، وتضع Cgroups سقفاً لاستنزاف الموارد الفيزيائية." }
  },
  {
    id: "S3Q-133", unitId: "unit-os-protection-security", sessionId: "sess-os-sec-cgroups-selinux-audit",
    domain: "Operating Systems", topic: "Syscall Hardening", subtopic: "Seccomp-BPF", difficulty: "medium", type: "concept", slotIndex: 2,
    question: { en: "What happens if an attacker exploits a bug inside a container protected by a strict **seccomp-BPF** filter and calls `ptrace()`?", ar: "ماذا يحدث إذا استغل مهاجم ثغرة داخل حاوية محمية بمرشح **seccomp-BPF** وحاول استدعاء `ptrace()`؟" },
    correct: { en: "The kernel intercepts the disallowed syscall before dispatch and denies or kills it", ar: "تعترض النواة نداء النظام المحظور قبل التنفيذ وترفضه أو تقتل العملية" },
    distractors: [
      { en: "The container quietly promotes itself to UID 0 root inside host memory", ar: "تترقى الحاوية تلقائياً إلى صلاحية الجذر الكاملة في النظام المضيف" },
      { en: "Seccomp compiles extra C++ helper libraries inside L1 SRAM caches", ar: "يقوم Seccomp بترجمة مكتبات C++ إضافية داخل ذاكرة L1" },
      { en: "Hardware DMA writes unauthorized disk files directly bypassing permissions", ar: "يكتب متحكم DMA ملفات القرص متجاوزاً صلاحيات النظام" }
    ],
    explanation: { en: "Seccomp-BPF attaches a lightweight kernel filter trapping unauthorized syscalls at the boundary cleanly.", ar: "يفحص Seccomp-BPF رقم النداء في بوابة النواة ويوقفه فوراً قبل تنفيذه إذا لم يكن في قائمة السماح." }
  },
  {
    id: "S3Q-134", unitId: "unit-os-protection-security", sessionId: "sess-os-sec-cgroups-selinux-audit",
    domain: "Operating Systems", topic: "Container Security", subtopic: "NO_NEW_PRIVS", difficulty: "hard", type: "scenario", slotIndex: 3,
    question: { en: "What attack vector does setting `allowPrivilegeEscalation: false` (Linux `PR_SET_NO_NEW_PRIVS`) block?", ar: "أي ثغرة تصعيد صلاحيات يغلقها الإعداد `allowPrivilegeEscalation: false` (`PR_SET_NO_NEW_PRIVS`)؟" },
    correct: { en: "Child binaries gaining elevated rights via `setuid` bits or file caps", ar: "تمنع العمليات الابنة من اكتساب صلاحيات أعلى عبر ملفات `setuid` أو قدرات الملفات" },
    distractors: [
      { en: "Preventing browsers from rendering CSS animations inside dark dashboards", ar: "منع المتصفحات من رسم تأثيرات الحركة داخل لوحات التحكم" },
      { en: "Stopping multi-core CPUs from executing pipelined addition opcodes", ar: "إيقاف أنوية المعالج عن تنفيذ تعليمات الجمع في الأنابيب" },
      { en: "Disabling TLS X.509 signature validation over external webhooks", ar: "تعطيل فحص تواقيع شهادات الأمان عبر الشبكة" }
    ],
    explanation: { en: "Even if an old setuid-root helper binary remains inside a base OS image, `NO_NEW_PRIVS` freezes privilege elevation permanently for descendants.", ar: "حتى لو بقي ملف `setuid` داخل صورة نظام التشغيل، يمنع `NO_NEW_PRIVS` أي عملية فرعية من الترقّي لصلاحيات أعلى." }
  },
  {
    id: "S3Q-135", unitId: "unit-os-protection-security", sessionId: "sess-os-sec-cgroups-selinux-audit",
    domain: "Operating Systems", topic: "Filesystem Hardening", subtopic: "Read-Only RootFS", difficulty: "easy", type: "concept", slotIndex: 0,
    question: { en: "Why do hardened production deployments mount container root filesystems with `readOnlyRootFilesystem: true`?", ar: "لماذا تُركب أنظمة الملفات الجذرية للحاويات الإنتاجية بوضع القراءة فقط (`readOnlyRootFilesystem: true`)؟" },
    correct: { en: "Stops malware from dropping payloads or tampering with binaries", ar: "تمنع البرمجيات الخبيثة من تنزيل أدوات هجوم أو تعديل الملفات التنفيذية" },
    distractors: [
      { en: "Accelerates RAID 0 striping throughput by deleting parity bit calculations", ar: "تسرع مصفوفة RAID 0 بحذف حسابات بتات التكافؤ تماماً" },
      { en: "Routes client SQL queries directly into volatile L2 instruction buffers", ar: "توجه استعلامات القواعد مباشرة نحو ذاكرة L2 المتطايرة" },
      { en: "Permits arbitrary remote root shells via unencrypted HTTP POST routes", ar: "تسمح بفتح جلسات أوامر جذر عبر مسارات HTTP العادية" }
    ],
    explanation: { en: "Immutable root paths neutralize persistence backdoors and force temporary scratch files solely onto explicit size-capped `/tmp` mounts.", ar: "جعل الجذر غير قابل للكتابة يمنع زرع أبواب خلفية ويجبر التطبيق على استخدام مسار مؤقت محدود السعة فقط." }
  },
  {
    id: "S3Q-136", unitId: "unit-os-protection-security", sessionId: "sess-os-sec-cgroups-selinux-audit",
    domain: "Operating Systems", topic: "Least Privilege", subtopic: "Drop All Capabilities", difficulty: "medium", type: "concept", slotIndex: 1,
    question: { en: "What is the recommended pattern when configuring container `capabilities` in Kubernetes?", ar: "ما النهج الموصى به عند إعداد قدرات الحاويات في بيئات مثل Kubernetes؟" },
    correct: { en: "Drop ALL capabilities upfront, then add only exact needed ones", ar: "إسقاط كافة القدرات (`ALL`) أولاً ثم إضافة ما تحتاجه الخدمة فعلياً فقط" },
    distractors: [
      { en: "Enable privileged root mode universally across dev and prod pods", ar: "تفعيل وضع الامتياز الجذري الكامل على كل حاويات الإنتاج" },
      { en: "Grant CAP_SYS_ADMIN by default so logging libraries read host files", ar: "منح CAP_SYS_ADMIN تلقائياً كي تقرأ السجلات ملفات الخادم" },
      { en: "Disable cgroups memory bounds whenever namespaces activate cleanly", ar: "تعطيل قيود الذاكرة في cgroups عند تشغيل فضاءات الأسماء" }
    ],
    explanation: { en: "Allowlisting strictly needed capabilities (often zero!) guarantees minimal blast radius following any app RCE exploit.", ar: "البدء بقائمة فارغة وإضافة الأذونات اللازمة فقط (وغالباً صفر) يحصر أثر أي اختراق برمجي." }
  },
  {
    id: "S3Q-137", unitId: "unit-os-protection-security", sessionId: "sess-os-sec-cgroups-selinux-audit",
    domain: "Operating Systems", topic: "Resource Exhaustion", subtopic: "Cgroups OOM", difficulty: "medium", type: "scenario", slotIndex: 2,
    question: { en: "If one buggy microservice pod hits a memory leak on a shared cluster node, what prevents it from crashing neighboring DB pods?", ar: "إذا أصيبت خدمة بتسريب ذاكرة على خادم مشترك، ما الذي يحمي بقية الخدمات وقواعد البيانات المجاورة من الانهيار؟" },
    correct: { en: "Cgroups memory hard limits kill ONLY the leaking container OOM", ar: "حدود الذاكرة الصارمة في Cgroups تقتل الحاوية المخالفة فقط (OOM Kill)" },
    distractors: [
      { en: "PID namespaces hide leaking RAM allocations cleanly from motherboard BIOS", ar: "تخفي فضاءات الأسماء تسريب الذاكرة تماماً عن اللوحة الأم" },
      { en: "HttpOnly cookie protections limit database heap objects to 4 kilobytes", ar: "تقيّد كوكيز HttpOnly حجم كومة قاعدة البيانات عند 4 كيلوبايت" },
      { en: "Two's Complement wraps virtual memory sizes back down cleanly to zero", ar: "يعيد المتمم الثنائي تصفير حجم الذاكرة المستهلكة تلقائياً" }
    ],
    explanation: { en: "Each container's cgroup ceiling isolates resource failure: kernel OOM Killer terminates solely the runaway cgroup without starving neighbors.", ar: "تراقب النواة استهلاك كل cgroup وتقتل الحاوية المتجاوزة لسقفها وحدها دون سحب المضيف كله نحو التوقف." }
  },
  {
    id: "S3Q-138", unitId: "unit-os-protection-security", sessionId: "sess-os-sec-cgroups-selinux-audit",
    domain: "Operating Systems", topic: "Access Control", subtopic: "Root Squashing", difficulty: "easy", type: "concept", slotIndex: 3,
    question: { en: "Why does `runAsNonRoot: true` verify numeric non-zero UID (e.g. `10001`) at container startup?", ar: "لماذا يفرض الإعداد `runAsNonRoot: true` تشغيل الحاوية بمعرف مستخدم غير صفري مثل `10001`؟" },
    correct: { en: "Blocks running UID 0 processes even if image Dockerfile defaulted to root", ar: "يمنع التشغيل بهوية UID 0 حتى لو بُنيت صورة الحاوية افتراضياً كجذر" },
    distractors: [
      { en: "Deletes root HTTP route handlers inside Next.js API server bundles", ar: "يحذف مسار الصفحة الجذرية `/` من تطبيق الويب تلقائياً" },
      { en: "Routes outgoing TCP traffic strictly through IPv4 loopback 127.0.0.1", ar: "يوجه كل اتصالات الشبكة الخارجية حصراً عبر العنوان المحلي 127.0.0.1" },
      { en: "Converts Linux systemd services automatically into Windows batch tasks", ar: "يحول خدمات systemd تلقائياً إلى مهام نصية مختلفة" }
    ],
    explanation: { en: "Many base images omit `USER`, leaving processes as UID 0; `runAsNonRoot` refuses launch unless a safe non-zero UID runs.", ar: "تنسى صور كثيرة أمر `USER` فتعمل كـ root افتراضياً؛ وهذا الإعداد يرفض إقلاعها حتى تُضبط هوية آمنة غير صفرية." }
  },
  {
    id: "S3Q-139", unitId: "unit-os-protection-security", sessionId: "sess-os-sec-cgroups-selinux-audit",
    domain: "Operating Systems", topic: "Mandatory Access Control", subtopic: "MAC vs DAC", difficulty: "hard", type: "concept", slotIndex: 0,
    question: { en: "How does Linux Mandatory Access Control (SELinux / AppArmor) add protection beyond standard user `chmod` DAC permissions?", ar: "كيف تضيف أنظمة التحكم الإلزامي (SELinux / AppArmor) طبقة حماية فوق صلاحيات `chmod` التقليدية (DAC)؟" },
    correct: { en: "System-wide security labels lock processes even if a process runs compromised", ar: "تفرض سياسات النواة قيوداً على كل عملية بعلامتها حتى لو ملكت ملفاً أو اختُرقت" },
    distractors: [
      { en: "Allows every user account cleanly to overwrite `/etc/shadow` safely", ar: "تتيح لكل مستخدم تعديل ملف كلمات المرور `/etc/shadow` بأمان" },
      { en: "Replaces network firewalls entirely using browser same-origin tokens", ar: "تستغني تماماً عن جدران الشبكة بالاعتماد على رموز المتصفح" },
      { en: "Disables kernel TLB address translation for privileged drivers", ar: "تعطل ترجمة الذاكرة TLB لصالح برامج التشغيل المميزة" }
    ],
    explanation: { en: "Under MAC, an Apache/Nginx binary labeled `httpd_t` cannot read `/home/ssh` even if owner permissions look permissive.", ar: "في MAC لا يسمح للعملية المحصورة بسياسة محددة بالوصول لمسارات خارج دورها ولو تغيرت أذونات الملفات." }
  },
  {
    id: "S3Q-140", unitId: "unit-os-protection-security", sessionId: "sess-os-sec-cgroups-selinux-audit",
    domain: "Operating Systems", topic: "Auditing Hygienes", subtopic: "Kernel Syscall Logging", difficulty: "medium", type: "concept", slotIndex: 1,
    question: { en: "Why do security operations teams monitor runtime audit events (like unexpected `execve('/bin/sh')` inside an API container)?", ar: "لماذا تراقب فرق الأمن السيبراني أحداث النواة الحيّة مثل استدعاء مفاجئ لـ `execve('/bin/sh')` داخل حاوية API؟" },
    correct: { en: "Web APIs rarely spawn interactive shells, signaling active RCE intrusion", ar: "خوادم الويب لا تشغل قذائف أوامر تفاعلية طبيعياً، مما يكشف اختراق RCE فورياً" },
    distractors: [
      { en: "Because shells optimize PostgreSQL B-Tree index scans automatically at run time", ar: "لأن فتح القذائف يسرّع فهارس B-Tree في قواعد البيانات تلقائياً" },
      { en: "Because REST controllers require launching bash scripts per JSON parse", ar: "لأن مسارات REST تعتمد على تشغيل ملفات Bash لقراءة كل ملف JSON" },
      { en: "Because monitoring shells automatically resets browser user JWT expirations", ar: "لأن مراقبة القذيفة تجدد توكنات المتصفح المنتهية تلقائياً" }
    ],
    explanation: { en: "Containerized production servers execute a single compiled runtime binary; unexpected shell spawns indicate post-exploitation activity immediately.", ar: "حاوية الويب تشغل عملية خادم ثابتة، وأي محاولة لتشغيل قذيفة أوامر بداخلها تعد علامة اختراق صريحة." }
  },

  // 15. unit-net-security-sockets | sess-net-zerotrust-tls-hardening (S3Q-141 .. S3Q-150)
  {
    id: "S3Q-141", unitId: "unit-net-security-sockets", sessionId: "sess-net-zerotrust-tls-hardening",
    domain: "Networking", topic: "Zero-Trust Security", subtopic: "Castle-and-Moat Flaw", difficulty: "easy", type: "concept", slotIndex: 2,
    question: { en: "What critical flaw in old 'castle-and-moat' corporate firewall models motivated **Zero-Trust Architecture**?", ar: "ما الثغرة الجوهرية في نموذج الحماية المحيطي التقليدي التي دفعت لاعتماد معمارية **Zero-Trust**؟" },
    correct: { en: "Trusted internal traffic let one breached host move laterally unchallenged", ar: "افترض ثقة كل حركة داخلية فسمح لأي جهاز مخترق بالتمدد أفقياً بسهولة" },
    distractors: [
      { en: "Perimeter firewalls enforced strict mTLS client certificates on every packet", ar: "فرضت الجدران المحيطية شهادات mTLS متبادلة على كل حزمة داخلية" },
      { en: "TCP protocols failed to transmit encrypted payloads over LAN copper cables", ar: "عجز بروتوكول TCP عن نقل بيانات مشفرة عبر أسلاك الشبكة المحلية" },
      { en: "Router switching caches deleted DNS entries every single millisecond", ar: "حذفت مبدلات الشبكة سجلات DNS كل مللي ثانية بلا توقف" }
    ],
    explanation: { en: "Zero-Trust treats internal networks as hostile as public Wi-Fi, requiring identity/mTLS + authorization on every hop.", ar: "يفترض Zero-Trust وجود المهاجم بالداخل مسبقاً؛ لذا يتحقق من الهوية والصلاحية عند كل اتصال داخلي." }
  },
  {
    id: "S3Q-142", unitId: "unit-net-security-sockets", sessionId: "sess-net-zerotrust-tls-hardening",
    domain: "Networking", topic: "TLS Certificate Checks", subtopic: "Verification Steps", difficulty: "medium", type: "concept", slotIndex: 3,
    question: { en: "When verifying a server's TLS certificate cleanly, which attribute ensures the cert was actually issued for the domain you dialed?", ar: "عند التحقق من شهادة TLS لخادم، أي حقل يؤكد أن الشهادة صادرة فعلاً للنطاق الذي تتصل به؟" },
    correct: { en: "Subject Alternative Name (SAN) matching dialed host", ar: "حقل الأسماء البديلة للموضوع (SAN) ومطابقته للنطاق" },
    distractors: [
      { en: "Local OS filesystem inode link count on `/etc/hosts`", ar: "عدد الروابط الصلبة لملف `/etc/hosts` في القرص" },
      { en: "TCP Window Scaling exponent field inside ACK segments", ar: "معامل توسيع نافذة الازدحام في ترويسة TCP" },
      { en: "Ethernet Layer 2 MAC vendor prefix bits of local switches", ar: "بادئة عنوان MAC الفيزيائي للمبدل المحلي" }
    ],
    explanation: { en: "A valid signature from Let's Encrypt alone isn't enough if the cert belongs to `evil.com`! The client must match dialed hostname against SAN.", ar: "لا يكفي توقيع هيئة موثوقة؛ بل يجب أن يطابق حقل SAN اسم الموقع المطلوب لمنع انتحال شهادة موقع آخر." }
  },
  {
    id: "S3Q-143", unitId: "unit-net-security-sockets", sessionId: "sess-net-zerotrust-tls-hardening",
    domain: "Networking", topic: "Rate Limiting", subtopic: "Clock Precision", difficulty: "hard", type: "debugging", slotIndex: 0,
    question: { en: "Why does `TokenBucket` refill rate calculation use `time.monotonic()` instead of wall-clock `time.time()` / `Date.now()`?", ar: "لماذا يعتمد حساب تجديد الرموز في `TokenBucket` على ساعة متصاعدة `monotonic()` بدل ساعة الحائط العادية؟" },
    correct: { en: "Wall clocks jump backward during NTP syncs, corrupting elapsed deltas", ar: "ساعات الحائط قد تقفز للخلف عند مزامنة NTP فتفسد حساب الفرق الزمني" },
    distractors: [
      { en: "Monotonic clocks automatically double outbound socket upload throughput", ar: "الساعات المتصاعدة تضاعف سرعة رفع الحزم عبر كرت الشبكة" },
      { en: "Wall clocks reject formatting HTTPS timestamps in ISO-8601 strings", ar: "تمنع ساعات الحائط تنسيق التواريخ بصيغة ISO-8601 القياسية" },
      { en: "Monotonic clocks encrypt rate-limiter buckets inside CPU SRAM registers", ar: "تشفر الساعة المتصاعدة عدادات الدلو داخل سجلات المعالج" }
    ],
    explanation: { en: "If NTP adjusts clock backward 2 seconds, `now - last` turns negative and deducts tokens; monotonic clocks measure elapsed intervals cleanly.", ar: "تعديل التوقيت للخلف يجعل الفارق سالباً ويكسر خوارزمية الدلو؛ بينما `monotonic()` تتقدم للأمام فقط بانتظام." }
  },
  {
    id: "S3Q-144", unitId: "unit-net-security-sockets", sessionId: "sess-net-zerotrust-tls-hardening",
    domain: "Networking", topic: "Mutual Authentication", subtopic: "mTLS Identity", difficulty: "medium", type: "concept", slotIndex: 1,
    question: { en: "How does **Mutual TLS (mTLS)** extend standard browser TLS between microservices?", ar: "كيف يوسع بروتوكول **TLS المتبادل (mTLS)** آلية التشفير العادية بين الخدمات المصغرة الخلفية؟" },
    correct: { en: "Both server AND client prove cryptographic certificate identity", ar: "يقدم كل من الخادم والعميل شهادة رقمية موقعة لإثبات هويته للآخر" },
    distractors: [
      { en: "Removes asymmetric encryption steps entirely, falling back to plain HTTP", ar: "يزيل خطوة التشفير اللامتماثل تماماً ويعود لبروتوكول HTTP العادي" },
      { en: "Replaces HTTP REST payloads with raw Layer 2 broadcast ARP queries", ar: "يستبدل رسائل HTTP بطلبات بث ARP في الطبقة الثانية" },
      { en: "Grants root OS privileges directly onto incoming anonymous browsers", ar: "يمنح صلاحيات الجذر تلقائياً لأي متصفح زائر مجهول" }
    ],
    explanation: { en: "Standard TLS authenticates only the server; mTLS demands the dialing client service also present a valid signed X.509 certificate.", ar: "في TLS العادي يثبت الخادم هويته فقط، أما mTLS فيلزم الخدمة المتصلة بتقديم شهادة هوية موثقة أيضاً." }
  },
  {
    id: "S3Q-145", unitId: "unit-net-security-sockets", sessionId: "sess-net-zerotrust-tls-hardening",
    domain: "Networking", topic: "API Rate Limits", subtopic: "429 Response Hygiene", difficulty: "easy", type: "concept", slotIndex: 2,
    question: { en: "When rejecting an abusive traffic burst via Token Bucket, which standard HTTP status and header guides polite clients?", ar: "عند صد دفعة طلبات زائدة بخوارزمية Token Bucket، أي رمز حالة وترويسة قياسية ترشد العملاء المنضبطين؟" },
    correct: { en: "HTTP 429 Too Many Requests with `Retry-After` seconds", ar: "رمز `429 Too Many Requests` مع ترويسة `Retry-After`" },
    distractors: [
      { en: "HTTP 200 OK silently returning stale HTML browser cache fragments", ar: "رمز `200 OK` مع إعادة صفحات HTML مخزنة مسبقاً بصمت" },
      { en: "HTTP 301 Permanent Redirect pointing onto random external URLs", ar: "رمز `301` لإعادة توجيه العميل إلى عناوين خارجية عشوائية" },
      { en: "HTTP 500 Crash leaving SQL database connections dangling open", ar: "رمز `500` مع ترك اتصالات قاعدة البيانات مفتوحة معلقة" }
    ],
    explanation: { en: "429 signals explicit rate throttling cleanly, and `Retry-After` prevents well-behaved clients from hammering with instant retries.", ar: "يوضح 429 تجاوز الحصة، وتحدد `Retry-After` المهلة المناسبة للانتظار قبل إعادة المحاولة." }
  },
  {
    id: "S3Q-146", unitId: "unit-net-security-sockets", sessionId: "sess-net-zerotrust-tls-hardening",
    domain: "Networking", topic: "Certificate Verification", subtopic: "Trust Store Failure", difficulty: "medium", type: "scenario", slotIndex: 3,
    question: { en: "Your Node service fails dialing an external HTTPS partner because the server omitted its **Intermediate CA Certificate** in its handshake chain. Why does `curl` succeed on one machine yet fail in minimal Alpine containers?", ar: "فشل خادم خارجي بإرسال الشهادة الوسيطة (Intermediate CA)، فلماذا نجح الاتصال أحياناً على جهازك بينما فشل في حاوية Alpine صغيرة؟" },
    correct: { en: "Minimal containers trust solely Root CAs and cannot build the missing intermediate chain", ar: "الحاويات الصغيرة تحفظ شهادات الجذر فقط وتفشل في إكمال السلسلة الناقصة دون الوسيطة" },
    distractors: [
      { en: "Because Alpine Linux containers forbid DNS lookups on TLS port 443 cleanly", ar: "لأن حاويات Alpine تمنع استعلامات DNS على المنفذ 443 تماماً" },
      { en: "Because desktop browsers skip checking X.509 cryptographic signatures altogether", ar: "لأن متصفحات سطح المكتب لا تفحص تواقيع شهادات الأمان مطلقاً" },
      { en: "Because TCP disables 3-way handshakes inside Alpine kernel namespaces", ar: "لأن TCP يعطل المصافحة الثلاثية داخل حاويات Alpine" }
    ],
    explanation: { en: "Desktop browsers sometimes cache intermediates from prior visits, while fresh headless servers require the server to send `Leaf + Intermediate` complete.", ar: "تحتفظ بعض المتصفحات بالوسائط مؤقتاً؛ بينما تفشل الخوادم النظيفة إذا لم يرسل الخادم الشهادة الوسيطة مع الورقة." }
  },
  {
    id: "S3Q-147", unitId: "unit-net-security-sockets", sessionId: "sess-net-zerotrust-tls-hardening",
    domain: "Networking", topic: "Socket Diagnostics", subtopic: "ss vs tcpdump", difficulty: "medium", type: "concept", slotIndex: 0,
    question: { en: "Which diagnostic pair distinguishes socket listening states cleanly (`ss -tulpn`) from live packet wire captures (`tcpdump`)?", ar: "أي وظيفة تميز أداة فحص المقابس `ss -tulpn` عن أداة التقاط الحزم الحية `tcpdump`؟" },
    correct: { en: "`ss` inspects kernel socket states/ports; `tcpdump` captures wire packets", ar: "`ss` تفحص حالات المقابس والمنافذ المفتوحة؛ و`tcpdump` تلتقط الحزم المارة بالشبكة" },
    distractors: [
      { en: "`ss` encrypts TLS client streams; `tcpdump` minifies production React code", ar: "`ss` تشفّر اتصالات TLS؛ و`tcpdump` تضغط ملفات React الإنتاجية" },
      { en: "`ss` reboots Linux UEFI kernels; `tcpdump` compacts fragmented heaps", ar: "`ss` تعيد تشغيل النواة؛ و`tcpdump` تلمّ الذاكرة المبعثرة" },
      { en: "Both tools exclusively inspect CSS DOM layout timings in browsers", ar: "كلا الأداتين تستخدمان حصراً لفحص رسوميات المتصفح وتوقيتها" }
    ],
    explanation: { en: "Check `ss -tulpn` first to verify which PID bound which port cleanly, then capture packet handshakes/drops on the wire with `tcpdump`.", ar: "تتحقق أولاً عبر `ss` من استماع العملية على المنفذ السليم، ثم تراقب تبادل الحزم الفعلي بـ `tcpdump`." }
  },
  {
    id: "S3Q-148", unitId: "unit-net-security-sockets", sessionId: "sess-net-zerotrust-tls-hardening",
    domain: "Networking", topic: "Proxy Inspection", subtopic: "L4 vs L7 Visibility", difficulty: "medium", type: "concept", slotIndex: 1,
    question: { en: "Why can an IP/Port Layer-4 firewall block IP `203.0.113.5` on TCP port 22, yet CANNOT reject malicious JSON inside an HTTPS `/api/login` body?", ar: "لماذا يستطيع جدار الطبقة 4 حظر عنوان IP على المنفذ 22، لكنه يعجز عن فحص حمولة JSON الضارة داخل طلب HTTPS؟" },
    correct: { en: "L7 payloads are TLS-encrypted and invisible without TLS termination at WAF/proxy", ar: "بيانات الطبقة السابعة مشفرة عبر TLS ولا تنكشف إلا بفك التشفير في الوكيل العكسي WAF" },
    distractors: [
      { en: "Because HTTPS routes HTTP packets solely across Layer 2 switches bypassing IPs", ar: "لأن HTTPS تمرر الحزم عبر مبدلات الطبقة 2 متجاهلة عناوين IP" },
      { en: "Because Layer 4 TCP frames never hold destination port numbers cleanly", ar: "لأن حزم TCP لا تحتوي على أرقام المنافذ أصلاً" },
      { en: "Because JSON bodies automatically compile into hardware ALU machine flags", ar: "لأن أجسام JSON تتحول تلقائياً إلى تعليمات ALU في المعالج" }
    ],
    explanation: { en: "L3/L4 routers only inspect unencrypted IP + TCP port headers; inspecting URL paths/JSON requires terminating TLS at a reverse proxy/WAF.", ar: "مراقب الطبقة 4 يرى الـ IP والمنفذ فقط؛ لفحص محتوى HTTPS يجب فك التشفير عند بوابة العبور أو WAF." }
  },
  {
    id: "S3Q-149", unitId: "unit-net-security-sockets", sessionId: "sess-net-zerotrust-tls-hardening",
    domain: "Networking", topic: "Algorithmic Fairness", subtopic: "Fixed Window Boundary Bug", difficulty: "hard", type: "concept", slotIndex: 2,
    question: { en: "Suppose a Fixed-Minute Counter limits users to 100 req/min (`12:00..12:01`, `12:01..12:02`). How can an attacker burst **200 requests cleanly in 2 seconds** bypassing intent?", ar: "إذا قيّد عداد الدقائق الثابت المستخدم بـ 100 طلب في الدقيقة، كيف يمكن لمهاجم تمرير **200 طلب خلال ثانيتين فقط**؟" },
    correct: { en: "Send 100 hits at 12:00:59 cleanly plus 100 hits at 12:01:00", ar: "إرسال 100 طلب في الثانية 59 من الدقيقة الأولى ثم 100 طلب في الثانية 00 من التالية" },
    distractors: [
      { en: "Convert TCP client sockets dynamically into stateless broadcast ARP beacons", ar: "تحويل مقابس TCP للعميل تلقائياً إلى رسائل ARP عامة" },
      { en: "Reset local machine BIOS CMOS clocks cleanly backwards per packet", ar: "إعادة ضبط ساعة اللوحة الأم للخلف مع كل حزمة" },
      { en: "Disable DNS resolution caches permanently inside Chrome settings", ar: "تعطيل ذاكرة DNS كلياً في إعدادات المتصفح" }
    ],
    explanation: { en: "Fixed buckets reset abruptly at minute seams, permitting 2x boundary bursts; Sliding Window or Token Bucket prevents boundary doubling!", ar: "العداد الثابت يصفّر عند رأس الدقيقة فيسمح بضعف الحد حول الحد الزمني، بينما يمنع Sliding Window وToken Bucket ذلك." }
  },
  {
    id: "S3Q-150", unitId: "unit-net-security-sockets", sessionId: "sess-net-zerotrust-tls-hardening",
    domain: "Networking", topic: "Insecure Bypass", subtopic: "Verify False", difficulty: "easy", type: "concept", slotIndex: 3,
    question: { en: "Why is setting `NODE_TLS_REJECT_UNAUTHORIZED=0` to silence a staging self-signed TLS error dangerous if pushed to production?", ar: "ما خطورة وضع `NODE_TLS_REJECT_UNAUTHORIZED=0` لإسكات خطأ شهادة غير موثوقة إذا تسرب هذا الإعداد للإنتاج؟" },
    correct: { en: "Disables certificate validation everywhere, inviting MITM spoofing", ar: "يعطل التحقق من كل الشهادات، مما يفتح الباب لهجمات انتحال الرجل في المنتصف" },
    distractors: [
      { en: "Drops PostgreSQL foreign keys across all normalized relational databases", ar: "يمحو قيود المفاتيح الأجنبية عبر كل قواعد البيانات العلائقية" },
      { en: "Slows L1 CPU instruction fetches by forcing disk swap page faults", ar: "يبطئ قراءات كاش المعالج بإجبار النظام على استخدام القرص" },
      { en: "Forces CSS font files cleanly into uppercase ASCII conversions", ar: "يحول ملفات خطوط الواجهة إلى أحرف كبيرة تلقائياً" }
    ],
    explanation: { en: "Never disable validation globally; install your internal private staging CA root trust certificate instead!", ar: "بدلاً من تعطيل الفحص كلياً، أضف شهادة الاختبار الداخلية إلى مخزن الثقة في بيئة التطوير فقط." }
  },

  // 16. unit-se-requirements | sess-se-req-modeling-bdd-change (S3Q-151 .. S3Q-160)
  {
    id: "S3Q-151", unitId: "unit-se-requirements", sessionId: "sess-se-req-modeling-bdd-change",
    domain: "Software Engineering", topic: "BDD Scenarios", subtopic: "Given-When-Then Roles", difficulty: "easy", type: "concept", slotIndex: 0,
    question: { en: "In Behavior-Driven Development (`Given-When-Then`), what does the **`Given`** clause define precisely?", ar: "في صياغة سيناريوهات السلوك (`Given-When-Then`)، ما الذي يحدده قسم **`Given`** تحديداً؟" },
    correct: { en: "Initial precondition system state before user actions fire", ar: "الحالة الابتدائية والشروط المسبقة للنظام قبل تنفيذ الإجراء" },
    distractors: [
      { en: "Final verified database row updates occurring after API replies", ar: "النتائج النهائية المسجلة في القاعدة بعد استجابة الخادم" },
      { en: "Exact internal C++ loop optimization flags chosen by developers", ar: "خيارات تحسين الحلقات الداخلية المختارة في المترجم" },
      { en: "Monthly developer AWS infrastructure billing invoice splits", ar: "توزيع فواتير البنية التحتية السحابية الشهرية للفريق" }
    ],
    explanation: { en: "`Given` arranges setup state (e.g., balance = $50), `When` triggers the event (withdraw $80), and `Then` asserts observable outcomes (422 error, balance stays $50).", ar: "يضبط `Given` نقطة الانطلاق، ويصف `When` الفعل المطلوب، ويثبت `Then` النتيجة القابلة للقياس." }
  },
  {
    id: "S3Q-152", unitId: "unit-se-requirements", sessionId: "sess-se-req-modeling-bdd-change",
    domain: "Software Engineering", topic: "Conflict Negotiation", subtopic: "Tradeoff Resolution", difficulty: "medium", type: "scenario", slotIndex: 1,
    question: { en: "Marketing requests **zero-friction guest checkout**, while Fraud Compliance demands **strict KYC passport verification before ordering**. What should a Requirements Engineer do?", ar: "يطلب التسويق **شراءً فورياً للزوار بدون تسجيل**، بينما يشترط الامتثال **التحقق من الهوية قبل الطلب**. كيف يتصرف مهندس المتطلبات؟" },
    correct: { en: "Facilitate an explicit risk-tiered decision (e.g., KYC strictly above threshold)", ar: "تيسير تسوية موثقة بين الطرفين مثل اشتراط التحقق فوق حد مالي معين" },
    distractors: [
      { en: "Write both mutually impossible rules verbatim into SRS hoping devs guess", ar: "كتابة الشرطين المتناقضين كما هما في الوثيقة ليختار المبرمج بنفسه" },
      { en: "Silently remove Fraud Compliance rules without telling legal stakeholders", ar: "حذف متطلب الامتثال القانوني سراً دون إخطار الجهة المختصة" },
      { en: "Delay project testing permanently until third-party cookies expire", ar: "تأجيل الاختبارات للأبد لحين انتهاء صلاحية كوكيز الزوار" }
    ],
    explanation: { en: "Surfacing conflicting NFRs/policies upfront allows sponsors to craft objective conditional policies cleanly before coding starts.", ar: "كشف التعارض وإدارته مع أصحاب القرار ينتج قاعدة واضحة مثل تطبيق KYC للمبالغ الكبيرة أو الفئات الحساسة فقط." }
  },
  {
    id: "S3Q-153", unitId: "unit-se-requirements", sessionId: "sess-se-req-modeling-bdd-change",
    domain: "Software Engineering", topic: "Change Impact Analysis", subtopic: "Downstream Ripple", difficulty: "medium", type: "concept", slotIndex: 2,
    question: { en: "Why is pricing ONLY developer coding hours a trap when evaluating a late Change Request?", ar: "لماذا يعد تسعير ساعات البرمجة وحدها خطأً كبيراً عند تقييم أثر طلب تغيير متأخر؟" },
    correct: { en: "Misses schema migrations, UI rewrites, QA regression, and doc updates", ar: "يتجاهل ترحيل القاعدة وتعديلات الواجهة والاختبار الانحداري وتحديث التوثيق" },
    distractors: [
      { en: "Because compilers automatically write SQL migration files cleanly free of charge", ar: "لأن المترجمات تنشئ ملفات ترحيل SQL وتتحقق منها مجاناً بلا جهد" },
      { en: "Because TypeScript unit tests run strictly after customer billing ends", ar: "لأن اختبارات الوحدة تنفذ تلقائياً بعد انتهاء محاسبة العملاء" },
      { en: "Because DevOps pipelines double server cores without budget costs", ar: "لأن خطوط النشر تضاعف موارد الخادم تلقائياً مجاناً" }
    ],
    explanation: { en: "Coding is often ~40% of real change cost; safe rollout demands schema migration scripts, contract syncs, and regression verification.", ar: "الكتابة ليست سوى جزء من الكلفة؛ تعديل البيانات وإعادة الاختبار ونشر التغيير تستهلك الجزء الباقي." }
  },
  {
    id: "S3Q-154", unitId: "unit-se-requirements", sessionId: "sess-se-req-modeling-bdd-change",
    domain: "Software Engineering", topic: "Domain Discovery", subtopic: "Tacit Knowledge", difficulty: "medium", type: "concept", slotIndex: 3,
    question: { en: "Why does **Ethnographic Observation** (watching users work silently) uncover critical requirements missed in conference-room interviews?", ar: "لماذا تكشف **الملاحظة الميدانية (Observation)** متطلبات حرجة تغيب عن اجتماعات المقابلات المغلقة؟" },
    correct: { en: "Reveals unspoken manual shortcuts and sticky-note workarounds", ar: "تكشف الالتفافات اليدوية والملاحظات الورقية التي اعتاد الموظفون فعلها دون ذكرها" },
    distractors: [
      { en: "Proves TCP congestion control works identically across Wi-Fi chips", ar: "تثبت عمل خوارزميات ازدحام الشبكة بنفس الشكل في الشرائح" },
      { en: "Generates automated SQL B-Tree composite indexes from keyboard presses", ar: "تولد فهارس قواعد بيانات مركبة تلقائياً من نقرات لوحة المفاتيح" },
      { en: "Eliminates the need for SRS traceability and automated QA tests", ar: "تلغي الحاجة لوثائق المواصفات والاختبارات الآلية نهائياً" }
    ],
    explanation: { en: "Users internalize daily Excel/sticky-note workarounds so automatically that they forget to mention them in interviews!", ar: "يعتاد الموظفون على حيل وجداول جانبية لدرجة أنهم ينسون ذكرها في الأسئلة النظرية؛ والمشاهدة تلتقطها فوراً." }
  },
  {
    id: "S3Q-155", unitId: "unit-se-requirements", sessionId: "sess-se-req-modeling-bdd-change",
    domain: "Software Engineering", topic: "Gherkin Scenarios", subtopic: "Concurrency Edge Cases", difficulty: "hard", type: "scenario", slotIndex: 0,
    question: { en: "Writing `Given remainingLimit = 1, When A and B redeem promo concurrently` in a Gherkin spec alerts Backend developers immediately to guard against what bug?", ar: "كتابة حالة `When المستخدم أ والمستخدم ب يستخدمان آخر كود خصم بالتوازي` في Gherkin تنبه مطور الباك إند مبكراً لأي خلل؟" },
    correct: { en: "TOCTOU check-then-act race conditions bypassing limit = 1 cleanly", ar: "حالة السباق TOCTOU التي تسمح لكلا الطلبين بتجاوز الحد الواحد" },
    distractors: [
      { en: "CSS Flexbox mobile alignment overlaps across 320px viewports", ar: "تداخل محاذاة العناصر في شاشات الجوال الصغيرة 320px" },
      { en: "Floating-point IEEE-754 negative zero sign bit mismatches", ar: "تفاوت بت إشارة الصفر السالب في الأعداد العائمة" },
      { en: "Missing `readOnlyRootFilesystem` Linux kernel AppArmor denies", ar: "رفض نظام AppArmor للكتابة على جذر الحاوية" }
    ],
    explanation: { en: "Explicit concurrency scenarios steer engineers toward atomic conditional updates (`UPDATE ... WHERE remaining > 0`) right at design time.", ar: "صياغة التزامن في مرحلة المتطلبات توقف سباق القراءة قبل التحديث منذ تصميم القاعدة قبل وقوع الخسارة المالية." }
  },
  {
    id: "S3Q-156", unitId: "unit-se-requirements", sessionId: "sess-se-req-modeling-bdd-change",
    domain: "Software Engineering", topic: "Non-Functional Specs", subtopic: "Quantifying Quality", difficulty: "easy", type: "concept", slotIndex: 1,
    question: { en: "Which rewrite converts vague wish `'Search must feel super snappy'` into a measurable testable NFR?", ar: "أي صياغة تحوّل الأمنية الغامضة `'يجب أن يكون البحث سريعاً جداً'` إلى متطلب غير وظيفي قابل للاختبار؟" },
    correct: { en: "P95 search latency <= 250 ms at 1,500 concurrent queries", ar: "زمن استجابة البحث لـ 95% من الطلبات <= 250 مللي ثانية تحت 1500 طلب متزامن" },
    distractors: [
      { en: "Search endpoints should deploy cleanly across fast blue cloud nodes", ar: "ينبغي نشر واجهة البحث عبر خوادم سحابية حديثة ومتطورة" },
      { en: "Search developers must use the latest React UI framework releases", ar: "يجب استخدام أحدث إصدار من مكتبة الواجهات عند البرمجة" },
      { en: "Search inputs never feel sluggish according to qualitative office polls", ar: "لا يشعر المستخدم ببطء حسب استطلاع رأي داخلي مفتوح" }
    ],
    explanation: { en: "Quantitative thresholds (percentile + latency + concurrency load) allow load-testing tools like k6/JMeter to verify pass/fail unambiguously.", ar: "الأرقام المحددة للمئين والكمون وحجم الحمل تسمح لاختبارات الضغط بإعطاء حكم نجاح أو فشل قطعي." }
  },
  {
    id: "S3Q-157", unitId: "unit-se-requirements", sessionId: "sess-se-req-modeling-bdd-change",
    domain: "Software Engineering", topic: "User Stories", subtopic: "INVEST Check", difficulty: "easy", type: "concept", slotIndex: 2,
    question: { en: "In the **INVEST** mnemonic for healthy Backlog User Stories, what do **I** and **T** verify?", ar: "في معيار **INVEST** لتقييم قصص المستخدم الجيدة، على ماذا يدل الحرفان **I** و **T**؟" },
    correct: { en: "Independent (low coupling) and Testable (clear verification)", ar: "مستقلة (Independent) وقابلة للاختبار والقياس (Testable)" },
    distractors: [
      { en: "Infinite in timeline size and Technical-jargon heavy exclusively", ar: "ممتدة بلا حدود زمنية ومليئة بالمصطلحات الخادمة للتفاصيل الداخلية" },
      { en: "Implicitly assumed without stakeholder reviews and Terminated late", ar: "مفترضة ضمنياً بدون مراجعة وتُغلق متأخرة بعد الإطلاق" },
      { en: "Indexed in SQL B-Trees and Transmitted exclusively over UDP", ar: "مفهرسة في شجرة القاعدة ومنقولة عبر بروتوكول UDP فقط" }
    ],
    explanation: { en: "INVEST stands for Independent, Negotiable, Valuable, Estimable, Small, and Testable.", ar: "تعني INVEST: مستقلة، قابلة للتفاوض، ذات قيمة، قابلة للتقدير، صغيرة، وقابلة للاختبار." }
  },
  {
    id: "S3Q-158", unitId: "unit-se-requirements", sessionId: "sess-se-req-modeling-bdd-change",
    domain: "Software Engineering", topic: "Prioritization", subtopic: "MoSCoW Trap", difficulty: "medium", type: "scenario", slotIndex: 3,
    question: { en: "If stakeholders label **95% of backlog items 'Must Have'** during MoSCoW prioritization, what failure occurred?", ar: "إذا صنّف أصحاب المصلحة **95% من الميزات كـ 'ضروري جداً Must Have'** أثناء جلسة MoSCoW، ما الخلل؟" },
    correct: { en: "Zero real prioritization happened, destroying launch fallback options", ar: "لم يحدث ترتيب أولويات حقيقي، مما يلغي مرونة الموازنة لحماية موعد الإطلاق" },
    distractors: [
      { en: "Teams instantly execute twice as fast via compiler loop optimizations", ar: "يتضاعف إنتاج الفريق فوراً بفضل تحسينات المترجم" },
      { en: "Database migrations shrink cleanly down into single-byte flags", ar: "تنكمش ملفات ترحيل قاعدة البيانات لبايت واحد تلقائياً" },
      { en: "Automated QA test suites guarantee zero security bugs permanently", ar: "تضمن اختبارات الجودة انعدام الثغرات الأمنية للأبد" }
    ],
    explanation: { en: "If everything is Must Have (~>60% of budget), the team has no Could/Should cushion to flex when surprises arise; enforce <= 60% Must caps!", ar: "تجاوز نسبة 'Must Have' لـ 60% يعني غياب منطقة الأمان القابلة للتأجيل عند الطوارئ فيهدد الإطلاق." }
  },
  {
    id: "S3Q-159", unitId: "unit-se-requirements", sessionId: "sess-se-req-modeling-bdd-change",
    domain: "Software Engineering", topic: "Requirements Prototypes", subtopic: "IKIWISI Effect", difficulty: "easy", type: "concept", slotIndex: 0,
    question: { en: "How do rapid interactive UI wireframes solve the **IKIWISI** ('I'll Know It When I See It') client struggle?", ar: "كيف تحل النماذج السلكية التفاعلية السريعة مشكلة العميل المسماة **IKIWISI** ('سأعرفه عندما أراه')؟" },
    correct: { en: "Surfaces visual layout and workflow misunderstandings in hours before coding", ar: "تكشف أخطاء تصور الواجهة وتدفق الشاشات في ساعات قبل كتابة الشيفرة المكلفة" },
    distractors: [
      { en: "Compiles React production bundles directly straight out of Figma screenshots", ar: "تترجم لقطات التصميم تلقائياً إلى خوادم إنتاجية كاملة" },
      { en: "Skips database schema constraints cleanly in live relational tables", ar: "تلغي قيود التكامل في جداول قاعدة البيانات الإنتاجية" },
      { en: "Replaces unit testing and penetration audits permanently across CI", ar: "تستبدل اختبارات الوحدة وفحص الثغرات في CI بشكل دائم" }
    ],
    explanation: { en: "Clicking a cheap wireframe prototype clarifies stakeholder mental models cleanly before investing weeks of frontend/API code.", ar: "تجربة نموذج تفاعلي بسيط تغني عن أسابيع برمجة قد تذهب في اتجاه لا يتوقعه المستخدم." }
  },
  {
    id: "S3Q-160", unitId: "unit-se-requirements", sessionId: "sess-se-req-modeling-bdd-change",
    domain: "Software Engineering", topic: "System Constraints", subtopic: "Functional vs Constraint", difficulty: "medium", type: "concept", slotIndex: 1,
    question: { en: "Classify `'All customer personal records must be hosted within EU/GDPR data centers cleanly'`: Functional Requirement, NFR quality, or External Constraint?", ar: "صنّف المتطلب: `'يجب استضافة بيانات العملاء داخل مراكز بيانات ملتزمة بـ GDPR'`: وظيفي أم جودة NFR أم قيد خارجي (Constraint)؟" },
    correct: { en: "External Regulatory Constraint limiting deployment architecture", ar: "قيد تنظيمي قانوني (Constraint) يفرض حدود التصميم والنشر" },
    distractors: [
      { en: "Core Functional User Behavior invoked directly via button clicks", ar: "متطلب وظيفي يشغّله المستخدم عبر نقرة زر في الشاشة" },
      { en: "CPU instruction cycle latency limit inside database registers", ar: "قيد زمن دورة المعالج داخل سجلات الذاكرة" },
      { en: "Frontend dark-mode typography design guideline inside stylesheets", ar: "توجيه تنسيق خطوط الوضع الداكن في الواجهة" }
    ],
    explanation: { en: "Legal/compliance rules (GDPR, HIPAA, target runtime OS) constrain technical solution choices rather than describing interactive user features.", ar: "اللوائح القانونية ومتطلبات الاستضافة هي قيود حوكمة تقيد الخيارات المعمارية المتاحة للمهندس." }
  },

  // 17. unit-se-srs | sess-se-srs-inspection-evolution (S3Q-161 .. S3Q-170)
  {
    id: "S3Q-161", unitId: "unit-se-srs", sessionId: "sess-se-srs-inspection-evolution",
    domain: "Software Engineering", topic: "SRS Inspection", subtopic: "Early Cost Leverage", difficulty: "easy", type: "concept", slotIndex: 2,
    question: { en: "Why do structured Fagan SRS peer inspections save massive engineering budgets before code implementation starts?", ar: "لماذا توفر مراجعة وثيقة SRS المنهجية (Fagan Inspection) ميزانيات هائلة قبل كتابة أول سطر كود؟" },
    correct: { en: "Eliminates spec defects at text stage rather than 50x costlier post-deploy fixes", ar: "تصحح أخطاء المواصفات على الورق قبل تحولها لإعادة بناء مكلفة في الكود والقواعد" },
    distractors: [
      { en: "Eliminates the need for any unit tests or Git version control cleanly", ar: "تلغي تماماً الحاجة لكتابة اختبارات الوحدة أو حفظ التاريخ في Git" },
      { en: "Automatically deploys production Docker containers onto public servers", ar: "تنشر حاويات Docker تلقائياً نحو خوادم الإنتاج فور الحفظ" },
      { en: "Converts SQL relational schemas smoothly into unstructured flat files", ar: "تحوّل الجداول العلائقية تلقائياً إلى ملفات نصية غير مهيكلة" }
    ],
    explanation: { en: "Removing ambiguity in a markdown clause takes minutes vs weeks rewriting shipped databases, APIs, UI, and tests.", ar: "تعديل سطر وثيقة قبل البدء لا يكلف سوى دقائق، أما تغييره بعد بناء الجداول والواجهات فيضرب الكلفة بعشرات الأضعاف." }
  },
  {
    id: "S3Q-162", unitId: "unit-se-srs", sessionId: "sess-se-srs-inspection-evolution",
    domain: "Software Engineering", topic: "Living Documentation", subtopic: "Specs Next to Code", difficulty: "medium", type: "concept", slotIndex: 3,
    question: { en: "How does storing modular SRS Markdown specs + ADRs inside the same Git repo prevent specification rot?", ar: "كيف يمنع حفظ مواصفات SRS وسجلات ADR بصيغة Markdown داخل مستودع Git نفسَه تقادُم الوثائق؟" },
    correct: { en: "Engineers update requirement rules and linked tests cleanly in the same PR", ar: "يحدّث المطور المواصفة والاختبار المرتبط مع تعديل الكود في نفس طلب الدمج PR" },
    distractors: [
      { en: "Because Git automatically translates Word PDFs cleanly into passing JS assertions", ar: "لأن Git يترجم ملفات Word تلقائياً إلى تأكيدات اختبار ناجحة" },
      { en: "Because keeping docs inside Git frees servers from checking authentication tokens", ar: "لأن وجود التوثيق في Git يعفي الخادم من فحص المصادقة" },
      { en: "Because repository commits rewrite historical financial database ledgers", ar: "لأن الالتزامات تعيد كتابة دفاتر الفواتير المالية تلقائياً" }
    ],
    explanation: { en: "Unversioned email attachments rot immediately; co-locating living Markdown + RTM in Git keeps spec diffs under PR peer review.", ar: "عندما تسكن المواصفة مع الشيفرة تخضع لمراجعة الدمج وتتحدّث مع كل تعديل سلوكي للنظام." }
  },
  {
    id: "S3Q-163", unitId: "unit-se-srs", sessionId: "sess-se-srs-inspection-evolution",
    domain: "Software Engineering", topic: "Traceability Matrix", subtopic: "Backward Trace", difficulty: "hard", type: "concept", slotIndex: 0,
    question: { en: "While **Forward** RTM tracing catches missing implementations, what sneaky problem does **Backward** RTM tracing reveal?", ar: "بينما يكتشف التتبع **الأمامي** في مصفوفة RTM المتطلبات المنسية، ما الظاهرة الخفية التي يكشفها التتبع **الخلفي**؟" },
    correct: { en: "Unrequested gold-plating features built without an approved business need", ar: "ميزات زائدة (Gold Plating) بُنيت دون متطلب عمل معتمد يبررها" },
    distractors: [
      { en: "DNS resolution failures causing TCP socket retransmissions", ar: "فشل استعلامات DNS وتكرار إرسال حزم TCP" },
      { en: "Floating-point IEEE precision losses across currency sums", ar: "فقدان الدقة العائمة في مجموع العمليات المالية" },
      { en: "Unsigned integer subtraction wrapping cleanly on empty C++ arrays", ar: "التفاف طرح الأعداد غير الموقعة على متجه فارغ" }
    ],
    explanation: { en: "Tracing backward from every module/test back to its originating business requirement surfaces unauthorized feature bloat immediately.", ar: "العودة من الشيفرة والاختبار نحو متطلب العمل الأصلي تفضح المهام الزائدة التي استهلكت وقت الفريق بلا هدف." }
  },
  {
    id: "S3Q-164", unitId: "unit-se-srs", sessionId: "sess-se-srs-inspection-evolution",
    domain: "Software Engineering", topic: "IEEE Norms", subtopic: "RFC 2119 Precision", difficulty: "easy", type: "concept", slotIndex: 1,
    question: { en: "In IEEE 29148 / RFC 2119 specs, which keyword explicitly signifies a **mandatory, non-negotiable** contract requirement?", ar: "في مواصفات IEEE وRFC 2119، أي كلمة معيارية تعني **التزاماً إجبارياً غير قابل للتنازل**؟" },
    correct: { en: "`SHALL` (or `MUST`)", ar: "الكلمة `SHALL` (أو `MUST`)" },
    distractors: [
      { en: "`SHOULD` denoting an optional nice-to-have preference", ar: "الكلمة `SHOULD` التي تفيد مجرد استحسان اختياري" },
      { en: "`MAY` indicating completely discretionary vendor choices", ar: "الكلمة `MAY` الدالة على جواز الاختيار التام" },
      { en: "`HOPED` expressing informal optimistic UI guesses", ar: "عبارة تمنٍ غير رسمية دون أي إلزام تعاقدي" }
    ],
    explanation: { en: "`SHALL` / `MUST` denote mandatory compliance verified in acceptance tests; `SHOULD` means recommended, `MAY` means optional.", ar: "`SHALL` و`MUST` تعنيان شرطاً إلزامياً يفشل القبول بدونه، بخلاف `SHOULD` المستحبة أو `MAY` الاختيارية." }
  },
  {
    id: "S3Q-165", unitId: "unit-se-srs", sessionId: "sess-se-srs-inspection-evolution",
    domain: "Software Engineering", topic: "Atomic Clausal Hygiene", subtopic: "Splitting Compound Clauses", difficulty: "medium", type: "scenario", slotIndex: 2,
    question: { en: "Why should compound SRS sentence `'The system shall encrypt backups AND sync to S3 AND notify Slack on error'` split into 3 atomic `REQ-ID`s?", ar: "لماذا يجب تفكيك الجملة المركبة `'يجب أن يشفر النظام النسخ ويرفعها إلى S3 ويرسل تنبيهاً لـ Slack'` إلى 3 معرفات متطلب مستقلة؟" },
    correct: { en: "Each capability tests, passes/fails, and changes independently in RTM", ar: "لكي تُختبر كل قدرة وتُتتبع وتُعدّل مستقلة في مصفوفة التتبع والاختبارات" },
    distractors: [
      { en: "Because databases reject SQL rows holding strings exceeding three words", ar: "لأن قواعد البيانات ترفض تخزين نصوص تزيد على ثلاث كلمات" },
      { en: "Because Slack webhooks strictly require HTTP 304 cached response headers", ar: "لأن تنبيهات Slack تشترط ترويسة 304 المخزنة" },
      { en: "Because splitting specs doubles L1 hardware cache throughput automatically", ar: "لأن تقسيم الوثيقة يضاعف سرعة الكاش في المعالج تلقائياً" }
    ],
    explanation: { en: "If encryption works while Slack webhook fails, an atomic `REQ-BAK-01/02/03` breakdown marks 2 passing and pinpoints 1 failing clearly.", ar: "إذا نجح التشفير وفشل تنبيه Slack، فالمعرفات المنفصلة تحدد الجزء الفاشل بدقة وتمنع تضارب حالات القبول." }
  },
  {
    id: "S3Q-166", unitId: "unit-se-srs", sessionId: "sess-se-srs-inspection-evolution",
    domain: "Software Engineering", topic: "SRS Anti-Patterns", subtopic: "Design Bias", difficulty: "medium", type: "concept", slotIndex: 3,
    question: { en: "Why is writing `'Store session tokens inside a Redis v7 cluster running 64-byte hashes'` inside Section 3 behavioral SRS considered premature **Design Bias**?", ar: "لماذا يُعد ذكر `'تخزين الرموز داخل عنقود Redis 7 باستخدام خوارزمية كذا'` في قسم سلوك المتطلبات خطأً (Design Bias)؟" },
    correct: { en: "Specifies internal HOW instead of verifiable latency/durability WHAT", ar: "يفرض آلية التنفيذ الداخلية HOW بدلاً من تحديد السلوك والمستوى المطلوب WHAT" },
    distractors: [
      { en: "Because Redis exclusively supports floating-point physics arrays safely", ar: "لأن Redis لا يخزن إلا المصفوفات الفيزيائية العائمة" },
      { en: "Because SRS documents must strictly use binary machine assembly prose", ar: "لأن وثائق SRS يجب أن تُكتب بلغة التجميع حصراً" },
      { en: "Because browsers refuse setting HttpOnly attributes on Redis cookies", ar: "لأن المتصفحات ترفض تطبيق HttpOnly مع خوادم Redis" }
    ],
    explanation: { en: "Unless mandated externally, SRS states observable invariants (e.g., sub-10ms session revocation lookup), leaving tech stack choices to Architecture/ADRs!", ar: "تصف وثيقة SRS ما يجب تحققه وسرعته بدقة وتترك اختيار الأداة (Redis أم غيره) لمرحلة التصميم المعماري." }
  },
  {
    id: "S3Q-167", unitId: "unit-se-srs", sessionId: "sess-se-srs-inspection-evolution",
    domain: "Software Engineering", topic: "Negative Requirements", subtopic: "Explicit Prohibitions", difficulty: "easy", type: "concept", slotIndex: 0,
    question: { en: "Give one strong engineering reason an SRS includes explicit **Negative Requirements** (e.g., 'System MUST NEVER log raw CVV or passwords').", ar: "ما الأهمية الهندسية لإضافة **متطلبات سلبية صريحة** في SRS (مثل: يُحظر تماماً تسجيل كلمات المرور أو CVV في السجلات)؟" },
    correct: { en: "Turns security/compliance boundaries into explicit testable prohibition guards", ar: "تحوّل حدود الأمان والخصوصية إلى قيود واضحة تُكتب لها اختبارات تحقق آلية" },
    distractors: [
      { en: "Replaces unit test suites entirely cleanly via English sentence magic", ar: "تغني عن كتابة أي اختبارات وحدة وتكامل تلقائياً" },
      { en: "Doubles RAID 1 capacity across storage disks cleanly overnight", ar: "تضاعف مساحة تخزين RAID 1 على الأقراص تلقائياً" },
      { en: "Converts positive integer prices negatively inside SQL accounting columns", ar: "تقلب الأسعار الموجبة إلى أرقام سالبة في القاعدة" }
    ],
    explanation: { en: "Explicit prohibitions drive security tests verifying logs redact secret fields rather than trusting developers to remember.", ar: "المتطلب السلبي يصبح اختباراً آلياً يتأكد من عدم تسرب الأسرار في السجلات بدل الاعتماد على التذكر." }
  },
  {
    id: "S3Q-168", unitId: "unit-se-srs", sessionId: "sess-se-srs-inspection-evolution",
    domain: "Software Engineering", topic: "Inspection Exit Gate", subtopic: "TBD Hygiene", difficulty: "easy", type: "scenario", slotIndex: 1,
    question: { en: "Before approving Sprint kickoff from an SRS, how must remaining `TBD (To Be Determined)` placeholders be treated?", ar: "قبل اعتماد الانطلاق من وثيقة SRS، كيف يجب التعامل مع أي بنود ما زالت تحمل وسم `TBD` (سيُحدد لاحقاً)؟" },
    correct: { en: "Assign named owner + deadline or formally defer to Phase 2", ar: "إلزامها بمسؤول وتاريخ إغلاق محدد أو استبعادها رسمياً من النطاق الحالي" },
    distractors: [
      { en: "Leave them hidden silently expecting QA testers to invent error codes later", ar: "تركها كما هي ليخمن المطور ومختبر الجودة السلوك عند البرمجة" },
      { en: "Copy every TBD line identically into database foreign keys directly", ar: "نسخها كما هي إلى قيود المفاتيح الأجنبية في قاعدة البيانات" },
      { en: "Convert TBD sections secretly into unauthenticated public API endpoints", ar: "تحويلها سراً لنقاط اتصال مفتوحة دون مصادقة" }
    ],
    explanation: { en: "Unowned `TBD` spots act like hidden time-bombs blowing up estimates mid-build; resolve or exclude cleanly upfront.", ar: "ترك بنود `TBD` بلا قرار قنبلة موقوتة تفجر التقديرات في منتصف التنفيذ." }
  },
  {
    id: "S3Q-169", unitId: "unit-se-srs", sessionId: "sess-se-srs-inspection-evolution",
    domain: "Software Engineering", topic: "IEEE Structure", subtopic: "Error Spec Completeness", difficulty: "medium", type: "concept", slotIndex: 2,
    question: { en: "Which major omission ruins half of real-world SRS sections covering API workflows?", ar: "ما النقص المتكرر الذي يفسد نصف أقسام المواصفات العملية عند وصف عمليات API؟" },
    correct: { en: "Documenting ONLY happy-path clicks while skipping timeout, invalid, & retry behaviors", ar: "الاقتصار على المسار الناجح (Happy Path) وإهمال حالات الفشل والمهلة وإعادة المحاولة" },
    distractors: [
      { en: "Choosing Markdown tables instead of PDF serif typography fonts", ar: "اختيار جداول Markdown بدلاً من خطوط PDF الكلاسيكية" },
      { en: "Assigning stable alphanumeric IDs like `REQ-PAY-004` to individual clauses", ar: "منح معرفات ثابتة واضحة لكل متطلب فردي" },
      { en: "Linking unit tests cleanly through Bidirectional Traceability", ar: "ربط الاختبارات بالمواصفات عبر مصفوفة التتبع" }
    ],
    explanation: { en: "Engineering lives mostly in unhappy paths: network hangs, stale locks, expired tokens, and duplicate webhooks must be specified explicitly.", ar: "أكثر الأعطال تقع في الحالات غير السعيدة (انقطاع الشبكة، تكرار الدفع، انتهاء الجلسة) لذا لا غنى عن توصيفها." }
  },
  {
    id: "S3Q-170", unitId: "unit-se-srs", sessionId: "sess-se-srs-inspection-evolution",
    domain: "Software Engineering", topic: "Specification by Example", subtopic: "Automated Living Docs", difficulty: "hard", type: "concept", slotIndex: 3,
    question: { en: "What core assurance does **Specification by Example** deliver compared to standalone prose requirements?", ar: "ما الضمان الجوهري الذي يقدمه أسلوب **التوصيف بالأمثلة (Specification by Example)** مقارنة بالنثر المنفصل؟" },
    correct: { en: "Examples run inside CI as executable tests proving docs match real code", ar: "تحوّل الأمثلة لاختبارات تعمل في CI فتنكشف فوراً أي فجوة بين الوثيقة والكود" },
    distractors: [
      { en: "Eliminates database indexing optimization requirements across large tables", ar: "يلغي الحاجة لفهارس قواعد البيانات نهائياً في الجداول الضخمة" },
      { en: "Compresses UI PNG screenshots into static HTML style headers", ar: "يضغط صور الواجهة تلقائياً داخل ترويسات التنسيق" },
      { en: "Forces developers to skip code reviews whenever examples compile", ar: "يعفي المطورين من مراجعة الشيفرة متى ما نجحت الترجمة" }
    ],
    explanation: { en: "Whenever code behavior diverges from business examples, CI fails loudly immediately - keeping requirements truth perpetually accurate.", ar: "اختبار الأمثلة المتفق عليها آلياً عند كل تعديل يكشف فوراً خروج النظام عن المواصفة المعتمدة." }
  },

  // 18. unit-se-agile-scrum | sess-se-agile-scaling-estimation (S3Q-171 .. S3Q-180)
  {
    id: "S3Q-171", unitId: "unit-se-agile-scrum", sessionId: "sess-se-agile-scaling-estimation",
    domain: "Software Engineering", topic: "Forecasting", subtopic: "Goodhart's Law Velocity", difficulty: "medium", type: "concept", slotIndex: 0,
    question: { en: "What typically happens when executives compare Squad A (40 Story Points) vs Squad B (70 Story Points) to reward productivity?", ar: "ماذا يحدث غالباً عندما تقارن الإدارة بين نقاط فريق A (40 نقطة) وفريق B (70 نقطة) للمكافأة والتقييم؟" },
    correct: { en: "Goodhart's Law triggers point inflation while real output stays flat", ar: "تنتفخ تقديرات النقاط مصطنعةً حسب قانون غودهارت مع ثبات الإنجاز الحقيقي" },
    distractors: [
      { en: "Squad A instantly deploys 75% fewer memory leaks across API nodes", ar: "ينجح الفريق الأول فوراً في تقليص تسريبات الذاكرة بنسبة 75%" },
      { en: "Kanban cycle times automatically compress down to 1 hour cleanly", ar: "ينضغط زمن الدورة تلقائياً إلى ساعة واحدة عبر اللوحة" },
      { en: "Both teams merge work seamlessly onto Trunk branches without conflicts", ar: "تختفي تعارضات الدمج تلقائياً بين كلا الفريقين" }
    ],
    explanation: { en: "Story points are strictly an internal relative complexity metric per team; weaponizing them across teams ruins honesty immediately.", ar: "النقاط مقياس نسبي داخلي لكل فريق فقط؛ مقارنتها بين الفرق أو ربطها بالحوافز يدمر مصداقية التخطيط فوراً." }
  },
  {
    id: "S3Q-172", unitId: "unit-se-agile-scrum", sessionId: "sess-se-agile-scaling-estimation",
    domain: "Software Engineering", topic: "Empirical Forecasting", subtopic: "Monte Carlo Throughput", difficulty: "hard", type: "concept", slotIndex: 1,
    question: { en: "How does **Monte Carlo Throughput Forecasting** answer `'When will 25 sliced stories finish?'` more truthfully than single-point guesses?", ar: "كيف يجيب **التنبؤ الإحصائي بمعدل الإنجاز (Monte Carlo)** عن موعد إنهاء 25 قصة بدقة أصدق من رقم متفائل وحيد؟" },
    correct: { en: "Simulates thousands of runs sampling real historical weekly throughput for probability confidence", ar: "يحاكي آلاف الجولات من سجل الإنجاز الأسبوعي الفعلي ليعطي موعداً باحتمال ثقة مثل 85%" },
    distractors: [
      { en: "Assumes zero sick days, zero production bugs, and constant theoretical velocity", ar: "يفترض انعدام الإجازات والأعطال الطارئة وثبات السرعة النظرية تماماً" },
      { en: "Doubles developer working hours inside PERT estimation formulas manually", ar: "يضاعف ساعات عمل المطورين يدوياً داخل معادلات التقدير" },
      { en: "Converts agile backlog items automatically into locked sequential Gantt charts", ar: "يحول لوحة العمل قسراً إلى مخطط شلال ثابت غير مرن" }
    ],
    explanation: { en: "Sampling actual historical delivery variations quantifies realistic uncertainty bands (50%, 85%, 95%) transparently.", ar: "الاعتماد على توزيع الإنتاجية الأسبوعية الماضية يدمج العوائق والأعطال الحقيقية تلقائياً في ناتج احتمالي صادق." }
  },
  {
    id: "S3Q-173", unitId: "unit-se-agile-scrum", sessionId: "sess-se-agile-scaling-estimation",
    domain: "Software Engineering", topic: "Trunk-Based Delivery", subtopic: "Feature Flags Synergy", difficulty: "medium", type: "concept", slotIndex: 2,
    question: { en: "How do short-lived branches (< 1 day) paired with **Feature Flags** stop huge end-of-Sprint merge-conflict disasters?", ar: "كيف تمنع الفروع القصيرة (أقل من يوم) مع **أعلام الميزات (Feature Flags)** كوارث تعارض الدمج في نهاية السبرنت؟" },
    correct: { en: "Small daily integrations stay safe off-flag in `main` cleanly until ready", ar: "تندمج الأجزاء الصغيرة يومياً في `main` مطفأةً بأمان حتى تكتمل الميزة وتُفعّل" },
    distractors: [
      { en: "Disables unit test runners on feature branches until Friday deploys hit", ar: "تعطل اختبارات الوحدة على الفروع حتى موعد إطلاق يوم الجمعة" },
      { en: "Deletes git commit history cleanly before PR reviews can inspect diffs", ar: "تحذف سجل الالتزامات قبل مراجعة الفروقات" },
      { en: "Forces developers to deploy multi-week unmerged branches directly on weekends", ar: "تجبر المطورين على دمج فروع أسابيع كاملة دفعة واحدة في العطلة" }
    ],
    explanation: { en: "Deploying incomplete code invisibly behind flags lets teams continuously integrate small PRs daily while releasing features when truly complete.", ar: "فصل وقت دمج الكود في `main` عن وقت إتاحته للجمهور يلغي الفروع المعزولة الطويلة وتراكم التعارضات." }
  },
  {
    id: "S3Q-174", unitId: "unit-se-agile-scrum", sessionId: "sess-se-agile-scaling-estimation",
    domain: "Software Engineering", topic: "Team Topology", subtopic: "Silo Handoffs", difficulty: "easy", type: "scenario", slotIndex: 3,
    question: { en: "Why does splitting UI, Backend, and QA into three separate handoff teams degrade Sprint agility into mini-Waterfalls?", ar: "لماذا يحول فصل الواجهة والخلفية والاختبار في ثلاث فرق متسلسلة عمل السبرنت إلى شلال مصغر بطيء؟" },
    correct: { en: "Tickets stall across team queues, preventing releasable increments per Sprint", ar: "تنتظر التذاكر في طوابير التسليم بين الفرق فتتعذر جاهزية الميزة بنهاية السبرنت" },
    distractors: [
      { en: "Cross-functional communication triples TCP/IP packet fragmentation on LANs", ar: "التواصل المشترك يضاعف تقطيع حزم الشبكة في المحولات" },
      { en: "Stream-aligned squads require dual OS virtualization kernels per developer", ar: "الفرق المتكاملة تتطلب نواة تشغيل افتراضية مزدوجة لكل فرد" },
      { en: "Siloed teams automatically eliminate all product backlog refinement work", ar: "الفرق المنعزلة تلغي تماماً الحاجة لتنقيح وتوضيح المهام" }
    ],
    explanation: { en: "True Scrum squads hold all skills needed to ship thin vertical increments end-to-end cleanly inside every Sprint.", ar: "الفريق متعدد التخصصات يُنجز الميزة من القاعدة حتى الواجهة والاختبار معاً بلا انتظار طوابير خارجية." }
  },
  {
    id: "S3Q-175", unitId: "unit-se-agile-scrum", sessionId: "sess-se-agile-scaling-estimation",
    domain: "Software Engineering", topic: "Scrum Guardrails", subtopic: "Product Owner vs SM", difficulty: "easy", type: "concept", slotIndex: 0,
    question: { en: "If an urgent executive asks to inject a brand-new mid-Sprint feature cleanly without jeopardizing Sprint reliability, who owns the backlog priority call?", ar: "إذا طُلب إدخال ميزة طارئة في منتصف السبرنت، من يملك صلاحية حسم أولوية المنتج والتفاوض على النطاق؟" },
    correct: { en: "The Product Owner (working alongside Developers on feasibility)", ar: "مالك المنتج (Product Owner) بالتشاور مع المطورين حول القدرة المتاحة" },
    distractors: [
      { en: "Any individual junior contributor altering DB schemas unilaterally", ar: "أي مطور يغيّر مخطط القاعدة منفرداً استجابة لرسالة خاصة" },
      { en: "The CI server automatically promoting random experimental branches", ar: "خادم التكامل المستمر باختيار فروع تجريبية عشوائياً" },
      { en: "Third-party SMTP mail relays deciding release sprint order", ar: "خوادم البريد الخارجية بترتيب أولوية الإصدارات" }
    ],
    explanation: { en: "The single Product Owner safeguards ROI prioritization cleanly and swaps equal scope out if an urgent mid-sprint shift truly beats the Sprint Goal.", ar: "مالك المنتج هو الصوت الموحد لترتيب الأولويات والتفاوض على استبدال مهام مكافئة إذا طرأت أولوية قصوى." }
  },
  {
    id: "S3Q-176", unitId: "unit-se-agile-scrum", sessionId: "sess-se-agile-scaling-estimation",
    domain: "Software Engineering", topic: "DORA Stability", subtopic: "Batch Size Effect", difficulty: "medium", type: "concept", slotIndex: 1,
    question: { en: "Contrary to intuition, why does DORA research show **smaller, more frequent deployments** *lower* Change Failure Rate?", ar: "على عكس الاعتقاد السائد، لماذا تُظهر أبحاث DORA أن **الإطلاقات الأصغر والأكثر تكراراً** *تقلل* معدل الأعطال؟" },
    correct: { en: "Tiny diffs isolate blast radius, simplify reviews, and ease pinpoint rollbacks", ar: "التغييرات الصغيرة تحصر الخطر وتسهل المراجعة الدقيقة وتجعل التراجع فورياً وسهلاً" },
    distractors: [
      { en: "Because deploying frequently turns off SSL encryption certificates automatically", ar: "لأن النشر المتكرر يطفئ شهادات التشفير لتقليل الفحوصات" },
      { en: "Because giant 3-month batch deploys eliminate code merge conflicts magically", ar: "لأن جمع تعديلات 3 أشهر معاً يمنع تعارضات الدمج سحرياً" },
      { en: "Because frequent deployments skip database transaction ACID locking rules", ar: "لأن النشر السريع يتجاوز أقفال المعاملات في قاعدة البيانات" }
    ],
    explanation: { en: "Shipping 20 lines in 1 PR makes reviewing and pinpointing any bug trivial compared to debugging 4,000 changes bundled together.", ar: "دمج 20 سطراً يسهل فحصه واكتشاف خطئه خلال دقيقة، عكس حزم 4000 سطر دفعة واحدة كل شهرين." }
  },
  {
    id: "S3Q-177", unitId: "unit-se-agile-scrum", sessionId: "sess-se-agile-scaling-estimation",
    domain: "Software Engineering", topic: "Retrospective Culture", subtopic: "Review vs Retro", difficulty: "easy", type: "concept", slotIndex: 2,
    question: { en: "How does **Sprint Review** differ clearly from **Sprint Retrospective**?", ar: "ما الفرق الجوهري بين **مراجعة السبرنت (Sprint Review)** و**استرجاع السبرنت (Retrospective)**؟" },
    correct: { en: "Review inspects working product with stakeholders; Retro inspects team process", ar: "المراجعة تفحص المنتج العامل مع أصحاب المصلحة؛ والاسترجاع يحسّن أسلوب عمل الفريق" },
    distractors: [
      { en: "Review grades developer bonus scores; Retro writes SQL schema indexes", ar: "المراجعة تقيّم درجات المكافآت؛ والاسترجاع يكتب فهارس القاعدة" },
      { en: "Review executes purely silently offline; Retro showcases features to customers", ar: "المراجعة تتم بصمت داخل الكود؛ والاسترجاع يعرض المنتج للعملاء" },
      { en: "Both names refer identically to writing static SRS IEEE templates", ar: "كلاهما اسمان لعملية واحدة خاصة بكتابة وثائق IEEE الثابتة" }
    ],
    explanation: { en: "Review adapts the **Product Backlog** based on live demo feedback; Retrospective adapts **People, Process, and Tooling** inside the squad.", ar: "تهتم المراجعة بتوجيه المنتج عبر عرض فعلي، بينما يعالج الاسترجاع عوائق العملية والأدوات ليتحسن السبرنت القادم." }
  },
  {
    id: "S3Q-178", unitId: "unit-se-agile-scrum", sessionId: "sess-se-agile-scaling-estimation",
    domain: "Software Engineering", topic: "Zombie Scrum", subtopic: "Empirical Signs", difficulty: "medium", type: "scenario", slotIndex: 3,
    question: { en: "A team holds daily standups, uses Jira points, and picks sprints - yet users wait **6 months** to see anything working and reviews show slides instead of live apps. What anti-pattern is this?", ar: "فريق يلتزم بكل اجتماعات السبرنت وأدوات النقاط، لكن العملاء ينتظرون **6 أشهر** لرؤية شاشة عاملة ويُعرض في المراجعة شرائح نظرية. ما هذه الظاهرة؟" },
    correct: { en: "Zombie / Cargo-Cult Scrum lacking working increments and feedback", ar: "سكرم شكلي (Zombie Scrum) يقلّد الطقوس بلا مخرجات صالحة وتغذية راجعة حية" },
    distractors: [
      { en: "Elite Continuous Deployment meeting all DORA delivery metrics cleanly", ar: "نموذج تسليم مستمر متقدم يطابق أعلى معايير DORA" },
      { en: "Clean Hexagonal Ports & Adapters architecture separating domain boundaries", ar: "معمارية سداسية سليمة تعزل قواعد العمل" },
      { en: "Parametric Binary Search optimization achieving O(N log N) throughput", ar: "تحسين خوارزمي بالبحث الثنائي يحقق سرعة لوغاريتمية" }
    ],
    explanation: { en: "Copying Scrum rituals without shipping testable working software every Sprint misses the entire empirical purpose of Agile.", ar: "تنفيذ الطقوس الشكلية دون إخراج منتج حقيقي قابل للتجربة كل سبرنت يُفقد الرشاقة روحها التجريبية." }
  },
  {
    id: "S3Q-179", unitId: "unit-se-agile-scrum", sessionId: "sess-se-agile-scaling-estimation",
    domain: "Software Engineering", topic: "Vertical Slicing", subtopic: "Cake Slice Metaphor", difficulty: "medium", type: "concept", slotIndex: 0,
    question: { en: "Why does Agile favor slicing backlog stories **vertically** (thin working UI + API + DB step) rather than **horizontally** ('Sprint 1 all DB tables')?", ar: "لماذا يفضّل أسلوب Agile تقسيم القصص **رأسياً** (واجهة مصغرة + API + قاعدة) بدلاً من **أفقياً** ('سبرنت 1 كل الجداول')؟" },
    correct: { en: "Proves end-to-end integration early and delivers testable user value quickly", ar: "يختبر التكامل الشامل مبكراً ويقدم قيمة حقيقية قابلة للتجربة بسرعة" },
    distractors: [
      { en: "Allows DB migrations cleanly to ignore SQL normalization rules permanently", ar: "يسمح للقاعدة بتجاهل قواعد التطبيع والمفاتيح الأجنبية" },
      { en: "Forces CSS animations to execute directly inside kernel storage queues", ar: "يجبر حركات الواجهة على العمل داخل طوابير القرص بالنواة" },
      { en: "Eliminates Product Owner reviews entirely across multi-team orgs", ar: "يلغي دور مالك المنتج في المراجعة تماماً" }
    ],
    explanation: { en: "Horizontal layers sit dead without user feedback for months and explode when integrated late; vertical slices de-risk architecture immediately.", ar: "الطبقات الأفقية المعزولة لا يراها العميل ولا يتضح توافقها إلا متأخراً، أما الشريحة الرأسية فتثبت عمل المسار كاملاً من الأسبوع الأول." }
  },
  {
    id: "S3Q-180", unitId: "unit-se-agile-scrum", sessionId: "sess-se-agile-scaling-estimation",
    domain: "Software Engineering", topic: "Kanban Flow Rule", subtopic: "Stop Starting", difficulty: "easy", type: "concept", slotIndex: 1,
    question: { en: "What core mindset captures the Kanban mantra **'Stop starting, start finishing'**?", ar: "ما الفكرة الأساسية خلف شعار كانبان الشهير **'توقّف عن البدء، وابدأ بالإنهاء'**؟" },
    correct: { en: "Capping WIP shifts teamwork onto clearing blocked cards instead of hoarding tasks", ar: "الحد من العمل المفتوح يوجّه الفريق لإنهاء المهام العالقة بدلاً من فتح تذاكر جديدة" },
    distractors: [
      { en: "Banning automated unit tests once Sprint planning meetings close", ar: "حظر كتابة اختبارات الوحدة فور انتهاء جلسة التخطيط" },
      { en: "Assigning 15 active Jira tickets simultaneously to every single developer", ar: "توزيع 15 تذكرة مفتوحة على كل مطور في الوقت ذاته" },
      { en: "Removing Explicit Pull criteria so QA pulls half-coded commits freely", ar: "إزالة معايير الجاهزية لتمرير شيفرات غير مكتملة للاختبار" }
    ],
    explanation: { en: "Inventory waiting mid-board delivers zero value and incurs context-switch waste; finishing started cards accelerates flow via Little's Law.", ar: "المهام نصف المنجزة تستهلك انتباهاً دون قيمة؛ إغلاق ما بدأناه أولاً يسرّع التسليم الكلي تلقائياً." }
  },

  // 19. unit-se-quality-assurance | sess-se-qa-chaos-contracts-slo (S3Q-181 .. S3Q-190)
  {
    id: "S3Q-181", unitId: "unit-se-quality-assurance", sessionId: "sess-se-qa-chaos-contracts-slo",
    domain: "Software Testing & QA", topic: "Contract Testing", subtopic: "Consumer Driven", difficulty: "medium", type: "concept", slotIndex: 2,
    question: { en: "What silent cross-team failure does **Consumer-Driven Contract Testing** catch in seconds during local API CI?", ar: "ما الخلل الصامت بين الفرق الذي تصطاده **اختبارات العقود (Contract Testing)** في ثوانٍ قبل الدمج؟" },
    correct: { en: "A provider renaming or altering JSON fields/types expected by client consumers", ar: "قيام الخادم المنتج بتغيير اسم حقل JSON أو نوعه عما يتوقعه التطبيق المستهلك" },
    distractors: [
      { en: "Hardware RAID 5 single disk failure across cloud VM racks", ar: "تعطل قرص صلب في مصفوفة RAID 5 بالخوادم" },
      { en: "DNS root domain TTL caching differences across regional ISPs", ar: "اختلاف أوقات التخزين المؤقت لنطاقات DNS عالمياً" },
      { en: "Developer IDE color theme mismatches inside pull request comments", ar: "اختلاف ألوان محرر الأكواد بين أعضاء الفريق" }
    ],
    explanation: { en: "Without contracts, a backend refactor passing unit tests can break frontend parsing silently; provider verification against consumer contracts catches it instantly.", ar: "قد تنجح اختبارات الخادم الداخلية رغم تغير اسم حقل تعتمد عليه الواجهة؛ واختبار العقد يلتقط هذا الانحراف فوراً." }
  },
  {
    id: "S3Q-182", unitId: "unit-se-quality-assurance", sessionId: "sess-se-qa-chaos-contracts-slo",
    domain: "Software Testing & QA", topic: "Chaos Engineering", subtopic: "Timeout Resilience", difficulty: "medium", type: "scenario", slotIndex: 3,
    question: { en: "Why should chaos testing simulate a downstream dependency **hanging silently for 30s** rather than strictly crashing with instant connection refused?", ar: "لماذا تختبر هندسة الفوضى حالة **تأخر وبطء الخدمة التابعة لـ 30 ثانية** وليس فقط توقفها الفوري برسالة رفض؟" },
    correct: { en: "Slow hung responses exhaust worker threads/pools faster than instant failures", ar: "الاستجابة البطيئة المعلّقة تستنزف خيوط الخادم ومجمعات الاتصال أسرع من الرفض الفوري" },
    distractors: [
      { en: "Because instant failures automatically flush BIOS DRAM caches to SSDs", ar: "لأن التوقف الفوري يفرّغ الذاكرة الرئيسية على القرص تلقائياً" },
      { en: "Because timeouts turn JSON parsers into O(N^2) recursive string builders", ar: "لأن الانتظار يحول محلل JSON إلى خوارزمية تربيعية" },
      { en: "Because TCP 3-way handshakes cannot run unless latencies stay under 1s", ar: "لأن مصافحة TCP تمتنع عن العمل إذا زاد التأخير عن ثانية" }
    ],
    explanation: { en: "Missing timeouts let hung upstream HTTP/DB calls tie up every web server worker thread until the entire platform locks completely up!", ar: "الفشل السريع يحرر الخيط فوراً، أما الانتظار الطويل بلا مهلة فيحجز كل الخيوط المتاحة ويشل الموقع بالكامل." }
  },
  {
    id: "S3Q-183", unitId: "unit-se-quality-assurance", sessionId: "sess-se-qa-chaos-contracts-slo",
    domain: "Software Testing & QA", topic: "Error Budgets", subtopic: "Launch Gating", difficulty: "easy", type: "concept", slotIndex: 0,
    question: { en: "In Google SRE, if an agreed 99.9% monthly SLO permits 0.1% downtime/errors, what happens when bad deploys consume 100% of that budget early?", ar: "في ممارسات SRE، إذا استهلكت إطلاقات متسرعة كامل ميزانية الأخطاء الشهرية (0.1%) مبكراً، ما الإجراء المفترض؟" },
    correct: { en: "Halt risky feature launches and invest sprints purely in reliability/QA", ar: "تجميد الميزات الخطرة مؤقتاً وتوجيه الجهد لتقوية الاعتمادية والاختبارات" },
    distractors: [
      { en: "Delete telemetry metrics dashboards so error percentages reset to 0%", ar: "حذف لوحة مؤشرات الأخطاء لتعود نسبة الخطأ الظاهرة إلى الصفر" },
      { en: "Disable automated unit checks so deployments land faster onto prod", ar: "إلغاء بوابات الاختبار الآلية لتسريع ضخ التحديثات" },
      { en: "Switch production TLS endpoints over cleanly to unencrypted HTTP routes", ar: "نقل خدمات الإنتاج مؤقتاً إلى بروتوكول HTTP غير المشفر" }
    ],
    explanation: { en: "Error Budgets replace emotional arguments between Dev and Ops with an agreed quantitative release circuit-breaker.", ar: "تحسم ميزانية الأخطاء الجدال بين التطوير والتشغيل بقاعدة رقمية واضحة تفرض تعزيز الاستقرار عند النفاد." }
  },
  {
    id: "S3Q-184", unitId: "unit-se-quality-assurance", sessionId: "sess-se-qa-chaos-contracts-slo",
    domain: "Software Testing & QA", topic: "CI Health", subtopic: "Flaky Test Policy", difficulty: "medium", type: "concept", slotIndex: 1,
    question: { en: "Why is habitually clicking **'Re-run Failed CI Job'** on intermittent flaky tests harmful to engineering quality?", ar: "لماذا يضر تعود الفريق على الضغط المستمر لزر **'إعادة تشغيل الاختبار الفاشل'** بجودة النظام على المدى الطويل؟" },
    correct: { en: "Trains engineers to ignore real race-condition failures as harmless noise", ar: "يدرّب المطورين على تجاهل فشل سباقات التزامن الحقيقية باعتبارها مجرد تشويش" },
    distractors: [
      { en: "Causes Git repositories to reject git bisect commands permanently", ar: "يمنع مستودع Git من قبول أمر git bisect مستقبلاً" },
      { en: "Translates all passing unit assertions cleanly into TypeScript syntax errors", ar: "يحول كل الاختبارات الناجحة لأخطاء نحوية تلقائياً" },
      { en: "Overwrites Linux cgroup CPU caps inside cloud storage controllers", ar: "يغير حدود المعالج في cgroups داخل وحدات التخزين" }
    ],
    explanation: { en: "Normalizing flaky noise hides real intermittent bugs; quarantine and fix non-determinism (fixed clocks, explicit waits) immediately.", ar: "التعايش مع الاختبارات المتقلبة يفقد خطوط البناء هيبتها فتمر الأعطال الحقيقية نحو الإنتاج؛ لذا يجب إصلاح جذرها أو عزلها." }
  },
  {
    id: "S3Q-185", unitId: "unit-se-quality-assurance", sessionId: "sess-se-qa-chaos-contracts-slo",
    domain: "Software Testing & QA", topic: "Security Gates", subtopic: "SAST vs DAST", difficulty: "medium", type: "concept", slotIndex: 2,
    question: { en: "Compare **SAST** vs **DAST** security scanners across an automated QA pipeline.", ar: "قارن بين فحصي الأمان **SAST** و**DAST** داخل خط الاختبار الآلي." },
    correct: { en: "SAST inspects source code statically; DAST probes running apps dynamically", ar: "يفحص SAST الشيفرة المصدرية سكونياً؛ بينما يهاجم DAST التطبيق العامل ديناميكياً" },
    distractors: [
      { en: "SAST deploys databases; DAST draws vector UI button gradients smoothly", ar: "ينشر SAST قواعد البيانات وDAST يرسم تدرجات الواجهات" },
      { en: "Both run exclusively inside offline UEFI hardware firmware boot checks", ar: "كلاهما أداة تفحص اللوحة الأم عند التشغيل قبل نظام التشغيل" },
      { en: "SAST benchmarks sorting runtime; DAST counts Git commit character lengths", ar: "يقيس SAST سرعة الفرز ويحصي DAST طول رسائل Git" }
    ],
    explanation: { en: "SAST flags SQLi/XSS code patterns directly in PR diffs fast; DAST tests deployed headers, auth rules, and runtime misconfigs.", ar: "يلتقط SAST أنماط الثغرات من النص المصدري مبكراً، بينما يتحقق DAST من التطبيق المشغل فعلياً وإعداداته." }
  },
  {
    id: "S3Q-186", unitId: "unit-se-quality-assurance", sessionId: "sess-se-qa-chaos-contracts-slo",
    domain: "Software Testing & QA", topic: "Defect Analytics", subtopic: "Escape Rate", difficulty: "easy", type: "concept", slotIndex: 3,
    question: { en: "What does a climbing **Defect Escape Rate** tell a QA team cleanly?", ar: "ماذا يكشف ارتفاع **معدل تسرّب العيوب (Defect Escape Rate)** لفريق الجودة؟" },
    correct: { en: "Too many bugs slip past internal QA undetected into customer production", ar: "ارتفاع نسبة الأخطاء التي تتجاوز الفحص الداخلي وتُكتشف في الإنتاج عند العملاء" },
    distractors: [
      { en: "Automated unit tests execute cleanly under 2 milliseconds locally", ar: "سرعة تنفيذ اختبارات الوحدة بأقل من 2 مللي ثانية" },
      { en: "Developers achieve zero critical security CVEs continuously", ar: "وصول المطورين إلى صفر ثغرات أمنية حرجة" },
      { en: "PR review batch sizes consistently measure under 150 changed lines", ar: "التزام الفريق بصغر حجم طلبات الدمج تحت 150 سطراً" }
    ],
    explanation: { en: "Tracking `% bugs found in prod / total bugs` exposes blind spots in automated regression coverage rather than vanity test counts.", ar: "قياس نسبة الأخطاء المكتشفة عند العملاء إلى إجمالي الأخطاء يفضح ثغرات التغطية الاختبارية بدلاً من الاكتفاء بعدّ الاختبارات." }
  },
  {
    id: "S3Q-187", unitId: "unit-se-quality-assurance", sessionId: "sess-se-qa-chaos-contracts-slo",
    domain: "Software Testing & QA", topic: "Test Isolation", subtopic: "Tautological Mocks", difficulty: "hard", type: "concept", slotIndex: 0,
    question: { en: "What defect slips cleanly through a unit test that mocks the SQL repository away and asserts ONLY what the mock itself returned?", ar: "ما الخطأ الذي يتسلل عبر اختبار وحدة يستبدل قاعدة البيانات بمقلّد (Mock) ويفحص فقط ما أرجعه المقلّد؟" },
    correct: { en: "Broken SQL joins, bad migrations, and wrong column queries never execute!", ar: "أخطاء استعلامات SQL والربط وغياب الأعمدة في الترحيل لن تُكتشف أبداً!" },
    distractors: [
      { en: "Browser CSS typography kerning offsets on desktop screens", ar: "انزياحات المسافات بين الأحرف في شاشات سطح المكتب" },
      { en: "Keyboard shortcut navigation events across UI sidebars", ar: "أحداث اختصارات لوحة المفاتيح في القائمة الجانبية" },
      { en: "IEEE-754 half-adder carry ripple bit inversion rules", ar: "قواعد حمل الجامع الثنائي داخل المعالج" }
    ],
    explanation: { en: "Pair unit logic tests cleanly with real integration tests running against ephemeral test databases (e.g., Testcontainers Postgres).", ar: "لا تختبر طبقة القاعدة بمقلّد يعيد ما أخبرته به! اجمع اختبارات الوحدة مع اختبارات تكامل على قاعدة اختبار حقيقية." }
  },
  {
    id: "S3Q-188", unitId: "unit-se-quality-assurance", sessionId: "sess-se-qa-chaos-contracts-slo",
    domain: "Software Testing & QA", topic: "Testing Boundaries", subtopic: "Test Pyramid Shape", difficulty: "easy", type: "concept", slotIndex: 1,
    question: { en: "Why does Mike Cohn's Test Pyramid anchor heavily on fast **Unit + Contract** tests rather than giant brittle **UI E2E** suites?", ar: "لماذا يرتكز هرم الاختبارات على قاعدة عريضة من **اختبارات الوحدة والعقود** السريعة بدل مئات اختبارات **الواجهة E2E**؟" },
    correct: { en: "Unit tests run in milliseconds deterministically while E2E suites run slowly and flake", ar: "اختبارات الوحدة تعمل في أجزاء الثانية بثبات بينما اختبارات الواجهة أبطأ وأكثر تقلباً" },
    distractors: [
      { en: "Because Playwright forbids clicking HTML login buttons inside CI containers", ar: "لأن Playwright يمنع النقر على أزرار الدخول داخل الحاويات" },
      { en: "Because E2E tests cannot verify HTTPS APIs cleanly on localhost ports", ar: "لأن اختبارات الواجهة تعجز عن التحقق من اتصالات localhost" },
      { en: "Because Unit tests replace deployment security audits permanently", ar: "لأن اختبارات الوحدة تغني عن كل فحوصات الأمان نهائياً" }
    ],
    explanation: { en: "Push logic/edge verification downward into fast deterministic tests and save E2E for core cross-stack critical journeys.", ar: "اختبر الشروط والحدود في الأسفل بسرعة عالية، واحتفظ بـ E2E للمسارات الحرجة عبر الواجهة والقاعدة معاً." }
  },
  {
    id: "S3Q-189", unitId: "unit-se-quality-assurance", sessionId: "sess-se-qa-chaos-contracts-slo",
    domain: "Software Testing & QA", topic: "Code Reviews", subtopic: "PR Size Sweet Spot", difficulty: "easy", type: "concept", slotIndex: 2,
    question: { en: "What review failure occurs when an author opens one gigantic **3,000-line Pull Request** instead of small 200-line incremental PRs?", ar: "أي فشل يحدث غالباً عندما يفتح مطور **طلب دمج PR ضخم من 3000 سطر** دفعة واحدة؟" },
    correct: { en: "Reviewers skim rapidly and stamp LGTM, missing deep logic and security bugs", ar: "يتصفح المراجع الكود سطحياً ويوافق بسرعة فتمر أخطاء منطقية وأمنية خطيرة" },
    distractors: [
      { en: "Git automatically optimizes database query indices upon huge commits", ar: "يحسن Git فهارس قاعدة البيانات تلقائياً عند التعديل الكبير" },
      { en: "Static code linters gain deeper AST type safety exclusively on big diffs", ar: "يكتسب الفاحص الساكن قدرة أكبر على تحليل الأنواع في التغييرات الضخمة" },
      { en: "Automated builds shrink docker container images cleanly by 50%", ar: "تصغر حاويات Docker للنصف تلقائياً عند زيادة الأسطر" }
    ],
    explanation: { en: "Studies show defect detection plunges steeply past ~300-400 lines per PR; tiny cohesive PRs receive thorough actionable feedback.", ar: "تنهار دقة اكتشاف الأخطاء بعد نحو 300 سطر في المراجعة؛ فكلما صغر حجم PR زادت جودة التمحيص." }
  },
  {
    id: "S3Q-190", unitId: "unit-se-quality-assurance", sessionId: "sess-se-qa-chaos-contracts-slo",
    domain: "Software Testing & QA", topic: "Triage Prioritization", subtopic: "Severity vs Priority", difficulty: "medium", type: "scenario", slotIndex: 3,
    question: { en: "An embarrassing typo sits squarely in the homepage company logo headline, crashing nothing technically. How are **Severity** and **Priority** classified?", ar: "ظهر خطأ إملائي محرج وسط شعار الصفحة الرئيسية دون أي عطل تقني. كيف تُصنف **الخطورة (Severity)** و**الأولوية (Priority)**؟" },
    correct: { en: "Low Severity (no crash/data loss) yet High Priority (fix before launch!)", ar: "خطورة تقنية منخفضة (Severity Low) مع أولوية إصلاح عالية جداً (Priority High)" },
    distractors: [
      { en: "Critical Severity causing kernel memory crashes plus Low Priority", ar: "خطورة حرجة تسبب انهيار النواة مع أولوية منخفضة" },
      { en: "Both Severity and Priority equal Critical forcing DB server rollback", ar: "كلاهما حرج يتطلب التراجع الكامل في قاعدة البيانات" },
      { en: "Low Priority queued behind two years of minor backlog cleanup", ar: "أولوية متدنية تؤجل لعامين خلف التحسينات البسيطة" }
    ],
    explanation: { en: "Severity measures technical damage; Priority measures business urgency to fix. Brand-facing typos have Low technical severity yet High release priority!", ar: "تقيس Severity أثر العطل التقني، وتقيس Priority استعجال العمل للإصلاح؛ فتشويه الواجهة العامة عاجل تجارياً ولو لم يسقِط الخادم." }
  }
];

export const SESSION3_DEPTH10_PART3 = buildScopedQuestions(SPECS);
