import { LearningPath } from "../schema/path";

export const PATH_CATEGORIES: Record<string, string> = {
  "pre-programming": "Foundations",
  "programming-fundamentals": "Foundations",
  "object-oriented-programming": "Core Computer Science",
  "discrete-mathematics": "Core Computer Science",
  "data-structures": "Core Computer Science",
  "algorithms": "Core Computer Science",
  "competitive-programming": "Applied Specializations",
  "databases": "Applied Specializations",
  "operating-systems": "Systems & Engineering",
  "computer-networking": "Systems & Engineering",
  "software-engineering": "Systems & Engineering",
  "system-design": "Systems & Engineering",
  "software-testing-qa": "Systems & Engineering",
  "project-management": "Systems & Engineering"
};

export const LEARNING_PATHS: Record<string, LearningPath> = {
  "pre-programming": {
    "id": "pre-programming",
    "title": {
      "en": "Pre-Programming Foundations",
      "ar": "أساسيات ما قبل البرمجة"
    },
    "description": {
      "en": "Understand computer hardware, binary data encoding, how the internet operates, and how source code executes before writing code.",
      "ar": "افهم مكونات الحاسوب، تمثيل البيانات الثنائية، كيف يعمل الإنترنت، وكيف يتحول الكود المصدري إلى تعليمات ينفذها المعالج."
    },
    "targetAudience": {
      "en": "Absolute beginners starting from zero technical background",
      "ar": "المبتدئون تماماً بدون أي خلفية تقنية مسبقة"
    },
    "prerequisites": [],
    "recommendedNextPaths": [
      "programming-fundamentals",
      "discrete-mathematics"
    ],
    "modules": [
      {
        "id": "module-pre-hardware",
        "title": {
          "en": "Computer Hardware & Architecture",
          "ar": "عتاد الحاسوب والمعمارية"
        },
        "description": {
          "en": "CPU instruction pipeline, volatile RAM vs SSD, I/O devices, and Operating Systems.",
          "ar": "دورة عمل المعالج، الذاكرة العشوائية RAM مقابل التخزين، وحدات الإدخال والإخراج، ونظام التشغيل."
        },
        "units": [
          {
            "unitId": "unit-computer-basics-foundations"
          },
          {
            "unitId": "unit-cpu-architecture-cache"
          }
        ]
      },
      {
        "id": "module-pre-data",
        "title": {
          "en": "Binary, Data Representation & Boolean Logic",
          "ar": "النظام الثنائي وتمثيل البيانات والمنطق"
        },
        "description": {
          "en": "Bits, bytes, number systems conversion, ASCII/Unicode encoding, and digital logic gates.",
          "ar": "البتات والبايتات، أنظمة العد، ترميز الحروف ASCII و Unicode، والبوابات المنطقية."
        },
        "units": [
          {
            "unitId": "unit-data-representation-foundations"
          },
          {
            "unitId": "unit-binary-arithmetic-encoding"
          }
        ]
      },
      {
        "id": "module-pre-programming",
        "title": {
          "en": "The Internet & How Code Executes",
          "ar": "الإنترنت وآلية تنفيذ البرامج"
        },
        "description": {
          "en": "Client-Server model, DNS/HTTP basics, compilers vs interpreters, and machine code.",
          "ar": "نموذج العميل والخادم، أساسيات DNS و HTTP، المترجمات والمفسرات، وكود الآلة."
        },
        "units": [
          {
            "unitId": "unit-internet-web-basics"
          },
          {
            "unitId": "unit-programming-concepts-foundations"
          }
        ]
      }
    ]
  },
  "programming-fundamentals": {
    "id": "programming-fundamentals",
    "title": {
      "en": "Programming Fundamentals",
      "ar": "أساسيات البرمجة"
    },
    "description": {
      "en": "Build fluent problem-solving skills with variables, types, conditions, loops, modular functions, recursion, arrays, and memory layout.",
      "ar": "أتقن اللبنات الأساسية لكتابة البرمجيات: المتغيرات والأنواع، الشروط، الحلقات، الدوال، العودية، المصفوفات، وإدارة الذاكرة."
    },
    "targetAudience": {
      "en": "Aspiring engineers learning core programming constructs",
      "ar": "الطلاب الطامحون لإتقان أساسيات البرمجة وحل المشكلات"
    },
    "prerequisites": [
      {
        "enforcement": "recommended",
        "logicalOperator": "all",
        "conditions": [
          {
            "type": "path",
            "targetId": "pre-programming"
          }
        ]
      }
    ],
    "recommendedNextPaths": [
      "object-oriented-programming",
      "data-structures",
      "algorithms",
      "databases"
    ],
    "modules": [
      {
        "id": "module-pf-core-syntax",
        "title": {
          "en": "Variables, Types & Decision Logic",
          "ar": "المتغيرات والأنواع واتخاذ القرار"
        },
        "description": {
          "en": "Data types, type casting, operators, conditions, and short-circuit logic.",
          "ar": "أنواع البيانات، التحويل، العوامل، العبارات الشرطية، والتقييم المختصر."
        },
        "units": [
          {
            "unitId": "unit-variables-foundations"
          },
          {
            "unitId": "unit-conditions-foundations"
          }
        ]
      },
      {
        "id": "module-pf-iteration",
        "title": {
          "en": "Repetition, Functions & Scope",
          "ar": "التكرار والدوال والنطاق"
        },
        "description": {
          "en": "Loops, iteration invariants, modular functions, parameters, and stack frames.",
          "ar": "حلقات التكرار، ثوابت الحلقات، الدوال المعيارية، المعلمات، وإطارات المكدس."
        },
        "units": [
          {
            "unitId": "unit-loops-foundations"
          },
          {
            "unitId": "unit-functions-foundations"
          }
        ]
      },
      {
        "id": "module-pf-memory-data",
        "title": {
          "en": "Memory, Recursion & Contiguous Arrays",
          "ar": "الذاكرة والعودية والمصفوفات"
        },
        "description": {
          "en": "Stack vs Heap allocation, base-case recursion, and shared Array/String foundations.",
          "ar": "المكدس مقابل الكومة، أساسيات العودية، والمصفوفات المشتركة."
        },
        "units": [
          {
            "unitId": "unit-memory-foundations"
          },
          {
            "unitId": "unit-recursion-foundations"
          },
          {
            "unitId": "unit-arrays-foundations"
          }
        ]
      }
    ]
  },
  "object-oriented-programming": {
    "id": "object-oriented-programming",
    "title": {
      "en": "Object-Oriented Programming & Design",
      "ar": "البرمجة كائنية التوجه والتصميم"
    },
    "description": {
      "en": "Design scalable software systems with encapsulation, inheritance, dynamic polymorphism, interfaces, and SOLID architecture.",
      "ar": "صمّم أنظمة برمجية نظيفة وقابلة للتوسع عبر التغليف، الوراثة، تعدد الأشكال، الواجهات، ومبادئ SOLID."
    },
    "targetAudience": {
      "en": "Learners advancing from procedural functions to modular OOP architecture",
      "ar": "المبرمجون المنتقلون من البرمجة الإجرائية إلى بناء الأنظمة الكائنية"
    },
    "prerequisites": [
      {
        "enforcement": "hard_lock",
        "logicalOperator": "all",
        "conditions": [
          {
            "type": "path",
            "targetId": "programming-fundamentals"
          }
        ]
      }
    ],
    "recommendedNextPaths": [
      "data-structures",
      "software-engineering"
    ],
    "modules": [
      {
        "id": "module-oop-basics",
        "title": {
          "en": "Classes, Objects & Encapsulation",
          "ar": "الفئات والكائنات والتغليف"
        },
        "description": {
          "en": "Blueprints, constructors, access modifiers, and invariant protection.",
          "ar": "القوالب، دوال البناء، محددات الوصول، وحماية حالة الكائن."
        },
        "units": [
          {
            "unitId": "unit-oop-classes-encapsulation"
          }
        ]
      },
      {
        "id": "module-oop-polymorphism",
        "title": {
          "en": "Inheritance, Abstraction & Dynamic Dispatch",
          "ar": "الوراثة والتجريد وتعدد الأشكال"
        },
        "description": {
          "en": "Is-a hierarchies, abstract classes, interfaces, method overriding, vtables, generics, and exceptions.",
          "ar": "شجرة الوراثة، الفئات المجردة، الواجهات، إعادة تعريف الدوال، ربط وقت التشغيل، والأنواع العامة."
        },
        "units": [
          {
            "unitId": "unit-oop-inheritance-polymorphism"
          },
          {
            "unitId": "unit-oop-abstraction-interfaces"
          }
        ]
      },
      {
        "id": "module-oop-architecture",
        "title": {
          "en": "SOLID Principles & Design Patterns",
          "ar": "مبادئ SOLID وأنماط التصميم"
        },
        "description": {
          "en": "Shared architectural craft across OOP and Software Engineering.",
          "ar": "مبادئ الهندسة النظيفة المشتركة بين OOP وهندسة البرمجيات."
        },
        "units": [
          {
            "unitId": "unit-se-design-principles"
          }
        ]
      }
    ]
  },
  "discrete-mathematics": {
    "id": "discrete-mathematics",
    "title": {
      "en": "Discrete Mathematics for CS",
      "ar": "الرياضيات المتقطعة لعلوم الحاسوب"
    },
    "description": {
      "en": "Master formal logic, proofs, sets, functions, combinatorics, recurrences, and mathematical graph foundations powering algorithms.",
      "ar": "أتقن المنطق الرياضي، البراهين، المجموعات، التباديل والتوافيق، العلاقات التكرارية، ونظرية الرسوم البيانية الأساسية للخوارزميات."
    },
    "targetAudience": {
      "en": "CS students strengthening mathematical reasoning behind code",
      "ar": "طلاب علوم الحاسوب الساعون لبناء الأساس الرياضي المتين"
    },
    "prerequisites": [
      {
        "enforcement": "recommended",
        "logicalOperator": "all",
        "conditions": [
          {
            "type": "path",
            "targetId": "pre-programming"
          }
        ]
      }
    ],
    "recommendedNextPaths": [
      "algorithms",
      "competitive-programming",
      "databases"
    ],
    "modules": [
      {
        "id": "module-dm-logic",
        "title": {
          "en": "Propositional Logic, Predicates & Boolean Algebra",
          "ar": "المنطق القضوي والمحمولات والجبر البوليني"
        },
        "description": {
          "en": "Truth tables, De Morgan's laws, quantifiers ∀/∃, and rules of inference.",
          "ar": "جداول الصدق، قوانين دي مورغان، المكممات، وقواعد الاستدلال."
        },
        "units": [
          {
            "unitId": "unit-dm-propositional-logic"
          }
        ]
      },
      {
        "id": "module-dm-sets-proofs",
        "title": {
          "en": "Sets, Relations, Functions & Mathematical Proofs",
          "ar": "المجموعات والعلاقات والدوال والبراهين الرياضية"
        },
        "description": {
          "en": "Power sets, equivalence/partial orders, bijections, contradiction, and induction.",
          "ar": "مجموعات القوى، علاقات التكافؤ والترتيب، التقابل، التناقض، والاستقراء الرياضي."
        },
        "units": [
          {
            "unitId": "unit-dm-sets-relations-proofs"
          }
        ]
      },
      {
        "id": "module-dm-counting-graphs",
        "title": {
          "en": "Counting, Recurrences & Discrete Graph Theory",
          "ar": "العدّ والتوافيق والعلاقات التكرارية والرسوم"
        },
        "description": {
          "en": "Permutations, combinations, Pigeonhole principle, Master Theorem intuition, and graphs.",
          "ar": "التباديل والتوافيق، مبدأ برج الحمام، تحليل العلاقات التكرارية، وأساسيات الرسوم."
        },
        "units": [
          {
            "unitId": "unit-dm-counting-recurrences"
          },
          {
            "unitId": "unit-graphs-foundations"
          }
        ]
      }
    ]
  },
  "data-structures": {
    "id": "data-structures",
    "title": {
      "en": "Data Structures",
      "ar": "هياكل البيانات"
    },
    "description": {
      "en": "Organize, index, and retrieve data efficiently using arrays, linked lists, stacks, queues, hash tables, balanced trees, heaps, and graphs.",
      "ar": "نظّم البيانات وخزنها بكفاءة فائقة باستخدام المصفوفات، القوائم المترابطة، المكادس والطوابير، جداول التجزئة، الأشجار، والرسوم البيانية."
    },
    "targetAudience": {
      "en": "Developers building algorithmic engineering speed and interviews",
      "ar": "المطورون الساعون لإتقان هياكل البيانات والمقابلات التقنية"
    },
    "prerequisites": [
      {
        "enforcement": "hard_lock",
        "logicalOperator": "all",
        "conditions": [
          {
            "type": "path",
            "targetId": "programming-fundamentals"
          }
        ]
      }
    ],
    "recommendedNextPaths": [
      "algorithms",
      "databases",
      "competitive-programming"
    ],
    "modules": [
      {
        "id": "module-ds-linear",
        "title": {
          "en": "Linear Data Structures",
          "ar": "هياكل البيانات الخطية"
        },
        "description": {
          "en": "Shared Array foundations alongside singly and doubly Linked Lists.",
          "ar": "المصفوفات المتجاورة المشتركة والقوائم المترابطة بمؤشراتها."
        },
        "units": [
          {
            "unitId": "unit-arrays-foundations"
          },
          {
            "unitId": "unit-linked-lists-foundations"
          }
        ]
      },
      {
        "id": "module-ds-constrained",
        "title": {
          "en": "Stacks, Queues & Hash Tables",
          "ar": "المكادس والطوابير وجداول التجزئة"
        },
        "description": {
          "en": "LIFO stacks, FIFO/circular queues, and O(1) amortized associative hash lookups.",
          "ar": "المكدس LIFO، الطوابير الدائرية FIFO، وجداول التجزئة Hash Tables."
        },
        "units": [
          {
            "unitId": "unit-stacks-queues-foundations"
          },
          {
            "unitId": "unit-hash-tables-foundations"
          }
        ]
      },
      {
        "id": "module-ds-hierarchical",
        "title": {
          "en": "Trees, Heaps, Tries & Graphs",
          "ar": "الأشجار والكومات والتراي والرسوم البيانية"
        },
        "description": {
          "en": "BST invariants, AVL rotations, heaps, prefix tries, and shared graph models.",
          "ar": "شجرة البحث الثنائية، الكومات Heaps، التراي Tries، وتمثيل الرسوم البيانية."
        },
        "units": [
          {
            "unitId": "unit-trees-foundations"
          },
          {
            "unitId": "unit-heaps-priority-queues"
          },
          {
            "unitId": "unit-graphs-foundations"
          }
        ]
      }
    ]
  },
  "algorithms": {
    "id": "algorithms",
    "title": {
      "en": "Algorithms",
      "ar": "الخوارزميات"
    },
    "description": {
      "en": "Analyze complexity with Big-O and master Searching, Sorting, Recursion, Greedy algorithms, Dynamic Programming, and Graph traversals/shortest paths.",
      "ar": "حلّل تعقيد الخوارزميات وأتقن البحث والفرز والعودية والخوارزميات الجشعة والبرمجة الديناميكية وخوارزميات الرسوم البيانية."
    },
    "targetAudience": {
      "en": "Engineers preparing for technical interviews and high-efficiency computation",
      "ar": "المهندسون المستعدون للمقابلات التقنية وتحسين أداء الأنظمة"
    },
    "prerequisites": [
      {
        "enforcement": "hard_lock",
        "logicalOperator": "all",
        "conditions": [
          {
            "type": "path",
            "targetId": "programming-fundamentals"
          }
        ]
      }
    ],
    "recommendedNextPaths": [
      "competitive-programming",
      "operating-systems",
      "software-engineering"
    ],
    "modules": [
      {
        "id": "module-algo-complexity",
        "title": {
          "en": "Asymptotic Complexity & Analysis",
          "ar": "التحليل المقارب وتعقيد الوقت والمساحة"
        },
        "description": {
          "en": "Shared Big-O time/space complexity fundamentals.",
          "ar": "تحليل O الكبير ومفاضلات الوقت والذاكرة."
        },
        "units": [
          {
            "unitId": "unit-complexity-foundations"
          }
        ]
      },
      {
        "id": "module-algo-search-sort",
        "title": {
          "en": "Searching & Sorting Algorithms",
          "ar": "خوارزميات البحث والفرز"
        },
        "description": {
          "en": "Linear scan, shared Binary Search foundations, and comparison/linear sorts.",
          "ar": "البحث الخطي، البحث الثنائي الأساسي، وخوارزميات الفرز السريعة."
        },
        "units": [
          {
            "unitId": "unit-linear-search-foundations"
          },
          {
            "unitId": "unit-binary-search-foundations"
          },
          {
            "unitId": "unit-sorting-foundations"
          }
        ]
      },
      {
        "id": "module-algo-paradigms",
        "title": {
          "en": "Recursion, Greedy & Dynamic Programming",
          "ar": "العودية والخوارزميات الجشعة والبرمجة الديناميكية"
        },
        "description": {
          "en": "Shared recursion/backtracking, optimal greedy choices, and DP memoization/tabulation.",
          "ar": "العودية والتراجع، الاختيار الجشع، والبرمجة الديناميكية."
        },
        "units": [
          {
            "unitId": "unit-recursion-foundations"
          },
          {
            "unitId": "unit-greedy-foundations"
          },
          {
            "unitId": "unit-dp-foundations"
          }
        ]
      },
      {
        "id": "module-algo-graphs",
        "title": {
          "en": "Graph Traversals & Shortest Paths",
          "ar": "عبور الرسوم البيانية وأقصر المسارات"
        },
        "description": {
          "en": "Shared graph foundations plus BFS, DFS, Dijkstra, Bellman-Ford, and MSTs.",
          "ar": "أساسيات الرسوم المشتركة مع BFS و DFS وخوارزميات أقصر مسار."
        },
        "units": [
          {
            "unitId": "unit-graphs-foundations"
          },
          {
            "unitId": "unit-graph-traversal-bfs-dfs"
          }
        ]
      }
    ]
  },
  "competitive-programming": {
    "id": "competitive-programming",
    "title": {
      "en": "Competitive Programming",
      "ar": "البرمجة التنافسية"
    },
    "description": {
      "en": "High-speed contest problem solving (Codeforces/AtCoder/ICPC) extending foundational units with Two Pointers, Prefix Sums, Binary Search on Answer, Number Theory, Segment Trees & DSU.",
      "ar": "احتراف مسابقات البرمجة بامتداد طبيعي للأساسيات عبر المؤشرين ومجاميع السوابق والبحث على الإجابة ونظرية الأعداد وأشجار المقاطع و DSU."
    },
    "targetAudience": {
      "en": "Contest competitors and advanced algorithmic problem solvers",
      "ar": "المتسابقون في ICPC و Codeforces ومحبو حل المسائل المتقدمة"
    },
    "prerequisites": [
      {
        "enforcement": "hard_lock",
        "logicalOperator": "all",
        "conditions": [
          {
            "type": "path",
            "targetId": "algorithms"
          }
        ]
      }
    ],
    "recommendedNextPaths": [
      "software-engineering"
    ],
    "modules": [
      {
        "id": "module-cp-foundations",
        "title": {
          "en": "Contest Strategy, Complexity & Counting",
          "ar": "استراتيجية المسابقات والتعقيد والعدّ"
        },
        "description": {
          "en": "Reuses shared Complexity & Counting foundations plus CP contest operations rules.",
          "ar": "يبني على وحدات التعقيد والعدّ المشتركة مع قواعد زمن المسابقات."
        },
        "units": [
          {
            "unitId": "unit-complexity-foundations"
          },
          {
            "unitId": "unit-cp-introduction"
          },
          {
            "unitId": "unit-dm-counting-recurrences"
          }
        ]
      },
      {
        "id": "module-cp-pointers-ranges",
        "title": {
          "en": "Two Pointers, Range Patterns & Monotonic Search",
          "ar": "المؤشرين وأنماط المصفوفات والبحث على الإجابة"
        },
        "description": {
          "en": "Reuses Binary Search foundations alongside Two Pointers, Prefix/Diff arrays, and Search on Answer.",
          "ar": "يوحد أساسيات البحث الثنائي المشتركة ثم يتوسع إلى البحث على الإجابة والمؤشرين."
        },
        "units": [
          {
            "unitId": "unit-two-pointers-foundations"
          },
          {
            "unitId": "unit-array-cp-patterns"
          },
          {
            "unitId": "unit-binary-search-foundations"
          },
          {
            "unitId": "unit-binary-search-on-answer"
          }
        ]
      },
      {
        "id": "module-cp-advanced",
        "title": {
          "en": "Number Theory, Segment Trees, DSU & Strings",
          "ar": "نظرية الأعداد وأشجار المقاطع و DSU والنصوص"
        },
        "description": {
          "en": "Modular inverses, Sieve primes, Fenwick/Segment trees, DSU, LCA, and KMP/Tries.",
          "ar": "المعكوس الضربي وغربال الأعداد الأولية وأشجار Fenwick و Segment و DSU و KMP."
        },
        "units": [
          {
            "unitId": "unit-cp-number-theory"
          },
          {
            "unitId": "unit-cp-range-queries-graphs"
          }
        ]
      }
    ]
  },
  "databases": {
    "id": "databases",
    "title": {
      "en": "Databases & SQL Engineering",
      "ar": "قواعد البيانات وهندسة SQL"
    },
    "description": {
      "en": "Relational data modeling, declarative SQL querying, joins, 1NF-BCNF normalization, B-Tree indexing, and ACID transaction isolation.",
      "ar": "النمذجة العلائقية، احتراف استعلامات SQL وعمليات الربط، تسوية البيانات، الفهارس B-Tree، ومعاملات ACID."
    },
    "targetAudience": {
      "en": "Backend engineers and data systems architects",
      "ar": "مهندسو الواجهات الخلفية ومطورو أنظمة البيانات"
    },
    "prerequisites": [
      {
        "enforcement": "recommended",
        "logicalOperator": "all",
        "conditions": [
          {
            "type": "path",
            "targetId": "programming-fundamentals"
          }
        ]
      }
    ],
    "recommendedNextPaths": [
      "software-engineering"
    ],
    "modules": [
      {
        "id": "module-db-relational",
        "title": {
          "en": "Relational Modeling & ER Design",
          "ar": "النمذجة العلائقية وتصميم الجداول"
        },
        "description": {
          "en": "Tables, primary/foreign keys, M:N junction schemas, and integrity.",
          "ar": "الجداول والمفاتيح الأساسية والأجنبية ونمذجة العلاقات."
        },
        "units": [
          {
            "unitId": "unit-db-relational-foundations"
          }
        ]
      },
      {
        "id": "module-db-sql-queries",
        "title": {
          "en": "Declarative SQL & Joins Mastery",
          "ar": "احتراف استعلامات SQL والربط"
        },
        "description": {
          "en": "SELECT/WHERE/GROUP BY/HAVING filters, JOIN variants, and interactive query lab.",
          "ar": "أوامر الاختيار والتصفية والتجميع وأنواع الربط JOIN مع مختبر SQL."
        },
        "units": [
          {
            "unitId": "unit-sql-fundamentals"
          },
          {
            "unitId": "unit-sql-joins-aggregations"
          }
        ]
      },
      {
        "id": "module-db-architecture",
        "title": {
          "en": "Normalization, B-Tree Indexes & ACID",
          "ar": "التسوية والفهارس ومعاملات ACID"
        },
        "description": {
          "en": "1NF-BCNF schema design, SARGable indexing, MVCC, and isolation levels.",
          "ar": "التسوية 1NF-BCNF وفهارس B-Tree وضمانات ACID."
        },
        "units": [
          {
            "unitId": "unit-db-normalization-foundations"
          },
          {
            "unitId": "unit-db-indexing-foundations"
          },
          {
            "unitId": "unit-db-acid-transactions"
          }
        ]
      }
    ]
  },
  "operating-systems": {
    "id": "operating-systems",
    "title": {
      "en": "Operating Systems Internals",
      "ar": "أنظمة التشغيل وبنيتها الداخلية"
    },
    "description": {
      "en": "Master kernel architecture, processes & threads, CPU scheduling algorithms, synchronization, deadlocks, memory & virtual memory, file systems, I/O, and security.",
      "ar": "أتقن معمارية النواة والعمليات والخيوط وخوارزميات جدولة المعالج والتزامن وحالات الاختناق وإدارة الذاكرة والذاكرة الافتراضية وأنظمة الملفات والإدخال والإخراج والأمان."
    },
    "targetAudience": {
      "en": "CS undergraduates and systems/backend engineers building kernel-level intuition",
      "ar": "طلاب علوم الحاسوب ومهندسو الأنظمة الساعون لفهم أعماق أنظمة التشغيل"
    },
    "prerequisites": [
      {
        "enforcement": "hard_lock",
        "logicalOperator": "all",
        "conditions": [
          {
            "type": "path",
            "targetId": "programming-fundamentals"
          }
        ]
      }
    ],
    "recommendedNextPaths": [
      "computer-networking",
      "software-engineering"
    ],
    "modules": [
      {
        "id": "module-os-kernel-processes",
        "title": {
          "en": "OS Architecture, Processes & Threads",
          "ar": "معمارية نظام التشغيل والعمليات والخيوط"
        },
        "description": {
          "en": "User vs kernel mode, system calls, kernel designs, process control blocks, context switching, and multithreading.",
          "ar": "وضع المستخدم مقابل النواة، نداءات النظام، تصميمات النواة، جدول العملية PCB، وتبديل السياق والخيوط."
        },
        "units": [
          { "unitId": "unit-os-intro-architecture" },
          { "unitId": "unit-os-processes-threads" }
        ]
      },
      {
        "id": "module-os-scheduling-concurrency",
        "title": {
          "en": "CPU Scheduling, Synchronization & Deadlocks",
          "ar": "جدولة المعالج والتزامن وحالات الاختناق"
        },
        "description": {
          "en": "FCFS, SJF/SRTF, Priority, Round Robin, MLFQ scheduling, mutexes, semaphores, Coffman conditions, and Banker's algorithm.",
          "ar": "خوارزميات الجدولة الثمانية، الأقفال والسيمافور، شروط الاختناق الأربعة، وخوارزمية المصرفي."
        },
        "units": [
          { "unitId": "unit-os-cpu-scheduling" },
          { "unitId": "unit-os-synchronization" },
          { "unitId": "unit-os-deadlocks" }
        ]
      },
      {
        "id": "module-os-memory-storage",
        "title": {
          "en": "Memory Management, Paging & File Systems",
          "ar": "إدارة الذاكرة والصفحات وأنظمة الملفات"
        },
        "description": {
          "en": "Contiguous allocation, fragmentation, segmentation, multi-level paging, TLB, page replacement, inodes, and journaling.",
          "ar": "تخصيص الذاكرة والتجزؤ والتقسيم، الصفحات متعددة المستويات، TLB، استبدال الصفحات، وبنية الملفات."
        },
        "units": [
          { "unitId": "unit-os-memory-management" },
          { "unitId": "unit-os-virtual-memory" },
          { "unitId": "unit-os-file-systems" }
        ]
      },
      {
        "id": "module-os-io-security",
        "title": {
          "en": "I/O Subsystems, Protection & Security",
          "ar": "أنظمة الإدخال والإخراج والحماية والأمان"
        },
        "description": {
          "en": "Interrupts, DMA controllers, disk scheduling, least privilege, ACLs, capability lists, and OS hardening.",
          "ar": "المقاطعات والوصول المباشر للذاكرة DMA وجدولة الأقراص وقوائم الصلاحيات وتأمين النظام."
        },
        "units": [
          { "unitId": "unit-os-io-management" },
          { "unitId": "unit-os-protection-security" }
        ]
      }
    ]
  },
  "computer-networking": {
    "id": "computer-networking",
    "title": {
      "en": "Computer Networking & Web Protocols",
      "ar": "شبكات الحاسوب وبروتوكولات الويب"
    },
    "description": {
      "en": "Understand layered OSI/TCP-IP networking from Ethernet frames and CIDR subnetting to TCP congestion control, DNS, HTTP/TLS, sockets, and security.",
      "ar": "افهم الشبكات من الإطارات الفيزيائية وتقسيم IP/CIDR إلى تحكم الازدحام في TCP وبروتوكولات DNS وHTTP وTLS والمقابس والأمن الشبكي."
    },
    "targetAudience": {
      "en": "Backend, cloud, and security engineers working across distributed networks",
      "ar": "مهندسو الواجهات الخلفية والسحابة وأمن الشبكات"
    },
    "prerequisites": [
      {
        "enforcement": "recommended",
        "logicalOperator": "all",
        "conditions": [
          {
            "type": "path",
            "targetId": "pre-programming"
          }
        ]
      }
    ],
    "recommendedNextPaths": [
      "software-engineering"
    ],
    "modules": [
      {
        "id": "module-net-models-link",
        "title": {
          "en": "Protocol Stack & Data Link Switching",
          "ar": "طبقات البروتوكول وربط البيانات"
        },
        "description": {
          "en": "OSI & TCP/IP encapsulation, Ethernet framing, MAC tables, ARP resolution, switches, and VLANs.",
          "ar": "تغليف الحزم في OSI وTCP/IP وإطارات Ethernet وعناوين MAC وبروتوكول ARP."
        },
        "units": [
          { "unitId": "unit-networking-protocols" },
          { "unitId": "unit-net-datalink-switching" }
        ]
      },
      {
        "id": "module-net-routing-transport",
        "title": {
          "en": "IP Routing & Transport Reliability",
          "ar": "التوجيه عبر IP وموثوقية طبقة النقل"
        },
        "description": {
          "en": "CIDR subnetting, NAT, OSPF/BGP routing, UDP multiplexing, and TCP handshakes & congestion control.",
          "ar": "تقسيم الشبكات CIDR والترجمة NAT والتوجيه وطرق TCP وUDP."
        },
        "units": [
          { "unitId": "unit-net-ip-routing" },
          { "unitId": "unit-net-transport-tcp-udp" }
        ]
      },
      {
        "id": "module-net-app-security",
        "title": {
          "en": "Application Protocols, Sockets & Security",
          "ar": "بروتوكولات التطبيقات والمقابس والأمان"
        },
        "description": {
          "en": "DNS resolution, HTTP/1.1/2/3, TLS/HTTPS handshakes, socket APIs, firewalls, VPNs, and attack mitigation.",
          "ar": "تحليل DNS وبروتوكولات HTTP وTLS وواجهات المقابس وجدران الحماية."
        },
        "units": [
          { "unitId": "unit-networking-http-dns" },
          { "unitId": "unit-net-security-sockets" }
        ]
      }
    ]
  },
  "software-engineering": {
    "id": "software-engineering",
    "title": {
      "en": "Software Engineering & Clean Architecture",
      "ar": "هندسة البرمجيات والمعمارية النظيفة"
    },
    "description": {
      "en": "Learn disciplined software engineering: SDLC, requirements & IEEE SRS, UML modeling, Clean/Hexagonal architecture, SOLID, Git workflows, CI/CD, and software evolution.",
      "ar": "تعلّم هندسة البرمجيات الاحترافية: دورة الحياة والمتطلبات ووثيقة SRS، والنمذجة بـ UML، والمعمارية النظيفة، ومبادئ SOLID، وإدارة Git وCI/CD والصيانة."
    },
    "targetAudience": {
      "en": "Full-stack engineers, tech leads, and architects building maintainable production systems",
      "ar": "مهندسو البرمجيات وقادة الفرق التقنية لبناء تطبيقات نظيفة وقابلة للصيانة"
    },
    "prerequisites": [
      {
        "enforcement": "hard_lock",
        "logicalOperator": "all",
        "conditions": [
          {
            "type": "path",
            "targetId": "programming-fundamentals"
          }
        ]
      }
    ],
    "recommendedNextPaths": [
      "system-design",
      "software-testing-qa",
      "project-management"
    ],
    "modules": [
      {
        "id": "module-se-lifecycle-requirements",
        "title": {
          "en": "SE Foundations, SDLC & Requirements Engineering",
          "ar": "أسس هندسة البرمجيات ودورة الحياة والمتطلبات"
        },
        "description": {
          "en": "Software engineering craft, Waterfall/V-Model/Iterative lifecycles, requirements elicitation, system analysis, and IEEE SRS specification.",
          "ar": "مبادئ الهندسة البرمجية ونماذج SDLC وهندسة وتحليل المتطلبات ووثيقة SRS."
        },
        "units": [
          { "unitId": "unit-se-fundamentals" },
          { "unitId": "unit-se-sdlc" },
          { "unitId": "unit-se-requirements" },
          { "unitId": "unit-se-system-analysis" },
          { "unitId": "unit-se-srs" }
        ]
      },
      {
        "id": "module-se-architecture-design",
        "title": {
          "en": "UML Modeling, Clean Architecture & SOLID",
          "ar": "النمذجة بـ UML والمعمارية النظيفة ومبادئ SOLID"
        },
        "description": {
          "en": "UML Class/Sequence/State diagrams, Clean/Hexagonal architectural patterns, and shared SOLID & Design Patterns.",
          "ar": "مخططات UML وأنماط المعمارية النظيفة والسداسية ومبادئ SOLID المشتركة وأنماط التصميم."
        },
        "units": [
          { "unitId": "unit-se-uml-modeling" },
          { "unitId": "unit-se-architecture" },
          { "unitId": "unit-se-design-principles" }
        ]
      },
      {
        "id": "module-se-delivery-evolution",
        "title": {
          "en": "Version Control, CI/CD & Software Evolution",
          "ar": "التحكم بالإصدارات وCI/CD والصيانة والتطور"
        },
        "description": {
          "en": "Git DAG & team branching workflows, automated CI/CD pipelines, deployment safety, refactoring, and production observability.",
          "ar": "نظام Git والتفريع والدمج وخطوط CI/CD والنشر الآمن وصيانة البرمجيات."
        },
        "units": [
          { "unitId": "unit-se-version-control" },
          { "unitId": "unit-se-cicd-deployment" },
          { "unitId": "unit-se-maintenance-evolution" }
        ]
      }
    ]
  },
  "system-design": {
    "id": "system-design",
    "title": {
      "en": "System Design & Distributed Architecture",
      "ar": "تصميم الأنظمة والمعمارية الموزعة"
    },
    "description": {
      "en": "Dedicated deep dive into high-throughput architecture: horizontal stateless scaling, L4/L7 load balancing, CDN/cache stampede protection, consistent hashing, database sharding, CAP/PACELC, Raft consensus, and event outbox reliability.",
      "ar": "مسار مستقل ومتكامل لتصميم الأنظمة الكبرى: التوسع الأفقي عديم الحالة، موازنات L4/L7، الكاش وحمايته من الانهيار، التجزئة المتسقة، تقسيم قواعد البيانات، نظريات CAP/PACELC، إجماع Raft، وطوابير الأحداث."
    },
    "targetAudience": {
      "en": "Backend, platform, and senior engineers designing high-scale distributed systems",
      "ar": "مهندسو الخوادم والنظم الموزعة وبناء المنصات عالية التوسع"
    },
    "prerequisites": [
      {
        "enforcement": "hard_lock",
        "logicalOperator": "all",
        "conditions": [
          {
            "type": "path",
            "targetId": "programming-fundamentals"
          }
        ]
      }
    ],
    "recommendedNextPaths": [
      "project-management"
    ],
    "modules": [
      {
        "id": "module-sd-core-scalability",
        "title": {
          "en": "Scalability Foundations, Load Balancing & Caching",
          "ar": "أسس التوسع وموازنات الحمل وطبقات الكاش"
        },
        "description": {
          "en": "Stateless horizontal scaling, L4/L7 proxies, CDN invalidation, stampede defense, DB sharding, CAP theorem, and classic design case studies.",
          "ar": "التوسع الأفقي وموازنات L4/L7 وCDN وحماية الكاش وتقسيم القواعد ونظرية CAP ودراسات تصميم أنظمة."
        },
        "units": [
          { "unitId": "unit-system-design" }
        ]
      },
      {
        "id": "module-sd-distributed-systems",
        "title": {
          "en": "Distributed Consensus, Quorums & Async Reliability",
          "ar": "الإجماع الموزع والنصاب والموثوقية غير المتزامنة"
        },
        "description": {
          "en": "Consistent vnode rings, PACELC tradeoffs, Raft split-brain prevention, quorum math R+W>N, Transactional Outbox, backpressure & SLO observability.",
          "ar": "حلقات العقد الافتراضية، موازنة PACELC، إجماع Raft، نصاب القراءة والكتابة، نمط Outbox، والمراقبة الإنتاجية."
        },
        "units": [
          { "unitId": "unit-system-design-distributed" }
        ]
      }
    ]
  },
  "software-testing-qa": {
    "id": "software-testing-qa",
    "title": {
      "en": "Software Testing & Quality Assurance (QA)",
      "ar": "اختبار البرمجيات وضمان الجودة QA"
    },
    "description": {
      "en": "Dedicated mastery track for automated testing and quality engineering: Testing Pyramid, Black-Box BVA & White-Box coverage, TDD & Test Doubles, peer reviews, SAST/DAST gates, and SRE Error Budgets.",
      "ar": "مسار مستقل ومتعمق لاختبار البرمجيات وهندسة الجودة: هرم الاختبارات، اختبار الحدود والصندوق الأسود والأبيض، TDD والبدائل الوهمية، مراجعة الكود، وفحوصات الأمان وميزانية الأخطاء."
    },
    "targetAudience": {
      "en": "QA engineers, SDETs, and software developers committed to rock-solid releases",
      "ar": "مهندسو ضمان الجودة والمطورون الباحثون عن إصدارات مستقرة خالية من الأعطال"
    },
    "prerequisites": [
      {
        "enforcement": "recommended",
        "logicalOperator": "all",
        "conditions": [
          {
            "type": "path",
            "targetId": "programming-fundamentals"
          }
        ]
      }
    ],
    "recommendedNextPaths": [
      "software-engineering",
      "project-management"
    ],
    "modules": [
      {
        "id": "module-qa-testing-strategies",
        "title": {
          "en": "Testing Pyramid, Black/White-Box & TDD Craft",
          "ar": "هرم الاختبارات، الصندوق الأسود والأبيض، ومنهجية TDD"
        },
        "description": {
          "en": "Unit/Integration/E2E balance, Equivalence & Boundary Value Analysis, branch coverage, Red-Green-Refactor TDD, and safe Test Doubles.",
          "ar": "توازن اختبارات الوحدة والتكامل والواجهة، تحليل الحدود وتكافؤ المدخلات، وتقنيات TDD وبدائل الاختبار."
        },
        "units": [
          { "unitId": "unit-se-testing-methodologies" }
        ]
      },
      {
        "id": "module-qa-governance-metrics",
        "title": {
          "en": "Quality Assurance, Code Reviews & SRE Error Budgets",
          "ar": "ضمان الجودة الوقائي ومراجعة الشيفرة ومؤشرات الإنتاج"
        },
        "description": {
          "en": "Proactive QA vs QC, focused PR reviews, SAST/DAST static and dynamic scanning, Defect Escape Rate, MTTD/MTTR, and release readiness.",
          "ar": "الفرق بين QA وQC، مراجعة طلبات الدمج، الفحص الساكن والحي للأمان، ونسبة تسرب الأخطاء ومؤشرات التعافي."
        },
        "units": [
          { "unitId": "unit-se-quality-assurance" }
        ]
      }
    ]
  },
  "project-management": {
    "id": "project-management",
    "title": {
      "en": "Software Project Management & Delivery",
      "ar": "إدارة المشاريع البرمجية وتسليم المنتجات"
    },
    "description": {
      "en": "Lead engineering teams cleanly from project charter and WBS scope planning to estimation, Critical Path scheduling, Agile/Kanban flow, and risk governance.",
      "ar": "قُد الفرق الهندسية باحترافية من ميثاق المشروع وتفكيك النطاق WBS إلى التقدير الزمني والمسار الحرج وإدارة المخاطر ومنهجيات Agile وKanban."
    },
    "targetAudience": {
      "en": "Tech leads, engineering managers, Scrum Masters, and product-minded developers",
      "ar": "قادة الفرق ومديرو المشاريع التقنية والمطورون الطامحون لإدارة المنتجات البرمجية"
    },
    "prerequisites": [
      {
        "enforcement": "recommended",
        "logicalOperator": "all",
        "conditions": [
          {
            "type": "path",
            "targetId": "software-engineering"
          }
        ]
      }
    ],
    "recommendedNextPaths": [],
    "modules": [
      {
        "id": "module-pm-initiation-planning",
        "title": {
          "en": "Project Charter, Scope & Effort Estimation",
          "ar": "ميثاق المشروع وتحديد النطاق وتقدير الجهد"
        },
        "description": {
          "en": "Iron Triangle tradeoffs, project charter, Work Breakdown Structure (WBS), Story Points, PERT, and Critical Path scheduling.",
          "ar": "مثلث القيود، ميثاق المشروع، هيكل تفكيك العمل WBS، نقاط القصة، وتقنيات PERT والمسار الحرج."
        },
        "units": [
          { "unitId": "unit-pm-initiation-scope" },
          { "unitId": "unit-pm-estimation-scheduling" }
        ]
      },
      {
        "id": "module-pm-agile-lean",
        "title": {
          "en": "Agile Delivery, Scrum & Kanban Flow",
          "ar": "التسليم الرشيق Scrum وتدفق Kanban"
        },
        "description": {
          "en": "Shared Scrum ceremonies alongside Kanban WIP limits, Little's Law, cycle time, and release predictability.",
          "ar": "إطار Scrum المشترك إلى جانب حدود العمل الجاري WIP وقانون ليتل وزمن الدورة وموثوقية التسليم."
        },
        "units": [
          { "unitId": "unit-se-agile-scrum" },
          { "unitId": "unit-pm-kanban-metrics" }
        ]
      },
      {
        "id": "module-pm-governance-risk",
        "title": {
          "en": "Risk Management, Stakeholders & Lifecycle",
          "ar": "إدارة المخاطر وأصحاب المصلحة ودورة الحياة"
        },
        "description": {
          "en": "Risk registers, scope-creep prevention, blameless postmortems, stakeholder mapping, and shared SDLC governance.",
          "ar": "سجل المخاطر ومنع زحف النطاق وتحليل الحوادث وإدارة أصحاب المصلحة وحوكمة دورة الحياة."
        },
        "units": [
          { "unitId": "unit-pm-risk-stakeholders" },
          { "unitId": "unit-se-sdlc" }
        ]
      }
    ]
  }
};

export function getLearningPath(id: string): LearningPath | undefined {
  return LEARNING_PATHS[id];
}
