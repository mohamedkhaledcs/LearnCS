import { buildScopedQuestions, ScopedQuestionSpec } from "./helpers";

const SPECS: ScopedQuestionSpec[] = [
  // 1. sess-net-tcp-handshake (need 2)
  {
    id: "V2-D10D-001",
    unitId: "unit-net-transport-tcp-udp",
    sessionId: "sess-net-tcp-handshake",
    domain: "Networking",
    topic: "TCP Lifecycle",
    subtopic: "CLOSE_WAIT Socket Leak",
    difficulty: "medium",
    type: "debugging",
    slotIndex: 0,
    question: {
      en: "Production monitoring (`ss -tan`) shows 14,000 backend server sockets stuck in `CLOSE_WAIT` until the process hits `EMFILE` (too many open files). What bug explains this?",
      ar: "تظهر مراقبة الخادم (`ss -tan`) بقاء 14,000 مقبس عالقة في حالة `CLOSE_WAIT` حتى ينفد حد الملفات المفتوحة `EMFILE`. ما الخلل المسبب لذلك؟"
    },
    correct: {
      en: "Clients sent FIN and kernel ACKed, yet server code leaked sockets without calling close()",
      ar: "أرسل العملاء FIN وأكده النواة لكن شيفرة الخادم لم تستدع close() لإغلاق المقابس"
    },
    distractors: [
      {
        en: "The kernel enforces mandatory 2 * MSL TIME_WAIT timers on passive-closing server endpoints automatically",
        ar: "يفرض نظام التشغيل مؤقت TIME_WAIT الإلزامي لمدة 2 * MSL تلقائيا على الطرف المستجيب للإغلاق"
      },
      {
        en: "Upstream NAT firewalls dropped the server's initial SYN+ACK handshake packets during peak client bursts",
        ar: "أسقطت جدران الحماية حزم SYN+ACK الأولية من الخادم أثناء ذروة اتصالات العملاء المتزامنة"
      },
      {
        en: "Nagle's Algorithm keeps TCP sockets open indefinitely whenever small HTTP headers remain buffered",
        ar: "تبقي خوارزمية Nagle مقابس TCP مفتوحة لأجل غير مسمى طالما بقيت ترويسات صغيرة مخزنة مؤقتا"
      }
    ],
    explanation: {
      en: "In TCP teardown, receiving `FIN` moves the passive closer to `CLOSE_WAIT` after its kernel sends `ACK`. Transitioning onward to `LAST_ACK` requires the application itself to invoke `close()`/`dispose()`.",
      ar: "عند استلام حزمة FIN من العميل يرد النظام بـ ACK وينقل المقبس إلى CLOSE_WAIT بانتظار استدعاء التطبيق لدالة close()؛ إهمال ذلك يسبب تسرب المقابس."
    }
  },
  {
    id: "V2-D10D-002",
    unitId: "unit-net-transport-tcp-udp",
    sessionId: "sess-net-tcp-handshake",
    domain: "Networking",
    topic: "TCP Lifecycle",
    subtopic: "Control Flag Sequence Numbers",
    difficulty: "hard",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "During a TCP session, `SYN` and `FIN` each consume 1 sequence number despite carrying zero application payload bytes, whereas a pure `ACK` consumes 0. Why?",
      ar: "خلال جلسة TCP، يستهلك كل من `SYN` و`FIN` رقم تسلسل بمقدار 1 رغم خلوهما من بيانات التطبيق، بينما يستهلك `ACK` الصرف 0. لماذا؟"
    },
    correct: {
      en: "SYN and FIN need reliable acknowledgment via seq+1, while pure ACKs are never ACKed",
      ar: "يحتاج SYN وFIN إلى تأكيد موثوق برقم seq+1، بينما لا يتم تأكيد حزم ACK الصرفة"
    },
    distractors: [
      {
        en: "TCP reserves one mandatory dummy header byte inside the TCP Options trailer for every pure ACK segment",
        ar: "تحجز ترويسة TCP بايتا وهميا إلزاميا داخل حقل الخيارات لكل حزمة ACK صرفة مرسلة على الشبكة"
      },
      {
        en: "Routers increment IP TTL fields whenever control flags appear, forcing endpoints to offset sequence counters",
        ar: "ترفع الموجهات قيمة TTL كلما ظهرت أعلام التحكم، مما يجبر الأطراف على إزاحة عدادات التسلسل"
      },
      {
        en: "Pure ACK segments bypass IP fragmentation checks by reusing the previous data packet's exact checksum",
        ar: "تتجاوز حزم ACK الصرفة فحوصات التجزئة بإعادة استخدام المجموع الاختباري لحزمة البيانات السابقة"
      }
    ],
    explanation: {
      en: "Because lost `SYN` or `FIN` flags must be detected and retransmitted, each occupies one virtual byte in sequence space so the peer's `ack` number confirms delivery. Acknowledgment-only packets are not themselves ACKed.",
      ar: "بما أن فقدان حزم SYN أو FIN يتطلب إعادة إرسال، يشغل كل علم رقما واحدا في فضاء التسلسل ليؤكده الطرف الآخر، أما حزم ACK الصرفة فلا تُؤكد أصلا كي لا تدور بحلقة لا نهائية."
    }
  },

  // 2. sess-net-tcp-flow-congestion (need 2)
  {
    id: "V2-D10D-003",
    unitId: "unit-net-transport-tcp-udp",
    sessionId: "sess-net-tcp-flow-congestion",
    domain: "Networking",
    topic: "Flow & Congestion Control",
    subtopic: "Zero-Window Persist Timer",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "A receiver's buffer fills up, so it advertises `rwnd = 0`. Seconds later the app drains the buffer and sends a pure `ACK` with `rwnd = 32 KB`, which is lost on the wire. How does TCP avoid permanent deadlock?",
      ar: "امتلأ مخزن المستقبل فأعلن `rwnd = 0`. لاحقا فرغ التطبيق المخزن وأرسل `ACK` بتحديث `rwnd = 32 KB` لكن الحزمة فُقدت بالشبكة. كيف يتجنب TCP الجمود الدائم؟"
    },
    correct: {
      en: "Sender runs a Persist Timer sending periodic 1-byte Zero-Window Probes until rwnd > 0",
      ar: "يشغّل المرسل مؤقت Persist لإرسال مسبار من بايت واحد دوريا حتى يعود rwnd أكبر من الصفر"
    },
    distractors: [
      {
        en: "The receiver buffers every pure window-update ACK in a retransmission queue until the sender acknowledges it",
        ar: "يحتفظ المستقبل بكل حزم ACK الخاصة بتحديث النافذة في طابور إعادة إرسال حتى يؤكدها المرسل"
      },
      {
        en: "The sender resets cwnd to 1 MSS and immediately initiates a fresh 3-way SYN handshake on the active port",
        ar: "يعيد المرسل ضبط cwnd إلى 1 MSS ويبدأ فورا مصافحة SYN ثلاثية جديدة على المنفذ نفسه"
      },
      {
        en: "IP routers detect stalled TCP flows automatically and broadcast ICMP Source Quench packets to reopen windows",
        ar: "تكتشف موجهات IP التدفقات المتوقفة تلقائيا وترسل حزم ICMP Source Quench لإعادة فتح النوافذ"
      }
    ],
    explanation: {
      en: "Pure `ACK` window updates are not reliably retransmitted by TCP. When `rwnd = 0`, the sender starts an exponential-backoff Persist Timer and sends 1-byte probes so the receiver replies with its current window size.",
      ar: "لا يعيد TCP إرسال حزم ACK الصرفة عند فقدانها؛ لذا يعتمد المرسل مؤقت Persist لإرسال مسبار ببايت واحد يحفز المستقبل على الرد بحجم النافذة الحالي."
    }
  },
  {
    id: "V2-D10D-004",
    unitId: "unit-net-transport-tcp-udp",
    sessionId: "sess-net-tcp-flow-congestion",
    domain: "Networking",
    topic: "Flow & Congestion Control",
    subtopic: "AIMD Fairness Convergence",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Why does TCP pair Additive Increase (+1 MSS/RTT) with Multiplicative Decrease (x0.5) rather than Multiplicative Increase / Multiplicative Decrease (MIMD) across competing flows?",
      ar: "لماذا يجمع TCP بين الزيادة الجمعية (+1 MSS/RTT) والنقصان الضربي (x0.5) بدلا من الزيادة والنقصان الضربيين (MIMD) بين التدفقات المتنافسة؟"
    },
    correct: {
      en: "Multiplicative cuts penalize higher-rate flows more while equal additive steps converge to fairness",
      ar: "الخفض الضربي يخصم أكثر من التدفق الأعلى بينما ترفع الزيادة الجمعية الجميع بالتساوي نحو العدالة"
    },
    distractors: [
      {
        en: "Multiplicative increase violates 16-bit IPv4 header checksum alignment on routers",
        ar: "تخالف الزيادة الضربية محاذاة المجموع الاختباري في ترويسة IPv4 ذات 16 بت"
      },
      {
        en: "AIMD eliminates the need for Slow Start during connection startup phases",
        ar: "تلغي خوارزمية AIMD الحاجة إلى مرحلة Slow Start في بداية كل اتصال"
      },
      {
        en: "AIMD keeps router queues at 100% buffer capacity to prevent all packet drops",
        ar: "تحافظ AIMD على امتلاء أرتال الموجهات بنسبة 100% لمنع سقوط أي حزمة"
      }
    ],
    explanation: {
      en: "As proven in the Chiu-Jain vector diagram, scaling both flows down by half preserves their ratio while shifting closer to the fairness line on each additive step; MIMD merely oscillates along the same unfair ratio.",
      ar: "الزيادة الجمعية تضيف نفس المقدار للجميع بينما الخفض الضربي ينقص الحصة الأكبر بمقدار مطلق أكبر، فتتقارب التدفقات نحو تقاسم عادل للسعة."
    }
  },

  // 3. sess-net-sockets-lifecycle (need 2)
  {
    id: "V2-D10D-005",
    unitId: "unit-net-security-sockets",
    sessionId: "sess-net-sockets-lifecycle",
    domain: "Networking",
    topic: "Sockets Programming",
    subtopic: "Edge-Triggered epoll Starvation",
    difficulty: "hard",
    type: "debugging",
    codeLanguage: "c",
    codeSnippet: "/* Socket registered with EPOLLET (edge-triggered) */\nint n = recv(fd, buf, 1024, 0);\nprocess(buf, n);\n/* Next epoll_wait() blocks forever even with 2048 bytes left! */",
    slotIndex: 0,
    question: {
      en: "A server registers a non-blocking TCP socket using `EPOLLET`. A client sends 3,072 bytes at once, the handler calls `recv()` once for 1,024 bytes, and the remaining 2,048 bytes never wake `epoll_wait()`. Why?",
      ar: "سجل خادم مقبسا غير حاجب بخيار `EPOLLET`. أرسل العميل 3,072 بايت دفعة واحدة، فاستدعى المعالج `recv()` مرة واحدة لـ 1,024 بايت ثم تجمد `epoll_wait()` رغم بقاء 2,048 بايت. لماذا؟"
    },
    correct: {
      en: "Edge-triggered epoll fires only on state changes; handlers must loop recv() until EAGAIN",
      ar: "ينبّه الوضع الحافي عند تغير الحالة فقط؛ لذا يجب تكرار recv() حتى إرجاع EAGAIN"
    },
    distractors: [
      {
        en: "Linux kernel socket receive buffers silently discard unread payload bytes past the first 1,024-byte recv call",
        ar: "تحذف نواة لينكس تلقائيا أي بايتات متبقية في مخزن الاستقبال بعد أول استدعاء لـ recv بحجم 1,024 بايت"
      },
      {
        en: "Enabling EPOLLET disables TCP ACK generation until the user process manually invokes send() with zero length",
        ar: "يعطل خيار EPOLLET إرسال تأكيدات TCP ACK حتى يستدعي التطبيق دالة send() بطول صفر يدويا"
      },
      {
        en: "Non-blocking sockets require switching back to Level-Triggered mode before reading messages above 1,500 bytes",
        ar: "تتطلب المقابس غير الحاجبة العودة إلى الوضع المستوي Level-Triggered قبل قراءة أي رسالة تتجاوز 1,500 بايت"
      }
    ],
    explanation: {
      en: "Level-triggered `epoll` keeps firing as long as the buffer is non-empty. Edge-triggered `EPOLLET` fires only when new bytes transition the socket state, so you must drain `recv()` in a loop until `-1` with `EAGAIN`/`EWOULDBLOCK`.",
      ar: "الوضع الحافي EPOLLET يطلق إشعارا واحدا فقط عند وصول بيانات جديدة؛ إن لم تفرغ المخزن بحلقة حتى EAGAIN فلن تستيقظ الحلقة مجددا إلا بوصول حزمة إضافية."
    }
  },
  {
    id: "V2-D10D-006",
    unitId: "unit-net-security-sockets",
    sessionId: "sess-net-sockets-lifecycle",
    domain: "Networking",
    topic: "Sockets Programming",
    subtopic: "Non-Blocking recv Return Values",
    difficulty: "medium",
    type: "debugging",
    slotIndex: 1,
    question: {
      en: "Inside an event loop polling a non-blocking TCP socket, how must your code distinguish 'remote peer cleanly closed the stream' from 'no bytes have arrived yet right now'?",
      ar: "داخل حلقة أحداث تقرأ من مقبس TCP غير حاجب، كيف تميز شيفرتك بين 'إغلاق الطرف الآخر للاتصال' و'عدم وصول بيانات جديدة بعد'؟"
    },
    correct: {
      en: "recv() returning 0 signals EOF/FIN close, while -1 with EAGAIN/EWOULDBLOCK means wait",
      ar: "رجوع 0 من recv() يعني إغلاق FIN/EOF، بينما -1 مع EAGAIN/EWOULDBLOCK يعني الانتظار"
    },
    distractors: [
      {
        en: "Both conditions return 0 from recv(), requiring applications to send a 1-byte heartbeat probe to verify liveness",
        ar: "تُرجع الحالتان القيمة 0 من recv() مما يفرض إرسال نبضة قلب من بايت واحد للتحقق من بقاء الاتصال"
      },
      {
        en: "Peer closure returns -1 with ETIMEDOUT immediately, while an empty buffer causes recv() to return +1 sentinel",
        ar: "يرجع إغلاق الطرف الآخر -1 مع ETIMEDOUT فورا، بينما يرجع المخزن الفارغ القيمة +1 كعلامة انتظار"
      },
      {
        en: "Closing a stream triggers SIGPIPE directly on the next recv() call before any integer status returns",
        ar: "يولد إغلاق التدفق إشارة SIGPIPE مباشرة عند استدعاء recv() التالي قبل إرجاع أي قيمة عددية"
      }
    ],
    explanation: {
      en: "In POSIX sockets, `recv() == 0` unambiguously indicates orderly end-of-stream (`FIN` received), so the server must close the fd; `recv() == -1` with `errno == EAGAIN` or `EWOULDBLOCK` simply means the kernel buffer is temporarily empty.",
      ar: "في واجهة POSIX يعني الصفر من recv() نهاية التدفق واستلام FIN فيجب إغلاق المقبس، أما -1 مع EAGAIN/EWOULDBLOCK فيعني خلو المخزن مؤقتا والاتصال لا يزال قائما."
    }
  },

  // 4. sess-net-firewalls-vpn-attacks (need 2)
  {
    id: "V2-D10D-007",
    unitId: "unit-net-security-sockets",
    sessionId: "sess-net-firewalls-vpn-attacks",
    domain: "Networking",
    topic: "Network Security",
    subtopic: "Split-Tunnel vs Full-Tunnel VPN",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "A remote engineer connects over untrusted hotel Wi-Fi using a Split-Tunnel corporate VPN instead of a Full-Tunnel VPN. Why does Split-Tunneling heighten corporate security risk?",
      ar: "يتصل مهندس عبر شبكة فندق غير موثوقة باستخدام VPN مقسم النفق (Split-Tunnel) بدلا من النفق الكامل. لماذا يرفع النفق المقسم المخاطر الأمنية للشركة؟"
    },
    correct: {
      en: "Public web traffic bypasses corporate inspection, turning the laptop into a dual-homed pivot",
      ar: "تتجاوز حركة الإنترنت الفحص المؤسسي، مما يحول الجهاز لنقطة عبور ثنائية المسار نحو الشبكة الداخلية"
    },
    distractors: [
      {
        en: "Split-Tunnel VPNs automatically downgrade WireGuard and IPsec ciphers to unencrypted plaintext GRE headers",
        ar: "تخفض أنفاق Split-Tunnel تشفير WireGuard وIPsec تلقائيا إلى ترويسات GRE نصية غير مشفرة"
      },
      {
        en: "Split-Tunnel routing forces internal corporate database packets out across public CDN edge relays unencrypted",
        ar: "يجبر التوجيه المقسم حزم قواعد البيانات الداخلية على المرور غير مشفرة عبر خوادم CDN العامة"
      },
      {
        en: "Operating systems forbid simultaneous local Wi-Fi DHCP leases whenever split-routing tables are installed",
        ar: "تمنع أنظمة التشغيل الاحتفاظ بعنوان DHCP المحلي للشبكة اللاسلكية بمجرد تفعيل جداول النفق المقسم"
      }
    ],
    explanation: {
      en: "Full-Tunnel routes all traffic through the corporate gateway (applying DNS filtering, IDS, and DLP). Split-Tunnel lets malware or local Wi-Fi exploits reach the endpoint directly while it holds an open tunnel into internal subnets.",
      ar: "في النفق المقسم يمر التصفح العام خارج بوابة الشركة دون رقابة IDS/DLP، فإن أُصيب الجهاز من الشبكة المحلية أمكن استخدامه جسرا للاختراق نحو الشبكة الداخلية."
    }
  },
  {
    id: "V2-D10D-008",
    unitId: "unit-net-security-sockets",
    sessionId: "sess-net-firewalls-vpn-attacks",
    domain: "Networking",
    topic: "Network Security",
    subtopic: "BCP 38 Source Validation",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "How does deploying BCP 38 Egress Filtering / Unicast Reverse Path Forwarding (uRPF) at ISP customer edges directly neutralize UDP Reflective Amplification DDoS attacks?",
      ar: "كيف يبطل تطبيق ترشيح الخروج BCP 38 أو uRPF عند أطراف مزودي الخدمة هجمات تضخيم الانعكاس عبر UDP مباشرة؟"
    },
    correct: {
      en: "Drops outgoing packets whose spoofed source IP does not match the customer's assigned prefix",
      ar: "يرفض الحزم الصادرة التي لا ينتمي عنوان مصدرها المزور لنطاق الشبكة المخصص للعميل"
    },
    distractors: [
      {
        en: "Encrypts every UDP datagram payload using mutually pinned TLS certificates inside edge routers",
        ar: "يشفر محتوى كل حزمة UDP عبر شهادات TLS متبادلة مثبتة داخل موجهات الحافة"
      },
      {
        en: "Forces every public DNS and NTP responder to run a full TCP 3-way handshake before answering",
        ar: "يلزم جميع خوادم DNS وNTP العامة بإجراء مصافحة TCP ثلاثية قبل الرد على أي طلب"
      },
      {
        en: "Halves the Ethernet MTU to 512 bytes globally so large amplified DNS replies cannot traverse links",
        ar: "يخفض حجم Ethernet MTU عالميا إلى 512 بايت لمنع مرور ردود DNS المضخمة الكبيرة"
      }
    ],
    explanation: {
      en: "UDP reflection relies on forging the victim's IP as the packet source so amplifiers flood the victim. BCP 38 / uRPF checks that incoming traffic from an edge interface actually uses a source IP routable back via that interface.",
      ar: "تعتمد هجمات الانعكاس على تزوير عنوان الضحية كمصدر للطلب؛ يوقف BCP 38 ذلك عبر إسقاط أي حزمة صادرة من واجهة عميل بعنوان مصدر خارج نطاقه المعتمد."
    }
  },

  // 5. sess-se-sdlc-phases (need 2)
  {
    id: "V2-D10D-009",
    unitId: "unit-se-sdlc",
    sessionId: "sess-se-sdlc-phases",
    domain: "Software Engineering",
    topic: "SDLC",
    subtopic: "Deployment & Cutover Readiness",
    difficulty: "easy",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Why does the SDLC Deployment / Transition phase include data migration dry-runs, rollback runbooks, and operator training rather than ending at `git push`?",
      ar: "لماذا تشمل مرحلة النشر والانتقال في SDLC تجارب ترحيل البيانات وأدلة التراجع وتدريب المشغلين بدلا من الاكتفاء بـ `git push`؟"
    },
    correct: {
      en: "Uncaught schema mismatches, traffic spikes, and untrained support cause prolonged outages",
      ar: "عدم تطابق المخططات وتدفق الحركة الفعلي ونقص تدريب الدعم يسببان أعطالا مطولة"
    },
    distractors: [
      {
        en: "Compiler optimizations remain disabled in generated release binaries until end-users finish onboarding checklists",
        ar: "تبقى تحسينات المترجم معطلة في الملفات التنفيذية حتى ينهي المستخدمون قوائم التدريب الأولية"
      },
      {
        en: "Source control platforms block merge operations unless PDF user manuals are committed alongside database migrations",
        ar: "تمنع منصات التحكم بالإصدار دمج الشيفرة ما لم تُرفق كتيبات الاستخدام بصيغة PDF مع ملفات الترحيل"
      },
      {
        en: "Software requirements only become legally valid after support staff manually verify every database index",
        ar: "لا تصبح المتطلبات البرمجية صالحة نظاميا إلا بعد فحص موظفي الدعم لكل فهرس في قاعدة البيانات يدويا"
      }
    ],
    explanation: {
      en: "Production cutover tests real-world data anomalies, character encoding shifts, operational alerts, and human workflows; rehearsing migration and rollback plans turns high-risk launches into repeatable procedures.",
      ar: "البيئة الإنتاجية تكشف شذوذ البيانات الحقيقية وضغط التشغيل؛ لذا يقلص اختبار الترحيل مسبقا وإعداد خطط التراجع وتدريب المشغلين زمن الانقطاع عند الإطلاق."
    }
  },
  {
    id: "V2-D10D-010",
    unitId: "unit-se-sdlc",
    sessionId: "sess-se-sdlc-phases",
    domain: "Software Engineering",
    topic: "SDLC",
    subtopic: "High-Level vs Low-Level Design",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "Within the SDLC Design phase, how does High-Level Design (HLD) differ in scope from Low-Level Design (LLD)?",
      ar: "ضمن مرحلة التصميم في SDLC، كيف يختلف التصميم عالي المستوى (HLD) في نطاقه عن التصميم منخفض المستوى (LLD)؟"
    },
    correct: {
      en: "HLD defines subsystem boundaries and tech stack; LLD details classes, schemas, and algorithms",
      ar: "يحدد HLD حدود الأنظمة الفرعية والتقنيات، بينما يفصّل LLD الفئات والجداول والخوارزميات"
    },
    distractors: [
      {
        en: "HLD lists customer-facing business prices while LLD records post-release server CPU telemetry dashboards",
        ar: "يسرد HLD أسعار الخدمة للعملاء بينما يسجل LLD لوحات مراقبة المعالج بعد الإطلاق الإنتاجي"
      },
      {
        en: "HLD replaces automated unit testing while LLD substitutes for stakeholder acceptance sign-offs during beta",
        ar: "يغني HLD عن اختبارات الوحدة الآلية بينما يحل LLD محل موافقة أصحاب المصلحة في النسخة التجريبية"
      },
      {
        en: "HLD covers strictly CSS typography tokens whereas LLD specifies cloud VPC firewall subnet ranges",
        ar: "يغطي HLD أنماط الخطوط في CSS حصرا بينما يحدد LLD نطاقات الشبكات الفرعية وجدران الحماية السحابية"
      }
    ],
    explanation: {
      en: "HLD establishes macro architecture (services, communication protocols, data stores, security zones), whereas LLD zooms inside each module to define exact method contracts, table columns, state transitions, and edge-case logic.",
      ar: "يركز HLD على المعمارية الكلية وتفاعل المكونات وقواعد البيانات، بينما ينزل LLD لتفاصيل كل وحدة من ترويسات الدوال والأعمدة وهياكل البيانات."
    }
  },

  // 6. sess-se-sdlc-waterfall-v (need 2)
  {
    id: "V2-D10D-011",
    unitId: "unit-se-sdlc",
    sessionId: "sess-se-sdlc-waterfall-v",
    domain: "Software Engineering",
    topic: "SDLC Models",
    subtopic: "Early Test Design in V-Model",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "In the V-Model, why do QA engineers author Acceptance and System Test Plans early during Requirements and Architecture phases rather than waiting until coding finishes?",
      ar: "في نموذج V-Model، لماذا يصمم مهندسو الجودة خطط اختبار القبول والنظام مبكرا أثناء مرحلة المتطلبات والمعمارية بدل انتظار انتهاء البرمجة؟"
    },
    correct: {
      en: "Writing tests early exposes vague or contradictory requirements before coding starts",
      ar: "كتابة الاختبارات مبكرا تكشف غموض المتطلبات وتناقضها قبل بدء كتابة الشيفرة"
    },
    distractors: [
      {
        en: "Early test documents compile directly into production database schemas without writing SQL migration scripts",
        ar: "تُترجم وثائق الاختبار المبكرة تلقائيا إلى جداول قاعدة بيانات إنتاجية دون كتابة نصوص SQL"
      },
      {
        en: "Drafting acceptance scenarios early freezes customer UI themes so frontend code never changes later",
        ar: "تجمّد سيناريوهات القبول المبكرة ألوان الواجهة وتصاميمها لمنع تعديل شيفرة الواجهة لاحقا"
      },
      {
        en: "Authoring tests upfront removes the need to actually execute regression suites after implementation ends",
        ar: "يلغي إعداد الاختبارات مسبقا الحاجة إلى تشغيل حزم التحقق بعد انتهاء مرحلة التنفيذ"
      }
    ],
    explanation: {
      en: "Trying to specify pass/fail criteria for each requirement immediately surfaces missing edge cases, unmeasurable NFRs, and conflicting rules at the cheapest stage to fix them.",
      ar: "محاولة تحويل كل متطلب إلى اختبار قابل للقياس تكشف الثغرات والغموض وتضارب الشروط في وقت مبكر تكون تكلفة تصحيحه شبه معدومة."
    }
  },
  {
    id: "V2-D10D-012",
    unitId: "unit-se-sdlc",
    sessionId: "sess-se-sdlc-waterfall-v",
    domain: "Software Engineering",
    topic: "SDLC Models",
    subtopic: "Big-Bang Integration Risk",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "In a pure sequential Waterfall project, why does postponing subsystem integration until all teams finish coding create a hazardous 'Big-Bang Integration' phase?",
      ar: "في نموذج الشلال المتسلسل الصارم، لماذا يؤدي تأجيل دمج الأنظمة الفرعية حتى انتهاء جميع الفرق من البرمجة إلى مرحلة 'دمج مفاجئ' عالية الخطورة؟"
    },
    correct: {
      en: "Incompatible API and data assumptions surface simultaneously, making root causes hard to isolate",
      ar: "تظهر افتراضات الواجهات والبيانات المتعارضة دفعة واحدة فيصعب عزل سبب كل عطل"
    },
    distractors: [
      {
        en: "Compilers reject linking more than two modules whenever coding exceeds sixty consecutive days",
        ar: "ترفض المترجمات ربط أكثر من وحدتين برمجيتين متى تجاوزت مدة البرمجة ستين يوما متصلة"
      },
      {
        en: "Continuous unit testing becomes technically impossible after the final SRS signature freeze",
        ar: "تصبح اختبارات الوحدة الآلية مستحيلة تقنيا بمجرد توقيع واعتماد وثيقة SRS النهائية"
      },
      {
        en: "Big-Bang integration automatically wipes Git history across separate feature repositories",
        ar: "يمحو الدمج المفاجئ سجل التعديلات في Git تلقائيا عبر جميع المستودعات البرمجية المنفصلة"
      }
    ],
    explanation: {
      en: "When modules develop in isolation for months, mismatched nullability, timeouts, and field formats pile up silently. Connecting everything at once triggers cascading failures with dozens of candidate suspects.",
      ar: "تراكم افتراضات غير متوافقة بين الفرق لأشهر يفجر عشرات الأعطال المتداخلة فور التوصيل النهائي، ما يطيل تصحيح الأخطاء ويهدد موعد التسليم."
    }
  },

  // 7. sess-se-sdlc-iterative-spiral (need 2)
  {
    id: "V2-D10D-013",
    unitId: "unit-se-sdlc",
    sessionId: "sess-se-sdlc-iterative-spiral",
    domain: "Software Engineering",
    topic: "Iterative & Spiral SDLC",
    subtopic: "Spiral Model Overhead Tradeoff",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Why is Boehm's Spiral Model generally excessive for a small low-risk internal CRUD app, even though it shines on mission-critical aerospace or novel AI systems?",
      ar: "لماذا يعد النموذج الحلزوني (Spiral) مبالغا فيه عادة لتطبيق داخلي بسيط منخفض المخاطر، رغم تفوقه في أنظمة الطيران أو الذكاء الاصطناعي الحرجة؟"
    },
    correct: {
      en: "Every spiral cycle demands costly risk analysis and formal governance overhead",
      ar: "كل دورة حلزونية تفرض تحليلا مكلفا للمخاطر وإجراءات حوكمة رسمية ثقيلة"
    },
    distractors: [
      {
        en: "The Spiral Model strictly forbids writing automated regression tests or using version control branches",
        ar: "يمنع النموذج الحلزوني كتابة اختبارات الانحدار الآلية أو استخدام فروع التحكم بالإصدار تماما"
      },
      {
        en: "Spiral projects require rewriting the entire application from scratch after every single prototype loop",
        ar: "تتطلب مشاريع النموذج الحلزوني إعادة كتابة كامل التطبيق من الصفر بعد كل دورة نموذج أولي"
      },
      {
        en: "The Spiral Model only supports embedded C firmware and cannot model web or cloud databases",
        ar: "يدعم النموذج الحلزوني البرمجيات المدمجة بلغة C فقط ولا يصلح لتطبيقات الويب أو السحابة"
      }
    ],
    explanation: {
      en: "Spiral management requires experienced risk analysts, explicit milestone reviews, and prototype evaluations each cycle. When requirements and technology are already well-understood, simpler iterative or Kanban flows deliver faster.",
      ar: "تتطلب كل لفة في الحلزون تقييم بدائل وتحليل مخاطر ومراجعات رسمية، وهي كلفة غير مبررة لمشروع تقليدي واضح المتطلبات وقليل المخاطر."
    }
  },
  {
    id: "V2-D10D-014",
    unitId: "unit-se-sdlc",
    sessionId: "sess-se-sdlc-iterative-spiral",
    domain: "Software Engineering",
    topic: "Iterative & Spiral SDLC",
    subtopic: "Horizontal vs Vertical Prototyping",
    difficulty: "easy",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "When validating a complex new SaaS product, how does a Horizontal Prototype differ from a Vertical Prototype?",
      ar: "عند التحقق من منتج SaaS جديد معقد، كيف يختلف النموذج الأولي الأفقي (Horizontal) عن النموذج الأولي الرأسي (Vertical)؟"
    },
    correct: {
      en: "Horizontal fakes broad UI screens for UX feedback; Vertical proves one real end-to-end path",
      ar: "الأفقي يحاكي واجهات واسعة لاختبار تجربة المستخدم، والرأسي يثبت مسارا حقيقيا متكاملا للخلفية"
    },
    distractors: [
      {
        en: "Horizontal scales servers across multiple datacenters while Vertical upgrades single-node CPU cores",
        ar: "الأفقي يوسع الخوادم عبر عدة مراكز بيانات بينما الرأسي يرفع قدرات المعالج في خادم واحد"
      },
      {
        en: "Horizontal writes strictly SQL schemas first while Vertical designs strictly CSS animations without APIs",
        ar: "الأفقي يكتب جداول SQL أولا فقط بينما يصمم الرأسي حركات الواجهة دون أي واجهات برمجية"
      },
      {
        en: "Horizontal prototypes always ship straight to production whereas Vertical prototypes stay on paper",
        ar: "تُشحن النماذج الأفقية دائما مباشرة للإنتاج بينما تبقى النماذج الرأسية رسومات ورقية"
      }
    ],
    explanation: {
      en: "A Horizontal Prototype spans wide user-facing menus with stubbed data to test usability and scope; a Vertical Prototype cuts deeply through UI, API, and database on a narrow feature to prove technical feasibility and latency.",
      ar: "النموذج الأفقي يستعرض شاشات ومسارات كثيرة ببيانات وهمية لاختبار التدفق البصري، بينما يختبر الرأسي شريحة واحدة حقيقية من الواجهة حتى قاعدة البيانات."
    }
  },

  // 8. sess-se-req-func-nfr (need 2)
  {
    id: "V2-D10D-015",
    unitId: "unit-se-requirements",
    sessionId: "sess-se-req-func-nfr",
    domain: "Software Engineering",
    topic: "Requirements Engineering",
    subtopic: "Modifiability Quality Attribute",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "Stakeholders note late in design: 'Adding a new regional tax provider must take under 2 days with zero edits to core checkout.' Which NFR is this, and why does ignoring it early cost dearly?",
      ar: "طلب أصحاب المصلحة: 'إضافة مزود ضرائب جديد يجب أن تستغرق أقل من يومين دون تعديل جوهر الدفع'. أي سمة جودة هي، ولماذا يكلف إهمالها؟"
    },
    correct: {
      en: "Modifiability/Extensibility; retrofitting plugin ports across tightly coupled code causes rewrites",
      ar: "قابلية التعديل والتوسع؛ إدخال منافذ إضافية لاحقا وسط شيفرة متشابكة يفرض إعادة كتابة واسعة"
    },
    distractors: [
      {
        en: "Portability across browser vendors, which only impacts frontend CSS vendor prefix compilation flags",
        ar: "قابلية النقل بين المتصفحات، وهي لا تؤثر سوى في بادئات CSS عند تجميع الواجهة الأمامية"
      },
      {
        en: "Peak Throughput scalability, which requires rewriting every single-threaded database query into raw assembly",
        ar: "قابلية التوسع في الإنتاجية، والتي تفرض تحويل استعلامات قواعد البيانات إلى شيفرة منخفضة المستوى"
      },
      {
        en: "Accessibility WCAG compliance, which governs keyboard tab order and screen-reader ARIA labels only",
        ar: "توافقية الوصول WCAG، والتي تنظم ترتيب التنقل بلوحة المفاتيح ووسوم قارئات الشاشة فقط"
      }
    ],
    explanation: {
      en: "Ease and isolation of future changes define Modifiability / Extensibility. Without designing Strategy/Adapter interfaces upfront, hardcoded `if/else` tax branches spread across controllers, tests, and billing ledgers.",
      ar: "سهولة إضافة مزودين دون مساس بالقلب البرمجي هي قابلية التعديل والتوسع؛ إهمالها يؤدي إلى تبعثر الشروط الصلبة وتضاعف تكلفة التغيير لاحقا."
    }
  },
  {
    id: "V2-D10D-016",
    unitId: "unit-se-requirements",
    sessionId: "sess-se-req-func-nfr",
    domain: "Software Engineering",
    topic: "Requirements Engineering",
    subtopic: "RPO vs RTO Reliability NFRs",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "In disaster-recovery Non-Functional Requirements for a fintech ledger, what distinguishes RPO (Recovery Point Objective) from RTO (Recovery Time Objective)?",
      ar: "في متطلبات التعافي من الكوارث غير الوظيفية لنظام مالي، ما الفارق الدقيق بين هدف نقطة التعافي (RPO) وهدف زمن التعافي (RTO)؟"
    },
    correct: {
      en: "RPO caps maximum tolerable data loss in time; RTO caps maximum downtime to restore service",
      ar: "يحدد RPO أقصى فقدان مقبول للبيانات زمنيا، بينما يحدد RTO أقصى زمن انقطاع لاستعادة الخدمة"
    },
    distractors: [
      {
        en: "RPO measures unit-test branch coverage percentages while RTO counts pull request review latency hours",
        ar: "يقيس RPO نسبة تغطية الفروع في اختبارات الوحدة بينما يحسب RTO ساعات انتظار مراجعة طلبات الدمج"
      },
      {
        en: "RPO enforces password expiration durations while RTO controls JWT refresh token idle timeouts",
        ar: "يفرض RPO مدة صلاحية كلمات المرور بينما يتحكم RTO بمهلة انتهاء رموز التحديث JWT"
      },
      {
        en: "RPO caps client browser page load time whereas RTO limits nightly database backup compression sizes",
        ar: "يحدد RPO زمن تحميل الصفحة بالمتصفح بينما يقيد RTO حجم ضغط النسخ الاحتياطي الليلي"
      }
    ],
    explanation: {
      en: "RPO dictates backup/replication frequency (e.g., `RPO = 5 min` means at most 5 minutes of recent transactions may be lost on crash), while RTO dictates recovery automation speed (e.g., `RTO = 15 min` back online).",
      ar: "يحدد RPO حجم البيانات التي قد تُفقد زمنيا (مما يفرض وتيرة النسخ أو التكرار)، بينما يحدد RTO سرعة إعادة النظام للعمل بعد العطل."
    }
  },

  // 9. sess-se-req-elicitation-validation (need 2)
  {
    id: "V2-D10D-017",
    unitId: "unit-se-requirements",
    sessionId: "sess-se-req-elicitation-validation",
    domain: "Software Engineering",
    topic: "Requirements Elicitation",
    subtopic: "Kano Model Prioritization",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Under the Kano Model for prioritizing features, how does a 'Must-Be (Basic)' requirement affect user satisfaction differently from an 'Attractive (Delighter)' feature?",
      ar: "وفقا لنموذج Kano لترتيب أولويات الميزات، كيف يختلف أثر المتطلب 'الأساسي (Must-Be)' في رضا المستخدم عن الميزة 'الجاذبة (Delighter)'؟"
    },
    correct: {
      en: "Missing a Must-Be causes anger yet polishing it adds little praise; Delighters wow users",
      ar: "غياب الأساسي يثير السخط وإتقانه لا يزيد الرضا كثيرا، بينما تفاجئ الميزات الجاذبة المستخدم إيجابيا"
    },
    distractors: [
      {
        en: "Must-Be attributes can be deferred safely until v3.0 because users never notice baseline reliability gaps",
        ar: "يمكن تأجيل المتطلبات الأساسية بأمان للإصدار الثالث لأن المستخدمين لا يلاحظون غياب الموثوقية الأولية"
      },
      {
        en: "Attractive delighters directly trigger severe customer churn if omitted during an initial MVP launch",
        ar: "تؤدي الميزات الجاذبة مباشرة إلى هجرة جماعية للعملاء إذا غابت في الإطلاق الأولي للمنتج MVP"
      },
      {
        en: "Kano forbids implementing any Performance features until 100% of Delighter ideas are shipped first",
        ar: "يحظر نموذج Kano تنفيذ أي ميزات أداء قبل إطلاق 100% من أفكار الإبهار أولا"
      }
    ],
    explanation: {
      en: "Must-Be features (like login security or data integrity) are taken for granted when working and cause strong backlash when broken. Delighters differentiate products unexpectedly but do not cause failure if absent early.",
      ar: "الأساسيات كأمان الدخول ودقة الحسابات أمر مفروغ منه يغضب غيابه ولا يبهر وجوده، أما الجاذبات فتصنع التميز التنافسي عند توفر الأساسيات."
    }
  },
  {
    id: "V2-D10D-018",
    unitId: "unit-se-requirements",
    sessionId: "sess-se-req-elicitation-validation",
    domain: "Software Engineering",
    topic: "Requirements Elicitation",
    subtopic: "Workshop Dominance Bias",
    difficulty: "easy",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "During a joint requirements workshop, a forceful sales director talks over junior clerks, who stay silent and agree to everything. How should the analyst neutralize this groupthink bias?",
      ar: "أثناء ورشة استنباط متطلبات، هيمن مدير مبيعات حازم على النقاش فصمت الموظفون الميدانيون ووافقوا على كل شيء. كيف يعالج المحلل هذا التحيز؟"
    },
    correct: {
      en: "Supplement workshops with confidential 1-on-1 interviews, anonymous voting, and job shadowing",
      ar: "دعم الورشة بمقابلات فردية سرية وتصويت مجهول الهوية وملاحظة ميدانية للعمل الفعلي"
    },
    distractors: [
      {
        en: "Accept the director's preferences exclusively because senior titles always reflect daily operational tasks",
        ar: "اعتماد رأي المدير حصرا لأن المناصب العليا تعكس دائما تفاصيل المهام التشغيلية اليومية بدقة"
      },
      {
        en: "Cancel stakeholder workshops permanently and write technical specifications strictly from competitor screenshots",
        ar: "إلغاء ورش العمل مع أصحاب المصلحة نهائيا وكتابة المواصفات استنادا إلى لقطات شاشة للمنافسين فقط"
      },
      {
        en: "Force junior staff to defend architectural trade-offs publicly in front of executive leadership panels",
        ar: "إلزام الموظفين الجدد بالدفاع عن الخيارات المعمارية علنا أمام لجان الإدارة التنفيذية العليا"
      }
    ],
    explanation: {
      en: "Power asymmetry skews group workshops toward HiPPO (Highest Paid Person's Opinion). Private interviews, silent sticky-note brainstorming, and on-site observation uncover front-line bottlenecks safely.",
      ar: "فارق السلطة في الجلسات الجماعية يكتم أصوات المنفذين الفعليين؛ لذا يعوّض المحلل بالمقابلات الفردية والملاحظة الميدانية والتقييم المجهول."
    }
  },

  // 10. sess-sa-requirements-elicitation (need 2) - NOTE domain: "software-engineering"
  {
    id: "V2-D10D-019",
    unitId: "unit-se-system-analysis",
    sessionId: "sess-sa-requirements-elicitation",
    domain: "software-engineering",
    topic: "Requirements Elicitation",
    subtopic: "Legacy Document & Artifact Analysis",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Before interviewing managers to replace a 12-year-old warehouse system, why should a systems analyst inspect existing paper invoices, exception logs, and manual Excel sheets?",
      ar: "قبل مقابلة المديرين لاستبدال نظام مستودعات عمره 12 عاما، لماذا يفحص محلل النظم الفواتير الورقية وسجلات الأخطاء وجداول Excel الحالية؟"
    },
    correct: {
      en: "Existing artifacts reveal concrete fields, edge-case codes, and rules interviewees forget",
      ar: "تكشف الوثائق القائمة الحقول الدقيقة وأكواد الحالات الشاذة والقواعد التي ينساها المشاركون"
    },
    distractors: [
      {
        en: "Inspecting printed invoices allows converting scanned PDFs straight into normalized third-normal-form tables automatically",
        ar: "يتيح فحص الفواتير المطبوعة تحويل ملفات PDF الممسوحة تلقائيا إلى جداول قاعدة بيانات بالصيغة المعيارية الثالثة"
      },
      {
        en: "Legacy spreadsheet formulas must always be copied identically into production JavaScript without redesigning workflows",
        ar: "يجب دائما نسخ معادلات الجداول القديمة حرفيا إلى شيفرة الإنتاج دون إعادة تصميم مسار العمل"
      },
      {
        en: "Document analysis eliminates all need for user acceptance testing or stakeholder sign-off before deployment",
        ar: "يلغي تحليل الوثائق أي حاجة لاختبارات قبول المستخدمين أو اعتماد أصحاب المصلحة قبل الإطلاق"
      }
    ],
    explanation: {
      en: "Stakeholders often describe what 'normally happens' while overlooking regulatory codes, split-tax rounding rules, and workarounds embedded in day-to-day forms and error logs.",
      ar: "غالبا ما يغفل الموظفون في المقابلات تفاصيل دقيقة كالحقول الإلزامية والاستثناءات المحاسبية التي توثقها النماذج والسجلات اليومية بوضوح."
    }
  },
  {
    id: "V2-D10D-020",
    unitId: "unit-se-system-analysis",
    sessionId: "sess-sa-requirements-elicitation",
    domain: "software-engineering",
    topic: "Requirements Elicitation",
    subtopic: "Open vs Closed Interview Questions",
    difficulty: "easy",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "During an initial requirements discovery interview with hospital staff, why open with broad open-ended questions before drilling down into closed yes/no questions?",
      ar: "في بداية مقابلة استكشافية مع طاقم مستشفى، لماذا يبدأ المحلل بأسئلة مفتوحة واسعة قبل الانتقال إلى الأسئلة المغلقة (نعم/لا)؟"
    },
    correct: {
      en: "Open prompts uncover unforeseen bottlenecks and domain terms before narrowing exact rules",
      ar: "تكشف الأسئلة المفتوحة الاختناقات غير المتوقعة ومصطلحات المجال قبل تدقيق القيود المحددة"
    },
    distractors: [
      {
        en: "Closed yes/no questions violate HIPAA and GDPR legal privacy statutes during discovery meetings",
        ar: "تخالف الأسئلة المغلقة قوانين الخصوصية HIPAA وGDPR أثناء اجتماعات الاستكشاف الأولية"
      },
      {
        en: "Open-ended questions prevent users from ever requesting non-functional security or latency SLAs",
        ar: "تمنع الأسئلة المفتوحة المستخدمين من طلب أي متطلبات غير وظيفية للأمان أو زمن الاستجابة"
      },
      {
        en: "Closed questions force analysts to write UML State Machines before understanding any user actors",
        ar: "تجبر الأسئلة المغلقة المحلل على رسم آلات الحالة UML قبل التعرف على أي ممثلين في النظام"
      }
    ],
    explanation: {
      en: "The Funnel Technique starts broad ('Walk me through handling an urgent lab result') to learn true context without leading the witness, then switches to closed probing ('Is 15 minutes the strict cutoff?') to verify constraints.",
      ar: "أسلوب القمع يبدأ بأسئلة مفتوحة لاكتشاف السياق الحقيقي دون توجيه متحيز، ثم يضيق بأسئلة مغلقة لتثبيت القيم والحدود الدقيقة."
    }
  },

  // 11. sess-sa-srs-feasibility (need 2) - NOTE domain: "software-engineering"
  {
    id: "V2-D10D-021",
    unitId: "unit-se-system-analysis",
    sessionId: "sess-sa-srs-feasibility",
    domain: "software-engineering",
    topic: "Feasibility Study",
    subtopic: "NPV vs Simple Payback Period",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Why should a 5-year Economic Feasibility study compute Net Present Value (NPV) alongside Simple Payback Period when comparing two automation proposals?",
      ar: "لماذا ينبغي لدراسة الجدوى الاقتصادية الممتدة لـ 5 سنوات حساب صافي القيمة الحالية (NPV) إلى جانب فترة الاسترداد البسيطة عند مقارنة مقترحين؟"
    },
    correct: {
      en: "NPV discounts future cash flows by time value of money and includes post-payback gains",
      ar: "يخصم NPV التدفقات المستقبلية بقيمة المال الزمنية ويشمل العوائد بعد نقطة الاسترداد"
    },
    distractors: [
      {
        en: "Simple Payback Period explicitly models software developer burnout and Kubernetes pod memory ceilings",
        ar: "تقيس فترة الاسترداد البسيطة إرهاق المطورين وحدود ذاكرة حاويات Kubernetes بدقة"
      },
      {
        en: "NPV guarantees zero technical scope creep by freezing all Git feature branches after Month 1",
        ar: "يضمن مؤشر NPV انعدام زحف النطاق تماما عبر تجميد فروع Git بعد الشهر الأول من التنفيذ"
      },
      {
        en: "Simple Payback always penalizes low-cost proposals because it divides initial capex by project team headcount",
        ar: "تظلم فترة الاسترداد المشاريع منخفضة الكلفة دائما لأنها تقسم الإنفاق المبدئي على عدد أعضاء الفريق"
      }
    ],
    explanation: {
      en: "Payback Period tells you how fast initial costs are recovered, but ignores total returns after break-even and treats a dollar in Year 5 as equal to a dollar today. NPV captures full discounted lifecycle value.",
      ar: "فترة الاسترداد تركز على سرعة استرجاع رأس المال وتتجاهل القيمة الزمنية للنقود وما يلي نقطة التعادل من أرباح، بينما يقيس NPV القيمة الصافية المخصومة للمشروع كاملا."
    }
  },
  {
    id: "V2-D10D-022",
    unitId: "unit-se-system-analysis",
    sessionId: "sess-sa-srs-feasibility",
    domain: "software-engineering",
    topic: "Feasibility Study",
    subtopic: "Technical Feasibility Assessment",
    difficulty: "easy",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "A retail startup wants real-time 3D AR furniture previews in mobile browsers, yet target mid-tier phones drop to 4 FPS and no staff member knows WebGPU/WebGL. Which TELOS feasibility pillar flags this risk?",
      ar: "تريد شركة ناشئة معاينة أثاث ثلاثية الأبعاد بالواقع المعزز في متصفح الجوال، لكن الهواتف المتوسطة تهبط إلى 4 إطارات/ثانية ولا يملك الفريق خبرة WebGL. أي ركيزة في TELOS تكشف هذا الخطر؟"
    },
    correct: {
      en: "Technical Feasibility (hardware performance limits and team skill readiness)",
      ar: "الجدوى التقنية (قدرات العتاد المستهدف وجاهزية مهارات الفريق)"
    },
    distractors: [
      {
        en: "Legal Feasibility (checking copyright licensing for company brand logo fonts and domain trademarks)",
        ar: "الجدوى القانونية (التحقق من تراخيص خطوط العلامة التجارية وتسجيل النطاقات)"
      },
      {
        en: "Operational Feasibility (evaluating whether warehouse clerks enjoy scanning barcode stickers during shifts)",
        ar: "الجدوى التشغيلية (تقييم مدى تقبل عمال المستودع لمسح ملصقات الباركود أثناء المناوبات)"
      },
      {
        en: "Economic Feasibility (calculating annual SaaS invoice sales tax exemptions across regional jurisdictions)",
        ar: "الجدوى الاقتصادية (حساب الإعفاءات الضريبية السنوية لفواتير الاشتراكات عبر المناطق)"
      }
    ],
    explanation: {
      en: "In TELOS (Technical, Economic, Legal, Operational, Schedule), Technical Feasibility assesses whether the required technologies, target device constraints, third-party APIs, and engineering skills are viable.",
      ar: "الجدوى التقنية ضمن إطار TELOS تقيم مدى كفاية التقنيات المتاحة وقدرة الأجهزة المستهدفة وخبرة الفريق الهندسي لتحقيق المتطلبات."
    }
  },

  // 12. sess-sa-dfd-process-modeling (need 2) - NOTE domain: "software-engineering"
  {
    id: "V2-D10D-023",
    unitId: "unit-se-system-analysis",
    sessionId: "sess-sa-dfd-process-modeling",
    domain: "software-engineering",
    topic: "Data Flow Diagrams",
    subtopic: "DFD Gray Hole Process",
    difficulty: "hard",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "In DFD validation, a 'Black Hole' has inputs with zero outputs, and a 'Miracle' has outputs with zero inputs. What subtler modeling flaw is a 'Gray Hole' process?",
      ar: "في التحقق من مخططات تدفق البيانات DFD، يمثل الثقب الأسود عملية بلا مخرجات والمعجزة عملية بلا مدخلات. ما الخلل الأدق المسمى 'الثقب الرمادي' (Gray Hole)؟"
    },
    correct: {
      en: "Process outputs require data fields that cannot logically be derived from its given inputs",
      ar: "تتطلب مخرجات العملية حقول بيانات لا يمكن منطقيا اشتقاقها من مدخلاتها المرسومة"
    },
    distractors: [
      {
        en: "A process bubble connected symmetrically to three external entities using bidirectional dashed arrows",
        ar: "فقاعة عملية متصلة بشكل متناظر بثلاثة كيانات خارجية عبر أسهم متقطعة ثنائية الاتجاه"
      },
      {
        en: "A read-only data store whose primary key uses an auto-incrementing integer instead of a UUID string",
        ar: "مخزن بيانات للقراءة فقط يستخدم مفتاحا أساسيا متسلسلا صحيحا بدلا من سلسلة UUID"
      },
      {
        en: "Decomposing a Level-0 Context process into more than four child processes inside Level-1 diagrams",
        ar: "تفكيك عملية السياق في المستوى 0 إلى أكثر من أربع عمليات فرعية داخل مخطط المستوى 1"
      }
    ],
    explanation: {
      en: "For example, if 'Generate Monthly Invoice' receives only `CustomerID` yet outputs `TotalAmount + LineItems` without reading an `Orders` or `Pricing` data store, it is a Gray Hole with missing input flows.",
      ar: "عندما تتلقى عملية معرّف العميل فقط ثم تخرج فاتورة مفصلة بالأسعار دون أي تدفق وارد من مخزن الطلبات أو الأسعار، فهذا ثقب رمادي لغياب البيانات اللازمة للإنتاج."
    }
  },
  {
    id: "V2-D10D-024",
    unitId: "unit-se-system-analysis",
    sessionId: "sess-sa-dfd-process-modeling",
    domain: "software-engineering",
    topic: "Structured Analysis",
    subtopic: "Decision Tables vs Prose",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "When modeling intricate business rules with 4 interacting conditions (e.g., tier, cart total, coupon type, region), why use a Decision Table rather than nested prose paragraphs?",
      ar: "عند نمذجة قواعد عمل متداخلة بأربعة شروط (الفئة، إجمالي السلة، نوع القسيمة، المنطقة)، لماذا يُفضل جدول القرار على الفقرات النصية المتداخلة؟"
    },
    correct: {
      en: "Matrix rows expose missing combinations, contradictions, and redundant rules systematically",
      ar: "تكشف أعمدة الجدول الحالات المفقودة والتعارضات والقواعد المكررة بصورة منهجية"
    },
    distractors: [
      {
        en: "Decision tables replace unit tests at runtime by executing directly inside browser JavaScript engines",
        ar: "تغني جداول القرار عن اختبارات الوحدة وقت التشغيل بتنفيذها مباشرة داخل محركات JavaScript بالمتصفح"
      },
      {
        en: "Decision tables enforce O(1) hash lookup complexity on every relational SQL join query automatically",
        ar: "تفرض جداول القرار تعقيدا زمنيا O(1) على جميع استعلامات الربط في قواعد البيانات العلائقية تلقائيا"
      },
      {
        en: "Structured analysis forbids drawing more than two condition rows inside UML Activity Diagrams",
        ar: "يمنع التحليل الهيكلي رسم أكثر من صفّي شروط داخل مخططات الأنشطة في لغة UML"
      }
    ],
    explanation: {
      en: "Prose easily overlooks combinations like `VIP=Yes & ExpiredCoupon=Yes & Overseas=Yes`. Enumerating condition states in a Decision Table guarantees completeness and highlights contradictory outcomes before coding.",
      ar: "النصوص السردية تخفي الحالات المركبة النادرة، أما جدول القرار فيحصر جميع التوافيق الممكنة ويكشف أي تضارب أو فراغ منطقي قبل البرمجة."
    }
  },

  // 13. sess-se-srs-ieee-structure (need 2)
  {
    id: "V2-D10D-025",
    unitId: "unit-se-srs",
    sessionId: "sess-se-srs-ieee-structure",
    domain: "Software Engineering",
    topic: "SRS Engineering",
    subtopic: "SRS Assumptions and Dependencies",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "In IEEE 830 / 29148 SRS Section 2, why must 'Assumptions and Dependencies' explicitly state external factors such as 'National ID KYC API remains online with < 500ms latency'?",
      ar: "في القسم الثاني من وثيقة SRS القياسية (IEEE 830/29148)، لماذا يجب التصريح بالافتراضات والاعتماديات مثل 'بقاء واجهة التحقق الوطنية متاحة بزمن < 500ms'؟"
    },
    correct: {
      en: "Signals scope, cost, and SLA risks requiring renegotiation if third-party factors fail",
      ar: "توثق مخاطر النطاق والتكلفة واتفاقيات SLA التي تستلزم إعادة التفاوض إن تعثرت الجهات الخارجية"
    },
    distractors: [
      {
        en: "Forces the internal engineering team to assume full legal uptime liability for third-party government APIs",
        ar: "تلزم الفريق الهندسي الداخلي بتحمل المسؤولية القانونية الكاملة عن توفر واجهات الجهات الحكومية الخارجية"
      },
      {
        en: "Permits skipping integration error handling and retry circuits whenever external providers promise high SLAs",
        ar: "تسمح بتجاوز معالجة أخطاء التكامل وآليات إعادة المحاولة متى وعد المزود الخارجي بمستوى خدمة مرتفع"
      },
      {
        en: "Documents internal class method signatures and unit test mock configurations inside the business overview",
        ar: "توثق توقيعات دوال الفئات الداخلية وإعدادات بدائل الاختبار ضمن الملخص العام للأعمال"
      }
    ],
    explanation: {
      en: "If an explicit dependency shifts (e.g., an external partner deprecates an endpoint or charges per lookup), documented Assumptions protect the project baseline and trigger formal scope/schedule change control.",
      ar: "توثيق الافتراضات والاعتماديات يحمي خط الأساس للمشروع؛ فإذا تغيرت أو تعطلت جهة خارجية وُجد مستند صريح لإعادة تقييم الكلفة والجدول."
    }
  },
  {
    id: "V2-D10D-026",
    unitId: "unit-se-srs",
    sessionId: "sess-se-srs-ieee-structure",
    domain: "Software Engineering",
    topic: "SRS Engineering",
    subtopic: "SRS Internal Consistency",
    difficulty: "easy",
    type: "debugging",
    slotIndex: 1,
    question: {
      en: "During an SRS audit, Section 3.2 states: 'Accounts lock for 15 minutes after 5 failed passwords.' Section 3.8 states: 'Security alerts trigger on the 10th consecutive failed login.' Which IEEE SRS quality fails?",
      ar: "أثناء تدقيق وثيقة SRS، ينص القسم 3.2 على قفل الحساب 15 دقيقة بعد 5 محاولات خاطئة، وينص القسم 3.8 على إطلاق تنبيه عند المحاولة العاشرة المتتالية. أي سمة جودة فشلت؟"
    },
    correct: {
      en: "Internal Consistency (two requirements contradict each other operationally)",
      ar: "الاتساق الداخلي (تناقض متطلبين تشغيليا داخل الوثيقة)"
    },
    distractors: [
      {
        en: "External Interface Completeness (missing physical RS-232 serial port voltage pinout tables)",
        ar: "اكتمال الواجهات الخارجية (نقص جداول الجهد الكهربائي لمنافذ الاتصال التسلسلية RS-232)"
      },
      {
        en: "Ranked Importance Ordering (failing to label nice-to-have UI dark modes as RFC MAY)",
        ar: "ترتيب الأولوية والأهمية (إغفال وسم الميزات التجميلية مثل الوضع الليلي بلفظ MAY)"
      },
      {
        en: "Implementation Modifiability (failing to mandate specific bcrypt work factor constants)",
        ar: "قابلية التعديل التنفيذية (عدم تحديد ثابت معامل التجزئة الدقيق لخوارزمية bcrypt)"
      }
    ],
    explanation: {
      en: "If accounts lock after 5 attempts, reaching 10 consecutive failed login attempts within one lockout cycle is impossible unless locked attempts still increment alerts - leaving engineers guessing which rule governs.",
      ar: "إذا قُفل الحساب عند المحاولة الخامسة فلا يمكن الوصول إلى 10 محاولات متتالية إلا بسلوك خاص غير محدد؛ وهذا تعارض صريح يخل بشرط الاتساق الداخلي."
    }
  },

  // 14. sess-se-srs-traceability-criteria (need 2)
  {
    id: "V2-D10D-027",
    unitId: "unit-se-srs",
    sessionId: "sess-se-srs-traceability-criteria",
    domain: "Software Engineering",
    topic: "RTM & Acceptance Criteria",
    subtopic: "Forward vs Backward Traceability",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "In a Requirements Traceability Matrix (RTM), how do Forward Traceability and Backward Traceability protect delivery differently?",
      ar: "في مصفوفة تتبع المتطلبات (RTM)، كيف يحمي التتبع الأمامي والتتبع الخلفي مسار التسليم بطريقتين مختلفتين؟"
    },
    correct: {
      en: "Forward checks every requirement gets built and tested; Backward spots orphan code/gold plating",
      ar: "الأمامي يضمن تنفيذ واختبار كل متطلب، والخلفي يكشف الشيفرة اليتيمة والميزات غير المطلوبة"
    },
    distractors: [
      {
        en: "Forward deploys compiled code straight from Staging to Production while Backward executes database rollbacks",
        ar: "الأمامي ينشر الشيفرة من البيئة التجريبية للإنتاج بينما ينفذ التتبع الخلفي التراجع في قاعدة البيانات"
      },
      {
        en: "Forward generates Git commit hashes chronologically while Backward runs git bisect on regressions",
        ar: "الأمامي يولد معرّفات Git زمنيا بينما يشغّل التتبع الخلفي أمر git bisect للبحث عن الأعطال"
      },
      {
        en: "Forward computes PERT optimistic durations while Backward reconciles Sprint Velocity across scrum teams",
        ar: "الأمامي يحسب مدد PERT المتفائلة بينما يوازن التتبع الخلفي سرعة الإنجاز بين فرق Scrum"
      }
    ],
    explanation: {
      en: "Forward traceability (`Req -> Design -> Code -> Test`) guarantees zero agreed requirements are accidentally dropped. Backward traceability (`Test/Code -> Req -> Business Need`) exposes unrequested Gold Plating and obsolete tests.",
      ar: "التتبع الأمامي يتأكد من تغطية كل متطلب بالتصميم والاختبار، أما الخلفي فيربط الشيفرة والاختبارات بأصل المتطلبات لفضح الإضافات غير المعتمدة أو الشيفرة الميتة."
    }
  },
  {
    id: "V2-D10D-028",
    unitId: "unit-se-srs",
    sessionId: "sess-se-srs-traceability-criteria",
    domain: "Software Engineering",
    topic: "RTM & Acceptance Criteria",
    subtopic: "Passive Voice & Unbounded Timing",
    difficulty: "easy",
    type: "debugging",
    slotIndex: 3,
    question: {
      en: "Spot the defect in acceptance criterion `AC-19`: 'When an order payment fails, a retry notification shall be sent promptly.' Why does this fail QA verification?",
      ar: "اكتشف الخلل في معيار القبول `AC-19`: 'عند فشل دفع الطلب، يُرسل إشعار إعادة المحاولة فورا'. لماذا يفشل هذا المعيار في التحقق؟"
    },
    correct: {
      en: "Passive voice hides actor/channel and 'promptly' lacks a measurable time threshold",
      ar: "صيغة المبني للمجهول تخفي الفاعل وقناة الإرسال، ولفظ 'فورا' يفتقر لحد زمني قابل للقياس"
    },
    distractors: [
      {
        en: "RFC 2119 strictly bans the modal verb 'shall' inside any automated software verification document",
        ar: "يحظر معيار RFC 2119 استخدام الفعل الإلزامي 'shall' داخل أي وثيقة تحقق برمجية آلية"
      },
      {
        en: "Order payment retry notifications belong exclusively inside infrastructure Terraform scripts rather than SRS criteria",
        ar: "تنتمي إشعارات إعادة محاولة الدفع حصرا إلى ملفات Terraform للبنية التحتية لا إلى معايير القبول"
      },
      {
        en: "Requirements must dictate the exact SMTP email vendor hostname before any retry criterion becomes valid",
        ar: "يجب أن تحدد المتطلبات اسم خادم البريد SMTP الدقيق قبل أن يصبح معيار إعادة المحاولة صالحا"
      }
    ],
    explanation: {
      en: "QA cannot pass/fail 'promptly' or verify whether the notification is an email, push alert, or UI toast. A clean criterion specifies actor/channel and timing: e.g., 'Billing Service enqueues an email and in-app banner within 30 seconds.'",
      ar: "الصياغة المبنية للمجهول تغفل من يرسل الإشعار وعبر أي قناة (بريد أم تنبيه فوري)، وكلمة 'فورا' غامضة لا تصلح لاختبار آلي دقيق."
    }
  },

  // 15. sess-se-uml-class-component (need 2)
  {
    id: "V2-D10D-029",
    unitId: "unit-se-uml-modeling",
    sessionId: "sess-se-uml-class-component",
    domain: "Software Engineering",
    topic: "UML Structural Modeling",
    subtopic: "UML Association Class",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "In a UML Class Diagram linking `Student (*)` to `Course (*)`, where should pairing-specific attributes like `enrolledDate` and `finalGrade` be modeled?",
      ar: "في مخطط الفئات UML الذي يربط `Student (*)` مع `Course (*)`، أين يجب نمذجة السمات الخاصة بالاقتران نفسه مثل `enrolledDate` و`finalGrade`؟"
    },
    correct: {
      en: "In an Association Class (e.g., Enrollment) attached by a dashed line to the link",
      ar: "في فئة ارتباط (Association Class) مثل Enrollment متصلة بخط متقطع مع خط العلاقة"
    },
    distractors: [
      {
        en: "Inside the Student class as comma-separated string arrays encoding every historical course score",
        ar: "داخل فئة Student كمصفوفات نصية مفصولة بفواصل تحوي جميع درجات المقررات التاريخية"
      },
      {
        en: "Using a Filled Black Diamond Composition arrow pointing directly from Course to itself recursively",
        ar: "باستخدام سهم التركيب ذي المعين الأسود المصمت مشيرا من فئة Course إلى نفسها عوديا"
      },
      {
        en: "Inside a UML Component Diagram Ball-and-Socket lollipop connector rather than a Class Diagram",
        ar: "داخل موصل الكرة والمقبس في مخطط المكونات Component Diagram بدلا من مخطط الفئات"
      }
    ],
    explanation: {
      en: "`finalGrade` belongs to a specific `(Student, Course)` enrollment, not to a Student globally or a Course globally. A UML Association Class models that link as a first-class entity (translating to a junction table in SQL).",
      ar: "الدرجة وتاريخ التسجيل يخصان اقتران طالب بمقرر محدد لا أحدهما منفردا؛ لذا تمثلهما فئة ارتباط Enrollment تترجم لاحقا إلى جدول وسيط."
    }
  },
  {
    id: "V2-D10D-030",
    unitId: "unit-se-uml-modeling",
    sessionId: "sess-se-uml-class-component",
    domain: "Software Engineering",
    topic: "UML Structural Modeling",
    subtopic: "Association Navigability",
    difficulty: "easy",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "In a UML Class Diagram, what design decision does a solid line with a single open arrowhead (`Order ---> Currency`) convey compared to an unadorned plain solid line?",
      ar: "في مخطط الفئات UML، ما القرار التصميمي الذي يوضحه الخط المتصل ذو رأس السهم المفتوح المفرد (`Order ---> Currency`) مقارنة بخط متصل بلا أسهم؟"
    },
    correct: {
      en: "Unidirectional navigability: Order holds a reference to Currency, not vice versa",
      ar: "إمكانية التنقل أحادية الاتجاه: فئة Order تحمل مرجعا نحو Currency دون العكس"
    },
    distractors: [
      {
        en: "Inheritance generalization where Order subclasses Currency and overrides every monetary conversion method",
        ar: "وراثة تعميمية ترث فيها فئة Order من فئة Currency وتعيد تعريف جميع دوال التحويل المالي"
      },
      {
        en: "Compile-time interface realization proving Currency implements an abstract Order serialization contract",
        ar: "تحقق واجهة وقت الترجمة يثبت أن Currency تنفذ عقد تسلسل مجرد خاص بفئة Order"
      },
      {
        en: "Strict cascade-delete composition guaranteeing that deleting one Order wipes the shared Currency lookup row",
        ar: "علاقة تركيب حذف متسلسل تضمن أن حذف طلب واحد يمسح سجل العملة المشترك كليا"
      }
    ],
    explanation: {
      en: "An open arrowhead on an Association indicates navigability (field/pointer ownership). Keeping associations unidirectional reduces circular runtime dependencies between domain classes.",
      ar: "السهم المفتوح على خط الارتباط يحدد اتجاه الاحتفاظ بالمرجع؛ تقليل الروابط ثنائية الاتجاه يمنع الاعتماديات الدائرية بين الفئات."
    }
  },

  // 16. sess-se-uml-usecase-activity (need 2)
  {
    id: "V2-D10D-031",
    unitId: "unit-se-uml-modeling",
    sessionId: "sess-se-uml-usecase-activity",
    domain: "Software Engineering",
    topic: "UML Behavioral Modeling",
    subtopic: "Primary vs Secondary Actors",
    difficulty: "easy",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "In a UML Use Case Diagram, how do Primary Actors (placed on the left) differ functionally from Secondary / Supporting Actors (placed on the right)?",
      ar: "في مخطط حالات الاستخدام UML، كيف يختلف الممثلون الأساسيون (في جانب البداية) وظيفيا عن الممثلين الثانويين المساندين (في الجانب المقابل)؟"
    },
    correct: {
      en: "Primary actors trigger use cases for a goal; Secondary actors respond to fulfill them",
      ar: "الأساسي يبدأ حالة الاستخدام لتحقيق هدف، بينما يستجيب الثانوي لمساعدة النظام في الإتمام"
    },
    distractors: [
      {
        en: "Primary actors always represent human administrators while Secondary actors can only represent scheduled CRON jobs",
        ar: "يمثل الأساسيون دائما مدراء بشريين بينما لا يمثل الثانويون سوى مهام مجدولة زمنيا CRON"
      },
      {
        en: "Primary actors execute inside the system boundary rectangle whereas Secondary actors sit outside the boundary",
        ar: "يعمل الممثلون الأساسيون داخل مستطيل حدود النظام بينما يوضع الثانويون خارجه"
      },
      {
        en: "Primary actors connect exclusively via dashed <<extend>> arrows instead of plain association lines",
        ar: "يتصل الأساسيون حصرا عبر أسهم <<extend>> المتقطعة بدلا من خطوط الارتباط العادية"
      }
    ],
    explanation: {
      en: "Both primary and secondary actors sit OUTSIDE the system boundary. A Customer initiates `Place Order` (Primary), whereas `Stripe Gateway` or `Email SMTP Service` acts reactively when called by the system (Secondary).",
      ar: "كلا النوعين خارج حدود النظام: الأساسي يطلق الحالة لتحقيق غاية (مثل العميل)، والثانوي جهة خارجية يستدعيها النظام لإتمام التنفيذ (مثل بوابة الدفع)."
    }
  },
  {
    id: "V2-D10D-032",
    unitId: "unit-se-uml-modeling",
    sessionId: "sess-se-uml-usecase-activity",
    domain: "Software Engineering",
    topic: "UML Behavioral Modeling",
    subtopic: "Activity Final vs Flow Final",
    difficulty: "hard",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "In a UML Activity Diagram containing two parallel Fork branches, what happens if Branch A hits an Activity Final Node (bullseye) instead of a Flow Final Node (circle with X)?",
      ar: "في مخطط أنشطة UML يضم فرعين متوازيين بعد Fork، ماذا يحدث إذا وصل الفرع A إلى عقدة نهاية النشاط (الدائرة المزدوجة) بدل عقدة نهاية المسار (دائرة بداخلها X)؟"
    },
    correct: {
      en: "Activity Final terminates the entire workflow and aborts Branch B immediately",
      ar: "عقدة نهاية النشاط تُنهي المخطط بأكمله وتُجهض الفرع الموازي B فورا"
    },
    distractors: [
      {
        en: "Activity Final pauses Branch A indefinitely until every remaining branch finishes and merges into a Join bar",
        ar: "تُوقف عقدة نهاية النشاط الفرع A مؤقتا حتى تنتهي بقية الفروع وتجتمع عند حاجز Join"
      },
      {
        en: "Flow Final aborts the global process across all swimlanes while Activity Final closes just one single token",
        ar: "تُنهي عقدة نهاية المسار العملية كلها عبر كل الممرات بينما تغلق نهاية النشاط فرعا واحدا فقط"
      },
      {
        en: "Activity Final restarts Branch A from the Initial Node automatically whenever parallel tokens remain active",
        ar: "تعيد عقدة نهاية النشاط تشغيل الفرع A من البداية تلقائيا متى بقيت مسارات موازية نشطة"
      }
    ],
    explanation: {
      en: "In UML semantics, a Flow Final (`X` in circle) consumes only the arriving token while sibling parallel threads continue. An Activity Final (solid dot inside ring) destroys all active tokens and exits the whole Activity.",
      ar: "نهاية المسار (X) تُنهي الفرع الحالي فقط وتترك الأنشطة الموازية تكمل عملها، أما نهاية النشاط فتوقف النشاط كاملا وتلغي كل المسارات الجارية."
    }
  },

  // 17. sess-se-uml-sequence-state (need 2)
  {
    id: "V2-D10D-033",
    unitId: "unit-se-uml-modeling",
    sessionId: "sess-se-uml-sequence-state",
    domain: "Software Engineering",
    topic: "UML Interactions & States",
    subtopic: "Lifeline Creation & Destruction",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "In a UML Sequence Diagram, how do you depict an object created dynamically mid-flow and explicitly destroyed before the interaction finishes?",
      ar: "في مخطط التسلسل UML، كيف تمثل كائنا يُنشأ ديناميكيا في منتصف التفاعل ثم يُتلف صراحة قبل نهاية السيناريو؟"
    },
    correct: {
      en: "Point <<create>> to a lowered lifeline box and end its dashed lifeline with a bold X",
      ar: "توجيه سهم <<create>> إلى صندوق كائن منخفض الموضع وإنهاء خط حياته المتقطع بعلامة X"
    },
    distractors: [
      {
        en: "Place every object box aligned at y=0 top header and erase arrows leaving its activation bar afterward",
        ar: "وضع جميع صناديق الكائنات بمحاذاة الأعلى y=0 ومسح الأسهم الخارجة من شريط التنشيط لاحقا"
      },
      {
        en: "Wrap the object's entire column inside a grey opt combined fragment labeled destructor",
        ar: "إحاطة عمود الكائن بالكامل بإطار opt رمادي يحمل التسمية destructor"
      },
      {
        en: "Draw a filled black composition diamond directly on the bottom horizontal axis of the diagram",
        ar: "رسم معين تركيب أسود مصمت مباشرة على المحور الأفقي السفلي للمخطط"
      }
    ],
    explanation: {
      en: "Because vertical position represents time flowing downward, placing the lifeline head lower shows instantiation at that moment (via `<<create>>`), and a bold `X` terminates its lifeline upon destruction.",
      ar: "لأن المحور الرأسي يمثل الزمن نازلا للأسفل، يوضع رأس الكائن عند لحظة إنشائه بوسم <<create>>، وتُختم نهايته بعلامة X عند الإتلاف."
    }
  },
  {
    id: "V2-D10D-034",
    unitId: "unit-se-uml-modeling",
    sessionId: "sess-se-uml-sequence-state",
    domain: "Software Engineering",
    topic: "UML Interactions & States",
    subtopic: "Composite States in Statecharts",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "In a UML State Machine for `VideoStream` (`Playing`, `Buffering`, `QualityAdjusting`), why group all three inside an `ActiveSession` Composite State with one outgoing `cancel` transition?",
      ar: "في آلة حالات UML لكائن `VideoStream` (الذي يحوي `Playing` و`Buffering` و`QualityAdjusting`)، لماذا نجمعها داخل حالة مركبة `ActiveSession` بانتقال خروج `cancel` واحد؟"
    },
    correct: {
      en: "Eliminates duplicating identical cancel transitions out of every individual substate",
      ar: "يمنع تكرار أسهم انتقال الإلغاء المتطابقة من كل حالة فرعية على حدة"
    },
    distractors: [
      {
        en: "Composite states allow an object to simultaneously occupy every internal substate without guard conditions",
        ar: "تسمح الحالات المركبة للكائن باحتلال جميع الحالات الفرعية في آن واحد دون أي شروط حراسة"
      },
      {
        en: "Grouping substates disables entry/ and exit/ actions so state transitions execute with zero overhead",
        ar: "يعطل تجميع الحالات الفرعية إجراءات الدخول والخروج لتنفيذ الانتقالات دون أي كلفة تشغيلية"
      },
      {
        en: "UML State Machines require composite superstates whenever transitions carry asynchronous guard expressions",
        ar: "تشترط آلات الحالات في UML استخدام حالات فائقة مركبة كلما حملت الانتقالات تعبيرات حراسة"
      }
    ],
    explanation: {
      en: "Hierarchical Composite States solve 'state/transition explosion': any transition attached to the outer superstate border applies uniformly regardless of which substate is currently active.",
      ar: "الحالات المركبة الهرمية تحل مشكلة انفجار الانتقالات؛ فالانتقال الخارج من حدود الحالة الأم ينطبق على أي حالة فرعية نشطة داخلها."
    }
  },
];

export const SESSION_DEPTH10_PART4_BUNDLE = buildScopedQuestions(SPECS);
