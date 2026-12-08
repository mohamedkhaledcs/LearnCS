import { buildScopedQuestions, ScopedQuestionSpec } from "./helpers";

const CORE_ALGO_DS_SPECS: ScopedQuestionSpec[] = [
  // DATA STRUCTURES (42 needed)
  // unit-arrays-foundations: sess-arr-strings-immutability (3) + sess-arr-matrices-traversal (1)
  {
    id: "V2-DS-001",
    unitId: "unit-arrays-foundations",
    sessionId: "sess-arr-strings-immutability",
    domain: "Data Structures",
    topic: "Strings & Arrays",
    subtopic: "Immutable Concatenation Trap",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 0,
    codeLanguage: "python",
    codeSnippet: "s = \"\"\nfor i in range(n):\n    s += \"a\"   # in immutable-string languages like Java/Python/JS",
    question: {
      en: "Why can building a large string using repeated `s += piece` inside a loop degrade toward `O(n^2)` in languages with Immutable Strings (Java/C#/older JS), and how do `StringBuilder`/`join` fix it?",
      ar: "لماذا قد يتدهور بناء نص كبير بتكرار `s += piece` داخل حلقة نحو `O(n^2)` في لغات السلاسل غير القابلة للتعديل (مثل Java/C#)، وكيف يعالجها `StringBuilder`؟"
    },
    correct: {
      en: "Each `+` re-copies growing strings (`O(n^2)`); `StringBuilder` doubles buffer in `O(n)`",
      ar: "كل `+` تنسخ النص كله من البداية (`O(n^2)`)، بينما يجمع `StringBuilder` بمضاعفة المخزن في `O(n)`"
    },
    distractors: [
      {
        en: "Immutable string representations forbid reading character array elements by O(1) index inside loops",
        ar: "السلاسل النصية غير القابلة للتعديل تمنع فهرسة الحروف وقراءتها بالزمن الثابت O(1) داخل الحلقات"
      },
      {
        en: "`StringBuilder` eliminates RAM allocations completely by overwriting UTF-8 files straight on disk",
        ar: "`StringBuilder` يلغي تخصيص الذاكرة كليا بالكتابة على القرص مباشرة"
      },
      {
        en: "Mutable C++ `std::string::push_back` also forces `O(n^2)` copying on every appended byte",
        ar: "عملية `push_back` في C++ تفرض دائما تعقيدا تربيعيا عند إضافة كل حرف"
      }
    ],
    explanation: {
      en: "Because immutable strings cannot expand in place, repeated concatenation copies O(k) on step k -> O(n^2) total unless buffered cleanly (e.g., `StringBuilder`, `[] + join`).",
      ar: "عدم قابلية التعديل في المكان يفرض نسخ المتراكم عند كل إضافة؛ والحل وضع الأجزاء في مخزن مؤقت ثم تجميعه مرة واحدة."
    }
  },
  {
    id: "V2-DS-002",
    unitId: "unit-arrays-foundations",
    sessionId: "sess-arr-strings-immutability",
    domain: "Data Structures",
    topic: "Strings & Arrays",
    subtopic: "UTF-8 Indexing vs Bytes",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In UTF-8 strings containing Arabic letters or emoji (2 to 4 bytes per character), why does `bytes[i]` NOT reliably return the i-th human character in O(1)?",
      ar: "في نصوص UTF-8 التي تضم أحرفا عربية أو رموزا تعبيرية (2 إلى 4 بايتات للحرف)، لماذا لا تعيد قراءة البايت `bytes[i]` الحرف البشري رقم `i` في O(1)؟"
    },
    correct: {
      en: "Variable 1-4 byte width breaks 1-to-1 offsets, so `bytes[i]` can cut inside a char!",
      ar: "الترميز متغير الطول (1-4 بايت) يكسر تساوي الفهرس بالحرف وقد يشطر الحرف!"
    },
    distractors: [
      {
        en: "UTF-8 stores Arabic text letters strictly inside floating-point IEEE arrays inside CPU ALU registers",
        ar: "يخزن ترميز UTF-8 الأحرف العربية في مصفوفات عشرية عائمة خاصة داخل مسجلات وحدة الحساب والمنطق"
      },
      {
        en: "Compilers reject indexing strings whenever Unicode characters share array memory slots",
        ar: "ترفض المترجمات فهرسة النصوص إذا وجدت محارف Unicode"
      },
      {
        en: "Every Arabic character consumes exactly 1 byte identical to uppercase English letters",
        ar: "كل حرف عربي يستهلك بايتا واحدا تماما مثل الأحرف الإنجليزية"
      }
    ],
    explanation: {
      en: "Because codepoints span 1-4 bytes in UTF-8, finding the k-th Unicode scalar requires scanning from start (or building codepoint/UTF-32 offset arrays).",
      ar: "تفاوت طول الحرف في UTF-8 يميز بين طول البايتات (Byte Length) وعدد المحارف المنطقية (Code Points / Graphemes)."
    }
  },
  {
    id: "V2-DS-003",
    unitId: "unit-arrays-foundations",
    sessionId: "sess-arr-strings-immutability",
    domain: "Data Structures",
    topic: "Strings & Arrays",
    subtopic: "String Interning Benefits",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What memory and comparison advantage does String Immutability enable cleanly via 'String Interning' in runtimes like JVM/.NET?",
      ar: "ما ميزة توفير الذاكرة والمقارنة التي تتيحها خاصية عدم قابلية التعديل (Immutability) عبر 'تجميع النصوص' (String Interning) في بيئات مثل JVM/.NET؟"
    },
    correct: {
      en: "Identical literals safely share ONE read-only instance in a String Pool without concurrency bugs",
      ar: "تشارك نسخة واحدة قراءة-فقط للنصوص المتطابقة بأمان دون خطر تعديل خيط لبيانات خيط آخر"
    },
    distractors: [
      {
        en: "Allowing any thread to overwrite `" + "admin" + "` characters in-place globally across every user session",
        ar: "السماح لأي خيط بتعديل حروف سلسلة مشتركة مباشرة عبر كل جلسات المستخدمين"
      },
      {
        en: "Forcing every user string onto secondary SSD swap disks bypassing heap RAM",
        ar: "إجبار تخزين كل نصوص المستخدمين على أقراص التبديل بدلا من الذاكرة"
      },
      {
        en: "Converting immutable text arrays silently into uncompressed bitmap textures",
        ar: "تحويل النصوص غير القابلة للتعديل إلى صور نقطية غير مضغوطة"
      }
    ],
    explanation: {
      en: "Immutability guarantees pooled/shared strings (and precomputed cached `hashCode` as Map keys!) stay safe across threads.",
      ar: "ثبات النص يتيح مشاركته وتخزين قيمة التجزئة (`hashCode`) مسبقا لاستخدامه كمفتاح آمن في جداول HashMap."
    }
  },
  {
    id: "V2-DS-004",
    unitId: "unit-arrays-foundations",
    sessionId: "sess-arr-matrices-traversal",
    domain: "Data Structures",
    topic: "2D Matrices",
    subtopic: "Diagonal Traversal Symmetry",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In an `N x N` grid `grid[r][c]`, what simple algebraic invariant holds for EVERY cell lying along the SAME top-left to bottom-right main-direction diagonal vs anti-diagonal?",
      ar: "في شبكة `N x N` بإحداثيات `grid[r][c]`، ما المعادلة البسيطة التي تثبت قيمتها على كل خلية تقع على القطر الموازي للرئيسي مقابل القطر الثانوي؟"
    },
    correct: {
      en: "Main diagonals keep constant `r - c`; anti-diagonals keep constant sum `r + c`!",
      ar: "الأقطار الرئيسية تحفظ ثبات الفرق `r - c`؛ والعكسية تحفظ ثبات المجموع `r + c`!"
    },
    distractors: [
      {
        en: "Main-direction diagonals keep `r * c` constant while anti-diagonals keep `r / c` fixed",
        ar: "الأقطار الرئيسية تثبت حاصل الضرب `r * c` والعكسية تثبت القسمة"
      },
      {
        en: "Both diagonal orientations fix `r + c` identically across every cell",
        ar: "كلا الاتجاهين يثبت `r + c` في جميع الخلايا"
      },
      {
        en: "Anti-diagonals match `r ^ c` XOR bits identically along the matrix center",
        ar: "الأقطار العكسية تثبت قيمة XOR `r ^ c` على طول القطر"
      }
    ],
    explanation: {
      en: "Stepping down-right increments both `r` and `c` (`r-c` constant!); stepping down-left adds +1 to `r` and -1 to `c` (`r+c` constant!), heavily used in N-Queens O(1) checks.",
      ar: "الاتجاه القطري الرئيسي يزيد الصف والعمود معا فيثبت الفرق `r-c`، والعكسي يزيد الصف وينقص العمود فيثبت المجموع `r+c` (وهي حيلة O(1) شهيرة في مشكلة N-Queens)."
    }
  },

  // unit-graphs-foundations: 13 Qs across 3 sessions (3 + 5 + 5)
  {
    id: "V2-DS-005",
    unitId: "unit-graphs-foundations",
    sessionId: "sess-gr-terminology-dags",
    domain: "Data Structures",
    topic: "Graph Foundations",
    subtopic: "Handshaking Lemma",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In ANY finite undirected graph with `|E| = 14` edges, what does the Handshaking Lemma prove about the sum of all vertex degrees `sum deg(v)`?",
      ar: "في أي رسم بياني غير موجه (Undirected Graph) يحتوي على `|E| = 14` حافة، ما الذي تثبته لمة المصافحة (Handshaking Lemma) لمجموع درجات جميع الرؤوس؟"
    },
    correct: {
      en: "28 (`2 * |E|`, making odd-degree vertices always even)",
      ar: "28 (`2 * |E|` دوما، والرؤوس الفردية زوجية)"
    },
    distractors: [
      {
        en: "14 strictly matching undirected edge count ignoring endpoints",
        ar: "14 مساوية لعدد الحواف دون احتساب كلا الطرفين"
      },
      {
        en: "7 (half the edge count once cycles exist in the component)",
        ar: "7 (نصف عدد الحواف عند وجود دورات)"
      },
      {
        en: "Cannot be determined unless every vertex has equal degree",
        ar: "لا يمكن تحديده ما لم تتساو درجات جميع الرؤوس"
      }
    ],
    explanation: {
      en: "Every undirected edge `(u, v)` adds +1 to `deg(u)` and +1 to `deg(v)`, contributing exactly 2 to the total degree sum!",
      ar: "كل حافة تزيد درجة طرفيها بمقدار 1 لكل منهما، لذا تساهم بـ 2 في المجموع الكلي دائما."
    }
  },
  {
    id: "V2-DS-006",
    unitId: "unit-graphs-foundations",
    sessionId: "sess-gr-terminology-dags",
    domain: "Data Structures",
    topic: "Graph Foundations",
    subtopic: "DAG Prerequisite Modeling",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why MUST a valid course-prerequisite or build-dependency graph be modeled as a DAG (Directed Acyclic Graph) rather than a cyclic directed graph?",
      ar: "لماذا يجب نمذجة شجرة المتطلبات المسبقة للمقررات أو اعتماديات البناء كرسم موجه غير دوري (DAG) وليس رسما يحتوي دورات؟"
    },
    correct: {
      en: "Directed edges capture prerequisite order, while cycles represent impossible build deadlocks",
      ar: "الاتجاه يحدد الأسبقية، وأي دورة تعني اعتمادا دائريا مستحيلا يكسر الترتيب الطوبولوجي"
    },
    distractors: [
      {
        en: "Undirected graph edges enforce strict chronological build ordering ascending from smaller node IDs",
        ar: "الحواف غير الموجهة تفرض ترتيبا زمنيا إجباريا متسلسلا من المعرف الأصغر نحو المعرف الأكبر دائما"
      },
      {
        en: "DAGs require zero edges between dependent vertices making build graphs fully disconnected",
        ar: "الـ DAG يمنع وجود أي حواف بين المقررات فتصبح مفصولة تماما"
      },
      {
        en: "Graphs containing directed cycles execute BFS faster using negative edge weights",
        ar: "الرسوم ذات الدورات تنفذ خوارزمية BFS أسرع بأوزان سالبة"
      }
    ],
    explanation: {
      en: "Every Topological Sort requires the graph to be acyclic (a DAG); detecting cycles immediately catches circular dependency bugs in builds or curricula.",
      ar: "الترتيب الطوبولوجي لا يتحقق إلا مع خلو الرسم من الدورات (DAG)، واكتشاف أي دورة يكشف تناقض التبعية فورا."
    }
  },
  {
    id: "V2-DS-007",
    unitId: "unit-graphs-foundations",
    sessionId: "sess-gr-terminology-dags",
    domain: "Data Structures",
    topic: "Graph Foundations",
    subtopic: "Dense vs Sparse Max Edges",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In a simple undirected graph with `V = 1,000` vertices (no self-loops, no duplicate edges), what is the MAXIMUM possible number of edges `|E|`?",
      ar: "في رسم غير موجه بسيط ذي `V = 1,000` رأس (بلا حلقات ذاتية ولا حواف مكررة)، ما الحد الأقصى الممكن لعدد الحواف `|E|`؟"
    },
    correct: {
      en: "`V * (V - 1) / 2 = 499,500` edges",
      ar: "`V * (V - 1) / 2 = 499,500` حافة"
    },
    distractors: [
      {
        en: "`V - 1 = 999` edges",
        ar: "`V - 1 = 999` حافة"
      },
      {
        en: "`2 * V = 2,000` edges",
        ar: "`2 * V = 2,000` حافة"
      },
      {
        en: "`V * V = 1,000,000` edges unconditionally",
        ar: "`V * V = 1,000,000` حافة حتما"
      }
    ],
    explanation: {
      en: "Number of unordered pairs `C(V, 2) = V(V-1)/2`; simple directed graphs allow `V(V-1)`.",
      ar: "عدد الأزواج غير المرتبة بين V رأسا هو `V(V-1)/2` (وإذا كان موجها فيكون `V(V-1)`)."
    }
  },

  // sess-gr-representations (5)
  {
    id: "V2-DS-008",
    unitId: "unit-graphs-foundations",
    sessionId: "sess-gr-representations",
    domain: "Data Structures",
    topic: "Graph Representations",
    subtopic: "Matrix vs List Space Complexity",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "You model a social network of `V = 1,000,000` users averaging 50 friends each (`|E| = 2.5e7`). Why does an Adjacency Matrix fail completely while an Adjacency List fits effortlessly?",
      ar: "تنمذج شبكة تواصل من `V = 1,000,000` مستخدم بمتوسط 50 صديقا لكل شخص (`|E| ~ 2.5e7`). لماذا تفشل مصفوفة التجاور (Adjacency Matrix) بينما تنجح قائمة التجاور (Adjacency List) بسلاسة؟"
    },
    correct: {
      en: "Matrix needs `V^2 = 10^12` slots (~1 TB mostly zeros); List takes strictly `O(V + E)` space!",
      ar: "المصفوفة تحجز `10^12` خانة (~تيرابايت أصفار)، بينما القائمة تحجز `O(V + E)` فقط!"
    },
    distractors: [
      {
        en: "Adjacency Lists check arbitrary edge existence `(u, v)` faster in strict worst-case O(1)",
        ar: "تفحص قائمة التجاور وجود حافة `(u, v)` في أسوأ حالة خلال زمن ثابت O(1)"
      },
      {
        en: "Adjacency Matrices cannot represent weighted or directed graph edges cleanly",
        ar: "لا تستطيع مصفوفة التجاور تمثيل الرسوم الموزونة أو الموجهة"
      },
      {
        en: "Adjacency Lists consume `O(V^2)` pointers whenever vertices exceed 1,000 nodes",
        ar: "تستهلك قوائم التجاور ذاكرة `O(V^2)` عندما تتجاوز العقد ألف عقدة"
      }
    ],
    explanation: {
      en: "Real-world graphs (roads, web, friendships) are sparse (`E << V^2`). Adjacency Lists store only existing edges, making DFS/BFS `O(V+E)` instead of `O(V^2)`!",
      ar: "أغلب شبكات الواقع متناثرة (`E << V^2`)، لذا قائمة التجاور توفر الذاكرة وتسّرع مسح الجيران إلى `O(V + E)`."
    }
  },
  {
    id: "V2-DS-009",
    unitId: "unit-graphs-foundations",
    sessionId: "sess-gr-representations",
    domain: "Data Structures",
    topic: "Graph Representations",
    subtopic: "When Matrix Wins",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "When DOES an Adjacency Matrix outperform an Adjacency List cleanly?",
      ar: "متى تتفوق مصفوفة التجاور (Adjacency Matrix) فعليا على قائمة التجاور؟"
    },
    correct: {
      en: "Small dense graphs (`|V|<=500`) needing fast O(1) edge checks or Floyd-Warshall",
      ar: "الرسوم الصغيرة الكثيفة (`|V|<=500`) التي تتطلب فحص الحواف في O(1) أو Floyd-Warshall"
    },
    distractors: [
      {
        en: "Whenever modeling `500,000` sparse municipal city street nodes requiring BFS shortest-hop routing",
        ar: "عندما نحتاج تمثيل خمسمئة ألف تقاطع شوارع متناثر وتشغيل بحث BFS لإيجاد أقصر طريق"
      },
      {
        en: "Whenever edges carry dynamic multi-hop parallel duplicate links between identical node pairs",
        ar: "عند وجود حواف متوازية متعددة الأوزان بين نفس الرأسين"
      },
      {
        en: "Whenever BFS needs to iterate strictly over outgoing neighbors without scanning non-edges",
        ar: "عند الحاجة للمرور على الجيران الفعليين فقط دون فحص الخلايا الصفرية"
      }
    ],
    explanation: {
      en: "Dense graphs with instant `O(1)` edge queries (or bitset DP/Floyd-Warshall) favor `adj[u][v]` matrices.",
      ar: "تبرز المصفوفة حين يكون عدد الرؤوس صغيرا وكثافة الحواف عالية ونحتاج قراءة العلاقة بين أي زوج في O(1)."
    }
  },
  {
    id: "V2-DS-010",
    unitId: "unit-graphs-foundations",
    sessionId: "sess-gr-representations",
    domain: "Data Structures",
    topic: "Graph Representations",
    subtopic: "Edge List Representation",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Which well-known graph algorithms naturally prefer a simple flat Edge List `[(u, v, weight), ...]` instead of an Adjacency Matrix or List?",
      ar: "أي خوارزميات شهيرة على الرسوم تفضل بطبيعتها تمثيل 'قائمة الحواف المسطحة' (Edge List `[(u, v, w)]`) بدلا من مصفوفة أو قائمة التجاور؟"
    },
    correct: {
      en: "Kruskal's MST (sorts all global edges) & Bellman-Ford (iterates all edges `V-1`x)",
      ar: "كروسكال للممتدة الصغرى و Bellman-Ford التي تمر على كل الحواف `V-1` مرة"
    },
    distractors: [
      {
        en: "Dijkstra's priority-queue neighbor sweeps iterating immediate adjacency edges from popped vertex `u`",
        ar: "خوارزمية ديكسترا بكومة الأولوية التي تفحص جيران الرأس المسحوب `u` مباشرة بكل خطوة"
      },
      {
        en: "DFS cycle finding traversing strictly along outgoing adjacency chains of each visited node",
        ar: "البحث العميق DFS المتنقل عبر جيران كل رأس بالتتابع"
      },
      {
        en: "Constant `O(1)` `hasEdge(u, v)` existence probes over dense 400-node matrices",
        ar: "فحص وجود حافة عشوائية `(u, v)` بزمن ثابت O(1)"
      }
    ],
    explanation: {
      en: "Sorting/iterating all edges in one flat contiguous vector (`Kruskal` / `Bellman-Ford`) makes an Edge List ultra-clean and cache-friendly!",
      ar: "إذا كانت الخوارزمية تعالج الحواف إجمالا ولا تتصفح الجيران عقدة بعقدة فـ Edge List أبسط وأسرع في الكاش."
    }
  },
  {
    id: "V2-DS-011",
    unitId: "unit-graphs-foundations",
    sessionId: "sess-gr-representations",
    domain: "Data Structures",
    topic: "Graph Representations",
    subtopic: "BFS Time with Matrix vs List",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What happens to BFS / DFS worst-case runtime complexity if a graph with `V` vertices and `E` edges is stored in an Adjacency Matrix instead of an Adjacency List?",
      ar: "كيف يتغير التعقيد الزمني الأسوأ لخوارزمية BFS / DFS إذا خُزن رسم له `V` رأس و `E` حافة في مصفوفة تجاور بدلا من قائمة تجاور؟"
    },
    correct: {
      en: "Degrades to `O(V^2)` since visiting each vertex scans an entire `V`-wide row",
      ar: "يسوء إلى `O(V^2)` لأن زيارة كل رأس تمسح صفا كاملا من `V` عمود للجيران"
    },
    distractors: [
      {
        en: "Accelerates graph traversal evenly from `O(V + E)` down to strict `O(V log V)` on dense graphs",
        ar: "يتحسن زمن العبور تلقائيا من `O(V + E)` إلى `O(V log V)` في جميع الرسوم البيانية الكثيفة"
      },
      {
        en: "Stays identically `O(V + E)` because matrices skip reading zero columns automatically",
        ar: "يبقى الزمن `O(V + E)` لأن المصفوفة تقفز فوق الأصفار وحدها"
      },
      {
        en: "Runs in `O(E log V)` proportional solely to edge weight variances",
        ar: "يعمل في `O(E log V)` تبعا لتباين الأوزان فقط"
      }
    ],
    explanation: {
      en: "Scanning `V` entries per popped node yields `V * V = O(V^2)` regardless of how few actual edges exist!",
      ar: "حتى لو لم يكن للرأس سوى جارين، تمسح المصفوفة V خانة لكل رأس فيصبح الإجمالي تربيعيا."
    }
  },
  {
    id: "V2-DS-012",
    unitId: "unit-graphs-foundations",
    sessionId: "sess-gr-representations",
    domain: "Data Structures",
    topic: "Graph Representations",
    subtopic: "Reverse Graph Transpose",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Which classic directed graph problem requires constructing the Transpose (Reversed-Edge) Graph `G^T` alongside Adjacency Lists?",
      ar: "أي خوارزمية/مشكلة شهيرة على الرسوم الموجهة تتطلب بناء الرسم المعكوس `G^T` (بعكس اتجاه الحواف) بجانب قوائم التجاور؟"
    },
    correct: {
      en: "Kosaraju's Strongly Connected Components or one reverse BFS to reach a sink",
      ar: "خوارزمية كوساراجو (SCC) أو بحث BFS عكسي لمعرفة الواصلين لوجهة"
    },
    distractors: [
      {
        en: "Postfix expression calculation cleanly inside an array-backed stack",
        ar: "تقييم تعابير العمليات الحسابية اللاحقة باستعمال مكدس مصفوفة"
      },
      {
        en: "Checking whether an integer array is sorted strictly non-decreasing",
        ar: "التحقق من أن مصفوفة أعداد مرتبة تصاعديا"
      },
      {
        en: "Evaluating postfix arithmetic Reverse Polish expressions via a stack",
        ar: "حساب تعابير الحساب اللاحقة باستعمال مكدس"
      }
    ],
    explanation: {
      en: "Instead of running `N` slow searches from every start node to see who reaches target `T`, reverse all edges and run ONE BFS/Dijkstra starting FROM `T`!",
      ar: "عكس الأسهم يحوّل سؤال 'من يستطيع الوصول إلى الهدف T؟' إلى سؤال أسرع بمراحل: 'أين يصل BFS انطلاقا من T؟'."
    }
  },

  // sess-gr-trees-bipartite (5)
  {
    id: "V2-DS-013",
    unitId: "unit-graphs-foundations",
    sessionId: "sess-gr-trees-bipartite",
    domain: "Data Structures",
    topic: "Trees & Bipartite Graphs",
    subtopic: "Tree Defining Property",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "An undirected graph with `V = 50` vertices has NO cycles and is Connected. How many edges `|E|` MUST it possess?",
      ar: "رسم غير موجه مكون من `V = 50` رأسا، متصل تماما ويخلو من الدورات. كم حافة `|E|` يجب أن يمتلك بالضبط؟"
    },
    correct: {
      en: "49 edges (`|E| = V - 1`, defining a Tree)",
      ar: "49 حافة (`|E| = V - 1` لأنه شجرة)"
    },
    distractors: [
      {
        en: "50 edges (`|E| = V` forming a tree loop)",
        ar: "50 حافة (`|E| = V`)"
      },
      {
        en: "100 edges (`|E| = 2*V` balanced branches)",
        ar: "100 حافة (`|E| = 2*V`)"
      },
      {
        en: "Any count between 49 and 1,225 edges cleanly",
        ar: "أي عدد بين 49 و 1,225 حافة"
      }
    ],
    explanation: {
      en: "Connected + Acyclic + `|E| = V - 1`: any TWO of those three conditions automatically guarantee the third -> a Tree!",
      ar: "اتصال + خلو من الدورات + عدد حواف `V-1`: أي شرطين من هذه الثلاثة يستلزمان الثالث ويثبتان أن الرسم شجرة."
    }
  },
  {
    id: "V2-DS-014",
    unitId: "unit-graphs-foundations",
    sessionId: "sess-gr-trees-bipartite",
    domain: "Data Structures",
    topic: "Trees & Bipartite Graphs",
    subtopic: "Odd Cycle & Bipartite Theorem",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "By the fundamental graph-coloring theorem, when and ONLY when is an undirected graph Bipartite (2-colorable)?",
      ar: "وفقا للمبرهنة الأساسية لتلوين الرسوم، متى وُفق أي شرط فقط يكون الرسم غير الموجه ثنائي التجزئة (Bipartite / قابل للتلوين بلونين)؟"
    },
    correct: {
      en: "If and only if it has ZERO odd cycles (`C3`/`C5` force same-color adjacent nodes)",
      ar: "إذا وفقط إذا خلا من الدورات الفردية كالمثلث والخماسي التي تجبر تجاور نفس اللون"
    },
    distractors: [
      {
        en: "If and only if every graph vertex maintains strictly even incident edge degrees across all components",
        ar: "إذا وفقط إذا كانت درجة كل رأس داخل الرسم البياني عددا زوجيا صحيحا في جميع المكونات"
      },
      {
        en: "If and only if the graph contains zero cycles of any length (only trees are bipartite)",
        ar: "إذا وفقط إذا خلا من أي دورة مطلقا (الأشجار وحدها ثنائية التجزئة)"
      },
      {
        en: "If and only if vertices split into exact equal halves (`V/2` and `V/2`) everywhere",
        ar: "إذا وفقط إذا انقسمت الرؤوس إلى نصفين متساويين تماما في العدد"
      }
    ],
    explanation: {
      en: "Even cycles (`C4`, `C6`, grids, all Trees!) alternate Red-Blue cleanly; BFS 2-coloring in `O(V + E)` immediately detects odd cycles!",
      ar: "الدورات الزوجية والرباعية والأشجار والشبكات تقبل التناوب بين لونين بسهولة؛ وتكشف BFS في `O(V + E)` أي دورة فردية فورا."
    }
  },
  {
    id: "V2-DS-015",
    unitId: "unit-graphs-foundations",
    sessionId: "sess-gr-trees-bipartite",
    domain: "Data Structures",
    topic: "Trees & Bipartite Graphs",
    subtopic: "Adding One Edge to a Tree",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "If you take a valid Tree `T` with `V` nodes and add ONE extra edge connecting two existing nodes `u` and `v`, what invariant change ALWAYS occurs?",
      ar: "إذا أخذت شجرة `T` ذات `V` عقدة وأضفت حافة إضافية واحدة فقط تصل بين عقدتين `u` و `v`، ما الذي ينشأ حتما؟"
    },
    correct: {
      en: "Exactly ONE unique simple cycle along the tree path connecting `u` and `v`",
      ar: "حلقة بسيطة وحيدة بالضبط على امتداد المسار الذي يصل `u` و `v` بالشجرة"
    },
    distractors: [
      {
        en: "The graph splits into two disconnected forest trees immediately",
        ar: "ينقسم الرسم فورا إلى شجرتين منفصلتين"
      },
      {
        en: "The graph loses its bipartite property regardless of path parity length",
        ar: "يفقد الرسم خاصية التجزئة الثنائية دوما مهما كان طول المسار"
      },
      {
        en: "Total vertex count increments automatically from `V` to `V + 1`",
        ar: "يزيد عدد الرؤوس تلقائيا من `V` إلى `V + 1`"
      }
    ],
    explanation: {
      en: "In a tree, there exists a unique path between any `(u, v)`; adding edge `(u, v)` closes that path into exactly one cycle (key to Kruskal's & Disjoint Set Union!).",
      ar: "في الشجرة يوجد مسار فريد بين أي رأسين، فإضافة حافة جديدة تغلقه إلى دورة وحيدة؛ وهذا أساس اكتشاف الدورات في خوارزمية Union-Find."
    }
  },
  {
    id: "V2-DS-016",
    unitId: "unit-graphs-foundations",
    sessionId: "sess-gr-trees-bipartite",
    domain: "Data Structures",
    topic: "Trees & Bipartite Graphs",
    subtopic: "Forest Connected Components",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "A Forest (acyclic undirected graph) has `V = 25` vertices and `K = 4` disconnected Tree components. Exactly how many edges `|E|` does the Forest contain?",
      ar: "غابة (رسم غير موجه بلا دورات) مكونة من `V = 25` رأسا ومقسمة إلى `K = 4` مكونات شجرية منفصلة. كم عدد حواف الغابة بالضبط؟"
    },
    correct: {
      en: "`V - K = 25 - 4 = 21` edges",
      ar: "`V - K = 25 - 4 = 21` حافة"
    },
    distractors: [
      {
        en: "`V - 1 = 24` edges",
        ar: "`V - 1 = 24` حافة"
      },
      {
        en: "`V + K = 29` edges",
        ar: "`V + K = 29` حافة"
      },
      {
        en: "`K * (V - 1) = 96` edges",
        ar: "`K * (V - 1) = 96` حافة"
      }
    ],
    explanation: {
      en: "Sum `(Vi - 1)` across `K` trees = `(sum Vi) - K = V - K = 21`!",
      ar: "لكل شجرة عدد حواف يقل عن رؤوسها بـ 1، فيكون مجموع حواف K أشجار هو `V - K = 21`."
    }
  },
  {
    id: "V2-DS-017",
    unitId: "unit-graphs-foundations",
    sessionId: "sess-gr-trees-bipartite",
    domain: "Data Structures",
    topic: "Trees & Bipartite Graphs",
    subtopic: "Tree Diameter Two-BFS",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "How does the classic Two-BFS (or Two-DFS) trick compute the Diameter (longest shortest-path) of an unweighted Tree in linear `O(V)` time?",
      ar: "كيف تحسب خدعة BFS المرتين (Two-BFS) القطر (Diameter: أطول مسار بسيط) لشجرة غير موزونة في زمن خطي `O(V)`؟"
    },
    correct: {
      en: "Run BFS from any `A` to furthest `U`, then BFS from `U` to furthest `W`; `(U, W)` wins",
      ar: "BFS من أي `A` يجد أبعد `U`، ثم BFS من `U` يجد أبعد `W` فيكون `(U, W)` هو القطر"
    },
    distractors: [
      {
        en: "Compute Floyd-Warshall all-pairs `O(V^3)` matrix passes across every single unweighted tree vertex",
        ar: "تشغيل مصفوفة خوارزمية Floyd-Warshall بكل الأزواج بزمن تكعيبي `O(V^3)` على كل رؤوس الشجرة"
      },
      {
        en: "Pick the root's immediate tallest child depth alone ignoring subtrees combined across children",
        ar: "أخذ عمق أعمق ابن مباشر للجذر فقط متجاهلا المسارات التي تمر عبر الجذر بين ابنين"
      },
      {
        en: "Divide total vertex count `V` by 2 returning `floor(V/2)` universally",
        ar: "قسمة عدد الرؤوس الكلي `V` على 2 وإرجاع الناتج"
      }
    ],
    explanation: {
      en: "Any furthest node `U` from an arbitrary root MUST be one endpoint of an optimal diameter path, and BFS from `U` finds the opposite endpoint cleanly in `2*O(V) = O(V)`!",
      ar: "أبعد نقطة عن أي عقدة تقع حتما على طرف قطر فعلي في الشجرة، ثم البحث الثاني منها يصل للطرف المقابل."
    }
  },

  // unit-linked-lists-foundations (1) & unit-stacks-queues-foundations (1)
  {
    id: "V2-DS-018",
    unitId: "unit-linked-lists-foundations",
    sessionId: "sess-ll-patterns",
    domain: "Data Structures",
    topic: "Linked Lists",
    subtopic: "Floyd Cycle Entrance Proof",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In Floyd's Tortoise-and-Hare cycle algorithm, once `slow` and `fast` collide inside the loop, why do resetting `slow` to `head` and walking BOTH `slow` and `fast` at speed +1 make them meet precisely at the Cycle Entrance node?",
      ar: "في خوارزمية فلويد لاكتشاف حلقة القائمة المترابطة، بعد التقاء المؤشرين داخل الحلقة، لماذا يؤدي إرجاع `slow` للبداية وتحريكهما مع `fast` بخطوة +1 كل مرة إلى التلاقي تماما عند مدخل الحلقة؟"
    },
    correct: {
      en: "Head-to-entry distance equals remainder around cycle from collision, meeting at entry",
      ar: "المسافة للمدخل تطابق المسافة المتبقية من التصادم فتلتقيان عند المدخل"
    },
    distractors: [
      {
        en: "Moving the fast pointer backward by `-1` per tick reverses singly linked node pointers automatically",
        ar: "تحريك المؤشر السريع للخلف خطوة واحدة يعكس مؤشرات القائمة المترابطة الأحادية تلقائيا في الذاكرة"
      },
      {
        en: "The first collision inside the cycle ALWAYS happens strictly on the Cycle Entrance node",
        ar: "أول تصادم داخل الحلقة يقع دائما تماما على عقدة المدخل نفسه"
      },
      {
        en: "Reversing pointers in-place forces `fast` to skip non-cyclic nodes cleanly",
        ar: "عكس المؤشرات يجبر المؤشر السريع على تخطي العقد الخارجية"
      }
    ],
    explanation: {
      en: "`2(F + a) = F + a + kC => F = kC - a`! That elegant modular equation finds the cycle start in `O(n)` time and strictly `O(1)` extra space without hash sets.",
      ar: "المعادلة `2(F + a) = F + a + kC` تعطي `F = kC - a`، وهي تثبت الوصول الدقيق لمدخل الحلقة بذاكرة `O(1)`."
    }
  },
  {
    id: "V2-DS-019",
    unitId: "unit-stacks-queues-foundations",
    sessionId: "sess-sq-deque-monotonic",
    domain: "Data Structures",
    topic: "Stacks & Deques",
    subtopic: "Sliding Window Maximum Monotonic Deque",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "To compute the Sliding Window Maximum across window size `K` on array length `N` in optimal `O(N)` total time, why does a Monotonic Decreasing Deque pop smaller trailing elements BEFORE pushing `nums[i]`?",
      ar: "لحساب أكبر قيمة في كل نافذة منزلقة بطول `K` عبر مصفوفة طولها `N` بزمن مثالي `O(N)` باستخدام طابور ذي طرفين رتيب (Monotonic Deque)، لماذا نحذف العناصر الأصغر من الخلف قبل إدخال `nums[i]`؟"
    },
    correct: {
      en: "Older values `<= nums[i]` exit earlier AND are smaller, so never maximum",
      ar: "العناصر السابقة الأصغر تخرج قبله من النافذة فلا تكون الأكبر أبدا"
    },
    distractors: [
      {
        en: "Deleting smaller trailing candidates accelerates internal heap sorting speed from `O(N log N)` to `O(log N)`",
        ar: "حذف العناصر الأصغر السابقة يخفض تعقيد الفرز بالكومة داخل الذاكرة من `O(N log N)` إلى `O(log N)`"
      },
      {
        en: "Monotonic deques only support minimum queries never finding maximum elements safely",
        ar: "الطابور الرتيب يحسب الحد الأدنى فقط ولا يدعم إيجاد الأكبر"
      },
      {
        en: "Each array element can be pushed and popped up to `K` separate times per traversal",
        ar: "يُدفع ويُزال كل عنصر حتى K مرة في كل مرور"
      }
    ],
    explanation: {
      en: "Each index is pushed at most ONCE and popped at most ONCE -> strictly `O(N)` amortized! Front of deque always holds the current window's max index.",
      ar: "كل عنصر يدخل الطابور مرة ويخرج مرة على الأكثر، فتكون الكلفة الإجمالية `O(N)` بخلاف الكومة `O(N log K)`."
    }
  },

  // unit-hash-tables-foundations: 10 Qs across 2 sessions (5 + 5)
  {
    id: "V2-DS-020",
    unitId: "unit-hash-tables-foundations",
    sessionId: "sess-ht-chaining",
    domain: "Data Structures",
    topic: "Hash Tables",
    subtopic: "Chaining Load Factor Complexity",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In a Hash Table using Separate Chaining with `N` entries, `M` buckets, and Load Factor `alpha = N / M` under Uniform Simple Hashing, what is the expected lookup time and worst-case lookup time?",
      ar: "في جدول تجزئة بالتسلسل المنفصل (Separate Chaining) يحتوي `N` عنصرا في `M` سلة وبمعامل امتلاء `alpha = N / M`، ما التعقيد المتوقع والأسوأ للبحث؟"
    },
    correct: {
      en: "Expected O(1 + alpha) (`O(1)` via resizing), worst-case O(N) if all keys collide",
      ar: "المتوقع O(1 + alpha) (أي O(1) بتوسيع الجدول)، والأسوأ O(N) لو تصادمت كل المفاتيح بسلة"
    },
    distractors: [
      {
        en: "Expected strictly `O(log N)` uniformly while worst-case bounds stay guaranteed `O(1)` across runs",
        ar: "التعقيد المتوقع دائما `O(log N)` في كل الحالات والأسوأ مضمون عند `O(1)` في جميع التشغيلات"
      },
      {
        en: "Expected `O(N)` always unless keys are pre-sorted alphabetically in ascending order",
        ar: "المتوقع دائما `O(N)` ما لم تُرتب المفاتيح أبجديا"
      },
      {
        en: "Separate chaining stops functioning cleanly if load factor `alpha` exceeds `0.5`",
        ar: "يتوقف التسلسل المنفصل عن قبول العناصر إذا تجاوز معامل الامتلاء 0.5"
      }
    ],
    explanation: {
      en: "HashDoS attacks intentionally crafted keys colliding on one bucket; randomized SipHash seeds and Java 8+ converting long buckets (>8) into Red-Black trees (`O(log N)`) mitigate worst-case stalls!",
      ar: "التصادم الخبيث يُصلح ببذرة عشوائية لدالة التجزئة أو بتحويل السلة المزدحمة إلى شجرة متوازنة (`O(log N)`) كما تفعل Java 8+."
    }
  },
  {
    id: "V2-DS-021",
    unitId: "unit-hash-tables-foundations",
    sessionId: "sess-ht-chaining",
    domain: "Data Structures",
    topic: "Hash Tables",
    subtopic: "Hash + Equals Contract",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What invariant contract MUST every custom object key obey in Java/C#/Python (`equals`/`hashCode` or `__eq__`/`__hash__`) when stored inside a HashMap/Dictionary?",
      ar: "ما العقد الإلزامي الذي يجب أن يلتزم به أي كائن مخصص يُستخدم كمفتاح في `HashMap` / `Dictionary` (`equals` و `hashCode`)؟"
    },
    correct: {
      en: "Equal objects MUST yield equal `hashCode()` (and keys must stay immutable regarding hash fields)",
      ar: "تساوي كائنين يوجب تساوي `hashCode()` لهما، مع عدم تغيير حقول التجزئة داخل الجدول"
    },
    distractors: [
      {
        en: "If two objects have equal hash codes, `a.equals(b)` must always evaluate true with zero collisions",
        ar: "إذا تساوت قيمتا `hashCode` فلا بد أن يتساوى الكائنان `a == b` بلا أي تصادم"
      },
      {
        en: "Object keys should generate fresh random `Math.random()` hash integers on every lookup call",
        ar: "يجب أن تولد المفاتيح رقما عشوائيا جديدا في كل عملية بحث"
      },
      {
        en: "Only primary numeric integers can live inside hash maps across modern programming languages",
        ar: "الأعداد الصحيحة فقط تصلح كمفاتيح في جداول التجزئة الحديثة"
      }
    ],
    explanation: {
      en: "Unequal objects CAN collide cleanly (`hash` is one-way), yet equal keys MUST land in the same bucket; mutating a key field after insertion strands it inside the wrong bucket forever!",
      ar: "تساوي التجزئة لا يعني تساوي الكائنين (التصادم وارد)، لكن تساوي الكائنين يوجب تساوي التجزئة ليذهب البحث لنفس السلة."
    }
  },
  {
    id: "V2-DS-022",
    unitId: "unit-hash-tables-foundations",
    sessionId: "sess-ht-chaining",
    domain: "Data Structures",
    topic: "Hash Tables",
    subtopic: "Determinism vs Cryptographic",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why do Hash Tables use ultra-fast non-cryptographic hashes (MurmurHash, xxHash, FNV-1a) rather than bcrypt or SHA-256 on in-memory map lookups?",
      ar: "لماذا تعتمد جداول التجزئة في الذاكرة على دوال سريعة غير تشفيرية (مثل xxHash و MurmurHash) بدلا من bcrypt أو SHA-256؟"
    },
    correct: {
      en: "HashMaps run in nanoseconds for speed; bcrypt slows deliberately (ms) vs cracking",
      ar: "خرائط الذاكرة للسرعة الفورية؛ و bcrypt بطيئة عمدا بالمللي ثانية لإحباط تخمين كلمات السر"
    },
    distractors: [
      {
        en: "Cryptographic digest algorithms intentionally trigger 500x more collisions inside 64-slot arrays",
        ar: "تنتج دوال التجزئة التشفيرية تصادمات أكثر خمسمئة مرة عمدا داخل مصفوفات الذاكرة الصغيرة"
      },
      {
        en: "SHA-256 produces negative floating-point outputs incompatible with modulo `%` indexing",
        ar: "تنتج SHA-256 أعدادا عشرية سالبة غير قابلة للفهرسة"
      },
      {
        en: "Non-cryptographic hash maps store keys permanently encrypted on external cloud buckets",
        ar: "تحفظ خرائط الذاكرة المفاتيح مشفرة سحابيا"
      }
    ],
    explanation: {
      en: "Map lookup performance depends on fast avalanche spreading (`O(keyLen)`); passwords need expensive work-factor key-stretching (Argon2id/bcrypt).",
      ar: "السرعة والتوزيع المنتظم هما هدف جداول البيانات، بينما البطء المقصود ومقاومة العتاد هما هدف تجزئة كلمات المرور."
    }
  },
  {
    id: "V2-DS-023",
    unitId: "unit-hash-tables-foundations",
    sessionId: "sess-ht-chaining",
    domain: "Data Structures",
    topic: "Hash Tables",
    subtopic: "Hash Table vs Balanced BST",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "When should you pick a Balanced BST (`std::map` / `TreeMap` / B-Tree) OVER an `O(1)` Hash Table (`unordered_map` / `HashMap`)?",
      ar: "متى ينبغي لك اختيار شجرة بحث متوازنة (Balanced BST مثل `TreeMap`/`std::map` أو B-Tree) بدلا من جدول التجزئة `O(1)`؟"
    },
    correct: {
      en: "For sorted order, `BETWEEN` range scans, `lower_bound`, or guaranteed O(log N) worst case",
      ar: "لترتيب المفاتيح أو استعلامات النطاق `BETWEEN` أو التالي/السابق وضمان `O(log N)`"
    },
    distractors: [
      {
        en: "Exclusively for checking unsorted equality counts on tiny integer sets under 100 items in cache",
        ar: "فقط عند عد تكرارات أرقام عشوائية غير مرتبطة بأي ترتيب أو نطاق لمجموعات صغيرة تحت مئة عنصر"
      },
      {
        en: "Whenever negative integers must be hashed quickly without using comparison operators",
        ar: "كلما أردنا تجزئة أعداد سالبة دون استخدام عمليات المقارنة"
      },
      {
        en: "Balanced BSTs resolve exact string equality checks in constant `O(1)` faster than hash maps",
        ar: "تتحقق الأشجار المتوازنة من تطابق النصوص في زمن ثابت O(1) أسرع من التجزئة"
      }
    ],
    explanation: {
      en: "Hashing scrambles keys intentionally so ordering & range scans vanish (`O(N)` scan); B-Trees/RB-Trees preserve sorted traversal cleanly (`O(log N + K)`).",
      ar: "التجزئة تبعثر القيم لتوزيعها فتخسر الترتيب، بينما تحافظ الأشجار المتوازنة على الترتيب واستعلامات النطاق بكفاءة."
    }
  },
  {
    id: "V2-DS-024",
    unitId: "unit-hash-tables-foundations",
    sessionId: "sess-ht-chaining",
    domain: "Data Structures",
    topic: "Hash Tables",
    subtopic: "Avalanche Effect & Modulo Sizing",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "If all object pointer keys in C/Java are 8-byte aligned (last 3 bits always `000`), what bug happens if a naive HashMap computes `index = raw_pointer & (table_len - 1)` when `table_len` is a power of 2 WITHOUT bit mixing?",
      ar: "إذا كانت مؤشرات الذاكرة محاذاة على 8 بايتات (آخر 3 بتات دائما `000`)، ما المشكلة إذا استخدم الجدول `index = pointer & (2^k - 1)` مباشرة دون خلط البتات العليا؟"
    },
    correct: {
      en: "7 of every 8 slots stay empty because power-of-2 bitmasks read trailing zeros",
      ar: "7 من كل 8 سلال تبقى فارغة لأن القناع يقرأ البتات الصفرية فقط"
    },
    distractors: [
      {
        en: "Bitwise AND operations always raise hardware division-by-zero traps inside CPU integer unit pipelines",
        ar: "تطلق عملية AND البتية استثناء قسمة على صفر داخل وحدة الحساب والمنطق في المعالج العتادي"
      },
      {
        en: "Every key distributes evenly across all odd-indexed buckets leaving even indices empty",
        ar: "تتوزع المفاتيح بانتظام في الخانات الفردية فقط"
      },
      {
        en: "Power-of-2 tables force linked lists inside buckets automatically to become circular loops",
        ar: "جداول قوى 2 تحوّل القوائم داخل السلال إلى حلقات مغلقة"
      }
    ],
    explanation: {
      en: "Java's `HashMap` XOR-folds upper bits down (`h ^ (h >>> 16)`) or prime-table sizing uses all bits cleanly before masking!",
      ar: "الاعتماد على آخر بتات فقط في قناع `2^k - 1` حساس للأنماط المتكررة؛ ولذا تخلط `HashMap` البتات العليا بالسفلى أولا (`h ^ (h >>> 16)`)."
    }
  },

  // sess-ht-open-addressing (5)
  {
    id: "V2-DS-025",
    unitId: "unit-hash-tables-foundations",
    sessionId: "sess-ht-open-addressing",
    domain: "Data Structures",
    topic: "Open Addressing",
    subtopic: "Primary Clustering Linear Probing",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What performance degradation affects Linear Probing (`h(k), h(k)+1, h(k)+2, ...`) more severely than Double Hashing or Separate Chaining as load factor rises past `0.7`?",
      ar: "ما التدهور الأدائي الذي يصيب السبر الخطي (Linear Probing: `h(k), h(k)+1...`) بشدة مقارنة بالتجزئة المزدوجة كلما ارتفع معامل الامتلاء فوق `0.7`؟"
    },
    correct: {
      en: "Primary Clustering: busy contiguous runs snowball since probes walk to their ends",
      ar: "التكتل الأولي: السلاسل المشغولة تتضخم ككرة ثلج لأن البحث يكمل حتى نهايتها"
    },
    distractors: [
      {
        en: "CPU L1 cache misses triple consistently relative to scattered heap pointer lists at low load factors",
        ar: "تتضاعف إخفاقات كاش المعالج ثلاث مرات مقارنة بقوائم المؤشرات المبعثرة حتى عند امتلاء منخفض"
      },
      {
        en: "Linear probing forbids storing string keys unless length stays under 4 ASCII bytes",
        ar: "يمنع السبر الخطي تخزين النصوص الأطول من 4 بايتات"
      },
      {
        en: "Insertions become strictly `O(1)` worst-case even at 99.9% full array occupancy",
        ar: "الإدراج يصبح `O(1)` في أسوأ حالة حتى عند امتلاء 99.9%"
      }
    ],
    explanation: {
      en: "At low load (< 0.5-0.7), linear probing actually screams fast in CPU L1 cache; near full capacity, long contiguous probe blocks spike search time dramatically.",
      ar: "السبر الخطي ممتاز للكاش عندما يكون الجدول خفيف الامتلاء، لكنه يتدهور حادا بالاقتراب من 1 بسبب التكتلات المتصلة."
    }
  },
  {
    id: "V2-DS-026",
    unitId: "unit-hash-tables-foundations",
    sessionId: "sess-ht-open-addressing",
    domain: "Data Structures",
    topic: "Open Addressing",
    subtopic: "Tombstones on Deletion",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In an Open-Addressing Linear-Probing hash table, keys `A` and `B` both hash to slot `5`. `A` goes in `5`, `B` probes into `6`. Why does simply wiping slot `5` back to `EMPTY` when deleting `A` break future lookups for `B`?",
      ar: "في جدول عنونة مفتوحة (Linear Probing)، تصادم المفتاحان `A` و `B` عند الخانة `5` فاستقر `A` في `5` و `B` في `6`. لماذا يكسر تصفير الخانة `5` إلى `EMPTY` عند حذف `A` البحث لاحقا عن `B`؟"
    },
    correct: {
      en: "Probe hits `EMPTY` at `5` and quits before `B` at `6`; use `DELETED` tombstones",
      ar: "البحث يقف عند `EMPTY` بالخانة 5 قبل بلوغ B؛ استعمل علامة `DELETED`"
    },
    distractors: [
      {
        en: "Clearing bucket slot `5` directly triggers OS kernel page faults crashing adjacent stack pointer RAM",
        ar: "تفريغ الخانة رقم 5 مباشرة يطلق أخطاء صفحات في النواة تتلف متغيرات المكدس المجاورة فورا"
      },
      {
        en: "Slot `6` shifts down physically in O(1) automatically whenever slot `5` turns empty",
        ar: "تنتقل الخانة `6` لأسفل تلقائيا في O(1) عند تفريغ `5`"
      },
      {
        en: "Separate Chaining linked lists require identical Tombstone flags on every node removal",
        ar: "قوائم التسلسل المنفصل تتطلب علامات Tombstone أيضا عند الحذف"
      }
    ],
    explanation: {
      en: "Insertions may overwrite `DELETED` slots; Probes must continue past `DELETED` until hitting true `EMPTY` (and periodic rehash clears accumulated tombstones!).",
      ar: "يمر البحث عبر علامات Tombstone ولا يتوقف إلا عند خلية لم تُستخدم (EMPTY)، بينما يمكن للإدراج إعادة استغلال خلية محذوفة."
    }
  },
  {
    id: "V2-DS-027",
    unitId: "unit-hash-tables-foundations",
    sessionId: "sess-ht-open-addressing",
    domain: "Data Structures",
    topic: "Open Addressing",
    subtopic: "Amortized Resizing Doubling",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "When an open-addressed HashMap reaches its Load Factor threshold (e.g., 75% full), why MUST it allocate a new larger backing array (~2x) and RE-INSERT every entry using the new capacity modulus instead of just appending empty slots?",
      ar: "عندما يبلغ جدول التجزئة عتبة الامتلاء (مثل 75%)، لماذا يجب تخصيص مصفوفة أكبر (~2x) وإعادة إدخال/تجزئة جميع المفاتيح بدلا من مجرد مدّ المصفوفة بخانات فارغة؟"
    },
    correct: {
      en: "Indices use `hash(k) % size`, so resizing shifts buckets and hides existing keys",
      ar: "الموضع يُحسب بـ `hash % الحجم`، وتبديله يغير أماكن البحث عن المفاتيح"
    },
    distractors: [
      {
        en: "Standard C and Java heap array sizes cannot exceed 256 contiguous memory slots safely without trapping",
        ar: "المصفوفات في لغات البرمجة القياسية لا تستطيع تجاوز 256 خانة متجاورة في الذاكرة دون انهيار النظام"
      },
      {
        en: "Appending empty buckets turns amortized insertions into `O(N^2)` logarithmic comparisons",
        ar: "مد الخانات يحول الإدراج إلى مقارنات لوغاريتمية تربيعية"
      },
      {
        en: "Rehashing encrypts table strings permanently preventing memory allocator fragmentation",
        ar: "إعادة التجزئة تشفر النصوص دائما لمنع تجزئة الذاكرة"
      }
    ],
    explanation: {
      en: "Because `k % 8 != k % 16`, every live item re-hashes into the new array (`O(N)` once, `O(1)` amortized per insert across `2x` growth!).",
      ar: "تضاعف السعة كل مرة يجعل تكلفة التوسيع والنقل المتفرقة `O(1)` مطفأة (Amortized) عبر عمليات الإدراج المتتالية."
    }
  },
  {
    id: "V2-DS-028",
    unitId: "unit-hash-tables-foundations",
    sessionId: "sess-ht-open-addressing",
    domain: "Data Structures",
    topic: "Open Addressing",
    subtopic: "Cache Locality Edge & Robin Hood",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why do high-performance hash tables (Python `dict`, Rust `HashMap`/SwissTable, Abseil flat hash maps) prefer Open Addressing over linked-list Chaining?",
      ar: "لماذا تفضل جداول التجزئة الحديثة فائقة الأداء (مثل `dict` في Python و Rust `HashMap`) العنونة المفتوحة (Open Addressing) على قوائم التسلسل المنفصل؟"
    },
    correct: {
      en: "Contiguous array storage removes pointer/malloc overhead and grants awesome L1 locality + SIMD",
      ar: "المصفوفة المتجاورة تلغي حجوزات المؤشرات المبعثرة وتمنح محلية كاش L1 عالية وسرعة فحص"
    },
    distractors: [
      {
        en: "Linked lists forbid deleting entries cleanly without full array reconstruction passes",
        ar: "القوائم المرتبطة تمنع الحذف دون إعادة بناء الجدول كله"
      },
      {
        en: "Open addressing can hold unlimited entries (`alpha = 50.0`) inside 10 fixed slots safely",
        ar: "العنونة المفتوحة تتسع لعناصر لا نهائية بمعامل امتلاء 50 داخل مصفوفة من 10 خانات"
      },
      {
        en: "Separate chaining loses keys deterministically whenever integer keys collide once",
        ar: "يفقد التسلسل المنفصل المفاتيح تلقائيا عند وقوع أول تصادم"
      }
    ],
    explanation: {
      en: "Probing adjacent slots hits the SAME 64-byte cache line already in L1, skipping expensive pointer chasing (`O(1)` memory overhead per bucket!).",
      ar: "القرب المكاني في المصفوفة يجعل فحص 4 خانات متجاورة يقع غالبا في سطر كاش واحد تم جلبه بالفعل."
    }
  },
  {
    id: "V2-DS-029",
    unitId: "unit-hash-tables-foundations",
    sessionId: "sess-ht-open-addressing",
    domain: "Data Structures",
    topic: "Open Addressing",
    subtopic: "Double Hashing Step Rule",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "When implementing Double Hashing `(h1(k) + i * h2(k)) % M`, what TWO rules MUST the secondary step hash `h2(k)` satisfy to avoid infinite loops or partial-table misses?",
      ar: "عند تنفيذ التجزئة المزدوجة `(h1(k) + i * h2(k)) % M`، ما الشرطان اللذان يجب أن تحققهما دالة الخطوة الثانية `h2(k)` لتجنب الحلقات اللانهائية؟"
    },
    correct: {
      en: "`h2(k) != 0` AND `gcd(h2(k), M) == 1` (e.g. prime `M` or `M=2^p` with odd `h2`)",
      ar: "ألا تساوي صفرا، و `gcd(h2(k), M) = 1` (مثل `M` أولي أو `M=2^p` مع `h2` فردي)"
    },
    distractors: [
      {
        en: "`h2(k)` must evaluate to zero below 25% load factor so entries pack tightly within consecutive slots",
        ar: "ينبغي أن تعيد `h2(k)` صفرا عند انخفاض الامتلاء دون 25% لكي تتراص العناصر متجاورة بنفس الخانات"
      },
      {
        en: "`h2(k)` must always equal exact `M / 2` guaranteeing full visitation across every bucket index",
        ar: "يجب أن تساوي `h2(k)` دائما `M / 2` لزيارة كل الخانات"
      },
      {
        en: "Both `h1` and `h2` must return identical even integers for prime table lengths",
        ar: "يجب أن تعيد الدالتان معا نفس العدد الزوجي عند الحجم الأولي"
      }
    ],
    explanation: {
      en: "If `h2=0`, probing loops forever on `h1`; if `gcd(step, M) > 1` (e.g., step=2, M=8), probing skips half the table completely!",
      ar: "إذا كانت الخطوة تقبل القسمة المشتركة مع `M` فقد يدور السبر في نصف الخانات فقط متجاهلا بقية الجدول الفارغة."
    }
  },

  // unit-trees-foundations: 5 Qs across 2 sessions (3 + 2)
  {
    id: "V2-DS-030",
    unitId: "unit-trees-foundations",
    sessionId: "sess-tr-bst-operations",
    domain: "Data Structures",
    topic: "Binary Search Trees",
    subtopic: "BST Deletion 2-Child Case",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "When deleting a BST node `X` that has BOTH a left and a right subtree, how do standard implementations splice `X` cleanly while preserving the BST ordering invariant?",
      ar: "عند حذف عقدة `X` في شجرة بحث ثنائية (BST) ولها ابنان أيمن وأيسر معا، كيف نُبدلها مع الحفاظ التام على خاصية ترتيب الشجرة؟"
    },
    correct: {
      en: "Swap `X` with Inorder Successor (min right) or Predecessor, then delete that node",
      ar: "استبدال قيمة `X` بخليفها (أصغر يمين) أو سلفها ثم حذف تلك العقدة البسيطة"
    },
    distractors: [
      {
        en: "Delete node `X` together with both descendant subtrees completely freeing entire branches below",
        ar: "حذف العقدة `X` ومعها كلتي شجرتيها الفرعيتين اليسرى واليمنى بالكامل من الذاكرة"
      },
      {
        en: "Always attach `X.right` directly below `X`'s root grandparent regardless of key inequality",
        ar: "وصل الفرع الأيمن مباشرة بجد العقدة بصرف النظر عن مقارنة القيم"
      },
      {
        en: "Replace `X` cleanly with `X.left` child even when `X.left` owns two full branches itself",
        ar: "استبدال `X` بالابن الأيسر مباشرة ودمج فرعيه عشوائيا"
      }
    ],
    explanation: {
      en: "The leftmost node of `X.right` has no left child (`<= 1` child total!) and sits strictly between all `X.left` keys and remaining `X.right` keys - preserving BST order cleanly.",
      ar: "أصغر عقدة في اليمين لا تملك ابنا أيسر وتقع قيمتها تماما في المنتصف المنطقي بين اليسار وبقية اليمين، فيختزل حذفها لحالة الترقية البسيطة."
    }
  },
  {
    id: "V2-DS-031",
    unitId: "unit-trees-foundations",
    sessionId: "sess-tr-bst-operations",
    domain: "Data Structures",
    topic: "Binary Search Trees",
    subtopic: "BST Degeneracy to Linked List",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "If you insert already-sorted keys `[1, 2, 3, ..., 100000]` sequentially into an unbalanced naive Binary Search Tree, what happens to height and search complexity?",
      ar: "إذا أدرجت مفاتيح مرتبة سلفا `[1, 2, 3, ..., 100000]` بالتتابع في شجرة BST عادية غير متوازنة، ماذا يحدث لارتفاع الشجرة وزمن البحث؟"
    },
    correct: {
      en: "Degrades into a skewed right-child chain of height `N-1` (`O(N)` lookup time!)",
      ar: "تنهار لسلسلة مائلة بارتفاع `N-1` فيسوء البحث إلى `O(N)` مع خطر فيضان المكدس"
    },
    distractors: [
      {
        en: "Sorted keys naturally keep naive BST subtrees balanced at exact minimum `log2 N` height limits",
        ar: "الإدراج المرتب يوازن الشجرة الثنائية البسيطة تلقائيا محققا أدنى ارتفاع لوغاريتمي دائما"
      },
      {
        en: "Duplicate right children collapse into hash table arrays yielding `O(1)` lookup speed",
        ar: "تنضغط الأبناء اليمنى إلى مصفوفة تجزئة محققة زمنا ثابتا"
      },
      {
        en: "Height drops strictly to `O(sqrt N)` cleanly without pointer rotations",
        ar: "ينخفض الارتفاع تلقائيا إلى `O(sqrt N)` دون أي تدوير للعقد"
      }
    ],
    explanation: {
      en: "Every monotonic insert attaches to the bottom-right spine; self-balancing rotations (AVL/Red-Black) prevent skewed degradation cleanly.",
      ar: "البيانات المرتبة زمنيا أو بالمعرفات شائعة جدا في الواقع، ولذا لا يُعتمد في الإنتاج إلا على أشجار متوازنة تلقائيا."
    }
  },
  {
    id: "V2-DS-032",
    unitId: "unit-trees-foundations",
    sessionId: "sess-tr-bst-operations",
    domain: "Data Structures",
    topic: "Binary Search Trees",
    subtopic: "Subtree Bounds Validation Trap",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 3,
    codeLanguage: "python",
    codeSnippet: "   10\n  /  \\\n 5   15\n    /  \\\n   6   20",
    question: {
      en: "Inspect the binary tree above: every child locally beats/trails its immediate parent (`6 < 15`, `20 > 15`, `5 < 10`, `15 > 10`). Is it a VALID Binary Search Tree?",
      ar: "تأمل الشجرة أعلاه: كل ابن يحقق العلاقة المحلية مع أبيه المباشر (`6 < 15` و `20 > 15` و `5 < 10` و `15 > 10`). هل هي شجرة بحث ثنائية (BST) صحيحة؟"
    },
    correct: {
      en: "No! `6` sits in root `10`'s right subtree, violating global `(10, +inf)` bounds",
      ar: "لا! العقدة `6` بفرع `10` الأيمن فتكسر الحد العالمي `(10, +inf)` رغم صحة الأب"
    },
    distractors: [
      {
        en: "Yes! Checking local `node.left < node < node.right` at each vertex guarantees full global BST validity",
        ar: "نعم صالحة لأن تحقق مقارنة الأبناء المباشرين في كل عقدة يكفي تماما لصحة الشجرة بأكملها"
      },
      {
        en: "Yes, provided an in-order traversal omits visiting leaf child `6` sequentially",
        ar: "نعم شريطة تخطي العقدة `6` عند التجول الوسطي"
      },
      {
        en: "Invalid strictly because `20` exceeds height depth threshold of 2 levels",
        ar: "غير صالحة فقط لأن `20` تقع في المستوى الثالث"
      }
    ],
    explanation: {
      en: "Classic interview bug! Never check ONLY immediate parent (`left.val < val < right.val`); carry `(minBound, maxBound)` bounds downward (or verify strictly sorted Inorder `[5, 10, 6, 15, 20]` fails!).",
      ar: "كل عقدة يمنى يجب أن تكون أكبر من جميع أسلافها المتفرعين يسارا؛ والاختبار الوسطي Inorder هنا يعطي `[5, 10, 6, 15, 20]` المكسور الترتيب!"
    }
  },
  {
    id: "V2-DS-033",
    unitId: "unit-trees-foundations",
    sessionId: "sess-tr-balanced-avl-rb",
    domain: "Data Structures",
    topic: "Balanced Trees",
    subtopic: "AVL vs Red-Black Tradeoff",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why do `std::map`, Java `TreeMap`, and Linux CFS scheduler use Red-Black Trees while lookup-dominated in-memory structures favor AVL Trees?",
      ar: "لماذا تعتمد `std::map` و Java `TreeMap` ومجدول Linux CFS على أشجار Red-Black، بينما تفضل بعض الفهارس الغنية بالقراءة أشجار AVL؟"
    },
    correct: {
      en: "AVL keeps tighter balance (~1.44 log N lookups); RB keeps O(1) update rotations",
      ar: "AVL أشد توازنا لقراءة أسرع؛ و Red-Black تكتفي بتدوير O(1) عند التعديل"
    },
    distractors: [
      {
        en: "Red-Black trees allow unbalanced `O(N)` skewed node chains whereas AVL strictly limits log heights",
        ar: "تسمح أشجار Red-Black بانحراف السلاسل الخطية إلى `O(N)` بينما تحافظ AVL على توازنها لوغاريتميا"
      },
      {
        en: "AVL trees forbid tree deletions completely whereas Red-Black nodes forbid multiple colors",
        ar: "تمنع AVL الحذف تماما بينما تمنع Red-Black تخزين الألوان"
      },
      {
        en: "Red-Black trees run in `O(1)` search time bypassing tree traversal completely",
        ar: "تبحث Red-Black في زمن ثابت O(1) متجاوزة الشجرة"
      }
    ],
    explanation: {
      en: "Read-heavy catalogs -> AVL (slightly shallower lookups); frequent write/delete mutations (OS kernels, ordered STL maps) -> Red-Black (bounded constant rotations per mutation).",
      ar: "كلاهما يحفظ `O(log N)` مضمونا؛ المفاضلة بين قراءة أسرع قليلا (AVL) وتعديلات وحذف أقل تكلفة تدويرية (Red-Black)."
    }
  },
  {
    id: "V2-DS-034",
    unitId: "unit-trees-foundations",
    sessionId: "sess-tr-balanced-avl-rb",
    domain: "Data Structures",
    topic: "Balanced Trees",
    subtopic: "AVL LR Double Rotation",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "You insert `20` into an unbalanced subtree rooted at `30 -> left=10 -> right=20` causing Balance Factor `+2` at `30` (`Left-Right` zigzag case). Which rotation sequence restores AVL balance cleanly?",
      ar: "أدرجت `20` تحت جذر `30` له ابن أيسر `10` وابن أيمن للـ 10 هو `20`، فحدث اختلال `Left-Right (+2)` عند `30`. أي تسلسل تدوير يعيد توازن AVL بدقة؟"
    },
    correct: {
      en: "LR double rotate: left-rotate `10` (`30-20-10`), then right-rotate `30`",
      ar: "تدوير مزدوج LR: تدوير يساري لـ `10` لفرد المسار، ثم يميني لـ `30`"
    },
    distractors: [
      {
        en: "Perform a single Right-rotation directly on root `30`, leaving internal zigzag child `20` intact",
        ar: "إجراء تدوير يميني وحيد مباشر عند الجذر `30` متجاهلا التعرج الداخلي عند العقدة الابنة `20`"
      },
      {
        en: "Delete middle value `20` immediately rather than promoting it to subtree root",
        ar: "حذف العقدة الوسطى `20` نهائيا بدلا من ترقيتها"
      },
      {
        en: "Right-rotate `10` twice forcing `30` directly below left leaf `10`",
        ar: "تدوير `10` يمينا مرتين لإنزال `30` أسفل اليسار"
      }
    ],
    explanation: {
      en: "LL/RR straight imbalances need 1 single rotation; LR/RL inside zig-zags promote the grandchild (`20`) via 2 rotations (`left(10)` then `right(30)`).",
      ar: "الانحراف المستقيم يحتاج تدويرا واحدا، أما التعرج الداخلي LR/RL فيستقيم أوّلا بتدوير الابن ثم يدور الجذر ليصبح الحفيد الوسطي أبا لهما."
    }
  },

  // unit-heaps-priority-queues: 8 Qs across 2 sessions (4 + 4)
  {
    id: "V2-DS-035",
    unitId: "unit-heaps-priority-queues",
    sessionId: "sess-hp-build-priority-queue",
    domain: "Data Structures",
    topic: "Heaps & Priority Queues",
    subtopic: "Array Index Formulas",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In a 0-indexed Binary Heap stored inside a flat contiguous array, what are the parent and child index formulas for node at index `i`?",
      ar: "في كومة ثنائية مبدوءة الفهرسة من الصفر (0-indexed) داخل مصفوفة متصلة، ما صيغ فهارس الأب والابنين للعنصر عند الفهرس `i`؟"
    },
    correct: {
      en: "Parent = `floor((i - 1) / 2)`, Left Child = `2*i + 1`, Right Child = `2*i + 2`",
      ar: "الأب = `floor((i - 1) / 2)`، والابن الأيسر = `2*i + 1`، والابن الأيمن = `2*i + 2`"
    },
    distractors: [
      {
        en: "Parent = `floor(i / 2)`, Left Child = `2*i`, Right Child = `2*i + 1` (0-indexed without dummy slot 0)",
        ar: "الأب = `i / 2`، والابن الأيسر = `2*i`، والابن الأيمن = `2*i + 1` عند البدء من الصفر"
      },
      {
        en: "Parent = `i - 2`, Left Child = `i + 1`, Right Child = `i + 2`",
        ar: "الأب = `i - 2`، الأيسر = `i + 1`، الأيمن = `i + 2`"
      },
      {
        en: "Explicit dynamic heap pointers (`left*`, `right*`) must always live inside every node",
        ar: "لا بد من حفظ مؤشرات ذاكرة صريحة `left*` و `right*` في كل عقدة كومة"
      }
    ],
    explanation: {
      en: "Because a Binary Heap is a Complete Binary Tree, level-order array packing uses zero pointer memory overhead!",
      ar: "كون الكومة شجرة ثنائية كاملة (Complete Tree) يتيح حساب الأب والأبناء حسابيا في مصفوفة بلا مؤشرات وبكفاءة كاش ممتازة."
    }
  },
  {
    id: "V2-DS-036",
    unitId: "unit-heaps-priority-queues",
    sessionId: "sess-hp-build-priority-queue",
    domain: "Data Structures",
    topic: "Heaps & Priority Queues",
    subtopic: "O(N) Floyd Heapify Intuition",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why does bottom-up `buildHeap` (Floyd's `heapify` from index `N/2 - 1` down to `0`) construct a heap in `O(N)` linear time rather than `O(N log N)`?",
      ar: "لماذا يبني استدعاء `buildHeap` التصاعدي من الأسفل لأعلى (من `N/2 - 1` إلى `0`) الكومة في زمن خطي `O(N)` وليس `O(N log N)`؟"
    },
    correct: {
      en: "Most nodes sit near bottom (`N/2` zero steps); geometric sum stays `<= 2N = O(N)`",
      ar: "أكثر العقد بالأسفل (نصفها 0 خطوات) ومجموع السلسلة الهندسية يتقارب إلى `<= 2N = O(N)`"
    },
    distractors: [
      {
        en: "Bottom-up heapification builds a strictly sorted ascending array sequence using linear scan passes",
        ar: "بناء الكومة من الأسفل ينتج مصفوفة مرتبة تصاعديا بالكامل خلال تمريرة خطية وحيدة سريعة"
      },
      {
        en: "Top-down insertion from index `0..N-1` also runs strictly in `O(N)` worst-case arithmetic",
        ar: "الإدراج المتكرر من الأعلى لأسفل أيضا يستغرق `O(N)` في أسوأ حالة"
      },
      {
        en: "Half the heap elements skip comparison checks cleanly inside CPU caches",
        ar: "يتجاهل بناء الكومة نصف العناصر بلا أي مقارنة"
      }
    ],
    explanation: {
      en: "Inserting 1-by-1 top-down sifts leaves up `O(log N)` each -> `O(N log N)`. Bottom-up `siftDown` works least where nodes are densest (`N/2` leaves at height 0 -> `0` swaps!), yielding `O(N)`!",
      ar: "الأغلبية الساحقة من العقد تتحرك صفر أو خطوة أو خطوتين فقط من القاع، بينما الجذر وحده يتحرك `log N`، لذا ينكمش المجموع الإجمالي إلى خطي `O(N)`."
    }
  },
  {
    id: "V2-DS-037",
    unitId: "unit-heaps-priority-queues",
    sessionId: "sess-hp-build-priority-queue",
    domain: "Data Structures",
    topic: "Heaps & Priority Queues",
    subtopic: "Binary Heap Operations Complexity",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What are the worst-case time complexities of `peekMin()`, `push()`, `popMin()`, and searching for an arbitrary element `contains(x)` inside a Min-Heap of `N` elements?",
      ar: "ما التعقيد الزمني الأسوأ لعمليات `peekMin()` و `push()` و `popMin()` والبحث العشوائي `contains(x)` داخل كومة صغرى (Min-Heap) فيها `N` عنصر؟"
    },
    correct: {
      en: "`peekMin`: O(1), `push`: O(log N), `popMin`: O(log N), `contains`: O(N)",
      ar: "`peekMin`: O(1)، `push`: O(log N)، `popMin`: O(log N)، والبحث `contains`: O(N)"
    },
    distractors: [
      {
        en: "`peekMin`: O(log N) height, `push`: O(1) constant, `popMin`: O(N) rebuild, `contains(x)`: O(log N)",
        ar: "`peekMin`: O(log N) مع `push`: O(1) و `popMin`: O(N) والبحث العشوائي في `O(log N)`"
      },
      {
        en: "All four operations execute uniformly in constant `O(1)` time inside min-heaps",
        ar: "تنفذ العمليات الأربع جميعها في زمن ثابت `O(1)`"
      },
      {
        en: "`contains(x)` binary-searches the underlying array directly in guaranteed `O(log N)`",
        ar: "يبحث `contains(x)` ثنائيا في المصفوفة خلال `O(log N)` لأنها مرتبة كليا"
      }
    ],
    explanation: {
      en: "A Heap satisfies only weak partial heap-order (`parent <= children`), NOT total BST sorting between left and right subtrees - so arbitrary search scans `O(N)`!",
      ar: "الكومة تضمن فقط أن الأب أصغر من أبنائه ولا تفرض ترتيبا بين الأختين اليسرى واليمنى، ولذا البحث عن عنصر عشوائي فيها خطي `O(N)`."
    }
  },
  {
    id: "V2-DS-038",
    unitId: "unit-heaps-priority-queues",
    sessionId: "sess-hp-build-priority-queue",
    domain: "Data Structures",
    topic: "Heaps & Priority Queues",
    subtopic: "popMin Swap-Last-SiftDown Mechanics",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why does `popMin()` on an array-based Min-Heap replace the removed root `[0]` with the LAST element `[size - 1]` and `siftDown`, instead of pulling up the smaller of `[1]` or `[2]` directly?",
      ar: "لماذا تستبدل عملية `popMin()` الجذر المحذوف `[0]` بالعنصر الأخير `[size - 1]` وتهبط به (`siftDown`) بدلا من سحب الأصغر من ابني الجذر للأعلى مباشرة؟"
    },
    correct: {
      en: "Preserves contiguous Complete Binary Tree shape with zero array gaps & log N height",
      ar: "يحفظ اكتمال الشجرة وتراص المصفوفة بلا فجوات وسطها مع بقاء الارتفاع لوغاريتميا O(log N)"
    },
    distractors: [
      {
        en: "Swapping root with `[size - 1]` instantly leaves every internal heap element sorted ascending",
        ar: "استبدال الجذر بآخر عنصر يرتب المصفوفة تصاعديا في مكانها فورا دون أي خطوات هبوط أو مقارنة"
      },
      {
        en: "C++ vectors forbid copying index `[1]` backward into index `[0]` safely",
        ar: "تمنع المصفوفات نقل العنصر `[1]` إلى `[0]`"
      },
      {
        en: "Pulling children upward splits the array into two separate disconnected priority queues",
        ar: "سحب الأبناء للأعلى يقسم المصفوفة إلى طابورين منفصلين"
      }
    ],
    explanation: {
      en: "Deleting arbitrary inner positions creates structural holes that break `2*i+1` indexing; pulling the last leaf preserves shape while `siftDown` repairs heap-order in `O(log N)`.",
      ar: "أخذ العنصر الأخير يزيل العقدة من ذيل الشجرة الكاملة فلا تنشأ فراغات تخرب معادلات الفهارس، ثم يتكفل الهبوط بإصلاح الترتيب."
    }
  },

  // sess-hp-heapsort-tries (4)
  {
    id: "V2-DS-039",
    unitId: "unit-heaps-priority-queues",
    sessionId: "sess-hp-heapsort-tries",
    domain: "Data Structures",
    topic: "Heapsort & Tries",
    subtopic: "Top-K Streaming Selection",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "To track ONLY the top `K = 10` largest scores across an endless stream of `N = 100,000,000` events, which Heap size and min/max orientation gives optimal `O(N log K)` time & `O(K)` memory?",
      ar: "للاحتفاظ بأكبر `K = 10` درجات فقط من سيل متدفق ضخم يضم `N = 100,000,000` درجة، أي نوع كومة وحجم يعطيان أمثل زمن `O(N log K)` وذاكرة `O(K)`؟"
    },
    correct: {
      en: "Size-`K` MIN-Heap keeping lowest winner at root, replacing if newcomer beats it",
      ar: "كومة صغرى MIN-Heap بحجم `K` جذرها أقل الفائزين وتستبدله فور ورود درجة أكبر منه"
    },
    distractors: [
      {
        en: "A size-K MAX-Heap because extracting Top-K maximum winners demands repeatedly popping largest keys",
        ar: "كومة كبرى MAX-Heap بحجم `K` لأن استخراج أعلى القيم يتطلب السحب من القمة الكبرى باستمرار"
      },
      {
        en: "Buffer all 100,000,000 events into RAM and call `quicksort()` before printing 10 lines",
        ar: "تخزين المئة مليون عنصر كلها في الذاكرة ثم فرزها بـ Quicksort"
      },
      {
        en: "A size-N Min-Heap consuming gigabytes of RAM popping `N - K` items at end",
        ar: "كومة صغرى بحجم N الكلي تستهلك غيغابايتات من الذاكرة"
      }
    ],
    explanation: {
      en: "Counter-intuitive favorite: to keep K LARGEST, use a size-K MIN-heap so the weak boundary sits right at `peek()` in O(1)! Space stays tiny `O(10)`.",
      ar: "للاحتفاظ بأكبر K نحتاج بوابة تطرد الأصغر فورا عند الجذر -> لذا نستخدم Min-Heap بسعة K فقط!"
    }
  },
  {
    id: "V2-DS-040",
    unitId: "unit-heaps-priority-queues",
    sessionId: "sess-hp-heapsort-tries",
    domain: "Data Structures",
    topic: "Heapsort & Tries",
    subtopic: "Heapsort vs Quicksort/Mergesort",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Compare In-Place Heapsort against Quicksort and Merge Sort cleanly.",
      ar: "قارن بدقة بين خوارزمية الفرز بالكومة (Heapsort) في المكان وبين Quicksort و Merge Sort."
    },
    correct: {
      en: "Worst-case O(N log N) + O(1) space (Introsort fallback), though unstable/less cached",
      ar: "أسوأ حالة O(N log N) وذاكرة O(1) لكنها غير مستقرة وضعيفة المحلية في الكاش"
    },
    distractors: [
      {
        en: "Heapsort stays strictly stable across ties and beats Quicksort in CPU L1 sequential cache hits always",
        ar: "Heapsort مستقرة دائما عند التساوي وتتفوق دوما على Quicksort في إصابات كاش L1 المتتابعة"
      },
      {
        en: "Heapsort degrades to `O(N^2)` worst-case on sorted reverse arrays like naive Quicksort",
        ar: "تتدهور Heapsort إلى `O(N^2)` في أسوأ حالة مع المصفوفات المعكوسة"
      },
      {
        en: "Heapsort demands `O(N)` auxiliary scratch arrays matching Merge Sort exactly",
        ar: "تحتاج Heapsort إلى مصفوفة مساعدة إضافية بحجم `O(N)` مثل Merge Sort"
      }
    ],
    explanation: {
      en: "C++ `std::sort` (Introsort) starts with fast cache-friendly Quicksort and switches to Heapsort if recursion depth exceeds `2 log N` to preserve guaranteed `O(N log N)`!",
      ar: "الجمع بين سرعة Quicksort في الكاش وضمان `O(N log N)` و `O(1)` ذاكرة في Heapsort هو سر خوارزمية Introsort القياسية."
    }
  },
  {
    id: "V2-DS-041",
    unitId: "unit-heaps-priority-queues",
    sessionId: "sess-hp-heapsort-tries",
    domain: "Data Structures",
    topic: "Heapsort & Tries",
    subtopic: "Trie Prefix Complexity & Autocomplete",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "A dictionary holds `N = 5,000,000` words. Why does a Prefix Tree (Trie) handle 'does prefix `app` exist / list autocomplete' far more gracefully than an unordered HashSet of strings?",
      ar: "يضم قاموس 5,000,000 كلمة. لماذا تتفوق شجرة البادئات (Trie) على HashSet في فحص 'هل توجد كلمات تبدأ بـ `app` / الإكمال التلقائي'؟"
    },
    correct: {
      en: "Checks prefix length `L` in O(L) regardless of `N` and collects completions under node",
      ar: "تفحص البادئة بـ O(L) مستقلا عن `N` وتجمع الاقتراحات فورا تحت عقدة البادئة"
    },
    distractors: [
      {
        en: "A plain `HashSet` scans and returns all matching prefix completions cleanly in strict `O(1)` time",
        ar: "مجموعة `HashSet` تستخرج جميع الكلمات المطابقة لأي بادئة في زمن ثابت `O(1)` بلا تفرع"
      },
      {
        en: "Tries use zero child pointer memory even across 26-letter alphabets of sparse long random hashes",
        ar: "لا تستهلك شجرة Trie أي ذاكرة للمؤشرات حتى مع نصوص عشوائية طويلة"
      },
      {
        en: "Trie search takes `O(N log L)` scanning every unrelated dictionary entry sequentially",
        ar: "تبحث Trie في كل كلمات القاموس تسلسليا بزمن `O(N log L)`"
      }
    ],
    explanation: {
      en: "Tries shine for shared-prefix dictionaries, IP Longest-Prefix Routing tables, and autocomplete (`O(L)` lookup, trading extra node memory which Radix/Compressed Tries shrink!).",
      ar: "ترتبط سرعة Trie بطول الكلمة المبحوثة `L` لا بعدد ملايين الكلمات المخزنة، وهو سر استخدامها في الإكمال التلقائي وجداول توجيه IP."
    }
  },
  {
    id: "V2-DS-042",
    unitId: "unit-heaps-priority-queues",
    sessionId: "sess-hp-heapsort-tries",
    domain: "Data Structures",
    topic: "Heapsort & Tries",
    subtopic: "Trie End-of-Word Flag",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Both `'app'` and `'apple'` are stored in a Trie. If the path `'a' -> 'p' -> 'p'` exists on the way to `'apple'`, how does the Trie distinguish whether `'app'` itself is a valid inserted word vs merely a prefix?",
      ar: "أُدرجت الكلمة `'apple'` في شجرة Trie فنشأ المسار `'a' -> 'p' -> 'p' -> 'l' -> 'e'`. كيف تعرف الشجرة إن كانت `'app'` نفسها كلمة مدخلة فعلا أم مجرد بادئة عابرة؟"
    },
    correct: {
      en: "Nodes track an explicit `isEndOfWord` flag set strictly at full inserted word ends",
      ar: "بتخزين علم `isEndOfWord` داخل العقدة يُفعَّل حصرا عند نهاية الكلمات المدخلة"
    },
    distractors: [
      {
        en: "Every non-leaf intermediate character vertex along any word prefix qualifies as a full dictionary term",
        ar: "كل عقدة داخلية تقع على مسار أي بادئة تعد تلقائيا كلمة كاملة صالحة في القاموس"
      },
      {
        en: "Storing `'app'` forces deleting child branch `'l' -> 'e'` so `'apple'` disappears completely",
        ar: "إدخال `'app'` يحذف بقية المسار `'l' -> 'e'`"
      },
      {
        en: "Checking whether the node's child edge array contains strictly zero non-null children",
        ar: "اعتبار العقدة نهاية كلمة فقط إذا خلت من أي أبناء لاحقين"
      }
    ],
    explanation: {
      en: "A node can simultaneously be BOTH an end-of-word (`'app'`) AND have child edges continuing to longer words (`'apple'`)!",
      ar: "قد تكون العقدة نهاية كلمة وممرا لكلمات أطول في آن واحد، لذا فلا يكفي فحص خلو الأبناء بل لا بد من وسم النهاية."
    }
  },

  // ALGORITHMS (29 needed)
  // unit-recursion-foundations (1+2=3)
  {
    id: "V2-AL-001",
    unitId: "unit-recursion-foundations",
    sessionId: "sess-rec-trees-divide-conquer",
    domain: "Algorithms",
    topic: "Recursion & Divide-and-Conquer",
    subtopic: "Three Steps of Divide & Conquer",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What three phases structure EVERY Divide-and-Conquer algorithm cleanly (such as Merge Sort, Binary Search, or Strassen)?",
      ar: "ما المراحل الثلاث التي يتكون منها هيكل أي خوارزمية 'فرّق تسد' (Divide and Conquer) مثل الفرز بالدمج؟"
    },
    correct: {
      en: "Divide into subproblems -> Conquer recursively down to base -> Combine sub-answers",
      ar: "تقسيم المسألة لأجزاء -> حلها عوديا نحو الأساس -> دمج الحلول الفرعية لبناء الجواب"
    },
    distractors: [
      {
        en: "Sort arrays globally first -> Allocate hash sets -> Run loops unconditionally until stack overflow",
        ar: "فرز المصفوفات أولا -> تخصيص جداول تجزئة -> تكرار الاستدعاء العودي حتى يفيض مكدس النظام كليا"
      },
      {
        en: "Guess greedy local choice -> Backtrack exponentially -> Store unmerged pairs permanently",
        ar: "الاختيار الجشع المحلي -> التراجع الأسي -> ترك النتائج منفصلة"
      },
      {
        en: "Memoize overlapping cycles -> Reverse array order -> Compute prefix sums solely",
        ar: "حفظ الحالات المتداخلة -> عكس المصفوفة -> حساب المجاميع البادئة فقط"
      }
    ],
    explanation: {
      en: "Divide-and-Conquer cuts problems into disjoint independent sub-slices (unlike DP whose subproblems overlap and share repeated states!).",
      ar: "خوارزمية فرّق تسد تقسم المسألة لأجزاء منفصلة غير متداخلة، بينما تعالج البرمجة الديناميكية تداخل المسائل الفرعية المكررة."
    }
  },
  {
    id: "V2-AL-002",
    unitId: "unit-recursion-foundations",
    sessionId: "sess-rec-backtracking",
    domain: "Algorithms",
    topic: "Backtracking",
    subtopic: "Undo Step Invariant",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In Backtracking ('Choose -> Explore -> Unchoose'), what subtle bug breaks answers if you mutate a shared `currentPath` list or `visited` array and forget the 'Unchoose' cleanup?",
      ar: "في خوارزميات التراجع (Backtracking: اختر -> استكشف -> تراجع)، ما الخلل الدقيق إذا عدّلت قائمة `currentPath` المشتركة أو مصفوفة `visited` ونسيت خطوة التراجع (Unchoose)؟"
    },
    correct: {
      en: "Leftover choices from branch A contaminate siblings B/C, producing impossible sets or missed answers",
      ar: "بقاء اختيارات الفرع A يلوث المسارات الشقيقة B و C فتظهر نتائج خاطئة أو تضيع صحيحة"
    },
    distractors: [
      {
        en: "Compilers automatically clone global C++/Python vectors on every recursive call preventing shared pollution",
        ar: "ينسخ المترجم القوائم والمصفوفات المشتركة تلقائيا في كل نداء عودي"
      },
      {
        en: "Forgetting unchoose cuts execution runtime complexity down from exponential to `O(1)`",
        ar: "نسيان التراجع يخفض التعقيد الزمني من أسي إلى زمن ثابت O(1)"
      },
      {
        en: "Base-case recursion stops infinitely looping even when `visited` never clears properly",
        ar: "يمنع التراجع المنسي الحاجة لأي شرط أساس توقف"
      }
    ],
    explanation: {
      en: "Whenever passing mutable state by reference in DFS backtracking, every `.push()` / `visited[u] = true` MUST match `.pop()` / `visited[u] = false` cleanly upon returning!",
      ar: "الحالة المشتركة بالمرجع توفر ذاكرة النسخ المتكرر، لكن بشرط أن تعيدها بعد الخروج إلى وضعها الأصلي تماما قبل تجربة الفرع المجاور."
    }
  },
  {
    id: "V2-AL-003",
    unitId: "unit-recursion-foundations",
    sessionId: "sess-rec-backtracking",
    domain: "Algorithms",
    topic: "Backtracking",
    subtopic: "Constraint Pruning Power",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why does Backtracking with early Pruning solve N-Queens or Sudoku far faster in practice than naive Generate-and-Test brute force?",
      ar: "لماذا تحل خوارزمية التراجع مع التقليم المبكر (Pruning) مشكلة N-Queens أو سودوكو أسرع بملايين المرات من التوليد الأعمى ثم الفحص؟"
    },
    correct: {
      en: "Pruning abandons whole invalid subtrees at once instead of visiting doomed leaves",
      ar: "يبتر التقليم فرع البحث كاملا فور خرق قيد متجنبا زيارة مليارات الأوراق الفاشلة"
    },
    distractors: [
      {
        en: "Constraint pruning collapses NP-Complete puzzles cleanly down into worst-case linear `O(N)` polynomials",
        ar: "يختزل التقليم المسائل الأسيّة الصعبة رياضيا إلى تعقيد خطي مضمون `O(N)` في أسوأ الحالات دائما"
      },
      {
        en: "Backtracking skips base cases altogether storing leaves permanently inside sorted hash sets",
        ar: "التراجع يتخطى الحالات الأساسية ويخزن كل التوافيق"
      },
      {
        en: "Naive brute force already skips conflicting rows identically before placing remaining columns",
        ar: "القوة الغاشمة البسيطة تتجاهل الأفرع المتعارضة مبكرا بالقدر نفسه"
      }
    ],
    explanation: {
      en: "Cutting off one invalid choice at depth 2 of a 64-step tree trims `b^62` wasted recursive leaves in a single `continue`!",
      ar: "منع وضع رقم متعارض في المربع الثالث يوفر تجربة تريليونات الاحتمالات المتفرعة تحته."
    }
  },

  // unit-complexity-foundations: sess-cmp-amortized-master (5)
  {
    id: "V2-AL-004",
    unitId: "unit-complexity-foundations",
    sessionId: "sess-cmp-amortized-master",
    domain: "Algorithms",
    topic: "Complexity Analysis",
    subtopic: "Amortized Dynamic Array Doubling",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Appending to a C++ `std::vector` / Python `list` that DOUBLES capacity when full takes `O(N)` during an occasional resize copy. Why is each `push_back()` still proven `O(1)` Amortized?",
      ar: "الإضافة لمصفوفة ديناميكية (`vector` / `list`) تضاعف سعتها عند الامتلاء تكلف أحيانا `O(N)` للنسخ. لماذا تظل كل عملية `push_back` محسوبة رياضيا بـ `O(1)` مطفأ (Amortized)؟"
    },
    correct: {
      en: "Copies happen only at powers of 2 (`<= 2N`), keeping `N` pushes `< 3N` -> O(1) avg",
      ar: "تتضاعف النسخ عند قوى 2 فقط (`<= 2N`)؛ فمجموع كلفة `N` إضافة يظل `< 3N` أي `O(1)` مطفأ"
    },
    distractors: [
      {
        en: "Growing array capacity linearly by fixed `+10 slots` yields amortized `O(1)` append runtime too",
        ar: "توسيع سعة المصفوفة بزيادة خطية ثابتة قدرها عشر خانات كل مرة يحقق زمن `O(1)` مطفأ أيضا"
      },
      {
        en: "No individual `push_back()` call can ever take longer than 1 clock step regardless of array length",
        ar: "لا تستغرق أي عملية إضافة منفردة أكثر من خطوة ثابتة أبدا حتى أثناء التوسيع"
      },
      {
        en: "Operating system allocators predict future vector lengths without touching physical DRAM pages",
        ar: "يتنبأ مخصص الذاكرة بالطول المستقبلي دون نقل العناصر أبدا"
      }
    ],
    explanation: {
      en: "Crucial contrast: Geometric growth (`*2` or `*1.5`) -> `O(1)` amortized! Constant growth (`+10` every resize) -> `O(N^2)` total = `O(N)` amortized!",
      ar: "التوسيع الهندسي (الضرب في ثابت > 1 مثل 2 أو 1.5) يعطي `O(1)` مطفأ؛ أما الزيادة الجمعية الثابتة (+100 عنصر) فتهوي إلى `O(N)` للعملية."
    }
  },
  {
    id: "V2-AL-005",
    unitId: "unit-complexity-foundations",
    sessionId: "sess-cmp-amortized-master",
    domain: "Algorithms",
    topic: "Complexity Analysis",
    subtopic: "Master Theorem Balance",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Using the Master Theorem on `T(N) = 2 * T(N/2) + O(N)` (Merge Sort) vs `T(N) = T(N/2) + O(1)` (Binary Search), what are their exact tight Theta complexities?",
      ar: "بتطبيق مبرهنة السيد (Master Theorem) على معادلتي `T(N) = 2*T(N/2) + O(N)` (فرز الدمج) و `T(N) = T(N/2) + O(1)` (البحث الثنائي)، ما التعقيدان الدقيقان لهما؟"
    },
    correct: {
      en: "`Theta(N log N)` for Merge Sort and `Theta(log N)` for Binary Search",
      ar: "`Theta(N log N)` لفرز الدمج و `Theta(log N)` للبحث الثنائي"
    },
    distractors: [
      {
        en: "`Theta(N^2)` for Merge Sort and `Theta(sqrt N)` for Binary Search",
        ar: "`Theta(N^2)` لفرز الدمج و `Theta(sqrt N)` للبحث الثنائي"
      },
      {
        en: "`Theta(N)` for both algorithms cleanly because halving steps dominate",
        ar: "`Theta(N)` لكلا الخوارزميتين لأن التنصيف يغلب"
      },
      {
        en: "`Theta(log N)` for Merge Sort and `Theta(1)` for Binary Search",
        ar: "`Theta(log N)` لفرز الدمج و `Theta(1)` للبحث الثنائي"
      }
    ],
    explanation: {
      en: "In `T(N) = aT(N/b) + f(N)`: Merge Sort has `a=2, b=2 -> N^(log_2 2) = N^1` tying `f(N)=N` (`Case 2` -> `N log N`). Binary Search has `a=1, b=2 -> N^0 = 1` tying `f(N)=1` (`log N`).",
      ar: "في الحالة الثانية للمبرهنة يتساوى العمل في المستويات كلها (Merge Sort يدمج N في كل مستوى من log N مستوى، و Binary Search ينفذ عملا ثابتا O(1) في كل مستوى)."
    }
  },
  {
    id: "V2-AL-006",
    unitId: "unit-complexity-foundations",
    sessionId: "sess-cmp-amortized-master",
    domain: "Algorithms",
    topic: "Complexity Analysis",
    subtopic: "Master Theorem Root vs Leaves",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Compare two divide-and-conquer recurrences: `A: T(N) = 4*T(N/2) + O(N)` vs `B: T(N) = 2*T(N/2) + O(N^2)`. Which part dominates total cost in A and B?",
      ar: "قارن بين التكرارين: `A: T(N) = 4*T(N/2) + O(N)` و `B: T(N) = 2*T(N/2) + O(N^2)`. أيهما يهيمن في الكلفة الكلية لـ A و B؟"
    },
    correct: {
      en: "In A, leaf branching dominates; in B, top root combine cost dominates (`Theta(N^2)`)",
      ar: "في A يهيمن عدد الأوراق وفي B كلفة الدمج بالجذر وكلاهما `Theta(N^2)`"
    },
    distractors: [
      {
        en: "Both recurrences always converge cleanly to `Theta(N log N)` across recursive partition tree depths",
        ar: "يتقارب كلاهما إلى `Theta(N log N)` عبر مستويات شجرة الاستدعاء العودي في كل حالات الفرز والدمج"
      },
      {
        en: "A yields `Theta(N)` linear speed while B hits exponential `O(2^N)`",
        ar: "تعطي A تعقيدا خطيا O(N) بينما تصبح B أسية"
      },
      {
        en: "In B leaves dominate over root combine work pushing cost to `O(N^3)`",
        ar: "في B تهيمن الأوراق فوق الجذر ليرتفع التعقيد إلى التكعيبي"
      }
    ],
    explanation: {
      en: "A (Master Case 1: `a=4 > b^1=2` -> `N^2`). B (Master Case 3: `f(N)=N^2` shrinks geometrically down levels -> `N^2 * (1 + 1/2 + 1/4 + ...) = Theta(N^2)`).",
      ar: "مبرهنة السيد تحسم الصراع بين نمو عدد العقد الفرعية (`N^(log_b a)`) وبين كلفة الدمج `f(N)` عند كل مستوى."
    }
  },
  {
    id: "V2-AL-007",
    unitId: "unit-complexity-foundations",
    sessionId: "sess-cmp-amortized-master",
    domain: "Algorithms",
    topic: "Complexity Analysis",
    subtopic: "Log N vs N vs N^2 Growth Scale",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Suppose `N = 1,000,000` elements. Compare approximate basic operations performed by `O(log N)`, `O(N log N)`, and `O(N^2)` algorithms.",
      ar: "لنفترض `N = 1,000,000` عنصر. قارن العدد التقريبي للعمليات الأساسية لخوارزميات بتعقيد `O(log N)` و `O(N log N)` و `O(N^2)`."
    },
    correct: {
      en: "`~20` ops vs `~20M` ops (milliseconds) vs `10^12` ops (hours / TLE!)",
      ar: "`~20` عملية مقابل `20` مليون (ميلي ثانية) مقابل `10^12` (ساعات/مهلة!)"
    },
    distractors: [
      {
        en: "`~1,000` ops vs `~1,000,000` ops vs `~2,000,000` ops uniformly",
        ar: "`~1,000` عملية مقابل مليون مقابل مليونين فقط"
      },
      {
        en: "`O(N^2)` finishes in ~1 millisecond once CPU caching warms arrays up",
        ar: "تنتهي `O(N^2)` في ميلي ثانية بمجرد تدفئة الكاش"
      },
      {
        en: "`O(N log N)` exceeds `O(N^2)` whenever `N` grows past ten thousand items",
        ar: "تتجاوز `O(N log N)` تكلفة `O(N^2)` بعد عشرة آلاف عنصر"
      }
    ],
    explanation: {
      en: "`log2(10^6) ~ 20`! Knowing `10^8 ops/sec` intuition lets engineers spot instantly why `O(N^2)` fails at `N >= 10^5`.",
      ar: "اللوغاريتم الثنائي لمليون يقارب 20 فقط، بينما المربع `10^12` يخرج عن نطاق التنفيذ الواقعي كليا."
    }
  },
  {
    id: "V2-AL-008",
    unitId: "unit-complexity-foundations",
    sessionId: "sess-cmp-amortized-master",
    domain: "Algorithms",
    topic: "Complexity Analysis",
    subtopic: "Multi-Variable Complexity O(V + E) / O(N*M)",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "A string DP builds an `N x M` table comparing string A (length `N`) and string B (length `M`). What is the accurate Big-O Time and Space complexity without false simplification?",
      ar: "خوارزمية برمجة ديناميكية تبني جدولا بأبعاد `N x M` لمقارنة نص طوله `N` مع نص طوله `M`. ما التعبير الدقيق للتعقيد دون تبسيط مضلل؟"
    },
    correct: {
      en: "`O(N * M)` (keep distinct independent bounds separate, not `O(N^2)`)",
      ar: "`O(N * M)` (متغيران مستقلان لا يدمجان كـ `O(N^2)`!)"
    },
    distractors: [
      {
        en: "`O(N)` always by dropping whichever parameter happens to look smaller today",
        ar: "`O(N)` دائما بإهمال المتغير الآخر"
      },
      {
        en: "`O(N + M)` simply because strings live linearly inside contiguous char buffers",
        ar: "`O(N + M)` لأن النصين خطيان في الذاكرة"
      },
      {
        en: "`O(log(N * M))` inside 2D loops filling every cell once",
        ar: "`O(log(N * M))` في حلقة تملأ كل خلايا الجدول"
      }
    ],
    explanation: {
      en: "When `N = 10` and `M = 1,000,000`, `O(N * M) = 10^7` (fast!) whereas `O(M^2) = 10^12` (dead!). Preserve independent input dimensions explicitly (`O(N * M)`, `O(V + E)`, `O(A + B)`).",
      ar: "الخلط بين `N` و `M` يضلل تقدير الكلفة عندما يتفاوت الطولان بشدة؛ والالتزام بمتغيرات الأبعاد المستقلة أصل في التحليل الهندسي."
    }
  },

  // unit-linear-search-foundations: sess-ls-bounds-unsorted (7)
  {
    id: "V2-AL-009",
    unitId: "unit-linear-search-foundations",
    sessionId: "sess-ls-bounds-unsorted",
    domain: "Algorithms",
    topic: "Linear Search",
    subtopic: "Best Average Worst Cases",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "For Linear Search over an unsorted array of `N` distinct items, what are the Best, Average (present uniformly), and Worst-case comparison counts?",
      ar: "في البحث الخطي (Linear Search) عبر مصفوفة غير مرتبة من `N` عنصر، ما عدد المقارنات في أفضل حالة والمتوسطة (عند الوجود) وأسوأ حالة؟"
    },
    correct: {
      en: "Best `1` (`O(1)`), Avg `(N+1)/2` (`O(N)`), Worst `N` (`O(N)`)",
      ar: "الأفضل `1` (`O(1)`), المتوسطة `(N+1)/2` (`O(N)`), الأسوأ `N` (`O(N)`)"
    },
    distractors: [
      {
        en: "Best case `log2(N)`, Average case `N/2`, and Worst case `N^2` asymptotic comparisons",
        ar: "الأفضل `log2(N)` خطوة، والمتوسطة `N/2` مقارنة، والأسوأ `N^2` في كافة مصفوفات الأرقام"
      },
      {
        en: "Best = `N`, Average = `N`, Worst = `N` (early return is forbidden cleanly)",
        ar: "الأفضل = `N`، المتوسطة = `N`، الأسوأ = `N` دائما"
      },
      {
        en: "All cases become `O(log N)` once values sit sequentially inside dynamic vectors",
        ar: "تصبح كل الحالات `O(log N)` داخل المصفوفات الديناميكية"
      }
    ],
    explanation: {
      en: "Target at index 0 returns immediately (1 check); target absent or at `N-1` checks all `N` positions.",
      ar: "الخروج المبكر عند العثور يجعل أول خانة `O(1)`، والغياب أو الخانة الأخيرة يفحص الكل `O(N)`."
    }
  },
  {
    id: "V2-AL-010",
    unitId: "unit-linear-search-foundations",
    sessionId: "sess-ls-bounds-unsorted",
    domain: "Algorithms",
    topic: "Linear Search",
    subtopic: "Unsorted Lookup Break-Even vs Sort",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "An array of `N = 100,000` numbers arrives UNSORTED. You ONLY need to find ONE element once (never queried again). Should you Linear Search or Sort + Binary Search?",
      ar: "مصفوفة غير مرتبة فيها `N = 100,000` رقم، وتريد البحث عن عنصر واحد مرة وحيدة فقط دون أي استعلامات لاحقة. هل الأفضل البحث الخطي أم الفرز ثم البحث الثنائي؟"
    },
    correct: {
      en: "Linear Search O(N) wins since sorting first costs O(N log N) for one query",
      ar: "البحث الخطي O(N) أسرع لأن الفرز المسبق O(N log N) أكبر لبحث وحيد"
    },
    distractors: [
      {
        en: "Sorting upfront plus Binary Search always completes 100 times faster even for a single query lookup",
        ar: "الفرز الكامل ثم البحث الثنائي ينتهي دائما أسرع بمئة مرة حتى عند إجراء استعلام واحد فقط"
      },
      {
        en: "Binary Search works reliably without prior sorting directly on scrambled arrays",
        ar: "يعمل البحث الثنائي بنجاح على مصفوفة مبعثرة دون فرز مسبق"
      },
      {
        en: "Building an external Balanced Red-Black Tree takes strictly `O(log N)` total build time",
        ar: "بناء شجرة Red-Black من الصفر لا يأخذ سوى `O(log N)` إجمالا"
      }
    ],
    explanation: {
      en: "Precomputation cost matters! 1 query on unsorted data -> `O(N)` Linear Scan; many `Q` queries -> `O(N)` build HashSet (`O(Q)` total) or `O(N log N + Q log N)` Sort+BinarySearch!",
      ar: "المفاضلة الهندسية تحسب كلفة التجهيز: استعلام واحد -> خطي؛ استعلامات كثيرة -> تجزئة أو فرز + بحث ثنائي."
    }
  },
  {
    id: "V2-AL-011",
    unitId: "unit-linear-search-foundations",
    sessionId: "sess-ls-bounds-unsorted",
    domain: "Algorithms",
    topic: "Linear Search",
    subtopic: "Sentinel Optimization & Bounds",
    difficulty: "medium",
    type: "code-trace",
    slotIndex: 0,
    codeLanguage: "cpp",
    codeSnippet: "// Classic Sentinel Linear Search idea:\n// Temporarily place target at arr[n] (extra slot), then loop:\nwhile (arr[i] != target) i++;",
    question: {
      en: "How did Donald Knuth's classic Sentinel Linear Search cut per-iteration branching overhead nearly in half compared to `for (int i = 0; i < n && arr[i] != target; i++)`?",
      ar: "كيف يخفض البحث الخطي بالحارس (Sentinel Linear Search) الفحوصات داخل الحلقة إلى النصف تقريبا مقارنة بـ `i < n && arr[i] != target`؟"
    },
    correct: {
      en: "Storing `target` at `arr[n]` ensures exit, removing `i < n` checks inside every loop",
      ar: "وضع الهدف مؤقتا بـ `arr[n]` يضمن التوقف ويلغي شرط `i < n` المتكرر بكل دورة"
    },
    distractors: [
      {
        en: "Adding an end sentinel accelerates worst-case Big-O linear search from `O(N)` down to `O(log N)`",
        ar: "إضافة عنصر حارس بالطرف يخفض تعقيد البحث الخطي في أسوأ حالاته من `O(N)` إلى `O(log N)`"
      },
      {
        en: "Placing a sentinel deletes duplicate matches inside unsorted dynamic lists safely",
        ar: "وضع الحارس يزيل التكرارات تلقائيا من القائمة"
      },
      {
        en: "Sentinels allow arrays without an extra backing index slot to mutate memory beyond bounds legally",
        ar: "يسمح الحارس بالكتابة خارج حدود الذاكرة المحجوزة للمصفوفة بأمان"
      }
    ],
    explanation: {
      en: "While modern CPUs predict `i < n` well and asymptotic Big-O remains `O(N)`, sentinels showcase classic branch elimination (remembering to allocate space `n+1` and restore `last` cleanly!).",
      ar: "يظل التعقيد `O(N)` لكن تقليص عدد التفرعات داخل الحلقة مثال رائع على تحسين العوامل الثابتة (مع الالتزام بسلامة حجم المخزن)."
    }
  },
  {
    id: "V2-AL-012",
    unitId: "unit-linear-search-foundations",
    sessionId: "sess-ls-bounds-unsorted",
    domain: "Algorithms",
    topic: "Linear Search",
    subtopic: "Early Exit Semantic Trap (Find Last)",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Suppose you scan left-to-right `0..n-1` to find the LAST occurrence of `target` in an unsorted array containing duplicates. What happens if you apply `return i;` early exit like Find-First?",
      ar: "إذا مسحت مصفوفة بها تكرارات من اليسار لليمين `0..n-1` للعثور على آخر ظهور للهدف `target`، ماذا يحدث لو نفذت `return i` مبكرا عند أول مطابقة؟"
    },
    correct: {
      en: "Bug: returning early finds the FIRST match; scan right-to-left or track `ans = i`",
      ar: "خطأ: الخروج المبكر يعيد الأول؛ امسح عكسيا من النهاية أو احفظ `ans = i`"
    },
    distractors: [
      {
        en: "Modern C++ compilers parse function names looking for `'last'` and invert `for` loops automatically",
        ar: "تقرأ المترجمات الحديثة اسم الدالة وتكتشف كلمة `'last'` لتعكس اتجاه الحلقة تلقائيا وقت البناء"
      },
      {
        en: "Early return returns the middle average index across all duplicate locations",
        ar: "يعيد الخروج المبكر الفهرس المتوسط لكل التكرارات"
      },
      {
        en: "Scanning backward from `n-1` down to `0` runs in `O(N^2)` compared to forward scanning",
        ar: "المسح العكسي من النهاية يكلف `O(N^2)` أبطأ من المسح الأمامي"
      }
    ],
    explanation: {
      en: "Reverse scan (`for i = n-1 down to 0`) combines early-exit best-case speed with correct Find-Last semantics cleanly!",
      ar: "المسح العكسي يمنحنا الدقة مع الاحتفاظ بميزة التوقف الفوري فور العثور على آخر موضع."
    }
  },
  {
    id: "V2-AL-013",
    unitId: "unit-linear-search-foundations",
    sessionId: "sess-ls-bounds-unsorted",
    domain: "Algorithms",
    topic: "Linear Search",
    subtopic: "Small N Cache Locality vs Binary Search",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why do high-performance C++/Rust sorting and tree nodes (`B-Tree` pages of 16-32 sorted items) often use Linear Search instead of Binary Search inside tiny arrays (`N <= 16`)?",
      ar: "لماذا تستخدم هياكل الأداء العالي (مثل عقد B-Tree ذات 16-32 عنصرا) البحث الخطي أحيانا بدلا من البحث الثنائي داخل المصفوفات الصغيرة جدا؟"
    },
    correct: {
      en: "Small contiguous arrays stay inside 1-2 L1 cache lines, beating random jump misses",
      ar: "المصفوفة الصغيرة تسكن سطرا متصلا بالكاش، فتسبق قراءتها المتتالية قفزات التفرع العشوائية"
    },
    distractors: [
      {
        en: "Binary Search mathematically outputs wrong target slot indices whenever `N` falls below 64 items",
        ar: "يعطي البحث الثنائي فهارس خاطئة رياضيا إذا قل حجم المصفوفة عن أربعة وستين عنصرا دائما"
      },
      {
        en: "Binary Search requires `O(N)` extra heap allocations per comparison step",
        ar: "يتطلب البحث الثنائي تخصيص ذاكرة `O(N)` في كل خطوة مقارنة"
      },
      {
        en: "Linear Search achieves strictly lower asymptotic `O(1)` Big-O complexity than Binary Search globally",
        ar: "يحقق البحث الخطي تعقيدا مقاربا `O(1)` أدنى من البحث الثنائي عالميا"
      }
    ],
    explanation: {
      en: "Asymptotic Big-O ignores constant factors & microarchitecture; for tiny `N` (`<= 16-32` ints), branchless linear/SIMD sweep beats random branching cleanly.",
      ar: "للأحجام الصغيرة جدا قد تغلب كلفة قفزات التفرع في البحث الثنائي بساطة المسح الخطي داخل نفس سطر الكاش."
    }
  },
  {
    id: "V2-AL-014",
    unitId: "unit-linear-search-foundations",
    sessionId: "sess-ls-bounds-unsorted",
    domain: "Algorithms",
    topic: "Linear Search",
    subtopic: "Checking Global Property (All/Any)",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "When implementing `allPositive(arr)` vs `hasNegative(arr)` cleanly, where can short-circuit Early Exit fire safely?",
      ar: "عند كتابة دالة `allPositive(arr)` (هل الكل موجب) مقابل `hasNegative(arr)` (هل يوجد سالب)، متى يصح الخروج المبكر في كل منهما؟"
    },
    correct: {
      en: "`allPositive` returns false on first `<= 0`; `hasNegative` returns true on `< 0`",
      ar: "تخرج `allPositive` بـ false عند أول `<= 0`، و `hasNegative` بـ true عند أول سالب"
    },
    distractors: [
      {
        en: "Function `allPositive` may cleanly return TRUE right after validating strictly index `arr[0] > 0`",
        ar: "يصح برمجيا أن تعيد `allPositive` قيمة صحيحة فورا بمجرد فحص سلامة العنصر الأول فقط"
      },
      {
        en: "Neither check may ever stop early before inspecting the end of `arr` cleanly",
        ar: "لا يصح التوقف المبكر في أي من الدالتين مطلقا"
      },
      {
        en: "Checking negative numbers requires sorting the entire array ascending in `O(N log N)` first",
        ar: "اكتشاف الأعداد السالبة يشترط فرز المصفوفة تصاعديا أولا"
      }
    ],
    explanation: {
      en: "Universal quantification (`for all`) breaks on ONE counterexample; existential (`there exists`) succeeds on ONE witness!",
      ar: "المكمم الشامل (الكل) يكفي لنقضه مثال مضاد واحد، والمكمم الوجودي (يوجد) يكفي لإثباته شاهد واحد."
    }
  },
  {
    id: "V2-AL-015",
    unitId: "unit-linear-search-foundations",
    sessionId: "sess-ls-bounds-unsorted",
    domain: "Algorithms",
    topic: "Linear Search",
    subtopic: "Empty Array & Index -1 Sentinel",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What edge cases must every clean `findIndex(arr, target)` implementation handle safely without out-of-bounds crashes?",
      ar: "ما الحالات الحدية التي يجب أن تعالجها أي دالة `findIndex(arr, target)` بأمان دون انهيار خارج الحدود؟"
    },
    correct: {
      en: "Empty `[] -> -1`, 1-item `[x]`, missing target, and unsigned `size_t i--` wrap",
      ar: "المصفوفة الفارغة، عنصر واحد، غياب الهدف، وفيضان الطرح العكسي في `size_t`"
    },
    distractors: [
      {
        en: "Returning array index `0` identically both when matching `[0]` AND whenever the searched target lacks matches",
        ar: "إرجاع الفهرس رقم `0` في الحالتين سواء عند مطابقة الخانة الأولى أو عند غياب القيمة المطلوبة"
      },
      {
        en: "Assuming arrays always contain at least two sorted positive integer entries cleanly",
        ar: "افتراض احتواء المصفوفة دائما على عنصرين موجبين مرتبين على الأقل"
      },
      {
        en: "Throwing uncaught runtime segmentation faults deliberately whenever targets are not found",
        ar: "إطلاق أخطاء انهيار الذاكرة عمدا عند عدم العثور على القيمة"
      }
    ],
    explanation: {
      en: "Classic C++ pitfall: `for (size_t i = n - 1; i >= 0; --i)` loops FOREVER because unsigned `0 - 1` wraps to `SIZE_MAX` (`>= 0`)! Use signed `int`/`ptrdiff_t` or `for (size_t i = n; i-- > 0; )`.",
      ar: "فخ شهير في C++: العد التنازلي بمتغير `size_t` غير موقع (`i >= 0`) يلتف بعد الصفر لقيمة هائلة فلا يتوقف أبدا؛ استخدم نوعا موقعا أو حلقة تناقص آمنة."
    }
  },

  // unit-binary-search-foundations: sess-bs-lower-upper (4)
  {
    id: "V2-AL-016",
    unitId: "unit-binary-search-foundations",
    sessionId: "sess-bs-lower-upper",
    domain: "Algorithms",
    topic: "Binary Search Variants",
    subtopic: "Lower Bound vs Upper Bound",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Given sorted array `A = [2, 4, 4, 4, 7, 9]` (0-indexed), what exact indices do `lower_bound(A, 4)` and `upper_bound(A, 4)` return?",
      ar: "في المصفوفة المرتبة `A = [2, 4, 4, 4, 7, 9]`، ما الفهرسان الدقيقان اللذان يعيدهما `lower_bound(A, 4)` و `upper_bound(A, 4)`؟"
    },
    correct: {
      en: "`lower = 1, upper = 4` (count = `3`)",
      ar: "`lower = 1, upper = 4` (العدد `3`)"
    },
    distractors: [
      {
        en: "`lower_bound = 1` and `upper_bound = 3` (dropping last match)",
        ar: "`lower_bound = 1` و `upper_bound = 3` (دون حساب التكرار الأخير)"
      },
      {
        en: "`lower_bound = 0`, `upper_bound = 4`",
        ar: "`lower_bound = 0`، و `upper_bound = 4`"
      },
      {
        en: "`lower_bound = 2`, `upper_bound = 5`",
        ar: "`lower_bound = 2`، و `upper_bound = 5`"
      }
    ],
    explanation: {
      en: "Half-open interval `[lower_bound, upper_bound)` gives BOTH the first/last occurrence AND exact occurrence count `upper - lower` in `O(log N)` even with millions of duplicates!",
      ar: "نصف الفترة المغلقة `[lower, upper)` تمنحك أول وآخر موضع وعدد مرات الظهور كلها في `O(log N)`."
    }
  },
  {
    id: "V2-AL-017",
    unitId: "unit-binary-search-foundations",
    sessionId: "sess-bs-lower-upper",
    domain: "Algorithms",
    topic: "Binary Search Variants",
    subtopic: "Midpoint Overflow Bug",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why should static-typed implementations compute `mid = low + (high - low) / 2` instead of `(low + high) / 2`?",
      ar: "لماذا ينبغي حساب منتصف البحث الثنائي كـ `mid = low + (high - low) / 2` بدلا من `(low + high) / 2`؟"
    },
    correct: {
      en: "Prevents `low + high > 2^31 - 1` signed 32-bit negative overflow before `/ 2`",
      ar: "لتفادي فيضان 32-بت السالب عند تجاوز `low + high` الحد الأقصى قبل القسمة على 2"
    },
    distractors: [
      {
        en: "Expression `low + (high - low) / 2` shifts targets right by 1 slot finding Upper Bound indices fast",
        ar: "تزيح الصيغة `low + (high - low) / 2` الفهرس بمقدار خانة واحدة لإيجاد الحد العلوي تلقائيا"
      },
      {
        en: "Division by 2 executes strictly slower in hardware ALU units when parentheses surround additions",
        ar: "القسمة على 2 أبطأ في المعالج عند وجود أقواس الجمع"
      },
      {
        en: "`(low + high) / 2` evaluates right-associatively in C++ turning integer indices into floats",
        ar: "تحوّل `(low + high)/2` الفهارس في C++ إلى أعداد عشرية"
      }
    ],
    explanation: {
      en: "Joshua Bloch's famous bug report: subtraction `(high - low)` never overflows when `0 <= low <= high` (or unsigned right-shift `(low + high) >>> 1`).",
      ar: "هذه الثغرة الحقيقية ظلت مختبئة سنوات في مكتبة Java القياسية حتى كُشفت في البحث الثنائي ذي المليارات."
    }
  },
  {
    id: "V2-AL-018",
    unitId: "unit-binary-search-foundations",
    sessionId: "sess-bs-lower-upper",
    domain: "Algorithms",
    topic: "Binary Search Variants",
    subtopic: "Lower-Bound Search Loop Invariant",
    difficulty: "hard",
    type: "code-trace",
    slotIndex: 3,
    codeLanguage: "cpp",
    codeSnippet: "int lo = 0, hi = n;\nwhile (lo < hi) {\n  int mid = lo + (hi - lo) / 2;\n  if (arr[mid] >= target) hi = mid;\n  else lo = mid + 1;\n}\nreturn lo;",
    question: {
      en: "In the standard half-open `[lo, hi)` `lower_bound` template above, why is `hi` initialized to `n` (NOT `n - 1`) and updated to `hi = mid` (NOT `mid - 1`)?",
      ar: "في قالب `lower_bound` القياسي بنصف الفترة `[lo, hi)` أعلاه، لماذا يُهيَّأ `hi = n` (وليس `n - 1`) ويُحدث بـ `hi = mid` (وليس `mid - 1`)؟"
    },
    correct: {
      en: "`n` permits all-smaller arrays; `hi = mid` keeps valid `arr[mid] >= target` hits",
      ar: "`n` تتيح حالة الكل أصغر، و `hi = mid` تحفظ `mid` الصالح لـ `arr[mid] >= target`"
    },
    distractors: [
      {
        en: "Initializing `hi = n` inevitably forces out-of-bounds reads at index `arr[n]` on the very first loop pass",
        ar: "تهيئة المتغير `hi = n` تسبب بالضرورة قراءة الخانة الخارجة عن الحدود `arr[n]` في أول دورة تكرار"
      },
      {
        en: "Setting `hi = mid` puts `lo == hi` into an infinite self-loop whenever array length is even",
        ar: "إسناد `hi = mid` يدخل الحلقة في تكرار لا نهائي عند الطول الزوجي"
      },
      {
        en: "Returning `lo - 1` works equivalently because `lo` stops strictly past upper bound",
        ar: "إرجاع `lo - 1` يطابق النتيجة لأن `lo` يتوقف بعد النهاية"
      }
    ],
    explanation: {
      en: "Verify termination cleanly: `mid = lo + (hi-lo)/2 < hi` ALWAYS holds while `lo < hi`, so both `hi = mid` (`< hi`) and `lo = mid + 1` (`> lo`) strictly shrink `[lo, hi)` down to a unique converged `lo == hi`!",
      ar: "بما أن `lo <= mid < hi` دوما حين `lo < hi`، فكلا الفرعين يقلص طول النطاق قطعا ولا ينتهي في حلقة لا نهائية أبدا."
    }
  },
  {
    id: "V2-AL-019",
    unitId: "unit-binary-search-foundations",
    sessionId: "sess-bs-lower-upper",
    domain: "Algorithms",
    topic: "Binary Search Variants",
    subtopic: "Rotated Sorted Array Search",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In a distinct-element Rotated Sorted Array (e.g., `[4, 5, 6, 7, 0, 1, 2]`), how does Binary Search STILL locate a target in strict `O(log N)` time?",
      ar: "في مصفوفة مرتبة ومُدارة (Rotated Sorted Array، مثل `[4, 5, 6, 7, 0, 1, 2]`) بعناصر مختلفة، كيف يجد البحث الثنائي الهدف في `O(log N)`؟"
    },
    correct: {
      en: "At `mid`, one half stays sorted - test if `target` sits inside to drop the other",
      ar: "عند `mid` يبقى أحد النصفين مرتبا؛ افحص وجود الهدف ضمنه لاستبعاد النصف الآخر"
    },
    distractors: [
      {
        en: "Scan linearly across all indices in `O(N)` to isolate the pivot reset vertex prior to binary searching",
        ar: "مسح المصفوفة كلها خطيا بـ `O(N)` للعثور على نقطة الالتفاف أولا قبل البدء بالبحث الثنائي"
      },
      {
        en: "Re-sort the rotated array completely in `O(N log N)` before checking boundaries",
        ar: "إعادة فرز المصفوفة بـ `O(N log N)` قبل البحث فيها"
      },
      {
        en: "Both left and right sub-halves are simultaneously unsorted whenever rotation occurs",
        ar: "كلا النصفين الأيمن والأيسر يكون غير مرتب تماما عند أي تدوير"
      }
    ],
    explanation: {
      en: "If `A[lo] <= A[mid]`, left half is sorted cleanly -> if `A[lo] <= target < A[mid]` go left, else right! (With duplicates allowed where `A[lo]==A[mid]==A[hi]`, worst-case degrades to `O(N)`).",
      ar: "لأن هناك انقطاعا واحدا فقط في المصفوفة المُدارة، لا يمكن أن يقع الانقطاع في النصفين معا؛ فيبقى نصف واحد مرتبا يسهل اختباره في O(1)."
    }
  },

  // unit-sorting-foundations: sess-srt-merge-quick (1)
  {
    id: "V2-AL-020",
    unitId: "unit-sorting-foundations",
    sessionId: "sess-srt-merge-quick",
    domain: "Algorithms",
    topic: "Merge & Quicksort",
    subtopic: "Quicksort Worst-Case Prevention",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why does naive Quicksort selecting `pivot = arr[low]` collapse into `O(N^2)` on an already-sorted array, and how do production libraries prevent it?",
      ar: "لماذا تنهار خوارزمية Quicksort البسيطة التي تختار أول عنصر محورا `pivot = arr[low]` إلى `O(N^2)` على مصفوفة مرتبة، وكيف تمنع المكتبات الحديثة ذلك؟"
    },
    correct: {
      en: "Sorted partitions skew `[0, N-1]` to `O(N^2)`; use random/median pivots + Introsort",
      ar: "ينحرف التقسيم لـ `[0, N-1]` إلى `O(N^2)`؛ تحمى بمحور عشوائي أو وسيط ثلاثة و Introsort"
    },
    distractors: [
      {
        en: "Merge Sort similarly collapses into quadratic `O(N^2)` runtimes on pre-sorted ascending arrays",
        ar: "ينهار فرز الدمج Merge Sort بالقدر نفسه إلى `O(N^2)` عند تمرير مصفوفات مرتبة تصاعديا"
      },
      {
        en: "Choosing the last element `arr[high]` guarantees balanced 50/50 partitions on all sorted sequences",
        ar: "اختيار آخر عنصر محورا يضمن انقساما متوازنا 50/50 على المصفوفات المرتبة"
      },
      {
        en: "Switching pivot selection changes asymptotic average speed from `O(N log N)` down to `O(N)`",
        ar: "تبديل المحور يسرع المتوسط العام من `O(N log N)` إلى خطي O(N)"
      }
    ],
    explanation: {
      en: "Also note all-equal elements `[5,5,5,...]` hit `O(N^2)` with naive Lomuto partition unless using Hoare/3-Way Dutch-Flag partition (`< p | == p | > p`)!",
      ar: "المصفوفة المرتبة والمصفوفة المليئة بتكرارات متطابقة كلاهما فخ كلاسيكي لـ Quicksort البسيطة، ويعالجهما المحور العشوائي والتقسيم الثلاثي."
    }
  },

  // unit-greedy-foundations: sess-grd-huffman (2)
  {
    id: "V2-AL-021",
    unitId: "unit-greedy-foundations",
    sessionId: "sess-grd-huffman",
    domain: "Algorithms",
    topic: "Greedy & Huffman Coding",
    subtopic: "Prefix-Free Property",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In Huffman variable-length binary compression, why MUST the generated codeword set be 'Prefix-Free' (no codeword is a prefix of any other)?",
      ar: "في ترميز هوفمان الثنائي متغير الطول (Huffman Coding)، لماذا يجب أن تكون مجموعة الشيفرات خالية من البادئات (Prefix-Free)؟"
    },
    correct: {
      en: "Encodes uniquely at leaves so binary bitstreams decode left-to-right cleanly without delimiters",
      ar: "تقع الرموز بالأوراق فقط فتُفك البتات المتصلة من اليسار لليمين بلا فواصل أو لبس"
    },
    distractors: [
      {
        en: "Prefix-free codes force every symbol regardless of frequency into uniform 8-bit fixed lengths",
        ar: "تجبر الشيفرات الخالية من البادئات كل الحروف على طول ثابت 8 بتات"
      },
      {
        en: "Prefix trees maximize total file size by adding extra zero padding ahead of frequent characters",
        ar: "تزيد أشجار البادئات حجم الملف بإضافة أصفار للحروف الشائعة"
      },
      {
        en: "Huffman decoding relies on hashing every 32-bit integer chunk via Bloom filters",
        ar: "فك هوفمان يعتمد على تجزئة كل 32 بتا عبر مرشحات بلوم"
      }
    ],
    explanation: {
      en: "If `'A'=0` and `'B'=01`, seeing `01...` is ambiguous (`A+?` vs `B`); placing symbols exclusively at Trie leaves guarantees unique instant decoding!",
      ar: "لو كانت `0` رمزا و `01` رمزا آخر لاستحال تفكيك `01` دون فواصل؛ ووضع الرموز في الأوراق فقط يزيل هذا اللبس تماما."
    }
  },
  {
    id: "V2-AL-022",
    unitId: "unit-greedy-foundations",
    sessionId: "sess-grd-huffman",
    domain: "Algorithms",
    topic: "Greedy & Huffman Coding",
    subtopic: "Greedy Merge Complexity & Build",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "How does Huffman's Greedy algorithm build the optimal code tree for an alphabet of `K` distinct characters, and in what complexity?",
      ar: "كيف تبني خوارزمية هوفمان الجشعة شجرة الترميز المثلى لأبجدية من `K` حرفا متميزا، وما تعقيدها الزمني؟"
    },
    correct: {
      en: "Heap characters by freq; repeatedly merge the TWO lowest nodes (`f1+f2`) and re-insert in O(K log K)",
      ar: "دمج أقل عقدتين تكرارا مرارا من كومة صغرى (`f1+f2`) وإعادتها فيها، بزمن `O(K log K)`"
    },
    distractors: [
      {
        en: "Repeatedly merge the TWO HIGHEST-frequency nodes first putting frequent letters deepest down the tree",
        ar: "دمج أعلى عقدتين تكرارا أولا لوضع الحروف الشائعة في أعمق مستوى بالشجرة"
      },
      {
        en: "Run exhaustive `O(2^K)` backtracking over all possible binary tree topologies sequentially",
        ar: "تشغيل بحث شامل بكل أشجار الثنائية الممكنة بزمن أسي"
      },
      {
        en: "Assign shortest codes purely alphabetically (`a` short, `z` long) ignoring frequencies entirely",
        ar: "تخصيص أقصر الشيفرات حسب الترتيب الأبجدي دون النظر للتكرار"
      }
    ],
    explanation: {
      en: "Merging the rarest two items earliest pushes low-frequency characters deepest (longest codes), leaving frequent characters near the root (shortest bits) -> minimal weighted path length!",
      ar: "الأحرف الأندر تندمج مبكرا فتبتعد عن الجذر بأطول شيفرة، بينما تصعد الأحرف الأكثر تكرارا قرب القمة بأقصر بتات ممكنة."
    }
  },

  // unit-dp-foundations: sess-dp-memo-subproblems (3)
  {
    id: "V2-AL-023",
    unitId: "unit-dp-foundations",
    sessionId: "sess-dp-memo-subproblems",
    domain: "Algorithms",
    topic: "Dynamic Programming",
    subtopic: "Two Hallmarks of DP",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Which TWO fundamental problem properties indicate Dynamic Programming applies cleanly (as opposed to Divide-and-Conquer or plain Greedy)?",
      ar: "ما الخاصيتان الأساسيتان اللتان تدلان على صلاحية البرمجة الديناميكية (DP) لحل مسألة ما؟"
    },
    correct: {
      en: "Optimal Substructure (optimal sub-answers) + Overlapping Subproblems (recur)",
      ar: "البنية المثلى الفرعية من أجزاء مثلى + تداخل وتكرار نفس المسائل الفرعية"
    },
    distractors: [
      {
        en: "Disconnected random unique subproblems never visited twice combined with arbitrary greedy local guesses",
        ar: "مسائل فرعية منفصلة تماما لا يتكرر زيارتها أبدا مع خطوات جشع محلية غير مثبتة الصلاحية"
      },
      {
        en: "Inputs sorted strictly ascending paired with O(1) linked-list access",
        ar: "مدخلات مرتبة تصاعديا مع وصول O(1) لقائمة مترابطة"
      },
      {
        en: "Presence of negative cycles allowing arbitrary infinite loop length reduction",
        ar: "وجود دورات سالبة تسمح بتقليص المسار إلى ما لا نهاية"
      }
    ],
    explanation: {
      en: "Overlapping subproblems explain why naive recursion explodes (`O(2^N)` Fib) while caching (`memo[state]`) collapses it cleanly to distinct-states * transition (`O(N)`!).",
      ar: "لولا التداخل لاكتفينا بـ 'فرّق تسد' دون جدول حفظ؛ التداخل هو ما يجعل التخزين المؤقت يحوّل الأسّي إلى متعدد الحدود."
    }
  },
  {
    id: "V2-AL-024",
    unitId: "unit-dp-foundations",
    sessionId: "sess-dp-memo-subproblems",
    domain: "Algorithms",
    topic: "Dynamic Programming",
    subtopic: "Top-Down Memo vs Bottom-Up Tabulation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Compare Top-Down Memoization (recursive + cache) vs Bottom-Up Tabulation (iterative loop table) in Dynamic Programming.",
      ar: "قارن بدقة بين الطريقة العلوية بالتذكر (Top-Down Memoization) والطريقة السفلية بالجدولة (Bottom-Up Tabulation) في DP."
    },
    correct: {
      en: "Memo visits reachable states; Tabulation skips recursion & enables O(W) space",
      ar: "Memoization تزور الحالات الممكنة؛ Tabulation تتجنب المكدس وتتيح ضغط المساحة"
    },
    distractors: [
      {
        en: "Top-Down Memoization yields strictly worse Big-O time complexity across dense matrix grids than loops",
        ar: "تكون Memoization دائما أسوأ في التعقيد المقارب Big-O من الحلقات التكرارية على الجداول الكثيفة"
      },
      {
        en: "Bottom-Up Tabulation suffers deeper recursive call stacks than Top-Down recursion cleanly",
        ar: "تعاني الجدولة السفلية من فيضان مكدس الاستدعاءات أكثر من العودية"
      },
      {
        en: "Top-Down Memoization executes correctly even when state dependencies form circular infinite cycles",
        ar: "تعمل Memoization بنجاح حتى لو احتوت الاعتماديات على دورات دائرية"
      }
    ],
    explanation: {
      en: "Same asymptotic number of distinct reachable DP states (must form a DAG!): pick Memo when natural transition order is tricky/sparse, Tabulation when deep stack or space rolling (`2 rows / 1 row`) matters.",
      ar: "كلاهما يشترط خلو رسم الحالات من الدورات (DAG)؛ الجدولة أفضل ضد `StackOverflow` ومع مصفوفة متدحرجة (1D)، والتذكر أسهل عند تفرع الانتقالات."
    }
  },
  {
    id: "V2-AL-025",
    unitId: "unit-dp-foundations",
    sessionId: "sess-dp-memo-subproblems",
    domain: "Algorithms",
    topic: "Dynamic Programming",
    subtopic: "Sentinel Initialization -1 vs Valid 0",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What sneaky bug hits recursive Top-Down Memoization if a DP problem's legitimate subproblem answer can legitimately equal `0` (like 0 ways or cost 0) and you check `if (memo[s] != 0) return memo[s];`?",
      ar: "ما الخطأ الخفي الذي يضرب Memoization العودية إذا كانت الإجابة الحقيقية لإحدى الحالات قد تساوي `0` وفحصت الشرط بـ `if (memo[s] != 0) return memo[s]`؟"
    },
    correct: {
      en: "Valid `0` results appear 'uncomputed', re-running exponential branches until TLE!",
      ar: "الحالات التي جوابها `0` تبدو غير محسوبة فيتكرر حسابها حتى انتهاء المهلة TLE!"
    },
    distractors: [
      {
        en: "Zero-initializations implicitly cast signed integer tables into slower floating-point memory buffers",
        ar: "تصفير مصفوفة الحفظ يحول نوعها ضمنيا في الذاكرة إلى أعداد عشرية عائمة بطيئة التنفيذ"
      },
      {
        en: "C++ compilers skip zero elements automatically returning cached answers in O(1)",
        ar: "تتخطى المترجمات القيم الصفرية وتعيد النتيجة في O(1)"
      },
      {
        en: "Recomputing `0` values consumes strictly zero extra CPU cycles on recursive calls",
        ar: "إعادة حساب الحالة الصفرية لا يستهلك أي وقت إضافي"
      }
    ],
    explanation: {
      en: "Always initialize `memo` to a distinct impossible sentinel (like `-1` when counts/costs >= 0, or `INF` / separate `bool vis[state]`)!",
      ar: "لذا لا تهيئ `memo` بـ `0` إذا كان الصفر قيمة ناتج مشروعة؛ استخدم `-1` أو مصفوفة `visited` منفصلة."
    }
  },

  // unit-graph-traversal-bfs-dfs: sess-ga-dfs-topo (4)
  {
    id: "V2-AL-026",
    unitId: "unit-graph-traversal-bfs-dfs",
    sessionId: "sess-ga-dfs-topo",
    domain: "Algorithms",
    topic: "DFS & Topological Sort",
    subtopic: "Directed Cycle Detection 3-Color",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In a DIRECTED graph, why is a simple 2-state `visited[v]` (`bool`) array insufficient for Cycle Detection (unlike undirected graphs), requiring 3 states (`0=Unvisited, 1=Visiting/InStack, 2=Done`)?",
      ar: "في الرسم الموجه (Directed Graph)، لماذا لا تكفي مصفوفة `visited[v]` ثنائية (`bool`) لاكتشاف الدورات (بعكس غير الموجه)، ونحتاج 3 حالات (`0=غير مزور، 1=قيد الزيارة/على المكدس، 2=منتهٍ`)؟"
    },
    correct: {
      en: "Finished nodes (`color 2`) aren't cycles; active stack ancestors (`color 1`) prove cycles",
      ar: "العقدة المكتملة (`لون 2`) ليست دورة؛ فقط سلف نشط على المكدس (`لون 1`) يثبت وجود الدورة"
    },
    distractors: [
      {
        en: "Applying three DFS vertex state colors shrinks adjacency matrices cleanly into linear `O(V)` space",
        ar: "تلوين العقد بثلاث حالات يقلص مصفوفة التجاور المربعة تلقائيا إلى مساحة خطية `O(V)` فقط"
      },
      {
        en: "Directed graphs with diamond paths ALWAYS contain cyclic deadlocks unconditionally",
        ar: "كل رسم موجه فيه مساران يلتقيان في نفس العقدة يحتوي دورة حتما"
      },
      {
        en: "Cross edges connecting already-finished branches convert DAGs immediately into undirected trees",
        ar: "الحواف المتقاطعة تحول الرسم الموجه فورا إلى شجرة غير موجهة"
      }
    ],
    explanation: {
      en: "`A->D` and `B->D` are totally acyclic! Checking `state[v] == VISITING (1)` accurately separates Back Edges (cycles) from Cross/Forward Edges cleanly.",
      ar: "الشكل الماسي `A->B->D` و `A->C->D` سليم ولا دورة فيه؛ التفريق بين قيد-الزيارة (1) ومكتمل (2) يمنع الإنذار الكاذب."
    }
  },
  {
    id: "V2-AL-027",
    unitId: "unit-graph-traversal-bfs-dfs",
    sessionId: "sess-ga-dfs-topo",
    domain: "Algorithms",
    topic: "DFS & Topological Sort",
    subtopic: "Kahn's Algorithm Indegree Queue",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "How does Kahn's Algorithm (BFS/Indegree) compute a valid Topological Ordering AND automatically detect cycles in `O(V + E)`?",
      ar: "كيف تحسب خوارزمية كان (Kahn's Algorithm) الترتيب الطوبولوجي وتكتشف الدورات تلقائيا في زمن `O(V + E)`؟"
    },
    correct: {
      en: "Queue `indegree==0`; pop, decrement neighbors, enqueue zeroed (< `V` = cycle)",
      ar: "أدخل `indegree==0`؛ ومع الإخراج أنقص الجيران وأدخل من بلغ الصفر (< `V` = دورة)"
    },
    distractors: [
      {
        en: "Begin strictly from highest `outdegree` vertices walking backward through transposed graph matrices",
        ar: "البدء حصرا من العقد ذات أكبر درجة خروج والمشي عكسيا عبر مصفوفات الرسم البياني المعكوسة"
      },
      {
        en: "If a directed cycle exists, Kahn's queue outputs `V + 1` duplicated entries automatically",
        ar: "عند وجود دورة يخرج طابور كان `V + 1` عقدة مكررة"
      },
      {
        en: "Sort vertices numerically ascending ignoring directed prerequisite edge counts altogether",
        ar: "فرز الرؤوس رقميا تصاعديا دون النظر لحواف التبعية"
      }
    ],
    explanation: {
      en: "Kahn's bonus feature: swap the FIFO `queue` cleanly with a `Min-Heap (priority_queue)` to produce the lexicographically smallest topological sort effortlessly!",
      ar: "تمتاز خوارزمية كان بإعطاء كشف تلقائي للدورات وبإمكانية استبدال الطابور بكومة صغرى للحصول على أصغر ترتيب أبجدي."
    }
  },
  {
    id: "V2-AL-028",
    unitId: "unit-graph-traversal-bfs-dfs",
    sessionId: "sess-ga-dfs-topo",
    domain: "Algorithms",
    topic: "DFS & Topological Sort",
    subtopic: "DFS Topological Postorder Reversal",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "When computing Topological Sort using DFS on a DAG (`u -> v` means `u` comes before `v`), why MUST you push `u` to the stack/list in POST-ORDER (`after` visiting all `v`) and then REVERSE the list?",
      ar: "عند إيجاد الترتيب الطوبولوجي بـ DFS على DAG (`u -> v` تعني `u` قبل `v`)، لماذا نضيف `u` في النهاية البعدية (Post-Order بعد زيارة كل الجيران `v`) ثم نعكس القائمة؟"
    },
    correct: {
      en: "Every dependent `v` completes before `u`, so reversing puts prerequisite `u` first",
      ar: "كل لاحق `v` يكتمل ويُضاف قبل `u`؛ فعكس النتيجة يضع المتطلب المسبق `u` قبل كل لاحقيه"
    },
    distractors: [
      {
        en: "Appending node `u` in Pre-Order upon arrival automatically enforces DAG order without reversing",
        ar: "إضافة العقدة `u` فور الدخول (Pre-Order) تضمن الترتيب الطوبولوجي الصحيح دون عكس القائمة"
      },
      {
        en: "Reversing post-order places deepest sink nodes strictly at index 0 ahead of roots",
        ar: "عكس الترتيب البعدي يضع العقد النهائية (Sinks) في البداية"
      },
      {
        en: "Post-order insertion fails whenever a DAG contains two disconnected root nodes",
        ar: "تفشل الإضافة البعدية إذا كان للرسم جذران منفصلان"
      }
    ],
    explanation: {
      en: "Think: last finished on DFS recursion = earliest dependency unlocked (`finishTime[u] > finishTime[v]` for every edge `u -> v`), so decreasing finish-time order is topologically valid!",
      ar: "أطول زمن انتهاء `finishTime` يسبق أقصره دائما في الـ DAG؛ وترتيب الانتهاء التنازلي يتحقق بعكس الترتيب البعدي."
    }
  },
  {
    id: "V2-AL-029",
    unitId: "unit-graph-traversal-bfs-dfs",
    sessionId: "sess-ga-dfs-topo",
    domain: "Algorithms",
    topic: "DFS & Topological Sort",
    subtopic: "BFS Shortest Path vs DFS",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In an unweighted maze grid or graph, why does Breadth-First Search (BFS) guarantee the shortest path (fewest hops) while plain DFS does NOT?",
      ar: "في متاهة أو رسم بياني غير موزون، لماذا يضمن البحث بالعرض (BFS) إيجاد أقصر مسار (أقل عدد قفزات) بينما لا يضمنه DFS العادي؟"
    },
    correct: {
      en: "BFS explores strictly by hop distance layer, so first arrival equals fewest hops",
      ar: "يمسح BFS طبقة بطبقة حسب المسافة، فأول وصول للهدف T يضمن أقل قفزات؛ بخلاف DFS المتعمق"
    },
    distractors: [
      {
        en: "Depth-First Search uses quadratic `O(V^2)` traversal complexity over sparse adjacency node lists",
        ar: "يستهلك البحث بالعمق تعقيدا تربيعيا `O(V^2)` عند المرور على قوائم التجاور المتناثرة"
      },
      {
        en: "BFS works seamlessly on arbitrary negative/varying weighted roads without a priority queue",
        ar: "يجد BFS أقصر مسار حتى مع أوزان شوارع متفاوتة أو سالبة بلا كومة أولوية"
      },
      {
        en: "BFS strictly forbids `visited` arrays re-visiting starting roots infinitely",
        ar: "يمنع BFS مصفوفات الزيارة حتى لا يتوقف مبكرا"
      }
    ],
    explanation: {
      en: "BFS = unweighted shortest path (`all weights == 1`). Varying non-negative weights -> Dijkstra. `0/1` weights -> 0-1 BFS (Deque)!",
      ar: "BFS للقفزات المتساوية (`1`)؛ وديكسترا للأوزان الموجبة المتفاوتة؛ و 0-1 BFS للأوزان `{0, 1}`."
    }
  },

  // OOP (1) + DISCRETE MATHEMATICS (3)
  {
    id: "V2-OOP-001",
    unitId: "unit-oop-inheritance-polymorphism",
    sessionId: "sess-oop-inheritance-composition",
    domain: "Object-Oriented Programming",
    topic: "Inheritance & Composition",
    subtopic: "Favor Composition Over Inheritance",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Why does classic OOP design wisdom recommend 'Favor Composition (`HAS-A`) over Deep Class Inheritance (`IS-A`)' when sharing behaviors like Flying, Swimming, Logging, or Caching?",
      ar: "لماذا تنصح حكمة التصميم كائني التوجه بـ 'تفضيل التركيب (Composition `HAS-A`) على الوراثة العميقة (`IS-A`)' عند مشاركة قدرات مثل التسجيل أو التخزين أو الدفع؟"
    },
    correct: {
      en: "Avoids brittle parent coupling & swaps behaviors cleanly via small interfaces",
      ar: "يتجنب الاقتران الهش بأصناف الآباء ويتيح تبديل السلوك بواجهات صغيرة نظيفة"
    },
    distractors: [
      {
        en: "Object composition removes constructors completely and requires global static singleton factory caches",
        ar: "التركيب البرمجي يلغي البواني نهائيا ويجبر المبرمج على الاعتماد الكامل على متغيرات ساكنة عامة"
      },
      {
        en: "Polymorphic inheritance cannot invoke overridden base methods at compile time cleanly",
        ar: "الوراثة لا تستطيع استدعاء الدوال المعاد تعريفها"
      },
      {
        en: "Composition prohibits implementing interfaces across separate source code modules",
        ar: "يمنع التركيب تطبيق الواجهات عبر الملفات المنفصلة"
      }
    ],
    explanation: {
      en: "Inheritance locks a class at compile time and risks the Fragile Base Class problem; Composition (`Logger` / `Cache` interface fields) stays flexible & testable.",
      ar: "الوراثة علاقة صلبة وقت الترجمة؛ أما التركيب عبر الواجهات فيمنحك مرونة تغيير المكونات أو تجميعها دون تضخم هرمي."
    }
  },
  {
    id: "V2-DM-001",
    unitId: "unit-dm-sets-relations-proofs",
    sessionId: "sess-dm-relations-functions",
    domain: "Discrete Mathematics",
    topic: "Relations & Functions",
    subtopic: "Equivalence vs Partial Order",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What exact property swap transforms an Equivalence Relation (`~`, e.g., modular congruence) into a Partial Order (`<=`, e.g., subset inclusion or DAG dependencies)?",
      ar: "ما الخاصية الواحدة التي تفرّق علاقة التكافؤ (Equivalence Relation) عن علاقة الترتيب الجزئي (Partial Order)؟"
    },
    correct: {
      en: "Both Reflexive & Transitive; Equivalence is Symmetric, Partial Order Antisymmetric",
      ar: "كلاهما انعكاسية ومتعدية؛ التكافؤ متناظرة، والترتيب الجزئي ضد-متناظرة"
    },
    distractors: [
      {
        en: "Partial orders lack transitive closure entirely whereas equivalence classes violate basic reflexivity",
        ar: "الترتيب الجزئي يفتقر لخاصية التعدي كليا بينما تخرق فئات التكافؤ شرط الانعكاسية الأساسي"
      },
      {
        en: "Equivalence relations require non-reflexivity (`a !~ a`) everywhere over finite domains",
        ar: "تشترط علاقة التكافؤ عدم ارتباط العنصر بنفسه أبدا"
      },
      {
        en: "Symmetric relations prohibit `a == b` comparisons across distinct variable types",
        ar: "العلاقة المتناظرة تمنع مقارنة المساواة `a == b`"
      }
    ],
    explanation: {
      en: "Symmetric (`a~b => b~a`) groups equals cleanly (Disjoint Set Union!). Antisymmetric (`a<=b AND b<=a => a=b`) creates acyclic Poset/DAG hierarchies (Topological Sort!).",
      ar: "التناظر في التكافؤ يجمع العناصر في مجموعات متكافئة (مثل Disjoint Sets)، بينما ضد-التناظر في الترتيب الجزئي يفرض اتجاها لادوريا مثل متطلبات المواد الدراسية."
    }
  },
  {
    id: "V2-DM-002",
    unitId: "unit-dm-counting-recurrences",
    sessionId: "sess-dm-pigeonhole-inclusion",
    domain: "Discrete Mathematics",
    topic: "Counting Principles",
    subtopic: "Generalized Pigeonhole & Inclusion-Exclusion",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Out of `100` enrolled CS students, `65` take Algorithms, `55` take Databases, and `10` take NEITHER. Using Inclusion-Exclusion, how many take BOTH Algorithms and Databases?",
      ar: "من أصل `100` طالب علوم حاسوب: `65` يدرسون الخوارزميات، و `55` يدرسون قواعد البيانات، و `10` لا يدرسون أيا منهما. باستخدام مبدأ الشمول والاستبعاد، كم طالبا يدرس المادتين معا؟"
    },
    correct: {
      en: "30 students (`90 = 65 + 55 - x`)",
      ar: "30 طالبا"
    },
    distractors: [
      {
        en: "20 students computed wrongly skipping union subtraction first",
        ar: "20 طالبا دون حساب قانون الاتحاد"
      },
      {
        en: "40 students",
        ar: "40 طالبا"
      },
      {
        en: "10 students",
        ar: "10 طلاب"
      }
    ],
    explanation: {
      en: "`90` students take at least one course; `65 + 55 = 120`, so `120 - 90 = 30` were counted twice and take BOTH!",
      ar: "الذين يأخذون مادة واحدة على الأقل = `100 - 10 = 90`؛ نجمع المادتين `120` ونطرح `90` فيبقى المشترك `30`."
    }
  },
  {
    id: "V2-DM-003",
    unitId: "unit-dm-counting-recurrences",
    sessionId: "sess-dm-recurrences-master",
    domain: "Discrete Mathematics",
    topic: "Recurrences",
    subtopic: "Characteristic Equation Solving",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Solve the linear homogeneous recurrence `a_n = 5*a_{n-1} - 6*a_{n-2}` with base values `a_0 = 2, a_1 = 5`. Which closed-form expression matches for all `n >= 0`?",
      ar: "حل علاقة التكرار الخطية `a_n = 5*a_{n-1} - 6*a_{n-2}` بالبدايتين `a_0 = 2, a_1 = 5`. أي صيغة مغلقة تطابق كل `n >= 0`؟"
    },
    correct: {
      en: "`a_n = 2^n + 3^n`",
      ar: "`a_n = 2^n + 3^n`"
    },
    distractors: [
      {
        en: "`a_n = 2 * 3^n - 2^n`",
        ar: "`a_n = 2 * 3^n - 2^n`"
      },
      {
        en: "`a_n = 5^n - 6^n`",
        ar: "`a_n = 5^n - 6^n`"
      },
      {
        en: "`a_n = 2*n + 3`",
        ar: "`a_n = 2*n + 3`"
      }
    ],
    explanation: {
      en: "Characteristic polynomial `r^2 - 5r + 6 = (r-2)(r-3) = 0 -> roots 2, 3`. General form `c1*2^n + c2*3^n`: `c1+c2=2` and `2c1+3c2=5` yields `c1=1, c2=1` -> check `a_2 = 5(5)-6(2) = 13 = 4+9`!",
      ar: "المعادلة المميزة `(r-2)(r-3)=0` تعطي جذري `2` و `3`؛ وبالتعويض عند `0` و `1` نجد المعاملين `1` و `1` (والتحقق للحد الثاني `4+9=13 = 5*5 - 6*2`)."
    }
  },
  // Binary Heap array basics / sift-up & sift-down (sess-hp-binary-heap)
  {
    id: "V2-DS-043",
    unitId: "unit-heaps-priority-queues",
    sessionId: "sess-hp-binary-heap",
    domain: "Data Structures",
    topic: "Heaps & Priority Queues",
    subtopic: "Extract-Min Completeness Invariant",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "When deleting the minimum root `[0]` from a 0-indexed array-backed Binary Heap, what value is placed into index `[0]` immediately before running `siftDown`?",
      ar: "عند حذف الجذر الأصغر `[0]` من كومة ثنائية مخزنة بمصفوفة، ما العنصر الذي يُنقل مؤقتا إلى `[0]` قبل تنفيذ `siftDown`؟"
    },
    correct: {
      en: "The final element `[size - 1]` is moved to `[0]` so the tree remains complete",
      ar: "آخر عنصر في المصفوفة `[size - 1]` للحفاظ على اكتمال الشجرة دون أي فجوات"
    },
    distractors: [
      {
        en: "The smaller direct child `[1]` or `[2]` shifts up leaving a permanent null hole at the bottom leaf",
        ar: "يُصعَّد الابن الأصغر مع ترك فراغ فارغ دائم مكان العقدة المحذوفة في المصفوفة"
      },
      {
        en: "The entire array from index `1` through `size - 1` is shifted one slot leftward sequentially",
        ar: "يُزاح كل عنصر في المصفوفة خطوة واحدة لليسار لإعادة تعبئة الفهرس صفر"
      },
      {
        en: "Index `[0]` stays vacant until a subsequent push operation refills the empty root location",
        ar: "يبقى الفهرس `[0]` فارغا مؤقتا حتى تأتي عملية إدراج لاحقة لتملأ موضع الجذر"
      }
    ],
    explanation: {
      en: "Copying `[size - 1]` into `[0]` preserves the Complete Binary Tree shape in `O(1)` array ops, then `siftDown(0)` restores heap order in `O(log N)`.",
      ar: "نقل آخر عنصر يحافظ على الشكل المكتمل للشجرة في `O(1)` ثم يعيد `siftDown` ترتيب الكومة في `O(log N)`."
    }
  },
  {
    id: "V2-DS-044",
    unitId: "unit-heaps-priority-queues",
    sessionId: "sess-hp-binary-heap",
    domain: "Data Structures",
    topic: "Heaps & Priority Queues",
    subtopic: "Sift-Up vs Sift-Down Choice",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "During `siftDown(i)` in a Min-Heap where BOTH children satisfy `val < parent`, which child MUST parent `i` swap with?",
      ar: "أثناء هبوط عنصر `siftDown(i)` في كومة صغرى عندما يكون كلا ابنيه أصغر منه، بأي ابن يجب أن نبدله؟"
    },
    correct: {
      en: "Swap with the smaller child so the promoted node stays <= its sibling",
      ar: "نبدله بالابن الأصغر بينهما كي يظل العنصر الصاعد أصغر من أو يساوي شقيقه"
    },
    distractors: [
      {
        en: "Always swap unconditionally with the left child `2*i + 1` to guarantee deterministic traversal depth",
        ar: "نبدله دائما بالابن الأيسر أولا لضمان اتساق المسار بغض النظر عن قيم الأبناء"
      },
      {
        en: "Swap with the larger of the two children so duplicate keys stay closer toward leaf levels",
        ar: "نبدله بالابن الأكبر بينهما حتى تظل القيم المتقاربة أقرب ما يمكن لأوراق الشجرة"
      },
      {
        en: "Swap sequentially with both children in turn regardless of whether the sibling satisfies order",
        ar: "نبدله بكلا الابنين بالتناوب كل خطوة دون التحقق من علاقة الترتيب بينهما"
      }
    ],
    explanation: {
      en: "Promoting the *smaller* child guarantees `newParent <= leftChild` AND `newParent <= rightChild`; promoting the larger child violates heap order immediately!",
      ar: "اختيار الابن الأصغر يضمن بقاء الأب الجديد أصغر من الابن الآخر تلقائيا دون كسر شرط الكومة."
    }
  },
  {
    id: "V2-DS-045",
    unitId: "unit-heaps-priority-queues",
    sessionId: "sess-hp-binary-heap",
    domain: "Data Structures",
    topic: "Heaps & Priority Queues",
    subtopic: "Array Index Mapping",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "A node sits at index `9` inside a 0-indexed Binary Heap array of length `25`. What are its parent index and right-child index?",
      ar: "تقع عقدة عند الفهرس `9` في مصفوفة كومة ثنائية طولها 25 وتبدأ من الصفر. ما فهرس أبيها وما فهرس ابنها الأيمن؟"
    },
    correct: {
      en: "Parent at index `4` and right child at index `20`",
      ar: "الأب عند الفهرس `4` والابن الأيمن عند الفهرس `20`"
    },
    distractors: [
      {
        en: "Parent at index `4` and right child at index `19` because right children always take odd offsets",
        ar: "الأب عند الفهرس `4` والابن الأيمن عند الفهرس `19` لأن الابن الأيمن يأخذ الفهرس الفردي دائما"
      },
      {
        en: "Parent at index `5` and right child at index `18` computed using 1-based offset arithmetic rules",
        ar: "الأب عند الفهرس `5` والابن الأيمن عند الفهرس `18` تطبيقا لحسابات الفهرسة المبدوءة بالواحد"
      },
      {
        en: "Parent at index `3` and right child at index `21` because binary levels skip one reserved separator",
        ar: "الأب عند الفهرس `3` والابن الأيمن عند الفهرس `21` بسبب ترك خانة فاصلة بين المستويات"
      }
    ],
    explanation: {
      en: "`parent(9) = floor((9 - 1) / 2) = 4`, `left(9) = 2*9 + 1 = 19`, and `right(9) = 2*9 + 2 = 20`.",
      ar: "الأب `floor((9 - 1) / 2) = 4`، والابن الأيسر `19`، والابن الأيمن `2*9 + 2 = 20`."
    }
  }
];

export const CORE_ALGO_DS_V2_BUNDLE = buildScopedQuestions(CORE_ALGO_DS_SPECS);
