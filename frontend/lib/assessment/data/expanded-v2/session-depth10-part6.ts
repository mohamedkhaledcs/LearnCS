import { buildScopedQuestions, ScopedQuestionSpec } from "./helpers";

const SPECS: ScopedQuestionSpec[] = [
  // 85. sess-net-framing-crc-mac (need 2)
  {
    id: "V2-D10F-001",
    unitId: "unit-net-datalink-switching",
    sessionId: "sess-net-framing-crc-mac",
    domain: "Networking",
    topic: "Data Link Layer",
    subtopic: "Byte Stuffing Escape",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "In Data Link byte-oriented framing where `FLAG = 0x7E` marks frame boundaries, what happens if payload bytes accidentally contain `0x7E` without **Byte Stuffing (`ESC 0x7D`)**?",
      ar: "في تأطير البايتات حيث يرمز `0x7E` لبداية ونهاية الإطار، ماذا يحدث لو احتوت البيانات نفسه على `0x7E` دون حشو هروب (`Byte Stuffing`)؟"
    },
    correct: {
      en: "Receiver ends the frame early splitting payload data in two",
      ar: "يظن المستقبل أن الإطار انتهى مبكراً فيشطر البيانات شطرين"
    },
    distractors: [
      {
        en: "Ethernet CRC-32 automatically shifts bit positions converting 0x7E cleanly into 0x00",
        ar: "يُزيح تدقيق CRC-32 مواضع البتات محوّلاً قيمة 0x7E تلقائياً إلى 0x00"
      },
      {
        en: "Switches double frame MTU limits dynamically rewriting physical Manchester clocks",
        ar: "تضاعف المبدلات سقف MTU ديناميكياً مع إعادة ضبط توقيت الإشارة الفيزيائية"
      },
      {
        en: "IPv4 headers compress raw binary payloads directly bypassing MAC destination framing",
        ar: "تضغط ترويسات IPv4 البيانات الخام مباشرة متجاوزةً تأطير عناوين MAC"
      }
    ],
    explanation: {
      en: "Inserting escape byte `0x7D` before any literal `0x7E` or `0x7D` keeps payload bytes cleanly distinguishable from delimiters.",
      ar: "سبق أي محرف تحكم بمحرف هروب خاص `ESC` يحفظ سلامة حدود الإطار حتى مع وجود بايتات عشوائية."
    }
  },
  {
    id: "V2-D10F-002",
    unitId: "unit-net-datalink-switching",
    sessionId: "sess-net-framing-crc-mac",
    domain: "Networking",
    topic: "Data Link Layer",
    subtopic: "Broadcast MAC FF:FF:FF:FF:FF:FF",
    difficulty: "easy",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "What special IEEE 802 MAC destination address tells a Layer-2 switch to deliver an ARP Request frame to EVERY host inside the local broadcast domain?",
      ar: "أي عنوان وجهة MAC خاص يوجّه مبدل الطبقة الثانية لتمرير إطار ARP Request لجميع الأجهزة في النطاق المحلي؟"
    },
    correct: {
      en: "Broadcast MAC `FF:FF:FF:FF:FF:FF`",
      ar: "عنوان البث الشامل `FF:FF:FF:FF:FF:FF`"
    },
    distractors: [
      {
        en: "All-zero link address `00:00:00:00:00:00` reserved exclusively for VLAN trunks",
        ar: "عنوان الأصفار الكلي المحجوز حصراً لوصلات خطوط VLAN Trunk"
      },
      {
        en: "Router loopback identifier `127.0.0.1` mapped statically across Ethernet ports",
        ar: "معرّف الاسترجاع المحلي `127.0.0.1` المربوط ساكناً عبر منافذ Ethernet"
      },
      {
        en: "IPv6 multicast gateway `::1` forwarding LAN frames cleanly across global ISPs",
        ar: "بوابة البث المتعدد `::1` الممررة لإطارات الشبكة المحلية عبر الإنترنت"
      }
    ],
    explanation: {
      en: "All-ones 48-bit MAC `FF:FF:FF:FF:FF:FF` instructs every Layer-2 switch to flood out all ports in that VLAN/subnet.",
      ar: "العنوان السداسي عشري الممتلئ بـ F يعامل كإذاعة شاملة داخل مجال البث المحلي (VLAN)."
    }
  },

  // 86. sess-net-ethernet-switching (need 2)
  {
    id: "V2-D10F-003",
    unitId: "unit-net-datalink-switching",
    sessionId: "sess-net-ethernet-switching",
    domain: "Networking",
    topic: "Ethernet & Switching",
    subtopic: "Hub Half-Duplex Collision Domain",
    difficulty: "easy",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Why does plugging 16 PCs into an ancient Layer-1 **Ethernet Hub** crush total throughput compared to a modern Layer-2 **Ethernet Switch**?",
      ar: "لماذا يؤدي ربط 16 جهازاً بموزع قديم **Hub** إلى تدمير الإنتاجية مقارنةً بمبدل حديث **Ethernet Switch**؟"
    },
    correct: {
      en: "Hub shares ONE collision domain blindly flooding signals to all ports",
      ar: "يشترك الجميع في مجال تصادم واحد لأن الـ Hub يكرر الإشارة لجميع المنافذ عمياً"
    },
    distractors: [
      {
        en: "Ethernet Hubs decrypt TLS browser frames adding ten milliseconds per TCP ACK hop",
        ar: "تفك الموزعات تشفير إطارات TLS مما يضيف عشر ملي ثوانٍ لكل تأكيد TCP"
      },
      {
        en: "Layer-2 switches assign unique public IPv4 blocks dynamically eliminating subnet masks",
        ar: "تعطي مبدلات الطبقة الثانية عناوين IPv4 عامة تلقائياً وتلغي أقنعة الشبكة"
      },
      {
        en: "Modern switches throttle every gigabit fiber line strictly to 10 Mbps half-duplex mode",
        ar: "تخنق المبدلات الحديثة كافة خطوط الجيجابت إلى وضع نصف مزدوج بسرعة 10 ميجابت"
      }
    ],
    explanation: {
      en: "Switches isolate each port as its own full-duplex collision domain using MAC-table unicast forwarding.",
      ar: "المبدل يفصل كل منفذ في مجال تصادم مستقل مزدوج الاتجاه ويوصل الإطار لصاحبه فقط عبر جدول MAC."
    }
  },
  {
    id: "V2-D10F-004",
    unitId: "unit-net-datalink-switching",
    sessionId: "sess-net-ethernet-switching",
    domain: "Networking",
    topic: "Ethernet & Switching",
    subtopic: "Unknown Unicast Flooding",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 3,
    question: {
      en: "A Layer-2 Switch receives a frame from `MAC_A` on Port 2 addressed to `MAC_Z`, which is NOT yet in the switch's MAC Table. What two steps does the Switch execute?",
      ar: "تلقى مبدل الطبقة الثانية إطاراً من `MAC_A` عبر المنفذ 2 وموجهاً إلى `MAC_Z` غير المسجل بعد في الجدول. ما خطوتاه التاليتان؟"
    },
    correct: {
      en: "Learns `MAC_A -> Port 2`, then floods frame out all OTHER ports",
      ar: "يتعلم `MAC_A -> Port 2` ثم يغمر الإطار عبر كافة المنافذ الأخرى ما عدا 2"
    },
    distractors: [
      {
        en: "Drops the frame silently returning an ICMP Destination Unreachable packet to source A",
        ar: "يسقط الإطار صامتاً ويرد برسالة ICMP وجهة غير متاحة نحو الجهاز A"
      },
      {
        en: "Sends a recursive BGP table query up to ISP core routers to resolve `MAC_Z`",
        ar: "يرسل استعلام BGP تكرارياً إلى موجهات المزود للبحث عن عنوان `MAC_Z`"
      },
      {
        en: "Echoes the frame straight back out Port 2 forcing `MAC_A` to retry via CSMA/CD",
        ar: "يعيد الإطار مباشرةً على المنفذ 2 نفسه لإجبار A على إعادة المحاولة"
      }
    ],
    explanation: {
      en: "Transparent learning records the source MAC-to-port mapping immediately, and unknown destinations are flooded except on ingress Port 2.",
      ar: "يتعلم المبدل مصدر الإطار دوماً؛ وعند جهل الوجهة يبثه لباقي المنافذ في النطاق نفسه."
    }
  },

  // 87. sess-net-arp-vlans (need 2)
  {
    id: "V2-D10F-005",
    unitId: "unit-net-datalink-switching",
    sessionId: "sess-net-arp-vlans",
    domain: "Networking",
    topic: "ARP & VLANs",
    subtopic: "ARP Cache Expiration TTL",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Why do OS kernels attach a short aging TTL (e.g., 60s-20min) to entries inside the local **ARP Cache** rather than storing `IP -> MAC` permanently?",
      ar: "لماذا يضع النظام مهلة انتهاء قصيرة (TTL) لمدخلات جدول **ARP Cache** بدلاً من تثبيت ربط `IP -> MAC` للأبد؟"
    },
    correct: {
      en: "Allows failover NICs or swapped hosts inheriting an IP to update cleanly",
      ar: "للسماح بتحديث الربط عند تبديل بطاقة شبكة أو نقل عنوان IP لخادم احتياطي"
    },
    distractors: [
      {
        en: "IPv4 addresses rotate randomly every thirty seconds across local Wi-Fi home subnets",
        ar: "تتغير عناوين IPv4 عشوائياً كل ثلاثين ثانية داخل الشبكات المنزلية اللاسلكية"
      },
      {
        en: "MAC hardware addresses overflow 128-bit memory arrays unless flushed periodically",
        ar: "تتجاوز عناوين MAC سعة مصفوفات 128 بت ما لم تُفرَّغ بشكل دوري"
      },
      {
        en: "Ethernet frames omit source MAC addresses once local TCP sockets reach established state",
        ar: "تحذف إطارات الشبكة عنوان المصدر MAC متى دخل مقبس TCP حالة الاتصال"
      }
    ],
    explanation: {
      en: "If a server hardware NIC dies or a cluster VIP fails over (`Keepalived` / VRRP), stale permanent ARP entries would blackhole LAN traffic forever.",
      ar: "عند انتقال IP احتياطي لجهاز جديد أو تغيير كرت الشبكة، انتهاء مهلة الكاش يمنع انقطاع الاتصال الدائم."
    }
  },
  {
    id: "V2-D10F-006",
    unitId: "unit-net-datalink-switching",
    sessionId: "sess-net-arp-vlans",
    domain: "Networking",
    topic: "ARP & VLANs",
    subtopic: "802.1Q Trunk Tagging",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "When carrying BOTH VLAN 10 and VLAN 20 frames across a single cable connecting Switch A to Switch B (**Trunk Link**), how does Switch B tell which VLAN a frame belongs to?",
      ar: "عند تمرير حركتي VLAN 10 و VLAN 20 عبر كابل واحد (Trunk Link) بين مبدلين، كيف يميز المبدل المستقبِل تبعية كل إطار؟"
    },
    correct: {
      en: "IEEE 802.1Q inserts a 4-byte VLAN ID tag into the Ethernet header",
      ar: "يُدرج بروتوكول IEEE 802.1Q وسماً من 4 بايت يحمل رقم VLAN في ترويسة الإطار"
    },
    distractors: [
      {
        en: "Switch A appends separate destination IPv6 VLAN routes onto every UDP socket packet",
        ar: "يلحق المبدل الأول مسارات IPv6 مستقلة لكل حزمة UDP قبل الإرسال"
      },
      {
        en: "Ethernet cables route odd-numbered VLAN packets strictly on copper green wire pairs",
        ar: "تمرر الكابلات الإطارات الفردية حصراً على أزواج الأسلاك النحاسية الخضراء"
      },
      {
        en: "Switch B queries DNS PTR records per arriving MAC frame to determine VLAN ID",
        ar: "يستعلم المبدل الثاني سجلات DNS PTR لكل إطار وارد لتحديد الشبكة الافتراضية"
      }
    ],
    explanation: {
      en: "802.1Q tagging adds the 12-bit VID (`0..4095`) on trunk links and strips it before delivering to access end-hosts.",
      ar: "يضيف وسم 802.1Q معرف VLAN على الوصلات المشتركة بين المبدلات ويُنزع عند إرسال الإطار للأجهزة الطرفية."
    }
  },

  // 88. sess-net-ipv4-cidr (need 2)
  {
    id: "V2-D10F-007",
    unitId: "unit-net-ip-routing",
    sessionId: "sess-net-ipv4-cidr",
    domain: "Networking",
    topic: "IP Subnetting",
    subtopic: "CIDR Prefix Aggregation",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Two contiguous `/25` networks (`192.168.4.0/25` and `192.168.4.128/25`) belong to one branch. What single supernet CIDR route cleanly summarizes BOTH?",
      ar: "شبكتان متجاورتان من `/25` هما `192.168.4.0/25` و `192.168.4.128/25`. ما عنوان CIDR الواحد الذي يلخصهما معاً؟"
    },
    correct: {
      en: "`192.168.4.0/24`",
      ar: "`192.168.4.0/24`"
    },
    distractors: [
      {
        en: "`192.168.4.0/26` halving prefix length to cover both contiguous subnets cleanly",
        ar: "`192.168.4.0/26` بتوسيع البادئة لتغطية الشبكتين المتجاورتين بانتظام"
      },
      {
        en: "`192.168.0.0/16` aggregating strictly every adjacent `/25` block across classful tiers",
        ar: "`192.168.0.0/16` التي تدمج تلقائياً كل كتل `/25` المتجاورة في الفئة B"
      },
      {
        en: "`192.168.4.128/24` anchored around the upper broadcast half's starting octet",
        ar: "`192.168.4.128/24` المرتكز حول بداية النصف الأعلى للشبكة الفرعية"
      }
    ],
    explanation: {
      en: "`/25` splits a `/24` in half (`0..127` and `128..255`), so relaxing 1 prefix bit combines them seamlessly into `192.168.4.0/24`.",
      ar: "دمج شبكتين متجاورتين `/25` يرفع البادئة خطوة واحدة لتصبح `/24` جامعة لكامل المجال `0..255`."
    }
  },
  {
    id: "V2-D10F-008",
    unitId: "unit-net-ip-routing",
    sessionId: "sess-net-ipv4-cidr",
    domain: "Networking",
    topic: "IP Subnetting",
    subtopic: "Same Subnet Host Check",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 3,
    question: {
      en: "Host A is `10.20.5.30/26` (netmask `255.255.255.192`). Can Host A reach `10.20.5.70` directly on L2 Ethernet without passing through the Default Gateway?",
      ar: "الجهاز A عنوانه `10.20.5.30/26` (قناع `255.255.255.192`). هل يصل إلى `10.20.5.70` مباشرة عبر الطبقة الثانية دون المرور بالـ Default Gateway؟"
    },
    correct: {
      en: "No - 30 sits in `0..63`, while 70 sits in `64..127`",
      ar: "لا؛ لأن 30 يقع في نطاق `0..63` بينما 70 في نطاق `64..127`"
    },
    distractors: [
      {
        en: "Yes because the first three IPv4 octets `10.20.5` match identically on both local hosts",
        ar: "نعم، لأن الأجزاء الثلاثة الأولى `10.20.5` متطابقة تماماً في عنواني الجهازين"
      },
      {
        en: "Yes whenever ARP broadcast queries bypass subnet mask prefix checks automatically",
        ar: "نعم، متى تجاوزت طلبات بث ARP فحوص بادئة قناع الشبكة الفرعية"
      },
      {
        en: "No because Private Class A IPv4 `10.x.x.x` networks forbid local subnet traffic",
        ar: "لا، لأن الشبكات الخاصة من الفئة A تمنع التواصل المباشر داخل الشبكة الفرعية"
      }
    ],
    explanation: {
      en: "`/26` blocks jump in multiples of 64 (`0..63`, `64..127`); `10.20.5.30` and `.70` lie on distinct subnets so packets go to the gateway MAC.",
      ar: "القناع `/26` يقسم الأوكتت الأخير لكتل من 64، فيفصل 30 عن 70 ويلزم المرور بالموجه."
    }
  },

  // 89. sess-net-nat-ipv6 (need 2)
  {
    id: "V2-D10F-009",
    unitId: "unit-net-ip-routing",
    sessionId: "sess-net-nat-ipv6",
    domain: "Networking",
    topic: "NAT & IPv6",
    subtopic: "IPv6 Fragmentation Host Only",
    difficulty: "hard",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Unlike IPv4 routers that fragment oversized packets mid-path, how does **IPv6** simplify intermediate router forwarding?",
      ar: "بخلاف موجهات IPv4 التي تجزئ الرزم الكبيرة في الطريق، كيف يبسّط **IPv6** عمل الموجهات الوسيطة؟"
    },
    correct: {
      en: "Intermediate routers NEVER fragment; source discovers Path MTU beforehand",
      ar: "لا تجزئ الموجهات أبداً؛ يكتشف المرسل Path MTU ويقطّع مسبقاً عند المصدر"
    },
    distractors: [
      {
        en: "IPv6 enforces a mandatory fixed packet payload size of 64 KB on every router interface",
        ar: "يفرض IPv6 حجماً ثابتاً قدره 64 كيلوبايت لكل رزمة عبر كل واجهات الموجهات"
      },
      {
        en: "Intermediate ISP switches merge small UDP chunks automatically before forwarding",
        ar: "تدمج مبدلات المزود قطع UDP الصغيرة تلقائياً قبل تمريرها نحو الوجهة"
      },
      {
        en: "IPv6 appends secondary NAT translation ports dynamically inside Hop-by-Hop options",
        ar: "يُلحق IPv6 منافذ ترجمة NAT ثانوية ديناميكياً داخل خيارات القفز بالقفز"
      }
    ],
    explanation: {
      en: "No mid-path fragmentation + zero header checksums lets IPv6 routers forward packets purely at hardware line rate; ICMPv6 Packet-Too-Big handles MTU.",
      ar: "حذف التجزئة والمجموع الاختباري من ترويسة الموجه يسرّع تمرير IPv6، ويضبط المرسل الحجم قبل الإرسال."
    }
  },
  {
    id: "V2-D10F-010",
    unitId: "unit-net-ip-routing",
    sessionId: "sess-net-nat-ipv6",
    domain: "Networking",
    topic: "NAT & IPv6",
    subtopic: "Link-Local IPv6 FE80",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "What purpose does the mandatory IPv6 **Link-Local address (`fe80::/10`)** auto-assigned on every NIC serve?",
      ar: "ما الغرض من عنوان **Link-Local (`fe80::/10`)** في IPv6 الذي يُعطى تلقائياً لكل بطاقة شبكة؟"
    },
    correct: {
      en: "Enables neighbor discovery & routing on the local link without global IP",
      ar: "يمكّن اكتشاف الجيران والتوجيه على الوصلة المحلية دون الحاجة لعنوان عالمي"
    },
    distractors: [
      {
        en: "Routes packets globally across ISP Autonomous Systems replacing public BGP tables",
        ar: "يوجه الرزم عالمياً عبر أنظمة مزودي الخدمة مستبدلاً جداول BGP العامة"
      },
      {
        en: "Encodes encrypted NAT64 IPv4 fallback ports automatically inside hardware switch CAM",
        ar: "يشفّر منافذ التحويل لـ IPv4 تلقائياً داخل ذاكرة مبدلات العتاد"
      },
      {
        en: "Replaces localhost loopback `::1` cleanly across isolated internal OS sockets",
        ar: "يستبدل عنوان الاسترجاع المحلي `::1` عبر كافة مقابس نظام التشغيل المعزولة"
      }
    ],
    explanation: {
      en: "Routers never forward `fe80::` beyond the physical link, making it clean for SLAAC router advertisements and NDP before public IPs exist.",
      ar: "لا يعبر `fe80::` أي موجه، فيضمن تواصل الأجهزة على الشبكة المحلية واكتشاف البوابة منذ الإقلاع."
    }
  },

  // 90. sess-net-routing-ospf-bgp (need 2)
  {
    id: "V2-D10F-011",
    unitId: "unit-net-ip-routing",
    sessionId: "sess-net-routing-ospf-bgp",
    domain: "Networking",
    topic: "IP Routing",
    subtopic: "Longest Prefix Match Trace",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 2,
    question: {
      en: "A router has routes: `10.5.0.0/16 -> eth0`, `10.5.8.0/24 -> eth1`, `10.5.8.64/26 -> eth2`, and `0.0.0.0/0 -> eth3`. Out which port does `10.5.8.70` exit?",
      ar: "يملك موجه مسارات: `10.5.0.0/16 -> eth0` و `10.5.8.0/24 -> eth1` و `10.5.8.64/26 -> eth2` و `0.0.0.0/0 -> eth3`. من أي منفذ تخرج `10.5.8.70`؟"
    },
    correct: {
      en: "`eth2` (`10.5.8.64/26` is the longest matching prefix)",
      ar: "`eth2` (لأن `10.5.8.64/26` هي أطول بادئة مطابقة للهدف)"
    },
    distractors: [
      {
        en: "`eth0` because shorter `/16` supernet masks always override finer local subnet entries",
        ar: "`eth0` لأن الأقنعة الأقصر `/16` تتغلب دائماً على مدخلات الشبكات الدقيقة"
      },
      {
        en: "`eth1` since `10.5.8.0/24` ends at a clean zero octet boundary alignment",
        ar: "`eth1` نظراً لانتهاء القناع `/24` عند حد بايت صفري منتظم في التوجيه"
      },
      {
        en: "`eth3` default route whenever multiple table entries match the target packet equally",
        ar: "`eth3` المسار الافتراضي كلما طابقت عدة مدخلات في الجدول الرزمة الهدف"
      }
    ],
    explanation: {
      en: "`10.5.8.70` falls inside `10.5.8.64..127` (`/26`), matching 26 bits vs 24/16/0, so Longest Prefix Match picks `eth2`.",
      ar: "الهدف يطابق عدة مسارات، ويحسم التوجيه دوماً لصالح المسار ذي البادئة الأطول والأكثر تخصيصاً (`/26`)."
    }
  },
  {
    id: "V2-D10F-012",
    unitId: "unit-net-ip-routing",
    sessionId: "sess-net-routing-ospf-bgp",
    domain: "Networking",
    topic: "IP Routing",
    subtopic: "ECMP Equal-Cost Multipath",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "How do datacenter leaf-spine networks avoid reordering TCP packets inside a single HTTP flow when balancing traffic across Equal-Cost Multipath (**ECMP**) links?",
      ar: "كيف تتجنب شبكات مراكز البيانات بعكس ترتيب رزم TCP في اتصال واحد عند توزيع الحمل عبر **ECMP**؟"
    },
    correct: {
      en: "Hash the 5-tuple (`srcIP, dstIP, proto, ports`) picking 1 steady path per flow",
      ar: "تجزئة خماسية التدفق لتوجيه كامل رزم الاتصال الواحد عبر المسار نفسه"
    },
    distractors: [
      {
        en: "Rotate packets one-by-one round-robin across physical cables ignoring TCP sequencing",
        ar: "تدوير الرزم واحدةً تلو الأخرى عبر الكابلات متجاهلاً ترتيب تسلسل TCP"
      },
      {
        en: "Disable TCP sequence checking cleanly on destination datacenter NIC offload drivers",
        ar: "إلغاء فحص تسلسل TCP كلياً على مشغلات بطاقات الشبكة المستقبلة"
      },
      {
        en: "Hold all HTTP streams until BGP withdraws parallel redundant ISP fiber announcements",
        ar: "إيقاف كل التدفقات حتى يسحب بروتوكول BGP مسارات الألياف البديلة المتوازية"
      }
    ],
    explanation: {
      en: "Hashing the 5-tuple keeps every packet of one TCP flow on the same physical path (avoiding spurious duplicate ACKs), while spreading thousands of flows across links.",
      ar: "توزيع التدفقات بالاعتماد على خماسية العنوان والمنافذ يبقي رزم الجلسة الواحدة مرتبة ويوزع الآلاف بعدالة."
    }
  },

  // 91. sess-net-ports-udp (need 2)
  {
    id: "V2-D10F-013",
    unitId: "unit-net-transport-tcp-udp",
    sessionId: "sess-net-ports-udp",
    domain: "Networking",
    topic: "Transport & UDP",
    subtopic: "Ephemeral vs Well-Known Ports",
    difficulty: "easy",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "When your browser connects to `https://api.example.com:443`, what port does your OWN laptop allocate for the client source port?",
      ar: "عند اتصال متصفحك بالخادم على المنفذ `443`، ما المنفذ الذي يختاره جهازك كمنفذ مصدر (`Source Port`)؟"
    },
    correct: {
      en: "An OS-assigned high temporary Ephemeral Port (e.g., 49152-65535)",
      ar: "منفذ مؤقت عابر Ephemeral Port يختاره نظام التشغيل (مثل 52410)"
    },
    distractors: [
      {
        en: "Port 443 strictly matching server port so return TLS packets match socket bounds",
        ar: "المنفذ 443 نفسه مطابقاً للخادم كي تتوافق رزم TLS العائدة مع المقبس"
      },
      {
        en: "Port 80 unconditionally so local NAT routers translate unencrypted header offsets",
        ar: "المنفذ 80 دائماً لتتمكن موجهات NAT المحلية من ترجمة الترويسات بيسر"
      },
      {
        en: "Zero always because client-side TCP sockets omit 16-bit source port bindings",
        ar: "القيمة صفر دائماً لأن مقابس العميل لا تستخدم حقل منفذ المصدر ذي 16 بت"
      }
    ],
    explanation: {
      en: "Multiple browser tabs opening HTTPS to the same IP:443 each get a unique OS-picked ephemeral port (`e.g. 54321`, `54322`) separating their TCP 4-tuples.",
      ar: "تخصيص منفذ عابر فريد لكل اتصال صادر يتيح فتح عشرات التبويبات للموقع نفسه دون تضارب."
    }
  },
  {
    id: "V2-D10F-014",
    unitId: "unit-net-transport-tcp-udp",
    sessionId: "sess-net-ports-udp",
    domain: "Networking",
    topic: "Transport & UDP",
    subtopic: "UDP Amplification Defense",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "Why are open connectionless UDP servers (`DNS`, `NTP`, `Memcached`) uniquely vulnerable to **IP-Spoofing DDoS Amplification** compared to TCP?",
      ar: "لماذا تتعرض خوادم UDP المفتوحة للهجمات التضخيمية بانتحال عنوان IP مقارنةً بخوادم TCP؟"
    },
    correct: {
      en: "Zero 3-way handshake lets spoofed source IP pull giant reply floods to victim",
      ar: "غياب مصافحة التحقق يمكّن المهاجم من انتحال IP الضحية وإغراقها بردود ضخمة"
    },
    distractors: [
      {
        en: "UDP sockets enforce zero IPv4 TTL hop limits looping packets infinitely across ISPs",
        ar: "تفتقر حزم UDP لحدود قفزات TTL فتدور الرزم لا نهائياً عبر الإنترنت"
      },
      {
        en: "TCP connections carry unlimited unverified multicast broadcast bits inside SYN flags",
        ar: "تحمل اتصالات TCP بتات إذاعة جماعية غير موثقة داخل أعلام SYN الأولية"
      },
      {
        en: "UDP checksum fields double outgoing Ethernet frame payloads on every switch port",
        ar: "يضاعف حقل المجموع الاختباري في UDP حجم الإطارات الخارجة عند كل مبدل"
      }
    ],
    explanation: {
      en: "Since TCP checks the victim's SYN-ACK return before replying with large data, whereas UDP replies straight back to an unverified spoofed `src_ip` with 50x-1000x bytes!",
      ar: "TCP يتحقق بعودة `ACK` قبل إرسال البيانات، أما UDP فيرد فوراً لأي IP مزيف بحجم أضعاف الطلب."
    }
  },

  // 92. sess-se-arch-layered-hexagonal (need 2)
  {
    id: "V2-D10F-015",
    unitId: "unit-se-architecture",
    sessionId: "sess-se-arch-layered-hexagonal",
    domain: "Software Engineering",
    topic: "Clean & Hexagonal",
    subtopic: "Inbound vs Outbound Adapters",
    difficulty: "medium",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "In Hexagonal Architecture (Ports & Adapters), how do a REST Controller (`ASP.NET`) and an EF Core Repository map onto **Primary vs Secondary** roles?",
      ar: "في المعمارية السداسية (Ports & Adapters)، كيف يتوزع متحكم REST ومستودع قاعدة البيانات بين الدور الأساسي والثانوي؟"
    },
    correct: {
      en: "REST Controller is a Primary (Driving) Adapter; Repo is Secondary (Driven)",
      ar: "متحكم الويب محوّل قائد (Driving) يدعو النواة؛ والمستودع مقود (Driven) تطلبه النواة"
    },
    distractors: [
      {
        en: "Database repositories call HTTP controller endpoints directly bypassing application use-cases",
        ar: "تستدعي مستودعات البيانات متحكمات HTTP مباشرةً متجاوزةً حالات الاستخدام"
      },
      {
        en: "Both sit inside the central domain model layer owning raw SQL and JSON bindings",
        ar: "يقبع الاثنان داخل طبقة النطاق المركزية لامتلاك روابط SQL و JSON"
      },
      {
        en: "Primary ports wrap SQL database drivers while Secondary adapters render React templates",
        ar: "تغلف المنافذ الأساسية مشغلات قواعد البيانات بينما ترسم المحولات الثانوية القوالب"
      }
    ],
    explanation: {
      en: "Driving/Primary adapters translate incoming user/CLI/HTTP triggers into Application Port calls; Driven/Secondary adapters implement outbound ports the core calls (DB, email, Stripe).",
      ar: "المحوّل الأساسي يقود التطبيق استجابة لنداء خارجي؛ أما الثانوي فيُنفّذ ما يحتاجه التطبيق للتخزين أو الدفع."
    }
  },
  {
    id: "V2-D10F-016",
    unitId: "unit-se-architecture",
    sessionId: "sess-se-arch-layered-hexagonal",
    domain: "Software Engineering",
    topic: "Clean & Hexagonal",
    subtopic: "Domain Pure Unit Testing",
    difficulty: "easy",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "What concrete day-to-day testing payoff comes immediately from keeping business rules cleanly isolated in the Domain layer away from HTTP/SQL?",
      ar: "ما المكسب الاختباري المباشر من عزل قواعد العمل في طبقة النطاق النقية بعيداً عن HTTP و SQL؟"
    },
    correct: {
      en: "Run thousands of domain unit tests in milliseconds with zero DB/server setup",
      ar: "تشغيل آلاف اختبارات النطاق في أجزاء من الثانية دون قاعدة بيانات أو خادم ويب"
    },
    distractors: [
      {
        en: "Domain projects completely drop the need for any database integration tests before shipping",
        ar: "يُلغي عزل النطاق الحاجة لأي اختبارات تكامل مع قاعدة البيانات نهائياً قبل النشر"
      },
      {
        en: "SQL queries compile directly into C# syntax eliminating database index planning entirely",
        ar: "تُترجم استعلامات SQL مباشرة في الشيفرة مما يلغي الحاجة لتخطيط الفهارس"
      },
      {
        en: "Web browsers execute server domain rules client-side replacing API authorization guards",
        ar: "ينفذ المتصفح قواعد الخادم محلياً مستبدلاً بوابات التحقق من الصلاحيات"
      }
    ],
    explanation: {
      en: "Pure domain logic (`discount`, `unlock rules`, `state transitions`) tests instantaneously, freeing integration tests to focus on DB/HTTP wiring.",
      ar: "فصل منطق الأعمال يتيح اختباره فورياً بسرعة خاطفة مع تخصيص اختبارات التكامل لعقود القاعدة والشبكة."
    }
  },

  // 93. sess-se-arch-monolith-micro (need 2)
  {
    id: "V2-D10F-017",
    unitId: "unit-se-architecture",
    sessionId: "sess-se-arch-monolith-micro",
    domain: "Software Engineering",
    topic: "Architecture Styles",
    subtopic: "Service Boundaries & Coupling",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Why should a team extracting a microservice **isolate its own private database schema** rather than sharing 40 tables cleanly with 5 peer services?",
      ar: "لماذا ينبغي عند فصل خدمة مصغرة عزل **قاعدة بيانات/مخطط خاص بها** بدلاً من مشاركة الجداول نفسها بين 5 خدمات؟"
    },
    correct: {
      en: "Shared tables couple deploys tightly bypassing encapsulation contracts",
      ar: "الجدول المشترك يربط النشر معاً ويكسر استقلالية كل خدمة وتغليفها"
    },
    distractors: [
      {
        en: "SQL servers prohibit more than one microservice from holding active TCP connections concurrently",
        ar: "تمنع خوادم SQL اتصال أكثر من خدمة مصغرة واحدة بها بالتوازي"
      },
      {
        en: "Private service schemas make cross-service SQL joins run vastly faster across WAN hops",
        ar: "تسرّع المخططات الخاصة تنفيذ عمليات JOIN العابرة للخدمات عبر الشبكة"
      },
      {
        en: "Eventual consistency guarantees eliminate ACID transactions completely across single tables",
        ar: "تلغي ضمانات الاتساق النهائي المعاملات الذرية كلياً داخل الجدول المفرد"
      }
    ],
    explanation: {
      en: "If 5 services SELECT directly off another service's internal tables, one schema migration breaks all 5 (a Distributed Monolith!).",
      ar: "القراءة المباشرة من جداول خدمة أخرى تعني أن أي تعديل عمود قد يعطل 5 خدمات معاً؛ التواصل يتم عبر عقود API/Events."
    }
  },
  {
    id: "V2-D10F-018",
    unitId: "unit-se-architecture",
    sessionId: "sess-se-arch-monolith-micro",
    domain: "Software Engineering",
    topic: "Architecture Styles",
    subtopic: "Modular Monolith Boundary Check",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "In a **Modular Monolith** (Modules `Billing`, `Curriculum`, `Identity` in one deployable), how do you stop `Billing` from lazily importing `Curriculum`'s internal DB tables?",
      ar: "في معمارية **Modular Monolith** ضمن نشر واحد، كيف تمنع وحدة `Billing` من اختراق جداول وحدة `Curriculum` الداخلية؟"
    },
    correct: {
      en: "Enforce module boundary tests/ArchUnit allowing calls strictly via Public API",
      ar: "فرض قواعد معمارية/اختبارات تحظر الوصول لغير الواجهة العامة المعتمدة للوحدة"
    },
    distractors: [
      {
        en: "Split every module into separate HTTP AWS Lambda containers prior to first beta launch",
        ar: "توزيع كل وحدة في حاويات HTTP منفصلة كلياً قبل أي إطلاق تجريبي أولي"
      },
      {
        en: "Copy database rows redundantly into browser IndexedDB storage on user login responses",
        ar: "نسخ صفوف القاعدة بالتكرار إلى ذاكرة المتصفح عند استجابات تسجيل الدخول"
      },
      {
        en: "Disable foreign key indexes completely across modules inside PostgreSQL configurations",
        ar: "تعطيل فهارس المفاتيح الأجنبية تماماً بين الوحدات داخل إعدادات القاعدة"
      }
    ],
    explanation: {
      en: "Tools like `ArchUnit` / `NetArchTest` / ESLint `no-restricted-imports` guard clean module seams automatically inside CI builds.",
      ar: "حراسة الحدود بواجهات واضحة وفحصها آلياً تحفظ نظافة المونوليث المرن دون تعقيد الشبكات المبكر."
    }
  },

  // 94. sess-se-arch-adrs-quality (need 2)
  {
    id: "V2-D10F-019",
    unitId: "unit-se-architecture",
    sessionId: "sess-se-arch-adrs-quality",
    domain: "Software Engineering",
    topic: "ADRs & Quality Attributes",
    subtopic: "Immutable ADR Log History",
    difficulty: "easy",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Two years later your team decides to migrate from REST polling (`ADR-004`) to WebSockets (`ADR-019`). What should happen to the old `ADR-004` Markdown file in Git?",
      ar: "بعد عامين قرر الفريق الانتقال من استطلاع REST في `ADR-004` إلى WebSockets في `ADR-019`. ماذا تفعل بملف `ADR-004` القديم؟"
    },
    correct: {
      en: "Keep it immutable, mark status `Superseded by ADR-019` cleanly",
      ar: "أبقِه كما هو وغير حالته إلى `مُستبدَل بـ ADR-019` دون حذفه"
    },
    distractors: [
      {
        en: "Delete `ADR-004` permanently via git filter-repo so new hires never see past tradeoffs",
        ar: "احذف الملف نهائياً من التاريخ كي لا يرى المهندسون الجدد الخيارات السابقة"
      },
      {
        en: "Overwrite old file text silently stripping original latency assumptions and dates",
        ar: "أعد كتابة نص الملف القديم صامتاً مع مسح التواريخ والافتراضات السابقة"
      },
      {
        en: "Disable Markdown decision logs completely switching strictly to ephemeral chat threads",
        ar: "ألغِ سجلات القرارات في المستودع واكتفِ بمحادثات الدردشة المؤقتة"
      }
    ],
    explanation: {
      en: "ADRs form an append-only architectural decision journal preserving historical context (`why`) so teams never repeat failed circles.",
      ar: "بقاء السجل التاريخي يوضح سياق القرار القديم وأسباب تغييره لاحقاً للأجيال الهندسية القادمة."
    }
  },
  {
    id: "V2-D10F-020",
    unitId: "unit-se-architecture",
    sessionId: "sess-se-arch-adrs-quality",
    domain: "Software Engineering",
    topic: "ADRs & Quality Attributes",
    subtopic: "Non-Functional Tension Pair",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "Why does choosing strict **End-to-End Payload Encryption & Fine-Grained Audit Logging** directly challenge **Sub-10ms P99 Tail Latency**?",
      ar: "لماذا يدخل التشديد على **التشفير الكامل وتسجيل كل خطوة للتدقيق** في تعارض مباشر غالباً مع **أداء أقل من 10ms**؟"
    },
    correct: {
      en: "Security/Auditability and Latency compete; architects measure and balance",
      ar: "الأمان وقابلية التدقيق يتنازعان مع السرعة القصوى؛ فالمعماري يوازن ويقيس الأولويات"
    },
    distractors: [
      {
        en: "ISO 25010 states every high-security design automatically reduces CPU cryptography cycles",
        ar: "ينص معيار ISO 25010 على أن رفع الأمان يقلل تلقائياً دورات التشفير في المعالج"
      },
      {
        en: "Latency optimization forbids TLS handshakes across external public HTTPS API traffic",
        ar: "يحظر تحسين زمن الاستجابة استخدام مصافحة TLS في حركة الويب العامة"
      },
      {
        en: "Audit database rows consume zero WAL append overhead whenever indexed with UUIDv4",
        ar: "لا تفرض سجلات التدقيق أي حمل إضافي على WAL متى فُهرست بمعرفات UUIDv4"
      }
    ],
    explanation: {
      en: "Quality attributes stand in constant tension (Security vs Latency, Consistency vs Availability, Modifiability vs Micro-optimization); explicit scenarios resolve them.",
      ar: "خصائص الجودة تتجاذب دائماً (الأمان مقابل السرعة، الاتساق مقابل التوافر)؛ القرار الجيد يوازن وفق المتطلب الأهم."
    }
  },

  // 95. sess-se-agile-manifesto-scrum (need 2)
  {
    id: "V2-D10F-021",
    unitId: "unit-se-agile-scrum",
    sessionId: "sess-se-agile-manifesto-scrum",
    domain: "Software Engineering",
    topic: "Agile & Scrum",
    subtopic: "Product Owner Backlog Prioritization",
    difficulty: "easy",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "In Scrum, who holds sole accountability for maximizing product value by ordering the **Product Backlog**?",
      ar: "في إطار Scrum، من صاحب المساءلة الوحيد عن تعظيم قيمة المنتج وترتيب أولويات **Product Backlog**؟"
    },
    correct: {
      en: "The Product Owner (single accountable value maximizer)",
      ar: "مالك المنتج (Product Owner) وحده"
    },
    distractors: [
      {
        en: "The Scrum Master overriding developer capacity estimates during daily standup checks",
        ar: "سكرم ماستر بتجاوز تقديرات المطورين أثناء اجتماع الوقوف اليومي"
      },
      {
        en: "Every individual stakeholder executive directly injecting urgent Sprint tasks mid-week",
        ar: "كل مدير تنفيذي مباشرة عبر حقن مهام عاجلة في السبرنت خلال الأسبوع"
      },
      {
        en: "QA testers rotating backlog release targets hourly based solely on bug counts",
        ar: "فاحصو الجودة بتبديل أولويات الإصدار ساعةً بساعة بناءً على عدد العلل"
      }
    ],
    explanation: {
      en: "One single Product Owner resolves competing stakeholder requests cleanly into one prioritized backlog; Developers pull feasible Sprint scope.",
      ar: "توحيد القرار لدى Product Owner واحد يمنع تضارب التعليمات، ويقدّر المطورون ما ينجزونه في السبرنت."
    }
  },
  {
    id: "V2-D10F-022",
    unitId: "unit-se-agile-scrum",
    sessionId: "sess-se-agile-manifesto-scrum",
    domain: "Software Engineering",
    topic: "Agile & Scrum",
    subtopic: "Why Fixed-Length Sprint Protects Focus",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "If two tasks slipped near the end of a 2-week Sprint, why should Scrum teams NEVER casually extend that Sprint cleanly to 'Day 18' just to declare victory?",
      ar: "إذا تأخرت مهمتان قبيل نهاية سبرنت من أسبوعين، لماذا لا تمدد الفرق السبرنت إلى 18 يوماً لإنهائهما فيه؟"
    },
    correct: {
      en: "Breaking time-boxing corrupts feedback cadence and hides sizing errors",
      ar: "كسر ثبات المدة يشوّه إيقاع التقييم ويُخفي خلل التقدير؛ ترحّل المهام غير المكتملة للباكلوج"
    },
    distractors: [
      {
        en: "Kanban charts delete historical Jira story points automatically past fourteen days cleanly",
        ar: "تحذف لوحات Kanban نقاط القصص تلقائياً بعد مرور أربعة عشر يوماً"
      },
      {
        en: "Git repositories lock merge commits after two calendar weeks forcing clean branch wipes",
        ar: "تقفل مستودعات Git دمج الفروع بعد أسبوعين متطلبةً مسح الفروع"
      },
      {
        en: "Sprint Retrospectives forbid inspecting incomplete work whenever timelines stretch slightly",
        ar: "تمنع مراجعات السبرنت مناقشة العمل غير المكتمل متى امتدت المدة"
      }
    ],
    explanation: {
      en: "Consistent time-boxes calibrate honest capacity forecasting; unfinished stories return cleanly to Product Backlog re-prioritization.",
      ar: "ثبات الإيقاع الزمني يكشف الطاقة الفعلية للفريق بموضوعية عبر السبرنتات المتعاقبة."
    }
  },

  // 96. sess-se-agile-kanban-metrics (need 2)
  {
    id: "V2-D10F-023",
    unitId: "unit-se-agile-scrum",
    sessionId: "sess-se-agile-kanban-metrics",
    domain: "Software Engineering",
    topic: "Kanban & Flow Metrics",
    subtopic: "Class of Service & Expedite Trap",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "Your Kanban board adds an 'Expedite (Urgent!)' VIP lane bypassing WIP limits. Soon managers tag 70% of normal features as `'Expedite'`. What happens immediately?",
      ar: "أنشأ الفريق مساراً سريعاً للطوارئ على لوحة Kanban يتجاوز سقف WIP، فبدأ المديرون بوسم 70% من المهام أنها 'طارئة'. ماذا يحدث فوراً؟"
    },
    correct: {
      en: "Nothing is expedited anymore; normal cards starve and flow collapses",
      ar: "يفقد المسار السريع معناه وتتوقف المهام الاعتيادية ويختنق التدفق بالكامل"
    },
    distractors: [
      {
        en: "Throughput rises proportionally by 70% without expanding developer capacity or QA hours",
        ar: "يرتفع معدل الإنجاز بنسبة 70% تلقائياً دون زيادة طاقة المطورين أو الفاحصين"
      },
      {
        en: "Little's Law cycle time shrinks to half cleanly when priority queues flatten uniformly",
        ar: "ينخفض زمن الدورة وفق قانون ليتل إلى النصف بمجرد تسطيح أولويات الطوابير"
      },
      {
        en: "Cumulative Flow Diagrams display flat zero-WIP steady delivery lanes effortlessly",
        ar: "تعرض مخططات التدفق التراكمي مسارات تسليم مستقرة خالية من التراكم تماماً"
      }
    ],
    explanation: {
      en: "'When everything is Priority 1, nothing is Priority 1!' Keep strict WIP cap `1` on Expedite reserved solely for real outages.",
      ar: "عندما يصبح كل شيء طارئاً تتعطل الأولوية الحقيقية؛ يقتصر الـ Expedite على الأعطال الحرجة بسقف 1 فقط."
    }
  },
  {
    id: "V2-D10F-024",
    unitId: "unit-se-agile-scrum",
    sessionId: "sess-se-agile-kanban-metrics",
    domain: "Software Engineering",
    topic: "Kanban & Flow Metrics",
    subtopic: "Change Failure Rate DORA",
    difficulty: "easy",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "In DORA metrics, if a team deploys 10 times a day yet 4 of those deploys require immediate hotfixes or rollbacks (`Change Failure Rate = 40%`), what is missing?",
      ar: "في مقاييس DORA، إذا نشر فريق 10 مرات يومياً لكن 4 منها تسببت بأعطال وتراجع فوري (`معدل الفشل 40%`)، فما الخلل؟"
    },
    correct: {
      en: "Speed without stability gates (automated tests, canary, PR quality)",
      ar: "سرعة نشر تفتقر لبوابات الجودة والاستقرار (اختبارات آلية، مراجعة، Canary)"
    },
    distractors: [
      {
        en: "DORA encourages 40% rollback frequencies to test incident team readiness constantly",
        ar: "تشجع معايير DORA نسبة تراجع 40% لاختبار جاهزية فريق الطوارئ باستمرار"
      },
      {
        en: "Teams must switch strictly back to quarterly manual monolith releases eliminating CI",
        ar: "يلزم العودة لنشر فصل سنوي يدوي للمونوليث وإلغاء التكامل المستمر"
      },
      {
        en: "Higher Change Failure Rates automatically cut Mean Time to Recovery below zero",
        ar: "ارتفاع نسبة فشل التغييرات يخفض زمن التعافي تلقائياً نحو الصفر"
      }
    ],
    explanation: {
      en: "Elite engineering balances Deployment Frequency & Lead Time WITH low Change Failure Rate and fast MTTR recovery.",
      ar: "النضج الهندسي يجمع سرعة النشر مع انخفاض نسبة الأعطال وسرعة الاستعادة معاً."
    }
  },

  // 97. sess-se-tst-pyramid (need 2)
  {
    id: "V2-D10F-025",
    unitId: "unit-se-testing-methodologies",
    sessionId: "sess-se-tst-pyramid",
    domain: "Software Engineering",
    topic: "Testing Pyramid",
    subtopic: "Integration vs Contract Tests",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Between pure Unit Tests and slow full Browser E2E tests, what exact boundary risks do **API Integration Tests** verify in the middle of the Testing Pyramid?",
      ar: "في منتصف هرم الاختبارات بين الوحدة والواجهة، ما نوع المخاطر الذي تتحقق منه **اختبارات التكامل (Integration Tests)**؟"
    },
    correct: {
      en: "Real SQL constraints, HTTP routing, serialization, and auth gates together",
      ar: "قيود SQL الفعلية وتوجيه HTTP وتسلسل JSON وبوابات الصلاحيات معاً"
    },
    distractors: [
      {
        en: "Pixel-exact mobile CSS media-query font clipping across physical Safari viewports",
        ar: "تطابق خطوط CSS بدقة البكسل على متصفحات الهواتف المحمولة الفيزيائية"
      },
      {
        en: "Single pure mathematical functions mocked completely away from databases or disk",
        ar: "دوال رياضية صافية معزولة تماماً عن أي قاعدة بيانات أو شبكة"
      },
      {
        en: "Manual ad-hoc mouse clicking strictly by end customers post-launch on Friday nights",
        ar: "النقر اليدوي العشوائي من العملاء بعد إطلاق الإنتاج في نهاية الأسبوع"
      }
    ],
    explanation: {
      en: "Controller + real EF/SQL tests catch mismatched column lengths, missing unique indexes, and 403 authorization gaps rapidly without browser startup.",
      ar: "تكشف اختبارات التكامل تنافر الطبقات مثل أخطاء استعلامات القاعدة وصلاحيات الوصول قبل فتح المتصفح."
    }
  },
  {
    id: "V2-D10F-026",
    unitId: "unit-se-testing-methodologies",
    sessionId: "sess-se-tst-pyramid",
    domain: "Software Engineering",
    topic: "Testing Pyramid",
    subtopic: "Test Readability DAMP vs DRY",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "Why do seasoned test engineers prefer tests to be **DAMP (Descriptive and Meaningful Phrases)** rather than over-abstracted multi-file **DRY** helpers?",
      ar: "لماذا يفضّل المهندسون أن تكون اختبارات الوحدات واضحة الصياغة **DAMP** بدلاً من التجريد المفرط المخفي في عدة ملفات؟"
    },
    correct: {
      en: "When a test fails months later, you diagnose inputs & assert right in place",
      ar: "عند فشل اختبار لاحقاً ترى المدخل والنتيجة المتوقعة بوضوح في نفس الملف"
    },
    distractors: [
      {
        en: "DAMP conventions mandate copying entire controller source classes into test suites literally",
        ar: "تلزم قاعدة DAMP بنسخ كامل كود المتحكمات الإنتاجية حرفياً داخل ملف الاختبار"
      },
      {
        en: "Shared helper fixtures automatically fail xUnit runners whenever run concurrently on threads",
        ar: "تفشل أدوات الاختبار المساعدة تلقائياً عند تشغيلها بالتوازي على الخيوط"
      },
      {
        en: "Repeating identical business assertions eliminates code coverage requirements cleanly",
        ar: "تكرار توقعات الأعمال يلغي الحاجة لقياس تغطية الاختبار نهائياً"
      }
    ],
    explanation: {
      en: "Opaque helper wrappers make failing tests cryptic; explicit local Arrange-Act-Assert setup stays obvious and independent.",
      ar: "وضوح التهيئة والتوقّع داخل الاختبار نفسه يسرّع فهم سبب الفشل دون تعقيد مطاردة دوال مساعدة بعيدة."
    }
  },

  // 98. sess-se-tst-black-white-box (need 2)
  {
    id: "V2-D10F-027",
    unitId: "unit-se-testing-methodologies",
    sessionId: "sess-se-tst-black-white-box",
    domain: "Software Engineering",
    topic: "Black & White Box Testing",
    subtopic: "Off-by-One Boundary Precision",
    difficulty: "easy",
    type: "code-trace",
    slotIndex: 2,
    question: {
      en: "Spec requires accepting passwords strictly of length `8 .. 64` inclusive. Developer accidentally wrote `len > 8 && len < 64`. Which exact **BVA** inputs catch BOTH bugs immediately?",
      ar: "المواصفة تقبل كلمة مرور طولها `8 .. 64` شاملاً الطرفين، وكتب المطور سهواً `len > 8 && len < 64`. أي قيمتين تكشفان الخطأين فوراً؟"
    },
    correct: {
      en: "Testing exact valid edge lengths `8` and `64`",
      ar: "اختبار الطولين الحديين الصالحين تماماً `8` و `64`"
    },
    distractors: [
      {
        en: "Testing strictly interior normal values like `12` and `32` across repeated test runs",
        ar: "اختبار قيم اعتيادية في الوسط مثل `12` و `32` عبر عدة تشغيلات متكررة"
      },
      {
        en: "Testing extreme outliers `0` and `500` completely disregarding interior inclusive limits",
        ar: "اختبار القيم المتطرفة `0` و `500` دون النظر إلى حدود الشمول الدقيقة"
      },
      {
        en: "Testing `7` and `65` solely because invalid inputs guarantee statement coverage lines",
        ar: "اختبار `7` و `65` فقط لأن المدخلات المرفوضة تضمن تغطية سطور الدالة"
      }
    ],
    explanation: {
      en: "`7` and `65` fail cleanly either way; only testing valid inclusive boundaries `8` and `64` exposes strict `<` / `>` fencepost defects!",
      ar: "القيم `7` و `65` ستُرفض في الحالتين، لكن اختبار الحدين الصالحين `8` و `64` يكشف خطأ `<` مقابل `<=` مباشرةً."
    }
  },
  {
    id: "V2-D10F-028",
    unitId: "unit-se-testing-methodologies",
    sessionId: "sess-se-tst-black-white-box",
    domain: "Software Engineering",
    topic: "Black & White Box Testing",
    subtopic: "Mutation Testing Signal",
    difficulty: "hard",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "How does **Mutation Testing** (flipping `>` to `>=` or `+` to `-` in source code temporarily) catch weak test suites that boast `98%` line coverage?",
      ar: "كيف يكشف **اختبار الطفرات (Mutation Testing)** (تبديل `>` إلى `>=` أو `+` إلى `-` مؤقتاً) ضعف الاختبارات رغم بلوغ تغطية 98%؟"
    },
    correct: {
      en: "If mutating production code still passes tests, assertions missed real logic",
      ar: "إذا نجحت الاختبارات رغم تخريب المنطق عمداً، فالاختبارات تفتقد تحققات حقيقية"
    },
    distractors: [
      {
        en: "It mutates production database columns live guaranteeing zero deployment schema errors",
        ar: "يعدّل أعمدة قاعدة البيانات الحية لضمان خلوها من أي أخطاء ترحيل أثناء النشر"
      },
      {
        en: "It doubles compiler optimization aggressiveness shrinking final JS runtime bundles",
        ar: "يرفع حدة تحسين المترجم لتقليص حجم حزم JavaScript في بيئة الإنتاج"
      },
      {
        en: "It generates fake random UI passwords proving black-box boundary coverage automatically",
        ar: "يولّد كلمات مرور عشوائية لإثبات تغطية حدود الصندوق الأسود تلقائياً"
      }
    ],
    explanation: {
      en: "Surviving mutants expose toothless tests that execute lines without asserting correct outcomes.",
      ar: "نجاة الطفرة دون فشل أي اختبار تثبت أن الاختبار يمر على الكود دون التحقق الجاد من نتيجته."
    }
  },

  // 99. sess-se-tst-tdd-doubles (need 2)
  {
    id: "V2-D10F-029",
    unitId: "unit-se-testing-methodologies",
    sessionId: "sess-se-tst-tdd-doubles",
    domain: "Software Engineering",
    topic: "TDD & Test Doubles",
    subtopic: "Clock Injection Eliminates Flakes",
    difficulty: "medium",
    type: "debugging",
    slotIndex: 0,
    question: {
      en: "Why should time-sensitive logic (subscription expiry, daily streak reset) depend on an injected `IClock / TimeProvider` instead of raw `DateTime.UtcNow` / `Date.now()`?",
      ar: "لماذا يعتمد كود انتهاء الصلاحية أو السلسلة اليومية على محقون `IClock / TimeProvider` بدل استدعاء `DateTime.UtcNow` مباشرةً؟"
    },
    correct: {
      en: "Lets tests freeze or fast-forward time deterministically with zero sleep flakes",
      ar: "يتيح تثبيت الزمن أو تقديمه في الاختبار بدقة تامة دون `sleep` أو تذبذب منتصف الليل"
    },
    distractors: [
      {
        en: "Calling native system clocks triggers hardware Ring-0 delays on every production loop",
        ar: "استدعاء ساعة النظام الحقيقية يفرض تأخيرات الحلقة صفر في كل دورة إنتاج"
      },
      {
        en: "Injected providers automatically synchronize PostgreSQL server clocks across continents",
        ar: "تزامن مزودات الوقت المحقونة ساعات خوادم PostgreSQL تلقائياً عبر القارات"
      },
      {
        en: "Direct `Date.now()` timestamps fail JSON UTC serialization inside modern web APIs",
        ar: "تفشل طوابع `Date.now()` المباشرة في تسلسل JSON الزمني القياسي للـ API"
      }
    ],
    explanation: {
      en: "Deterministic fake clocks let tests simulate '23 hours vs 25 hours elapsed' in 0.01 ms rather than unreliable `Task.Delay` waits.",
      ar: "التحكم في الساعة يختبر انقضاء يوم أو شهر فوراً وبثبات تام دون انتظار حقيقي."
    }
  },
  {
    id: "V2-D10F-030",
    unitId: "unit-se-testing-methodologies",
    sessionId: "sess-se-tst-tdd-doubles",
    domain: "Software Engineering",
    topic: "TDD & Test Doubles",
    subtopic: "Fake InMemory vs Over-Mocked Verify",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "In a unit test verifying `PromoService.Redeem()`, why is testing state against an EF InMemory/SQLite Fake DB stronger than `mockRepo.Verify(x => x.Update(), Times.Once)`?",
      ar: "عند اختبار تفعيل برومو كود، لماذا يُعد فحص الحالة في قاعدة خفيفة (Fake DB) أقوى من الاكتفاء بـ `mockRepo.Verify(...)`؟"
    },
    correct: {
      en: "Verifies real final state transitions survive refactoring and real queries",
      ar: "يتحقق من النتيجة النهائية الفعلية للبيانات ويصمد أمام إعادة هيكلة الكود الداخلي"
    },
    distractors: [
      {
        en: "InMemory fakes automatically bypass validation checks letting failing inputs pass cleanly",
        ar: "تتخطى القواعد البديلة في الذاكرة فحوص التحقق لتمرير المدخلات الخاطئة بيسر"
      },
      {
        en: "Interaction mocks execute vastly slower than spinning up Docker PostgreSQL instances",
        ar: "تعمل محاكيات التفاعل أبطأ بكثير من تشغيل حاويات PostgreSQL حقيقية"
      },
      {
        en: "Verify assertions skip arranging Arrange inputs leaving unit parameters uninitialized",
        ar: "تتجاوز توقعات التحقق تجهيز مدخلات المرحلة الأولى فتترك المعاملات فارغة"
      }
    ],
    explanation: {
      en: "Interaction-heavy mocks break whenever internal helper names change, whereas state-based fakes verify real observable persistence (`usedCount` incremented!).",
      ar: "اختبار الحالة يتحقق من أثر العمل الحقيقي دون قيود هشة بتفاصيل الاستدعاءات الداخلية."
    }
  },

  // 100. sess-se-qa-reviews-static (need 2)
  {
    id: "V2-D10F-031",
    unitId: "unit-se-quality-assurance",
    sessionId: "sess-se-qa-reviews-static",
    domain: "Software Engineering",
    topic: "QA & Static Analysis",
    subtopic: "Small Focused PR Size Effect",
    difficulty: "easy",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Why do code review studies consistently advise capping Pull Requests around `200-400 LOC` instead of dropping a 3,000-line megadiff?",
      ar: "لماذا توصي دراسات مراجعة الشيفرة بحصر طلبات الدمج حول `200-400 سطر` بدلاً من 3,000 سطر دفعة واحدة؟"
    },
    correct: {
      en: "Reviewers spot real bugs past 400 lines rapidly drop to 'LGTM' rubber-stamps",
      ar: "يفقد المراجع تركيزه بعد 400 سطر فتمر الثغرات بختم موافقة سريع LGTM"
    },
    distractors: [
      {
        en: "Git object packs truncate diffs longer than five hundred lines corrupting SHA checksums",
        ar: "تبتر حزم Git الفروقات الأطول من خمسمئة سطر فتتلف تواقيع SHA"
      },
      {
        en: "Large commits disable TypeScript strict type checking cleanly across monorepo workspaces",
        ar: "تعطل الالتزامات الكبيرة فحص الأنواع الصارم في مساحات العمل الضخمة"
      },
      {
        en: "Automated CI runners abort compilation jobs automatically when diffs touch five files",
        ar: "تُوقف مشغلات التكامل المستمر البناء تلقائياً متى مس التغيير خمسة ملفات"
      }
    ],
    explanation: {
      en: "Human defect detection decays sharply past 400 lines/hour; stacked small PRs yield crisp deep feedback & painless rollbacks.",
      ar: "قدرة الإنسان على اكتشاف العلل تنهار في الفروقات العملاقة؛ التقسيم لمراحل صغيرة يرفع الجودة."
    }
  },
  {
    id: "V2-D10F-032",
    unitId: "unit-se-quality-assurance",
    sessionId: "sess-se-qa-reviews-static",
    domain: "Software Engineering",
    topic: "QA & Static Analysis",
    subtopic: "Dependabot / SBOM Supply Chain",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Besides scanning your own source code (`SAST`), why do modern QA gates run **Software Composition Analysis (`npm audit` / `dotnet list --vulnerable`)** on `lockfiles`?",
      ar: "إلى جانب فحص كودك الخاص (`SAST`)، لماذا تفحص بوابات الجودة الاعتماديات (`npm audit` / `lockfiles`)؟"
    },
    correct: {
      en: "80%+ of app code lives in third-party packages carrying known CVEs",
      ar: "غالبية الكود الفعلي تأتي من حزم خارجية قد تحوي ثغرات أمنية معروفة CVEs"
    },
    distractors: [
      {
        en: "Package managers omit downloading external packages completely when audits run in CI",
        ar: "تمتنع مديرات الحزم عن تنزيل الحزم الخارجية متى شُغّلت فحوص التدقيق في الـ CI"
      },
      {
        en: "Static formatters convert third-party binaries automatically to native C++ static libraries",
        ar: "تحوّل المنسقات الساكنة ملفات الطرف الثالث تلقائياً إلى مكتبات C++ أصلية"
      },
      {
        en: "Lockfiles store runtime production passwords encrypted symmetrically by build pipelines",
        ar: "تخزّن ملفات القفل كلمات مرور الإنتاج مشفرة متناظراً داخل خط البناء"
      }
    ],
    explanation: {
      en: "Tracking exact transitive dependency hashes + automated CVE alerts prevents Log4Shell-scale supply-chain compromises.",
      ar: "مراقبة شجرة المكتبات العابرة تكشف الثغرات الحرجة الموروثة قبل وصولها للإنتاج."
    }
  },

  // 101. sess-se-qa-metrics-gates (need 2)
  {
    id: "V2-D10F-033",
    unitId: "unit-se-quality-assurance",
    sessionId: "sess-se-qa-metrics-gates",
    domain: "Software Engineering",
    topic: "QA Metrics & Gates",
    subtopic: "Error Budget Release Brake",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 0,
    question: {
      en: "With an availability **SLO of 99.9%** (`~43 min/month` allowed Error Budget), your platform burned 100% of this month's budget on Day 14. What do SRE gates do next?",
      ar: "مع هدف توفر **SLO = 99.9%** (~43 دقيقة أخطاء شهرياً)، استهلك النظام 100% من ميزانية الأخطاء باليوم 14. ما الإجراء المتبع؟"
    },
    correct: {
      en: "Freeze risky feature pushes cleanly, shifting sprints to reliability & fixes",
      ar: "تجميد الميزات الخطرة مؤقتاً وتوجيه السبرنت لإصلاح الاعتمادية والأعطال"
    },
    distractors: [
      {
        en: "Delete availability SLIs permanently from dashboards until next fiscal quarter begins",
        ar: "حذف مؤشرات التوفر نهائياً من لوحات المراقبة حتى بداية الربع المالي القادم"
      },
      {
        en: "Push twice as many database migrations daily attempting to speed error recovery curves",
        ar: "نشر ضعف عدد تهجيرات القاعدة يومياً لمحاولة تسريع منحنيات استعادة الخطأ"
      },
      {
        en: "Disable alerting pagers overnight so engineers sleep through remaining error bursts",
        ar: "تعطيل منبهات الطوارئ ليلاً ليرتاح المهندسون خلال ذروات الأخطاء المتبقية"
      }
    ],
    explanation: {
      en: "Error budgets replace endless Dev vs Ops arguments with an objective shared contract: fast launches while budget remains; stabilize when exhausted!",
      ar: "ميزانية الأخطاء توفق بين المطورين والتشغيل بقرار موضوعي: أطلق بحرية ما دام الرصيد باقياً، وجمّد للاستقرار إن نفد."
    }
  },
  {
    id: "V2-D10F-034",
    unitId: "unit-se-quality-assurance",
    sessionId: "sess-se-qa-metrics-gates",
    domain: "Software Engineering",
    topic: "QA Metrics & Gates",
    subtopic: "Severity vs Priority Matrix",
    difficulty: "easy",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "How can a glaring typo in the homepage brand name (`LearnCS` spelled wrong) have **LOW Technical Severity** yet **HIGH Business Priority**?",
      ar: "كيف يمكن لخطأ إملائي واضح في اسم المنصة بالصفحة الرئيسية أن يملك **خطورة تقنية منخفضة Severity** ولكن **أولوية عمل عالية Priority**؟"
    },
    correct: {
      en: "System still runs fine technically, yet brand trust demands urgent fix",
      ar: "النظام يعمل تقنياً بلا انهيار، لكن أثره على سمعة العلامة يتطلب إصلاحاً فورياً"
    },
    distractors: [
      {
        en: "Any front-end spelling mistake automatically triggers 500 server HTTP crashes inside browsers",
        ar: "أي خطأ إملائي في الواجهة يطلق أخطاء خادم 500 تلقائياً داخل المتصفحات"
      },
      {
        en: "Severity strictly measures UI font sizes while Priority reflects SQL query indexes only",
        ar: "تقيس الخطورة أحجام الخطوط حصراً بينما تعكس الأولوية فهارس القاعدة فقط"
      },
      {
        en: "Quality Assurance engineers ban prioritizing visual defects ahead of backend memory leaks",
        ar: "يمنع مهندسو الجودة إعطاء أي أولوية للأخطاء المرئية قبل تسريبات الذاكرة"
      }
    ],
    explanation: {
      en: "Severity = technical damage/crash impact; Priority = business urgency order to fix. Both combinations (`High/Low` and `Low/High`) happen regularly!",
      ar: "Severity تعبر عن عمق الأثر التقني، أما Priority فتحدد ترتيب المعالجة من منظور الأعمال والعميل."
    }
  },

  // 102. sess-se-git-internals-dag (need 2)
  {
    id: "V2-D10F-035",
    unitId: "unit-se-version-control",
    sessionId: "sess-se-git-internals-dag",
    domain: "Software Engineering",
    topic: "Git Internals",
    subtopic: "Branch Is Just 41-Byte Pointer",
    difficulty: "easy",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "Why is creating or switching a Git branch (`git switch -c feat/auth`) practically instantaneous even in a 10 GB repository?",
      ar: "لماذا يتم إنشاء فرع Git جديد (`git switch -c`) في أجزاء من الثانية حتى بمستودع حجمه 10 GB؟"
    },
    correct: {
      en: "A branch is simply a tiny 41-byte file holding a commit SHA-1 pointer",
      ar: "الفرع ليس نسخاً للملفات، بل مجرد ملف 41 بايت يحمل بصمة SHA لآخر Commit"
    },
    distractors: [
      {
        en: "Git duplicates entire working trees asynchronously inside hidden cloud servers overnight",
        ar: "ينسخ Git شجرة العمل كاملةً غير متزامناً داخل خوادم سحابية خفية ليلاً"
      },
      {
        en: "Branch creation deletes all older history trees keeping strictly uncommitted files locally",
        ar: "يحذف إنشاء الفرع كامل شجرة التاريخ الأقدم مكتفياً بالملفات غير المثبتة"
      },
      {
        en: "Git hard-links every line directly inside volatile kernel swap tables bypassing disk",
        ar: "يربط Git كل سطر مباشرةً في جداول التبديل المتطايرة متجاوزاً القرص"
      }
    ],
    explanation: {
      en: "Unlike legacy VCSes copying folders, a Git branch inside `.git/refs/heads/` stores just one parent commit hash moving forward cleanly.",
      ar: "البنية الداجية (DAG) تجعل كل فرع مجرد مؤشر خفيف يتحرك مع كل Commit جديد."
    }
  },
  {
    id: "V2-D10F-036",
    unitId: "unit-se-version-control",
    sessionId: "sess-se-git-internals-dag",
    domain: "Software Engineering",
    topic: "Git Internals",
    subtopic: "Stash vs Uncommitted Work",
    difficulty: "easy",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "You are halfway through messy unfinished changes on `feat/x` when an urgent production hotfix calls you to `main` (without committing half-broken code). Which command safely parks your edits?",
      ar: "أنت في منتصف تعديلات ناقصة على فرع `feat/x` وتحتاج فجأةً للانتقال لفرع `main` لإصلاح عاجل دون التزام كود ناقص. ماذا تستخدم؟"
    },
    correct: {
      en: "`git stash push -u` saving work cleanly onto the stash stack",
      ar: "`git stash` لحفظ التعديلات مؤقتاً وتنظيف شجرة العمل ثم استعادتها لاحقاً"
    },
    distractors: [
      {
        en: "`git reset --hard HEAD` resetting tracked edits permanently before branch switch",
        ar: "`git reset --hard HEAD` لمسح التعديلات المتعقبة نهائياً قبل تبديل الفرع"
      },
      {
        en: "`git push --force origin main` saving temporary half-broken chunks upstream cleanly",
        ar: "`git push --force` لرفع القطع النصف مكتملة بالقوة إلى الفرع الرئيسي"
      },
      {
        en: "`git bisect reset` clearing staging index changes permanently across local disks",
        ar: "`git bisect reset` لتصفير تغييرات فهرس الإعداد نهائياً على القرص المحلي"
      }
    ],
    explanation: {
      en: "`git stash` snapshots dirty tracked/untracked work (`-u`) safely and restores clean state, ready for `git stash pop` later (or `git worktree` for zero-switching isolation!).",
      ar: "يحفظ `git stash` تعديلاتك المؤقتة في مكدس آمن فتتفرغ للإصلاح ثم تعود وتستعيدها بـ `git stash pop`."
    }
  },

  // 103. sess-se-git-branch-rebase (need 2)
  {
    id: "V2-D10F-037",
    unitId: "unit-se-version-control",
    sessionId: "sess-se-git-branch-rebase",
    domain: "Software Engineering",
    topic: "Branching Strategies",
    subtopic: "Force-With-Lease vs Force",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 0,
    question: {
      en: "After tidying your OWN private PR branch via `git rebase -i`, why is `git push --force-with-lease` vastly safer than raw `git push --force`?",
      ar: "بعد ترتيب فرعك الشخصي عبر `git rebase -i`، لماذا يُعد `git push --force-with-lease` أأمن بكثير من `--force` المجرد؟"
    },
    correct: {
      en: "Refuses overwrite if remote has unexpected new commits pushed by others",
      ar: "يرفض الرفع إذا كانت هناك التزامات جديدة رفعها زميل أو بوت CI ولم تسحبها بعد"
    },
    distractors: [
      {
        en: "Preserves original commit SHA hashes identically bypassing Git cryptographic signatures",
        ar: "يحافظ على بصمات الالتزامات الأصلية متطابقةً دون تغيير التواقيع التشفيرية"
      },
      {
        en: "Runs automated unit tests silently inside remote GitHub servers prior to branch merge",
        ar: "يشغّل اختبارات الوحدات صامتاً على خوادم GitHub قبل دمج الفرع"
      },
      {
        en: "Deletes conflicting branch tags automatically across local teammate machines simultaneously",
        ar: "يحذف وسوم الفروع المتعارضة تلقائياً لدى أجهزة بقية أفراد الفريق"
      }
    ],
    explanation: {
      en: "`--force-with-lease` verifies the remote branch tip still matches what you last fetched, blocking accidental erasure of a teammate's/bot's commit.",
      ar: "يتأكد من عدم تغير الفرع البعيد منذ آخر سحب، فيمنع دهس إصلاحات رفعها غيرك أو عدّلها البوت."
    }
  },
  {
    id: "V2-D10F-038",
    unitId: "unit-se-version-control",
    sessionId: "sess-se-git-branch-rebase",
    domain: "Software Engineering",
    topic: "Branching Strategies",
    subtopic: "Trunk-Based Development Benefits",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "How does **Trunk-Based Development (TBD)** (short 1-2 day PRs merged continually into `main` behind Feature Flags) fight 'Merge Hell'?",
      ar: "كيف يتفادى **التطوير المعتمد على الجذع (Trunk-Based Development)** (دمج فروع قصيرة العمر بمساعدة Feature Flags) جحيم التعارضات؟"
    },
    correct: {
      en: "Tiny frequent integrations surface conflicts early before branches drift apart",
      ar: "الدمج المستمر السريع يكشف التداخلات فوراً قبل تباعد الشيفرة لأسابيع"
    },
    distractors: [
      {
        en: "Developers skip writing automated tests cleanly so PR pipelines execute within ten seconds",
        ar: "يتخطى المطورون كتابة الاختبارات الآلية كي تنتهي خطوط الدمج في عشر ثوانٍ"
      },
      {
        en: "Every team isolates code onto 3-month feature branches preventing any main commits",
        ar: "يعزل كل فريق شيفرته في فروع تستمر 3 أشهر مانعاً أي التزام على الفرع الرئيسي"
      },
      {
        en: "Git automatically disables three-way merge checks whenever feature branches live briefly",
        ar: "يعطل Git فحوص الدمج الثلاثية تلقائياً متى كانت الفروع قصيرة العمر"
      }
    ],
    explanation: {
      en: "Long-lived branches let two features rewrite the same files silently for weeks; tiny continuous trunk integrations stay cheap to reconcile.",
      ar: "كلما قصُر عمر الفرع وتكرر الدمج صغرت الفوارق وسهُل التكامل، مع إخفاء الميزات غير المكتملة بـ Feature Flags."
    }
  },

  // 104. sess-se-git-prs-bisect (need 2)
  {
    id: "V2-D10F-039",
    unitId: "unit-se-version-control",
    sessionId: "sess-se-git-prs-bisect",
    domain: "Software Engineering",
    topic: "PRs, Conflicts & Bisect",
    subtopic: "Resolving Merge Conflicts Properly",
    difficulty: "easy",
    type: "debugging",
    slotIndex: 2,
    question: {
      en: "During a three-way merge conflict on a billing module, what reckless mistake corrupts teammates' work completely?",
      ar: "أثناء حل تعارض دمج في ملف فواتير مهم، ما التصرف المتهور الذي يمحو عمل زميلك عن طريق الخطأ؟"
    },
    correct: {
      en: "Blindly picking 'Accept Current/Ours' everywhere without reading peer code",
      ar: "الضغط أعمى على 'قبول تغييراتي Ours' في كل الملفات دون فهم كود الآخرين"
    },
    distractors: [
      {
        en: "Removing `<<<<<<<`, `=======`, `>>>>>>>` markers cleanly after combining both edits",
        ar: "إزالة علامات التعارض نهائياً بعد دمج منطق التعديلين معاً بعناية"
      },
      {
        en: "Executing full unit tests plus build verification locally prior to `git merge --continue`",
        ar: "تشغيل كافة الاختبارات والبناء محلياً قبل إتمام خطوة استكمال الدمج"
      },
      {
        en: "Pairing briefly with the commit author to preserve both bugfix and refactor invariants",
        ar: "مراجعة التعارض مع مؤلف الالتزام الآخر لضمان حفظ كلا الإصلاحين بأمان"
      }
    ],
    explanation: {
      en: "Blind 'Accept Ours' silently deletes peer bugfixes; read both diffs carefully, integrate both behaviors, and run tests before committing!",
      ar: "اختيار طرف واحد دون فهم يحذف ميزات أو إصلاحات مهمة رفعها الفريق؛ اقرأ الفروق وادمجها ثم اختبر."
    }
  },
  {
    id: "V2-D10F-040",
    unitId: "unit-se-version-control",
    sessionId: "sess-se-git-prs-bisect",
    domain: "Software Engineering",
    topic: "PRs, Conflicts & Bisect",
    subtopic: "Bisect Logarithmic Count",
    difficulty: "easy",
    type: "complexity",
    slotIndex: 3,
    question: {
      en: "If a bug broke somewhere across `512` commits between `v1.0` (good) and `HEAD` (bad), roughly how many checkouts does `git bisect` take to pinpoint the exact bad commit?",
      ar: "إذا ظهر عطل عبر `512` التزاماً بين `v1.0` السليم و `HEAD` المعطل، كم خطوة تقريباً يحتاج `git bisect` لتحديد الالتزام المسبب؟"
    },
    correct: {
      en: "Around ~9 steps (`log2(512) = 9` binary search)",
      ar: "نحو ~9 خطوات فقط (`log2(512) = 9` بالبحث الثنائي)"
    },
    distractors: [
      {
        en: "512 sequential full checkout builds walking linearly backwards one commit per step",
        ar: "512 فحصاً متتالياً بالتراجع التزاماً واحداً في كل مرة حتى العثور على العطل"
      },
      {
        en: "Roughly 64 branch checks since Git bisect halves strictly once every eight commits",
        ar: "قرابة 64 فحصاً لأن أداة bisect تقسم مرة واحدة فقط كل ثمانية التزامات"
      },
      {
        en: "Only 1 hash comparison because commits tag broken functions inside `.git/objects`",
        ar: "مقارنة تجزئة واحدة فقط لأن الالتزامات توسِم الدوال المكسورة داخل الكائنات"
      }
    ],
    explanation: {
      en: "`git bisect` binary-searches the linear/DAG history (`log2(N)`): 9 steps out of 512, 10 steps out of 1,024!",
      ar: "تطبق `git bisect` البحث الثنائي على تاريخ الالتزامات فتقزم البحث من مئات المرات إلى `log2(N)` خطوة."
    }
  },

  // 105. sess-se-cicd-pipelines (need 2)
  {
    id: "V2-D10F-041",
    unitId: "unit-se-cicd-deployment",
    sessionId: "sess-se-cicd-pipelines",
    domain: "Software Engineering",
    topic: "CI/CD Pipelines",
    subtopic: "Idempotent DB Migrations",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 0,
    question: {
      en: "Why should CI/CD deployment scripts apply **versioned schema migrations** (`__EFMigrationsHistory` / `Flyway`) rather than manually clicking column edits in Production UI?",
      ar: "لماذا تعتمد خطوط النشر على **تهجيرات القاعدة المؤرخة والمُتتبعة** بدلاً من تعديل الجداول يدوياً في واجهة الإنتاج؟"
    },
    correct: {
      en: "Repeatable, auditable, ordered across Dev/Staging/Prod parity cleanly",
      ar: "قابلة للتكرار والمراجعة والتطبيق بالترتيب نفسه عبر التطوير والاختبار والإنتاج"
    },
    distractors: [
      {
        en: "Manual database clicks bypass PostgreSQL write-ahead logging protecting tables from locks",
        ar: "تتجاوز النقرات اليدوية سجل الكتابة المسبقة لحماية الجداول من الأقفال"
      },
      {
        en: "Versioned SQL files compile C# entity classes dynamically eliminating backend builds",
        ar: "تترجم ملفات SQL المؤرخة أصناف الكيانات ديناميكياً مغنيةً عن بناء الخادم"
      },
      {
        en: "Schema migration tables automatically back up multi-terabyte media assets into S3",
        ar: "تنسخ جداول التهجير ملفات الوسائط الضخمة احتياطياً إلى التخزين السحابي تلقائياً"
      }
    ],
    explanation: {
      en: "Code-reviewed migrations run identically on every environment (`dev -> staging -> prod`), stopping 'works on my DB' drift outages.",
      ar: "التهجير الموثق يضمن تطابق بنية الجداول في جميع البيئات دون أخطاء بشرية أو أعمدة منسية."
    }
  },
  {
    id: "V2-D10F-042",
    unitId: "unit-se-cicd-deployment",
    sessionId: "sess-se-cicd-pipelines",
    domain: "Software Engineering",
    topic: "CI/CD Pipelines",
    subtopic: "Fail-Fast Pipeline Stage Ordering",
    difficulty: "easy",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "Why do fast CI pipelines order checks as: `Lint & Typecheck (10s) -> Unit Tests (25s) -> Integration & Build (2m) -> E2E UI (6m)`?",
      ar: "لماذا يرتب خط التكامل المستمر الفحوص: `تدقيق الأنواع 10ث -> اختبارات الوحدة 25ث -> تكامل وبناء -> E2E`؟"
    },
    correct: {
      en: "Fail Fast saves CI compute & notifies devs immediately on simple syntax errors",
      ar: "الفشل المبكر يوفّر وقت الخادم وينبه المطور خلال ثوانٍ لأخطاء الكتابة أو المنطق البسيطة"
    },
    distractors: [
      {
        en: "Browser E2E tests cannot compile JavaScript bundles unless linters rewrite TypeScript asts",
        ar: "تعجز اختبارات المتصفح عن البناء ما لم يُعِد المدقق كتابة شجرة الصياغة أولاً"
      },
      {
        en: "Executing slow UI tests first guarantees faster network caching for unit test packages",
        ar: "تشغيل اختبارات الواجهة البطيئة أولاً يسرّع تخزين الحزم لاختبارات الوحدة لاحقاً"
      },
      {
        en: "Integration stages lock shared GitHub runners exclusively until E2E traces fail cleanly",
        ar: "تحجز مراحل التكامل المشغّلات حصرياً حتى تنتهي تتبعات E2E بالفشل"
      }
    ],
    explanation: {
      en: "Running the fastest cheapest verification first stops doomed commits in 15 seconds instead of burning 8 minutes in E2E VMs.",
      ar: "وضع الفحوص السريعة في المقدمة يعطي تغذية راجعة فورية ويوفر موارد الـ CI."
    }
  },

  // 106. sess-se-cicd-deploy-containers (need 2)
  {
    id: "V2-D10F-043",
    unitId: "unit-se-cicd-deployment",
    sessionId: "sess-se-cicd-deploy-containers",
    domain: "Software Engineering",
    topic: "Deployment & Containers",
    subtopic: "Readiness vs Liveness Probes",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "In Kubernetes deployments, how do a **Liveness Probe** and a **Readiness Probe** serve two distinct reliability goals?",
      ar: "في Kubernetes، ما الفرق العملي بين فحص **Liveness Probe** وفحص **Readiness Probe**؟"
    },
    correct: {
      en: "Liveness restarts deadlocked pods; Readiness stops routing traffic temporarily",
      ar: "Liveness يعيد تشغيل الحاوية العالقة؛ وReadiness يوقف توجيه الطلبات لها مؤقتاً"
    },
    distractors: [
      {
        en: "Readiness kills stuck containers instantly while Liveness merely buffers HTTP traffic silently",
        ar: "يقتل Readiness الحاويات المتوقفة فوراً بينما يخزن Liveness طلبات HTTP صامتاً"
      },
      {
        en: "Both identically kill and respawn Docker images every ten seconds under normal traffic",
        ar: "كلاهما يقتل ويعيد إنشاء صور Docker بالطريقة نفسها كل عشر ثوانٍ"
      },
      {
        en: "Readiness scales database replicas vertically whereas Liveness deploys CSS static bundles",
        ar: "يوسّع Readiness نسخ القاعدة رأسياً بينما ينشر Liveness ملفات التنسيق الثابتة"
      }
    ],
    explanation: {
      en: "Never restart a pod just because its DB pool is warming up (fail Readiness so LB skips it cleanly!); reserve Liveness for genuine irrecoverable deadlock restarts.",
      ar: "إذا انشغلت الحاوية أو انتظرت التهيئة، تمنع Readiness إرسال الزوار لها دون قتلها عبثاً، بينما يعالج Liveness الجمود الكامل."
    }
  },
  {
    id: "V2-D10F-044",
    unitId: "unit-se-cicd-deployment",
    sessionId: "sess-se-cicd-deploy-containers",
    domain: "Software Engineering",
    topic: "Deployment & Containers",
    subtopic: "Env Config Parity (12-Factor)",
    difficulty: "easy",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "How does storing configuration (`DB_URL`, `STRIPE_KEY`, `API_BASE`) in **Environment Variables** instead of hardcoded branches follow the Twelve-Factor App?",
      ar: "كيف يتوافق حفظ الإعدادات والمفاتيح في **متغيرات البيئة (Env Vars)** بدلاً من تثبيتها بالكود مع معيار Twelve-Factor App؟"
    },
    correct: {
      en: "Strict separation allows the exact same immutable image across all stages",
      ar: "عزل الإعدادات يسمح بنشر نفس صورة الحاوية المبنية عبر الاختبار والإنتاج بأمان"
    },
    distractors: [
      {
        en: "Environment variables automatically embed database passwords permanently inside Git commits",
        ar: "تُدرج متغيرات البيئة كلمات مرور القاعدة دائماً داخل التزامات Git"
      },
      {
        en: "Compiling environment keys inside JS bundles speeds up browser CDN rendering significantly",
        ar: "تضمين المفاتيح في حزم الواجهة يسرّع رسم المتصفح بشكل ملحوظ جداً"
      },
      {
        en: "Containers ignore external env configs unless source projects recompile cleanly per deploy",
        ar: "تتجاهل الحاويات الإعدادات الخارجية ما لم يُعد بناء المصدر عند كل نشر"
      }
    ],
    explanation: {
      en: "One signed Docker digest tested in Staging promotes straight to Production cleanly with zero rebuilds and zero leaked secrets in Git.",
      ar: "لا يُعاد بناء الكود عند الانتقال بين البيئات ولا تتسرب الأسرار داخل المستودع."
    }
  },

  // 107. sess-se-maint-lehman-refactor (need 2)
  {
    id: "V2-D10F-045",
    unitId: "unit-se-maintenance-evolution",
    sessionId: "sess-se-maint-lehman-refactor",
    domain: "Software Engineering",
    topic: "Maintenance & Refactoring",
    subtopic: "Never Mix Refactor + Feature Commits",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Why does Kent Beck recommend using **two distinct commits** ('Two Hats': Restructuring/Refactoring first, THEN Adding Behavior) rather than mixing both inside one giant edit?",
      ar: "لماذا يُنصح في العمل الاحترافي بالفصل في التزامين ('قبعتان': إعادة الهيكلة أولاً ثم إضافة الميزة ثانياً) بدل دمجهما معاً؟"
    },
    correct: {
      en: "Keeps diffs clean, isolates regressions, and lets existing tests validate refactor",
      ar: "يحافظ على نقاء الفروق ويتيح للاختبارات الحالية التأكد من ثبات السلوك قبل الإضافة"
    },
    distractors: [
      {
        en: "Git version control rejects commits touching both class definitions and test specifications",
        ar: "يرفض نظام Git أي التزام يمس تعريفات الأصناف وملفات الاختبار معاً"
      },
      {
        en: "Renaming private helper symbols breaks SQL primary key indexes across live databases",
        ar: "تغيير أسماء الدوال الخاصة يكسر فهارس المفاتيح الأساسية في قواعد البيانات"
      },
      {
        en: "Separating hats disables static analyzers until final release branches merge into main",
        ar: "فصل الخطوات يعطل أدوات التحليل الساكن حتى دمج فرع الإصدار النهائي"
      }
    ],
    explanation: {
      en: "Commit 1 restructures cleanly while ALL existing tests stay green; Commit 2 adds minimal new logic cleanly with focused review.",
      ar: "التزام إعادة الهيكلة يضمن بقاء السلوك مطابقاً عبر نجاح الاختبارات القائمة، ثم يأتي التزام الميزة الجديدة بوضوح تام."
    }
  },
  {
    id: "V2-D10F-046",
    unitId: "unit-se-maintenance-evolution",
    sessionId: "sess-se-maint-lehman-refactor",
    domain: "Software Engineering",
    topic: "Maintenance & Refactoring",
    subtopic: "Deprecating Breaking APIs Safely",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "Mobile clients still use API `v1/users/profile` returning `fullName`, while web wants `displayName`. How do you evolve without breaking older mobile apps overnight?",
      ar: "ما زالت تطبيقات الهاتف تقرأ حقل `fullName` من `v1/profile` وتريد إضافة `displayName`. كيف تطور الـ API دون تحطيم النسخ القديمة؟"
    },
    correct: {
      en: "Keep backward compatibility / add field or version `/v2` with sunset window",
      ar: "الإبقاء على التوافق الخلفي بإضافة الحقل أو إصدار `/v2` مع مهلة إيقاف معلنة"
    },
    distractors: [
      {
        en: "Rename JSON keys immediately on Friday blocking older mobile binaries from authenticating",
        ar: "تبديل اسم الحقل فوراً مما يعطل نسخ الهاتف الأقدم عن المصادقة والعمل"
      },
      {
        en: "Require every mobile app user worldwide to compile updated C# backends locally first",
        ar: "إلزام كل مستخدمي الهواتف عالمياً ببناء خوادم محلية محدثة أولاً"
      },
      {
        en: "Return HTML error strings cleanly whenever mobile User-Agents lack latest v2 tokens",
        ar: "إرجاع صفحات خطأ HTML كلما افتقد وكيل الهاتف لرموز الإصدار الثاني"
      }
    ],
    explanation: {
      en: "Additive changes (keeping `fullName` alongside `displayName` or dual-serving `/v1` and `/v2` with deprecation headers) let users upgrade smoothly.",
      ar: "التوسع دون حذف الحقول القائمة أو توفير إصدار v2 بفترة انتقالية يمنع توقف التطبيقات المثبتة لدى المستخدمين."
    }
  },

  // 108. sess-se-maint-observability-postmortem (need 2)
  {
    id: "V2-D10F-047",
    unitId: "unit-se-maintenance-evolution",
    sessionId: "sess-se-maint-observability-postmortem",
    domain: "Software Engineering",
    topic: "Observability & SRE",
    subtopic: "Correlation ID Across Hops",
    difficulty: "easy",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "When tracing one failing checkout across Gateway -> Auth -> Payments -> DB among 50,000 concurrent requests/min, how do teams isolate ONLY that user's logs?",
      ar: "عند تتبع طلب دفع فاشل عبر عدة خدمات وسط 50 ألف طلب متزامن في الدقيقة، كيف تعزل سجلات ذلك الطلب وحده؟"
    },
    correct: {
      en: "Propagate unique `traceId / correlationId` header through every service & log",
      ar: "تمرير معرّف تتبع فريد (`traceId / correlationId`) عبر كل خدمة وتسجيله في كل سطر سجل"
    },
    distractors: [
      {
        en: "Match user clock timestamps approximately within +/- five seconds across hosts cleanly",
        ar: "مطابقة الساعات الزمنية للخوادم تقريبياً بفارق +- خمس ثوانٍ عبر الأجهزة"
      },
      {
        en: "Pause production microservice load balancers briefly so strictly one request runs live",
        ar: "إيقاف موازنات الحمل الإنتاجية مؤقتاً لتنفيذ طلب واحد فقط أثناء الفحص"
      },
      {
        en: "Log unredacted full user credit card payloads directly into public console outputs",
        ar: "طباعة بيانات البطاقات الائتمانية كاملةً في سجلات الخادم العامة"
      }
    ],
    explanation: {
      en: "W3C `traceparent` / `X-Correlation-ID` binds every downstream span & JSON log record to one searchable ID.",
      ar: "ربط السجلات والمقاطع بمعرّف تتبع موحد يكشف مسار الطلب الكامل وموضع تأخره أو فشله في لحظة."
    }
  },
  {
    id: "V2-D10F-048",
    unitId: "unit-se-maintenance-evolution",
    sessionId: "sess-se-maint-observability-postmortem",
    domain: "Software Engineering",
    topic: "Observability & SRE",
    subtopic: "P99 Tail vs Mean Latency",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "An endpoint reports a fast **Mean latency = 25 ms**, yet `p99 = 3,800 ms`! Why does relying ONLY on averages hide severe real-user pain?",
      ar: "يُظهر مسار API **متوسط سرعة 25 ms**، بينما **p99 = 3,800 ms**! لماذا يخفي الاعتماد على المتوسط وحده معاناة حقيقية؟"
    },
    correct: {
      en: "99 fast cache hits mask 1 slow GC/DB timeout hitting heavy customers",
      ar: "99 استجابة سريعة من الكاش تخفي معاناة 1% من الطلبات بسبب بطء قفل أو قاعدة"
    },
    distractors: [
      {
        en: "Mean calculations divide latencies inversely making tail requests look four times faster",
        ar: "تقسم حسابات المتوسط الأزمنة عكسياً فتبدو ذيول الطلبات أسرع بأربع مرات"
      },
      {
        en: "P99 latency reflects purely unauthenticated robot crawler scans rather than signed sessions",
        ar: "تعكس نسبة p99 مسح عناكب الويب غير المسجلة فقط لا جلسات المستخدمين"
      },
      {
        en: "HTTP/2 multiplexing drops 1% of tail packets automatically ensuring low median delay",
        ar: "يسقط HTTP/2 واحد بالمئة من الرزم البطيئة تلقائياً لحفظ انخفاض الوسيط"
      }
    ],
    explanation: {
      en: "If a single page renders 50 API calls, even a 1% slow rate gives ~40% of real page loads (`1 - 0.99^50`) a multi-second stall!",
      ar: "لو احتوت الشاشة عدة طلبات أو تكرر استخدام المستخدم للصفحة فسيصطدم حتماً بذيل التأخير p99 (خاصةً للعملاء أصحاب البيانات الأكبر!)."
    }
  },

  // 109. sess-sys-scaling-loadbalancer (need 2)
  {
    id: "V2-D10F-049",
    unitId: "unit-system-design",
    sessionId: "sess-sys-scaling-loadbalancer",
    domain: "Software Engineering",
    topic: "Scaling & Load Balancing",
    subtopic: "L7 Reverse Proxy Offloading",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "How does placing an L7 Reverse Proxy (`Nginx / Envoy / Cloudflare`) in front of stateless app servers improve CPU headroom besides distributing load?",
      ar: "كيف يخفف وضع وكيل عكسي L7 أمام خوادم التطبيق الحمل عنها إلى جانب توزيع الطلبات؟"
    },
    correct: {
      en: "Offloads TLS termination, gzip/brotli compression, HTTP caching & limits",
      ar: "يتولى فك تشفير TLS وضغط الاستجابات وحفظ الملفات الثابتة وتحديد المعدل"
    },
    distractors: [
      {
        en: "Compiles runtime TypeScript JSX pages directly into kernel C pointers on port 443",
        ar: "يترجم صفحات JSX مباشرةً إلى مؤشرات C في النواة على المنفذ 443"
      },
      {
        en: "Maintains global strongly-consistent distributed SQL transactions inside proxy RAM cleanly",
        ar: "يدير معاملات SQL الموزعة المتسقة بقوة داخل ذاكرة الوكيل العشوائية"
      },
      {
        en: "Disables Keep-Alive persistent sockets eliminating concurrent client TCP pools completely",
        ar: "يعطل اتصالات Keep-Alive المستمرة لإلغاء تجمعات TCP المتزامنة كلياً"
      }
    ],
    explanation: {
      en: "Centralizing TLS termination, WAF rules, gzip compression, and slowloris buffering on L7 proxies frees app workers cleanly for business logic.",
      ar: "تفريغ مهام الشبكة المتكررة (TLS، الضغط، الحماية) للوكيل يحافظ على خوادم المنطق سريعة ورشيقة."
    }
  },
  {
    id: "V2-D10F-050",
    unitId: "unit-system-design",
    sessionId: "sess-sys-scaling-loadbalancer",
    domain: "Software Engineering",
    topic: "Scaling & Load Balancing",
    subtopic: "Consistent Hash Ring Clockwise Walk",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 1,
    question: {
      en: "On a Consistent Hashing ring `[0..359]`, nodes sit at `A=30, B=140, C=270`. Which cache node owns key hash `k=290`, and which owns `k=10`?",
      ar: "على حلقة التجزئة المتسقة `[0..359]` توجد العقد عند `A=30, B=140, C=270`. أي عقدة تخدم المفتاح `290` وأيها تخدم `10` (باتجاه عقارب الساعة)؟"
    },
    correct: {
      en: "Both wrap around clockwise cleanly to Node `A` (at 30)",
      ar: "كلاهما يدور مع عقارب الساعة ويصل إلى العقدة `A` (عند 30)"
    },
    distractors: [
      {
        en: "Key 290 stays on C (at 270) while key 10 wraps counterclockwise to Node C",
        ar: "يبقى المفتاح 290 عند C (270) بينما يعود المفتاح 10 عكس العقارب للعقدة C"
      },
      {
        en: "Key 290 hashes onto B using modular division remainder over three physical nodes",
        ar: "يُوزَّع المفتاح 290 إلى B عبر باقي القسمة على ثلاث عقد فيزيائية"
      },
      {
        en: "Ring rejects integer keys exceeding the maximum server coordinate 270 completely",
        ar: "ترفض الحلقة أي مفاتيح تفوق أكبر إحداثي خادم موجود وهو 270 تماماً"
      }
    ],
    explanation: {
      en: "Walking clockwise from `290 -> 359 -> 0 -> 30` lands on Node A; walking clockwise from `10 -> 30` also lands first on Node A!",
      ar: "في التجزئة المتسقة نسير باتجاه عقارب الساعة على الحلقة الدائرية حتى نصادف أول خادم (A عند 30)."
    }
  },

  // 110. sess-sys-caching-cdn (need 2)
  {
    id: "V2-D10F-051",
    unitId: "unit-system-design",
    sessionId: "sess-sys-caching-cdn",
    domain: "Software Engineering",
    topic: "CDNs & Caching",
    subtopic: "Hot Key Skew Mitigation",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "A celebrity breaking-news post generates `400,000 req/s` to ONE Redis shard holding `post:991`, maxing out that shard's single CPU thread. How do teams scale beyond one hot shard?",
      ar: "منشور عاجل لخبر شهير يجلب `400 ألف طلب/ثانية` لمفتاح واحد في Redis فتنفجر نواة ذلك الخادم. كيف تتغلب على اختناق المفتاح الساخن؟"
    },
    correct: {
      en: "Add short-TTL local in-app L1 cache +/or replicated key suffix shards",
      ar: "إضافة كاش محلي قصير العمر داخل خوادم التطبيق مع نسخ المفتاح بملاحق موزعة"
    },
    distractors: [
      {
        en: "Drop key TTL down to 1 millisecond forcing PostgreSQL direct reads every millisecond",
        ar: "خفض مهلة TTL إلى 1 ملي ثانية لإجبار القراءة المباشرة من Postgres باستمرار"
      },
      {
        en: "Replace Consistent Hashing cleanly with single-node LRU eviction locks everywhere",
        ar: "استبدال التجزئة المتسقة بأقفال إزالة LRU على عقدة وحيدة في الشبكة"
      },
      {
        en: "Force client browsers cleanly into bypassing CDN edge servers on public assets",
        ar: "إجبار متصفحات العملاء على تجاوز خوادم حافة CDN للأصول العامة"
      }
    ],
    explanation: {
      en: "Caching hot read-only keys for 1-5s inside each app server's local RAM (`L1`) or reading across `key#0..#9` shards absorbs million-QPS spikes cleanly.",
      ar: "كاش L1 المحلي لثانيتين مع تقسيم النسخ المنسوخة (`#0..#9`) يوزع القراءة الخارقة دون إنهاك شظية واحدة."
    }
  },
  {
    id: "V2-D10F-052",
    unitId: "unit-system-design",
    sessionId: "sess-sys-caching-cdn",
    domain: "Software Engineering",
    topic: "CDNs & Caching",
    subtopic: "Cache-Control Public vs Private",
    difficulty: "medium",
    type: "debugging",
    slotIndex: 3,
    question: {
      en: "Why MUST personalized API responses (`/api/users/me/profile`) NEVER carry `Cache-Control: public, max-age=300` behind a shared CDN?",
      ar: "لماذا يُحظر وضع `Cache-Control: public, max-age=300` على استجابات شخصية مثل `/api/users/me` خلف شبكة CDN؟"
    },
    correct: {
      en: "Shared CDN caches User A's private profile and serves it cleanly to User B",
      ar: "يخزّن الـ CDN بيانات المستخدم A الخاصة ويعرضها بالخطأ للمستخدم B"
    },
    distractors: [
      {
        en: "Shared edge servers compress public HTTP headers stripping cookies automatically cleanly",
        ar: "تضغط خوادم الحافة ترويسات HTTP العامة وتحذف الكوكيز تلقائياً بانتظام"
      },
      {
        en: "Mobile browsers reject HTTPS TLS certificates on private authenticated JSON responses",
        ar: "ترفض متصفحات الهواتف شهادات TLS على استجابات JSON الخاصة الموثقة"
      },
      {
        en: "Public max-age forces origin databases to drop active read replica pools silently",
        ar: "تجبر المهلة العامة قواعد البيانات على إيقاف نسخ القراءة النشطة صامتاً"
      }
    ],
    explanation: {
      en: "Personalized/authorized endpoints MUST return `Cache-Control: private, no-store` (or `Vary: Authorization` safely when appropriate) so shared CDNs never leak user data.",
      ar: "البيانات الحساسة يجب أن تحمل `private, no-store` وإلا سيتبادل الغرباء ملفات بعضهم عبر كاش الحافة!"
    }
  },

  // 111. sess-sys-sharding-cap (need 2)
  {
    id: "V2-D10F-053",
    unitId: "unit-system-design",
    sessionId: "sess-sys-sharding-cap",
    domain: "Software Engineering",
    topic: "Replication & Sharding",
    subtopic: "Directory Lookup vs Hash Shard",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Comparing **Algorithmic Hash Sharding (`shard = hash(id) % K`)** vs a **Lookup Directory Service**, what operational strength does Directory-based Sharding give?",
      ar: "بمقارنة **التجزئة الخوارزمية** مع **خدمة دليل البحث (Directory Sharding)**، ما الميزة التشغيلية التي يمنحها الدليل؟"
    },
    correct: {
      en: "Lets you migrate/isolate VIP mega-tenants onto dedicated shards transparently",
      ar: "يسمح بنقل عميل ضخم لشظية مستقلة أو إعادة التوازن دون تغيير صيغة التجزئة"
    },
    distractors: [
      {
        en: "Eliminates network lookups completely inside app routers saving every external jump",
        ar: "يلغي الاستعلامات الشبكية كلياً داخل موجهات التطبيق موفراً كل القفزات الخارجية"
      },
      {
        en: "Enables ACID multi-shard SQL foreign keys automatically across unrelated Postgres hosts",
        ar: "يمكّن المفاتيح الأجنبية عبر الشظايا تلقائياً بين خوادم Postgres المستقلة"
      },
      {
        en: "Removes single points of failure completely even without replicating the lookup directory",
        ar: "يزيل نقاط الفشل الوحيدة تماماً حتى دون نسخ احتياطي لخدمة الدليل نفسها"
      }
    ],
    explanation: {
      en: "Directory mapping lets ops move heavy hot tenants dynamically, provided the directory itself is replicated/cached heavily so it isn't a bottleneck or SPOF.",
      ar: "جدول التوجيه يمنح مرونة قصوى في عزل الحوت (Mega-tenant)، شريطة تخزينه في الكاش ونسخه للحماية."
    }
  },
  {
    id: "V2-D10F-054",
    unitId: "unit-system-design",
    sessionId: "sess-sys-sharding-cap",
    domain: "Software Engineering",
    topic: "Replication & Sharding",
    subtopic: "Eventual Consistency Resolution CRDT",
    difficulty: "hard",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "In an AP shopping cart (`Dynamo`) allowing concurrent offline adds from a user's phone (`+Apple`) and laptop (`+Milk`) during a network split, why is naive **Last-Write-Wins (LWW)** dangerous compared to **CRDTs**?",
      ar: "في سلة تسوق بتوافر عالٍ (AP) أثناء انقسام شبكة أُضيف فيها تفاح من الهاتف وحليب من الحاسوب، لماذا يَخسر **LWW** مقارنةً بـ **CRDTs**؟"
    },
    correct: {
      en: "LWW silently deletes one sibling add; OR-Set CRDT merges both cleanly",
      ar: "LWW يمسح إحدى الإضافتين صامتاً؛ بينما CRDT يدمجهما رياضياً بدقة دون ضياع"
    },
    distractors: [
      {
        en: "CRDTs enforce blocking Paxos consensus stalling phone writes until laptops reconnect",
        ar: "تفرض CRDTs إجماعاً معطلاً يوقف كتابات الهاتف حتى يعود اتصال الحاسوب"
      },
      {
        en: "Last-Write-Wins doubles cart network bandwidth encrypting conflicting timestamps locally",
        ar: "يضاعف LWW عرض نطاق الشبكة مشفراً الطوابع الزمنية المتعارضة محلياً"
      },
      {
        en: "Clock drift guarantees LWW always preserves every concurrent item inserted by peers",
        ar: "يضمن انحراف الساعات أن يحتفظ LWW دائماً بكل عنصر مضاف بالتزامن"
      }
    ],
    explanation: {
      en: "Conflict-Free Replicated Data Types (like G-Counter / OR-Set) satisfy mathematical commutativity + associativity so replicas converge cleanly without losing concurrent adds.",
      ar: "تضمن بنى CRDTs اندماج التعديلات المتوازية رياضياً بصورة حتمية عند عودة الاتصال دون خسارة."
    }
  },

  // 112. sess-sys-queues-casestudies (need 2)
  {
    id: "V2-D10F-055",
    unitId: "unit-system-design",
    sessionId: "sess-sys-queues-casestudies",
    domain: "Software Engineering",
    topic: "Queues & Case Studies",
    subtopic: "301 vs 302 Redirect in URL Shortener",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "In a URL Shortener (`bit.ly` clone), why pick HTTP **`302 Found` (Temporary)** instead of **`301 Moved Permanently`** if you sell live per-click analytics?",
      ar: "في مختصر الروابط (`bit.ly`)، لماذا تختار كود **`302 Temporary`** بدلاً من **`301 Permanent`** إذا كنت تحسب نقرات الزوار بدقة؟"
    },
    correct: {
      en: "301 tells browsers to cache redirect forever bypassing your tracking server",
      ar: "301 يأمر المتصفح بحفظ التحويل وتجاهل خادمك مستقبلاً فتضيع إحصائيات النقرات"
    },
    distractors: [
      {
        en: "HTTP 301 forbids Base62 alphanumeric path slugs shorter than twelve ASCII characters",
        ar: "يمنع كود 301 استخدام المعرفات المختصرة بترميز Base62 الأقصر من اثني عشر حرفاً"
      },
      {
        en: "302 redirects automatically compress destination TLS handshakes cutting speed in half",
        ar: "يضغط تحويل 302 مصافحات TLS للوجهة مقلصاً زمن الفتح إلى النصف"
      },
      {
        en: "Browsers strip query UTM tags strictly on 302 hops preserving them only on 301",
        ar: "تحذف المتصفحات وسوم التحليل UTM في 302 وتحفظها فقط مع 301"
      }
    ],
    explanation: {
      en: "Choosing 301 slashes your server QPS (cached on clients/CDNs), whereas 302 routes hits back through your server so analytics counters stay exact (or emit `no-store`!).",
      ar: "301 يريح الخادم لأن المتصفح يقفز للرابط الأصلي مباشرة بعدها؛ أما 302 فيُمرّر كل نقرة عبرك لعدّها."
    }
  },
  {
    id: "V2-D10F-056",
    unitId: "unit-system-design",
    sessionId: "sess-sys-queues-casestudies",
    domain: "Software Engineering",
    topic: "Queues & Case Studies",
    subtopic: "Kafka Consumer Group Parallelism",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "In Apache Kafka, topic `orders` has **6 Partitions**, and your Consumer Group currently runs **10 worker instances**. What happens to the extra 4 workers?",
      ar: "في Kafka، موضوع `orders` يملك **6 أقسام (Partitions)** ومجموعة المستهلكين تشغل **10 عمال**. ما مصير العمال الأربعة الزائدين؟"
    },
    correct: {
      en: "4 workers sit idle cleanly since at most 1 consumer per partition is allowed",
      ar: "يبقى 4 عمال خاملين لأن القسم الواحد يقرأه مستهلك واحد فقط داخل نفس المجموعة"
    },
    distractors: [
      {
        en: "Kafka splits each partition dynamically into sub-offsets feeding all ten workers equally",
        ar: "يقسم Kafka كل قسم تلقائياً لإزاحات فرعية لتغذية كافة العمال العشرة بالتساوي"
      },
      {
        en: "All ten workers read identical messages racing each other without consumer offsets",
        ar: "يقرأ جميع العمال العشرة الرسائل ذاتها متسابقين دون فهارس استهلاك"
      },
      {
        en: "Extra idle workers corrupt broker ZooKeeper leader leases shutting the cluster cleanly",
        ar: "يفسد العمال الإضافيون عقود القيادة في الوسيط ويوقفون الكتلة تماماً"
      }
    ],
    explanation: {
      en: "Max consumer concurrency inside 1 consumer group equals the topic's Partition Count (to scale further, increase partitions cleanly).",
      ar: "القسم هو وحدة التوازي والحفاظ على الترتيب في Kafka؛ لذا لا يشارك قسماً واحداً عاملان داخل المجموعة نفسها."
    }
  },

  // 113. sess-sd-scalability-load-balancing (need 2)
  {
    id: "V2-D10F-057",
    unitId: "unit-system-design-distributed",
    sessionId: "sess-sd-scalability-load-balancing",
    domain: "system-design",
    topic: "Distributed Scaling",
    subtopic: "Consistent Hashing Bounded Loads",
    difficulty: "hard",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Even with Virtual Nodes on a Consistent Hash Ring, one ultra-hot partition key can overload a backend node. How does **Consistent Hashing with Bounded Loads** stop cascading collapse?",
      ar: "حتى مع العقد الافتراضية على حلقة التجزئة، قد ينهك مفتاح شديد السخونة خادماً وحيداً. كيف يمنع **Bounded Loads** الانهيار المتتالي؟"
    },
    correct: {
      en: "Caps max load at `c * avgLoad` (c~1.25), spilling excess to next ring node",
      ar: "يضع سقفاً أقصى لحمل العقدة ويمرّر الفائض للعقدة التالية على الحلقة"
    },
    distractors: [
      {
        en: "Drops all excess client packets cleanly returning 500 Internal Error once CPU hits 50%",
        ar: "يسقط كافة طلبات العملاء الفائضة مرجعاً خطأ 500 بمجرد بلوغ المعالج 50%"
      },
      {
        en: "Rebuilds the entire MD5 hash ring modulus dynamically at every incoming HTTP request",
        ar: "يعيد بناء حلقة التجزئة كاملةً ديناميكياً عند كل طلب HTTP قادم"
      },
      {
        en: "Routes requests strictly via Layer-2 MAC ARP broadcasts abandoning TCP load balancers",
        ar: "يوجه الطلبات حصراً عبر إذاعة ARP متخلياً عن موازنات الحمل تماماً"
      }
    ],
    explanation: {
      en: "Introduced cleanly by Google/Vimeo engineers: if the target vnode sits above ceiling `(1+epsilon)*avg`, step clockwise smoothly to an underloaded neighbor.",
      ar: "عند تخطي العقدة لسقفها المسموح (مثلاً 1.25× المتوسط) يُمرّر الطلب مؤقتاً للجار التالي فتمنع السقوط الدومينوي."
    }
  },
  {
    id: "V2-D10F-058",
    unitId: "unit-system-design-distributed",
    sessionId: "sess-sd-scalability-load-balancing",
    domain: "system-design",
    topic: "Distributed Scaling",
    subtopic: "TLS Termination + Re-encryption mTLS",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "Why do zero-trust enterprises terminate public TLS at the L7 Gateway yet STILL enforce **mTLS (Mutual TLS)** internally between Envoy sidecars?",
      ar: "لماذا تفك المؤسسات ذات ثقة صفر TLS العام عند البوابة، ثم تفرض **mTLS المتبادل** داخلياً بين الخدمات؟"
    },
    correct: {
      en: "Cryptographic identity proves service authenticity and encrypts east-west hops",
      ar: "تثبت الهوية المشفرة للخدمتين وتمنع تنصت أو انتحال أي طرف داخل الشبكة الخاصة"
    },
    distractors: [
      {
        en: "Public Certificate Authorities prohibit load balancers from inspecting internal Kubernetes HTTP paths",
        ar: "تمنع هيئات الشهادات العامة الموازنات من فحص مسارات HTTP الداخلية"
      },
      {
        en: "Internal plaintext RPC over 10 Gbps Ethernet drops 20% of JSON packets without TLS headers",
        ar: "يسقط الاتصال الداخلي غير المشفر 20% من حزم JSON دون ترويسات TLS"
      },
      {
        en: "Browsers connect directly into internal microservice Kubernetes pods bypassing edge gateways",
        ar: "تتصل المتصفحات مباشرةً بحاويات الخدمات المصغرة متجاوزةً البوابة الطرفية"
      }
    ],
    explanation: {
      en: "Zero Trust never assumes internal VPC traffic is safe; mTLS guarantees both client & server services prove workload certificates cleanly.",
      ar: "مبدأ Zero Trust لا يثق بالشبكة الداخلية عمياء؛ mTLS يوثّق طرفي الاتصال ويشفر البيانات المتبادلة."
    }
  },

  // 114. sess-sd-cap-consistency-partition (need 2)
  {
    id: "V2-D10F-059",
    unitId: "unit-system-design-distributed",
    sessionId: "sess-sd-cap-consistency-partition",
    domain: "system-design",
    topic: "CAP & Distributed Consensus",
    subtopic: "Fencing Tokens Stop Zombie Leader",
    difficulty: "hard",
    type: "scenario",
    slotIndex: 2,
    question: {
      en: "Old Leader N1 stalls in a 15-second GC pause; Cluster elects Leader N2 (Term 7). N1 wakes up oblivious and writes stale changes to storage! How do **Fencing Tokens** block N1?",
      ar: "توقف القائد القديم N1 لثوانٍ فانتخب العنقود قائداً جديداً N2 برقم حقبة 7؛ ثم استيقظ N1 حاول الكتابة متوهماً قيادته! كيف يوقفه **Fencing Token**؟"
    },
    correct: {
      en: "Storage rejects any write carrying token < highest seen (`6 < 7` rejected!)",
      ar: "ترفض وحدة التخزين أي أمر يحمل رقماً أقل من أعلى رقم حقبة رأته (`6 < 7`)"
    },
    distractors: [
      {
        en: "Clients synchronize local NTP wall clocks monotonically within one microsecond tolerance",
        ar: "تزامن العملاء ساعات النظام NTP محلياً بدقة ميكروثانية واحدة عالمياً"
      },
      {
        en: "Kubernetes waits sixty minutes silently before allowing N2 to grant new distributed locks",
        ar: "ينتظر النظام ستين دقيقة صامتاً قبل السماح لـ N2 بمنح أقفال جديدة"
      },
      {
        en: "Replica nodes drop read availability completely whenever two write requests arrive together",
        ar: "تسقط النسخ توفر القراءة كلياً كلما وصل طلبان للكتابة في الآن ذاته"
      }
    ],
    explanation: {
      en: "Even if N1 thinks its lease stays valid due to clock drift/GC pause, the storage server checks monotonically increasing Fencing Token epochs (`token 6 < 7 -> Reject`)!",
      ar: "لا تعتمد على ساعة النواة القابلة للتأخير، بل افحص الرقم الرتيب عند المخزن الأخير نفسه ليصد الزومبي."
    }
  },
  {
    id: "V2-D10F-060",
    unitId: "unit-system-design-distributed",
    sessionId: "sess-sd-cap-consistency-partition",
    domain: "system-design",
    topic: "CAP & Distributed Consensus",
    subtopic: "Quorum Math Sloppy vs Strict",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 3,
    question: {
      en: "With `N = 5` replicas in a Dynamo cluster, suppose writes succeed at `W = 2` and reads check `R = 2` (`W + R = 4 <= 5`). Why can a read miss the latest write?",
      ar: "مع `N = 5` نسخ، إذا نجحت الكتابة في `W = 2` والقراءة من `R = 2` (`2 + 2 = 4 <= 5`)، لماذا قد تفوت القراءة أحدث قيمة؟"
    },
    correct: {
      en: "Write set `{1,2}` and Read set `{4,5}` can be completely disjoint",
      ar: "مجموعة الكتابة `{1,2}` ومجموعة القراءة `{4,5}` قد لا تتقاطعان نهائياً"
    },
    distractors: [
      {
        en: "Read quorums below three force Cassandra nodes to delete tombstone markers early",
        ar: "تجبر القراءة دون ثلاث عقد النظام على حذف علامات الحذف مبكراً"
      },
      {
        en: "Replicas 4 and 5 fail network checksums cleanly whenever write quorum equals two",
        ar: "تفشل العقدتان 4 و 5 في تدقيق الشبكة كلما ساوى نصاب الكتابة اثنين"
      },
      {
        en: "Raft consensus forces single-leader forwarding anytime W stays strictly under five",
        ar: "يفرض إجماع Raft تمرير القيادة للقائد وحده متى قل W عن خمسة"
      }
    ],
    explanation: {
      en: "By the Pigeonhole Principle, overlap requires `W + R > N` (e.g., W=3, R=3 -> at least 1 overlapping replica holds latest timestamp).",
      ar: "لضمان تداخل أكيد بين مجموعتي الكتابة والقراءة يجب تحقق `W + R > N`."
    }
  },

  // 115. sess-sd-queues-observability (need 2)
  {
    id: "V2-D10F-061",
    unitId: "unit-system-design-distributed",
    sessionId: "sess-sd-queues-observability",
    domain: "system-design",
    topic: "Queues & Observability",
    subtopic: "Circuit Breaker Open Half-Open",
    difficulty: "medium",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "Why does an upstream **Circuit Breaker** transition periodically from `OPEN` (failing fast immediately) into `HALF-OPEN` after a cooldown?",
      ar: "لماذا ينتقل **قاطع الدائرة (Circuit Breaker)** دورياً من حالة `OPEN` (رفض فوري) إلى `HALF-OPEN` بعد مهلة؟"
    },
    correct: {
      en: "Sends a few canary probes safely to detect when downstream service recovers",
      ar: "يمرّر عدداً محدوداً من الطلبات لاختبار هل تعافت الخدمة المصابة أم لا"
    },
    distractors: [
      {
        en: "Flushes every queued dead-letter Kafka offset silently ignoring dropped events forever",
        ar: "يفرّغ كل رسائل طابور الفشل صامتاً متجاهلاً الأحداث الساقطة للأبد"
      },
      {
        en: "Doubles client retry concurrency bursts intentionally overloading recovering backends cleanly",
        ar: "يضاعف دفعات إعادة المحاولة عمداً لتحميل الخادم المتعافي فوراً"
      },
      {
        en: "Closes downstream PostgreSQL database sockets permanently until Kubernetes restarts pods",
        ar: "يغلق مقابس قاعدة البيانات نهائياً حتى تعيد المنصة تشغيل الحاويات"
      }
    ],
    explanation: {
      en: "If probe calls pass, Circuit flips back to `CLOSED` normal flow; if they time out again, it returns straight to `OPEN` protecting threads from hanging.",
      ar: "عند نجاح طلبات الاختبار في `Half-Open` يعود القاطع طبيعياً `Closed`، وإن فشلت يعود للحماية `Open`."
    }
  },
  {
    id: "V2-D10F-062",
    unitId: "unit-system-design-distributed",
    sessionId: "sess-sd-queues-observability",
    domain: "system-design",
    topic: "Queues & Observability",
    subtopic: "Exponential Backoff + Full Jitter",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "Why add **Random Jitter** onto Exponential Backoff (`wait = rand(0, min(cap, base * 2^attempt))`) when 10,000 clients retry after an API outage?",
      ar: "لماذا نضيف **عشوائية التوقيت (Jitter)** إلى التراجع الأسي عند إعادة محاولة 10,000 عميل بعد انقطاع قصير؟"
    },
    correct: {
      en: "Spreads synchronized retry waves smoothly preventing repeat thundering herds",
      ar: "يشتت موجات إعادة المحاولة المتزامنة ويمنع انهيار الخدمة مجدداً لحظة التعافي"
    },
    distractors: [
      {
        en: "Encrypts client retry headers symmetrically protecting API keys against proxy spoofing",
        ar: "يشفّر ترويسات المحاولة لحماية مفاتيح الـ API من التزوير"
      },
      {
        en: "Forces server rate limiters automatically to downgrade latency tolerances cleanly to HTTP 200",
        ar: "يجبر محددات المعدل تلقائياً على إرجاع استجابة نجاح لكل الطلبات"
      },
      {
        en: "Guarantees deterministic exact FIFO client arrival ordering across unreliable mobile links",
        ar: "يضمن وصول العملاء بترتيب FIFO صارم عبر شبكات الجوال المتقطعة"
      }
    ],
    explanation: {
      en: "Pure `2^n` still makes all 10k failed requests wake together at `t=2s, 4s, 8s` hammering the recovering host in spikes; Jitter desynchronizes them cleanly.",
      ar: "بدون Jitter سيتفق الآلاف على الاستيقاظ في نفس الثانية 2 و 4 و 8 فيُجهزون على الخادم فور قيامه!"
    }
  },

  // 116. sess-pm-project-charter (need 2)
  {
    id: "V2-D10F-063",
    unitId: "unit-pm-initiation-scope",
    sessionId: "sess-pm-project-charter",
    domain: "project-management",
    topic: "Project Initiation",
    subtopic: "Exit Gate Criteria",
    difficulty: "easy",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "What happens if an organization skips formally appointing a Project Sponsor & signing a Charter, letting devs start coding immediately from verbal requests?",
      ar: "ماذا يحدث غالباً عندما تتخطى المؤسسة تعيين راعٍ وتوقيع ميثاق المشروع فتبدأ البرمجة فوراً من توجيهات شفهية؟"
    },
    correct: {
      en: "Unclear authority, moving goalposts, and stalled cross-team blockers",
      ar: "ضبابية الصلاحيات وتبدل الأهداف وتعثر حل العوائق بين الإدارات"
    },
    distractors: [
      {
        en: "Developers always accelerate release quality by dropping unnecessary governance steps early",
        ar: "يرفع المطورون جودة الإطلاق دائماً بإسقاط كل خطوات الحوكمة المبكرة"
      },
      {
        en: "Work Breakdown Structures auto-generate 100% of scope exclusions without human stakeholders",
        ar: "تولّد هياكل تفكيك العمل كل مستبعدات النطاق تلقائياً دون أصحاب مصلحة"
      },
      {
        en: "Project budgets gain automated management reserves inside accounting without approvals",
        ar: "تنال الميزانية احتياطي إدارة تلقائياً في النظام المالي دون أي اعتماد"
      }
    ],
    explanation: {
      en: "Without a Charter linking strategic Business Case, success criteria, and PM authority, teams struggle for budgets, shared APIs, and executive sign-off.",
      ar: "الميثاق يثبّت الشرعية والصلاحيات والأهداف الكبرى، وغيابه يترك الفريق بلا غطاء أمام تعارض الأقسام."
    }
  },
  {
    id: "V2-D10F-064",
    unitId: "unit-pm-initiation-scope",
    sessionId: "sess-pm-project-charter",
    domain: "project-management",
    topic: "Project Initiation",
    subtopic: "Payback & ROI Viability",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 3,
    question: {
      en: "A Business Case compares two mutually exclusive projects: Project X has `Payback = 14 months` (`NPV = +$40k`); Project Y has `Payback = 24 months` (`NPV = +$190k`). Why check NPV alongside Payback?",
      ar: "تقارن دراسة جدوى مشروعين: مشروع X يُسترد في 14 شهراً بصافي قيمة `$40k`، ومشروع Y في 24 شهراً بصافي قيمة `$190k`. لم ننظر لـ NPV معاً؟"
    },
    correct: {
      en: "NPV captures long-term total profit & time-value beyond initial payback date",
      ar: "يقيس NPV إجمالي الربح الصافي والقيمة الزمنية للنقود بعد نقطة الاسترداد"
    },
    distractors: [
      {
        en: "Fast Payback always guarantees higher lifetime profitability after year two cleanly",
        ar: "الاسترداد السريع يضمن دائماً أعلى ربحية إجمالية بعد العام الثاني"
      },
      {
        en: "Project Managers use NPV calculations strictly inside daily Sprint standup velocity checks",
        ar: "يستخدم مديرو المشاريع حسابات NPV يومياً لقياس سرعة السبرنت في الوقوف الصباحي"
      },
      {
        en: "Payback ignores early startup capital spending whereas NPV excludes all positive revenues",
        ar: "يتجاهل الاسترداد رأس المال الأولي بينما يستثني NPV كافة العوائد الموجبة"
      }
    ],
    explanation: {
      en: "Payback shows break-even speed (liquidity risk); NPV discounts future cashflows accurately showing total net value creation ($190k vs $40k).",
      ar: "فترة الاسترداد تقيس سرعة استرجاع التكلفة، أما NPV فيكشف القيمة المضافة الكلية الحقيقية على المدى الأطول."
    }
  },

  // 117. sess-pm-scope-wbs (need 2)
  {
    id: "V2-D10F-065",
    unitId: "unit-pm-initiation-scope",
    sessionId: "sess-pm-scope-wbs",
    domain: "project-management",
    topic: "Scope & WBS",
    subtopic: "WBS Work Package Control",
    difficulty: "easy",
    type: "concept",
    slotIndex: 0,
    question: {
      en: "What name describes the **lowest leaf node** of each branch inside a Work Breakdown Structure (`WBS`) where cost and schedule can be reliably estimated?",
      ar: "ما اسم **العقدة الطرفية الدنيا** في كل فرع من هيكل تفكيك العمل WBS التي تُقدَّر عندها الكلفة والمدة بدقة؟"
    },
    correct: {
      en: "Work Package (noun deliverable estimated cleanly by team)",
      ar: "حزمة العمل (Work Package)"
    },
    distractors: [
      {
        en: "Management Reserve Bucket controlled externally beyond the scope baseline",
        ar: "سلة احتياطي الإدارة المضبوطة خارجياً فوق خط أساس النطاق"
      },
      {
        en: "Sprint Velocity Point measuring abstract story complexity globally across portfolios",
        ar: "نقطة سرعة السبرنت التي تقيس تعقيد القصص عبر المحفظة ككل"
      },
      {
        en: "Change Control Board Charter authorizing unapproved gold-plating enhancements",
        ar: "ميثاق لجنة التغيير المخوّل باعتماد إضافات طلاء الذهب غير المطلوبة"
      }
    ],
    explanation: {
      en: "Work Packages sit at the lowest WBS decomposition level, typically sized (`e.g. 8-80 hours rule`) for accurate accountability & tracking.",
      ar: "حزمة العمل هي أصغر مخرج قابل للإسناد والتقدير والمحاسبة ضمن WBS."
    }
  },
  {
    id: "V2-D10F-066",
    unitId: "unit-pm-initiation-scope",
    sessionId: "sess-pm-scope-wbs",
    domain: "project-management",
    topic: "Scope & WBS",
    subtopic: "Scope Verification vs Quality",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "Comparing **Control Quality** (QA inspecting bug-free unit execution) vs **Validate Scope** (Product Owner/Client formal acceptance of deliverables), which comes FIRST?",
      ar: "بمقارنة **ضبط الجودة** (فحص خلو المخرج من الأعطال) مع **التحقق من النطاق** (قبول العميل الرسمي للمخرج)، أيهما يسبق عادةً؟"
    },
    correct: {
      en: "Control Quality runs first (correctness) -> Validate Scope follows (acceptance)",
      ar: "ضبط الجودة أولاً (صحة المخرج) ثم التحقق من النطاق (القبول الرسمي)"
    },
    distractors: [
      {
        en: "Validate Scope signs off deliverables before QA verifies whether features work cleanly",
        ar: "يعتمِد التحقق من النطاق المخرجات قبل فحص QA إن كانت الميزات تعمل"
      },
      {
        en: "Both skip acceptance testing once developers commit WBS tasks onto staging branches",
        ar: "يتخطى كلاهما اختبارات القبول بمجرد التزام المطورين بمهام WBS"
      },
      {
        en: "Scope Validation modifies baseline requirements automatically whenever defects escape",
        ar: "يعدل التحقق من النطاق خط الأساس تلقائياً كلما أفلتت عيوب برمجية"
      }
    ],
    explanation: {
      en: "First make sure you built the thing right (`Control Quality`); next verify with the customer you built the right thing (`Validate Scope` -> Accepted Deliverables).",
      ar: "تتحقق جودة الفريق أولاً من خلو المخرج من العلل، ثم يُعرض على العميل ليوقّع مطابقته للمتطلبات."
    }
  },

  // 118. sess-pm-estimation-techniques (need 2)
  {
    id: "V2-D10F-067",
    unitId: "unit-pm-estimation-scheduling",
    sessionId: "sess-pm-estimation-techniques",
    domain: "project-management",
    topic: "Estimation & PERT",
    subtopic: "PERT Standard Deviation Range",
    difficulty: "hard",
    type: "code-trace",
    slotIndex: 2,
    question: {
      en: "A microservice integration gives PERT `O=5d, M=8d, P=23d`, so `Mean E = 10d` and `SD = (23-5)/6 = 3d`. What `[E - 1SD .. E + 1SD]` window gives ~68% completion confidence?",
      ar: "مهمة تكامل تقديرها `O=5, M=8, P=23` يوم، أي المتوسط `E=10` والانحراف `SD=3`. ما النطاق `[E-SD .. E+SD]` بنسبة ثقة ~68%؟"
    },
    correct: {
      en: "`7 to 13 days` (`10 +/- 3 days`)",
      ar: "`من 7 إلى 13 يوماً` (`10 +/- 3`)"
    },
    distractors: [
      {
        en: "`5 to 23 days` covering zero probabilistic variance reduction beyond naive worst-case spread",
        ar: "`من 5 إلى 23 يوماً` دون أي تقليص احتمالي عن أوسع مدى متشائم"
      },
      {
        en: "`8 to 10 days` ignoring the long tail asymmetry of 23-day pessimistic risks cleanly",
        ar: "`من 8 إلى 10 أيام` متجاهلاً أثر المخاطر المتشائمة البالغة 23 يوماً"
      },
      {
        en: "`4 to 16 days` dividing pessimistic variance strictly across unweighted three-point means",
        ar: "`من 4 إلى 16 يوماً` بقسمة التباين المتشائم على متوسط غير موزون"
      }
    ],
    explanation: {
      en: "1 sigma (`+/- 3`) holds ~68% (`[7..13]`), and 2 sigma (`+/- 6`) holds ~95% (`[4..16]`) confidence under normal approximation.",
      ar: "انحراف معياري واحد حول المتوسط يعطي ثقة ~68%، وانحرافان (±6) يعطيان ~95%."
    }
  },
  {
    id: "V2-D10F-068",
    unitId: "unit-pm-estimation-scheduling",
    sessionId: "sess-pm-estimation-techniques",
    domain: "project-management",
    topic: "Estimation & PERT",
    subtopic: "Planning Poker Anchoring Defense",
    difficulty: "easy",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Why do Agile teams reveal **Planning Poker** Story Point cards simultaneously instead of letting the senior architect announce their number out loud first?",
      ar: "لماذا تكشف الفرق في **Planning Poker** بطاقات نقاط القصة معاً في وقت واحد بدل أن يصرّح المهندس الأقدم برقمه أولاً؟"
    },
    correct: {
      en: "Prevents Anchoring / Groupthink bias so juniors voice real edge cases",
      ar: "لمنع التحيز والانقياد للرأي الأول (Anchoring Bias) وسماع مخاوف الجميع باستقلالية"
    },
    distractors: [
      {
        en: "Converts relative story point Fibonacci scales directly into fixed billable engineering hours",
        ar: "تحويل أرقام فيبوناتشي النسبية مباشرةً إلى ساعات عمل محاسبية ثابتة"
      },
      {
        en: "Stops Product Owners from knowing any effort costs prior to Sprint launches",
        ar: "منع مالك المنتج من معرفة أي تقديرات جهد قبل انطلاق السبرنت"
      },
      {
        en: "Automatically assigns tasks exclusively to whichever teammate holds the lowest point card",
        ar: "إسناد المهام تلقائياً للزميل الذي رفع أصغر بطاقة نقاط في الغرفة"
      }
    ],
    explanation: {
      en: "Simultaneous reveal highlights wide divergences (`e.g. 2 vs 13`) immediately, sparking valuable discussions about hidden DB/auth risks!",
      ar: "الكشف المتزامن يُظهر التباين فوراً (مثل `2` مقابل `13`) مما يكشف افتراضات مخفية قبل التنفيذ."
    }
  },

  // 119. sess-pm-scheduling-critical-path (need 2)
  {
    id: "V2-D10F-069",
    unitId: "unit-pm-estimation-scheduling",
    sessionId: "sess-pm-scheduling-critical-path",
    domain: "project-management",
    topic: "Critical Path & Scheduling",
    subtopic: "Forward Pass MAX Convergence",
    difficulty: "hard",
    type: "code-trace",
    slotIndex: 0,
    question: {
      en: "Task `Deploy` cannot start until BOTH `API(EF=8)` AND `UI(EF=12)` complete (**Finish-to-Start**). What is `Deploy`'s Early Start (`ES`) on Forward Pass?",
      ar: "مهمة `النشر` تعتمد على انتهاء كل من `API (EF=8)` و `UI (EF=12)` معاً. ما البداية المبكرة `ES` لمهمة النشر؟"
    },
    correct: {
      en: "`ES = 12` (`MAX(8, 12)` waiting on slower predecessor)",
      ar: "`ES = 12` (`MAX(8, 12)` بانتظار إكمال أبطأ متطلب سابق)"
    },
    distractors: [
      {
        en: "`ES = 8` (`MIN(8, 12)`) starting immediately as soon as the faster API finishes",
        ar: "`ES = 8` (`MIN(8, 12)`) بالبدء فور انتهاء المهمة الأسرع في المسار"
      },
      {
        en: "`ES = 20` (`8 + 12`) summing sequential durations across parallel predecessor chains",
        ar: "`ES = 20` بجمع مدتي المسارين المتوازيين جمعاً متتالياً"
      },
      {
        en: "`ES = 4` (`12 - 8`) representing remaining branch float between parallel tracks",
        ar: "`ES = 4` ممثلةً الفارق الزمني الفائض بين الفرعين المتوازيين"
      }
    ],
    explanation: {
      en: "Deploy needs ALL predecessors complete before starting, so Forward Pass converges with `MAX` (`12`), giving API 4 days of slack!",
      ar: "لا تبدأ المهمة إلا بانتهاء كل سوابقها، لذا نأخذ القيمة الكبرى `MAX` في المسح الأمامي (وللـ API فائض 4 أيام)."
    }
  },
  {
    id: "V2-D10F-070",
    unitId: "unit-pm-estimation-scheduling",
    sessionId: "sess-pm-scheduling-critical-path",
    domain: "project-management",
    topic: "Critical Path & Scheduling",
    subtopic: "Crashing Non-Critical Waste",
    difficulty: "medium",
    type: "scenario",
    slotIndex: 1,
    question: {
      en: "Project total duration is 20 days. Why does spending `$10,000` extra overtime **Crashing a task that has `Float = 5 days`** fail to pull launch earlier than Day 20?",
      ar: "مدة المشروع 20 يوماً. لماذا يفشل دفع `$10,000` إضافية لتسريع مهمة غير حرجة تملك `Float = 5 أيام` في تقريب موعد الإطلاق؟"
    },
    correct: {
      en: "The longest Critical Path (Float = 0) still dictates total project finish day",
      ar: "المسار الحرج ذو الفائض الصفري هو الذي ما زال يحكم الموعد النهائي للإطلاق"
    },
    distractors: [
      {
        en: "Brooks' Law prevents adding money toward software tasks whenever float falls below ten days",
        ar: "يمنع قانون بروكس صرف أي مال إضافي متى قل الفائض عن عشرة أيام"
      },
      {
        en: "Fast Tracking automatically pushes non-critical activities backward onto weekend overtime queues",
        ar: "يدفع Fast Tracking المهام غير الحرجة تلقائياً للخلف نحو ساعات عطلة نهاية الأسبوع"
      },
      {
        en: "Earned Value CPI calculations nullify overtime budget additions outside baseline phases",
        ar: "تلغي حسابات الكلفة المكتسبة إضافات الميزانية خارج مراحل خط الأساس"
      }
    ],
    explanation: {
      en: "Only compressing zero-float Critical Path tasks reduces project completion time (and watch when another near-critical branch becomes newly critical!).",
      ar: "ضغط مهام خارج المسار الحرج يضيع المال فقط ولا يختصر المشروع يوماً واحداً."
    }
  },

  // 120. sess-pm-kanban-flow (need 2)
  {
    id: "V2-D10F-071",
    unitId: "unit-pm-kanban-metrics",
    sessionId: "sess-pm-kanban-flow",
    domain: "project-management",
    topic: "Kanban Flow & Little's Law",
    subtopic: "Flow Efficiency Active vs Wait",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 2,
    question: {
      en: "A pull request takes **4 hours** of hands-on coding + review, yet takes **40 hours** wall-clock Cycle Time (`36h` sitting queued in reviews/deploys!). What is its **Flow Efficiency**?",
      ar: "مهمة تستغرق **4 ساعات** عمل فعلي (تطوير + مراجعة) لكن زمن دورتها الكلي **40 ساعة** (36 ساعة انتظار). ما **كفاءة التدفق Flow Efficiency**؟"
    },
    correct: {
      en: "`10%` (`Active Time 4h / Total Cycle Time 40h`)",
      ar: "`10%` (`الزمن الفعال 4 / إجمالي زمن الدورة 40`)"
    },
    distractors: [
      {
        en: "`90%` because thirty-six waiting hours preserve high developer utilization ratios cleanly",
        ar: "`90%` لأن ساعات الانتظار الست والثلاثين تحفظ استغلال المطورين للمهام"
      },
      {
        en: "`40%` computed strictly from daily sprint velocity divided cleanly by story estimates",
        ar: "`40%` محسوبة من سرعة السبرنت اليومية مقسومة على نقاط القصص"
      },
      {
        en: "`100%` whenever developers pick up four fresh parallel feature tickets during queues",
        ar: "`100%` متى التقط المطورون أربع تذاكر موازية جديدة أثناء فترات الانتظار"
      }
    ],
    explanation: {
      en: "Typical tech teams exhibit 10-15% Flow Efficiency! Eliminating handoff wait queues beats whipping engineers to type 10% faster.",
      ar: "الكشف عن أن ~90% من الوقت يضيع في الانتظار يدل على أن تقليص طوابير المراجعة أجدى من ضغط المطورين."
    }
  },
  {
    id: "V2-D10F-072",
    unitId: "unit-pm-kanban-metrics",
    sessionId: "sess-pm-kanban-flow",
    domain: "project-management",
    topic: "Kanban Flow & Little's Law",
    subtopic: "Stop Starting Start Finishing",
    difficulty: "easy",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "What core Lean Kanban mindset does the mantra **'Stop Starting, Start Finishing!'** reinforce every morning at the board?",
      ar: "ما القاعدة الرشيقة التي يرسخها شعار كانبان **'توقف عن البدء بمهام جديدة، وابدأ بإتمام العالقة!'** كل صباح؟"
    },
    correct: {
      en: "Walk the board right-to-left clearing near-Done items before pulling new work",
      ar: "مراجعة اللوحة من اليمين لليسار لإنهاء المهام القريبة من التسليم قبل سحب مهام جديدة"
    },
    distractors: [
      {
        en: "Start twenty parallel discovery epics each Monday so every engineer stays busy coding",
        ar: "بدء عشرين ميزة جديدة كل إثنين لضمان بقاء جميع المبرمجين مشغولين بفتح التذاكر"
      },
      {
        en: "Double active WIP caps across columns whenever test environments experience slow outages",
        ar: "مضاعفة سقوف WIP في الأعمدة كلما شهدت بيئات الاختبار تباطؤاً"
      },
      {
        en: "Assign three independent code reviewers automatically to draft Pull Requests prior to builds",
        ar: "تعيين ثلاثة مراجعين تلقائياً لكل مسودة طلب دمج قبل نجاح البناء الأول"
      }
    ],
    explanation: {
      en: "Half-done features deliver ZERO user value and boost context-switching; finishing nearly-done items unlocks value and cuts WIP!",
      ar: "المهام غير المكتملة قيمتها صفر للعميل وتستهلك تركيز الفريق؛ إنهاء الأقرب لـ Done يعجل العائد ويخفف الازدحام."
    }
  },

  // 121. sess-pm-metrics-reporting (need 2)
  {
    id: "V2-D10F-073",
    unitId: "unit-pm-kanban-metrics",
    sessionId: "sess-pm-metrics-reporting",
    domain: "project-management",
    topic: "Flow Metrics & Reporting",
    subtopic: "EV / PV / AC Earned Value Math",
    difficulty: "hard",
    type: "code-trace",
    slotIndex: 0,
    question: {
      en: "Month 4 audit reports: Planned Value `PV = $50k`, Earned Value `EV = $40k`, Actual Cost `AC = $50k`. Is the project currently Ahead/Behind schedule and Under/Over budget?",
      ar: "تقرير الشهر الرابع: القيمة المخططة `PV = 50k`، المكتسبة `EV = 40k`، والتكلفة الفعلية `AC = 50k`. ما حالة الجدول والميزانية؟"
    },
    correct: {
      en: "Behind Schedule (`SPI = 0.80`) AND Over Budget (`CPI = 0.80`)",
      ar: "متأخر عن الجدول (`SPI = 0.80`) ومتجاوز للميزانية (`CPI = 0.80`)"
    },
    distractors: [
      {
        en: "Right on schedule cleanly (`PV == AC = $50k`) leaving zero budget overrun variance",
        ar: "مطابق تماماً للجدول والميزانية لأن المبلغ المنفق الفعلي يساوي المخطط له 50k"
      },
      {
        en: "Ahead of schedule (`EV < AC`) saving $10k surplus relative to forecasted velocity targets",
        ar: "متقدم على الجدول موفراً فائضاً بقيمة 10 آلاف مقارنة بسرعة الإنجاز"
      },
      {
        en: "On Budget (`CPI = 1.00`) despite finishing twenty percent fewer deliverables than scheduled",
        ar: "ملتزم بالميزانية (`CPI = 1.00`) رغم إنجاز عمل أقل بعشرين بالمئة"
      }
    ],
    explanation: {
      en: "Careful trap! Spending what was planned (`AC=50 == PV=50`) looks 'on budget' superficially until Earned Value reveals only $40k of work was actually produced (`SV = -10k, CV = -10k`)!",
      ar: "إنفاق الميزانية المخططة مع إنجاز 80% فقط من العمل يعني تراجعاً في الجدول والميزانية معاً!"
    }
  },
  {
    id: "V2-D10F-074",
    unitId: "unit-pm-kanban-metrics",
    sessionId: "sess-pm-metrics-reporting",
    domain: "project-management",
    topic: "Flow Metrics & Reporting",
    subtopic: "Goodhart's Law on Velocity",
    difficulty: "medium",
    type: "concept",
    slotIndex: 1,
    question: {
      en: "When executives tie developer bonuses to raising Story Point Velocity (`'Get Velocity from 30 -> 60!'`), what psychological distortion (Goodhart's Law) strikes instantly?",
      ar: "عند ربط مكافآت الفريق برفع نقاط السرعة Velocity من 30 إلى 60، ما التشوه (قانون جودهارت) الذي يقع فوراً؟"
    },
    correct: {
      en: "Teams inflate 2-point tasks cleanly into 5-points delivering zero extra output",
      ar: "تضخم الفرق تقديراتها (تصبح المهمة 5 نقاط بدل 2) فتقفز الأرقام دون أي إنتاج حقيقي إضافي"
    },
    distractors: [
      {
        en: "Engineers double coding speed permanently maintaining identical point calibration anchors",
        ar: "يضاعف المهندسون سرعة البرمجة فعلياً للأبد مع بقاء معيار النقاط ثابتاً"
      },
      {
        en: "Cycle Time shrinks mathematically down to zero hours whenever story weights escalate",
        ar: "ينكمش زمن الدورة رياضياً إلى الصفر كلما ارتفعت أوزان القصص المخططة"
      },
      {
        en: "Burnup charts fail drawing total backlog horizontal bounds above inflated estimates",
        ar: "تعجز مخططات Burnup عن رسم سقف النطاق الأعلى فوق التقديرات المضخمة"
      }
    ],
    explanation: {
      en: "'When a measure becomes a target, it ceases to be a good measure.' Velocity serves internal Sprint capacity planning, never performance appraisal.",
      ar: "مقياس النقاط للتخطيط الداخلي فقط؛ وتحويله لمؤشر محاسبة يدفعه للتضخم الشكلي."
    }
  },

  // 122. sess-pm-risk-management (need 2)
  {
    id: "V2-D10F-075",
    unitId: "unit-pm-risk-stakeholders",
    sessionId: "sess-pm-risk-management",
    domain: "project-management",
    topic: "Risk Management",
    subtopic: "Residual vs Secondary Risk",
    difficulty: "hard",
    type: "concept",
    slotIndex: 2,
    question: {
      en: "To mitigate fire risk you install sprinklers (**Secondary Risk:** sprinklers might trigger falsely flooding server racks), yet tiny embers might still occur (**Residual Risk**). How do teams handle BOTH?",
      ar: "لتقليل خطر حريق ركّبت مرشات مياه (وهي تخلق **خطراً ثانوياً** باحتمال إتلاف الخوادم)، ويبقى احتمال ضئيل لضرر (**خطر متبقٍ**). كيف يُداران؟"
    },
    correct: {
      en: "Log both Secondary & Residual risks explicitly in Risk Register with backups",
      ar: "تسجيل الخطر الثانوي والمتبقي صراحةً في سجل المخاطر ووضع خطط استجابة وطوارئ لهما"
    },
    distractors: [
      {
        en: "Delete the original risk row permanently the moment any first mitigation plan runs",
        ar: "حذف سطر الخطر الأصلي نهائياً لحظة تنفيذ خطة التخفيف الأولى"
      },
      {
        en: "Treat mitigation responses as 100% deterministic guarantees needing zero residual checks",
        ar: "اعتبار خطط التخفيف ضمانات حتمية 100% لا تحتاج لأي مراجعة للخطر المتبقي"
      },
      {
        en: "Transfer residual losses strictly onto junior developers via unapproved change logs",
        ar: "تحويل الخسائر المتبقية حصراً على عاتق المطورين عبر طلبات تغيير غير معتمدة"
      }
    ],
    explanation: {
      en: "Every risk action creates Potential **Secondary Risks** and leaves **Residual Risk** behind; evaluate, log, and monitor both through the lifecycle.",
      ar: "العلاج قد يولّد آثاراً جانبية (مخاطر ثانوية) ولا يزيل الخطر 100% غالباً، لذا يظل السجل حياً."
    }
  },
  {
    id: "V2-D10F-076",
    unitId: "unit-pm-risk-stakeholders",
    sessionId: "sess-pm-risk-management",
    domain: "project-management",
    topic: "Risk Management",
    subtopic: "Opportunity Responses Exploit Share",
    difficulty: "medium",
    type: "concept",
    slotIndex: 3,
    question: {
      en: "Risk isn't purely threats! An open-source SDK release could cut 4 weeks off our timeline (**Positive Opportunity**). Which response aims for `100%` probability realizing it (`Threat: Avoid` mirror)?",
      ar: "المخاطر تشمل فرصاً إيجابية أيضاً (مثل مكتبة جاهزة تختصر 4 أسابيع). أي استجابة للفرص تضمن تحققها بنسبة 100%؟"
    },
    correct: {
      en: "**Exploit** (assign top engineers early to guarantee realizing the gain)",
      ar: "**الاستغلال Exploit** (تخصيص أفضل الموارد لضمان تحقق الفرصة تماماً)"
    },
    distractors: [
      {
        en: "Mitigate by reducing open-source adoption odds down below ten percent manually",
        ar: "التخفيف بتقليص احتمالية اعتماد المكتبة إلى أقل من عشرة بالمئة"
      },
      {
        en: "Transfer responsibility to external legal insurers blocking SDK installation completely",
        ar: "النقل عبر تفويض شركات تأمين قانونية لإيقاف تثبيت المكتبة نهائياً"
      },
      {
        en: "Ignore the opportunity passively until Project Closure Audit reviews final invoices",
        ar: "تجاهل الفرصة سلبياً حتى مراجعة إغلاق المشروع النهائية للفواتير"
      }
    ],
    explanation: {
      en: "Positive Risk / Opportunity strategies mirror Threat ones: **Exploit** (vs Avoid), **Enhance** (vs Mitigate), **Share** (vs Transfer), **Accept**.",
      ar: "استراتيجيات الفرص تقابل التهديدات: استغلال `Exploit`، مشاركة `Share`، تعزيز `Enhance`، وقبول."
    }
  },

  // 123. sess-pm-stakeholder-communication (need 2)
  {
    id: "V2-D10F-077",
    unitId: "unit-pm-risk-stakeholders",
    sessionId: "sess-pm-stakeholder-communication",
    domain: "project-management",
    topic: "Stakeholders & RACI",
    subtopic: "Tailored Escalation Cadence",
    difficulty: "easy",
    type: "scenario",
    slotIndex: 0,
    question: {
      en: "How should a Project Manager escalate a sudden `3-week vendor delay` threatening launch to an **Executive Sponsor (High Power / Low Daily Detail)**?",
      ar: "كيف ينبغي لمدير المشروع تصعيد تأخير مفاجئ لمدة 3 أسابيع يهدد الإطلاق إلى **الراعي التنفيذي (قوة عالية ووقت محدود)**؟"
    },
    correct: {
      en: "Concise 1-page impact summary + 2 concrete options + clear recommendation",
      ar: "ملخص موجز من صفحة واحدة يوضح الأثر وبديلين عمليين والتوصية المطلوب اعتمادها"
    },
    distractors: [
      {
        en: "Forward 85 unfiltered Jira commit error stacktraces asking the CEO to debug drivers",
        ar: "إعادة توجيه 85 رسالة خطأ برمجي من Jira وطلب التصحيح من المدير التنفيذي"
      },
      {
        en: "Hide the delay silently until the very morning of the public launch demo day",
        ar: "إخفاء التأخير صامتاً حتى صباح يوم العرض الرسمي لإطلاق المنتج للجمهور"
      },
      {
        en: "Invite all sixty engineers into daily two-hour open brainstorm calls without agenda",
        ar: "دعوة جميع المهندسين الستين لاجتماعات عصف ذهني يومية لساعتين بلا جدول أعمال"
      }
    ],
    explanation: {
      en: "No surprises, crisp decision framing: state Impact cleanly, Options/Tradeoffs (`Scope cut vs 3wk slip vs alt vendor`), and exact decision needed.",
      ar: "التصعيد المبكر المصحوب بحلول مدروسة ومقارنة آثار كل خيار يمكّن القيادة من الحسم الفوري دون مفاجآت."
    }
  },
  {
    id: "V2-D10F-078",
    unitId: "unit-pm-risk-stakeholders",
    sessionId: "sess-pm-stakeholder-communication",
    domain: "project-management",
    topic: "Stakeholders & RACI",
    subtopic: "RACI Missing R Bug",
    difficulty: "medium",
    type: "debugging",
    slotIndex: 1,
    question: {
      en: "Inspecting a RACI table row `Security Pen-Test`: `TechLead = A`, `Backend = C`, `Frontend = I`, `Security = I`. What critical scheduling failure hides in this row?",
      ar: "في صف `اختبار الاختراق الأمني` بجدول RACI: `القائد=A`، `الباك اند=C`، `الفرونت اند=I`، `الأمن=I`. ما الخلل الخطير بهذا الصف؟"
    },
    correct: {
      en: "Nobody is assigned `R` (Responsible) so nobody will actually execute work",
      ar: "لا يوجد أي طرف معيَّن بحرف `R` (المنفذ) فلن ينفذ أحد المهمة فعلياً"
    },
    distractors: [
      {
        en: "Strictly having zero multiple Accountable (`A`) owners breaks RACI deadlock validation",
        ar: "الاقتصار على مسؤول نهائي `A` واحد فقط يكسر قواعد التحقق من الاختناق"
      },
      {
        en: "Consulted (`C`) team members must stay blind to deliverables until after launch finishes",
        ar: "يجب حجب المخرج عن المستشارين `C` تماماً حتى بعد انتهاء الإطلاق"
      },
      {
        en: "Informed (`I`) participants are forbidden when total project team size falls under ten",
        ar: "يُمنع وجود أشخاص في خانة المُعلَم `I` متى قل حجم فريق المشروع عن عشرة"
      }
    ],
    explanation: {
      en: "Every valid RACI row needs **EXACTLY one `A`** AND **AT LEAST one `R`** actually doing the work (one person can hold `A/R`, yet `R` can never be absent!).",
      ar: "يجب في كل صف وجود `A` واحد وحيد، مع وجود `R` واحد على الأقل ينفذ المهمة على أرض الواقع."
    }
  }
];

export const SESSION_DEPTH10_PART6_BUNDLE = buildScopedQuestions(SPECS);
