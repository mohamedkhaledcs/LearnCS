import { buildScopedQuestions, ScopedQuestionSpec } from "./helpers";

const specs: ScopedQuestionSpec[] = [
  // =========================================================================
  // DATABASE (37 questions: V2-T4-001 .. V2-T4-037)
  // =========================================================================

  // unit-db-relational-foundations / sess-db-rel-er-diagrams (3)
  {
    id: "V2-T4-001",
    unitId: "unit-db-relational-foundations",
    sessionId: "sess-db-rel-er-diagrams",
    domain: "databases",
    topic: "ER Modeling",
    subtopic: "Cardinality Ratios vs Participation",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In an Entity-Relationship diagram, what does a cardinality ratio of 1:N between Department and Employee specify?",
      ar: "في مخطط الكيانات والعلاقات (ER)، ماذا تحدد نسبة التعددية 1:N بين القسم (Department) والموظف (Employee)؟"
    },
    correct: {
      en: "One department can have many employees, while each employee belongs to at most one department",
      ar: "يمكن أن يضم القسم الواحد عدة موظفين، بينما ينتمي كل موظف إلى قسم واحد على الأكثر"
    },
    distractors: [
      {
        en: "Every department must contain at least one employee before the department record is allowed to exist in storage",
        ar: "يجب أن يحتوي كل قسم على موظف واحد على الأقل قبل السماح بإنشاء سجل القسم في قاعدة البيانات"
      },
      {
        en: "Each employee may belong to multiple departments simultaneously, provided those departments share one manager",
        ar: "يجوز لكل موظف الانتماء إلى عدة أقسام في الوقت نفسه بشرط أن تشترك تلك الأقسام في مدير واحد"
      },
      {
        en: "Departments and employees always share the exact same primary key value in a strict one-to-one pairing",
        ar: "يشترك القسم والموظف دائما في قيمة المفتاح الأساسي نفسها ضمن اقتران صارم واحد لواحد"
      }
    ],
    explanation: {
      en: "A 1:N cardinality ratio bounds the maximum number of relationship instances on each side; minimum participation (optional vs mandatory) is a separate constraint.",
      ar: "تحدد نسبة التعددية 1:N الحد الأقصى لارتباطات كل طرف، أما إلزامية المشاركة أو اختياريتها فتُحدد بقيد المشاركة المنفصل."
    }
  },
  {
    id: "V2-T4-002",
    unitId: "unit-db-relational-foundations",
    sessionId: "sess-db-rel-er-diagrams",
    domain: "databases",
    topic: "ER Modeling",
    subtopic: "Composite Multivalued and Derived Attributes",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In ER modeling, how should an attribute like `Age` (when `DateOfBirth` is already stored) be classified?",
      ar: "في نمذجة ER، كيف يجب تصنيف صفة مثل العمر (`Age`) عندما يكون تاريخ الميلاد (`DateOfBirth`) مخزنا بالفعل؟"
    },
    correct: {
      en: "A derived attribute",
      ar: "صفة مشتقة (Derived Attribute)"
    },
    distractors: [
      {
        en: "A composite attribute made of separate year, month, and day sub-columns",
        ar: "صفة مركبة تتكون من أعمدة فرعية منفصلة للسنة والشهر واليوم"
      },
      {
        en: "A multivalued attribute storing every previous age value of the person",
        ar: "صفة متعددة القيم تخزن جميع الأعمار السابقة للشخص عبر الزمن"
      },
      {
        en: "A weak partial key used to distinguish duplicate birthdates in the table",
        ar: "مفتاح جزئي ضعيف يُستخدم للتمييز بين تواريخ الميلاد المتطابقة في الجدول"
      }
    ],
    explanation: {
      en: "Derived attributes can be computed on the fly from other stored attributes (such as computing Age from DateOfBirth and the current date), avoiding stale redundant data.",
      ar: "الصفة المشتقة تُحسب ديناميكيا من صفات أخرى مخزنة مثل تاريخ الميلاد، مما يمنع تضارب البيانات وتكرارها."
    }
  },
  {
    id: "V2-T4-003",
    unitId: "unit-db-relational-foundations",
    sessionId: "sess-db-rel-er-diagrams",
    domain: "databases",
    topic: "ER Modeling",
    subtopic: "Recursive Relationships and Role Names",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why are role names essential on a recursive (unary) relationship such as `Employee SUPERVISES Employee`?",
      ar: "لماذا تعد أسماء الأدوار (Role Names) ضرورية في العلاقة التكرارية (الأحادية) مثل علاقة إشراف موظف على موظف؟"
    },
    correct: {
      en: "They clarify which participation edge represents the supervisor and which represents the subordinate",
      ar: "لتوضيح أي طرف في العلاقة يمثل المشرف وأيهما يمثل المرؤوس"
    },
    distractors: [
      {
        en: "SQL engines refuse to create foreign keys unless every table connects to at least two distinct entity sets",
        ar: "ترفض محركات SQL إنشاء مفاتيح خارجية ما لم يتصل كل جدول بجدولين مختلفين على الأقل"
      },
      {
        en: "They automatically duplicate the entire Employee table physically onto separate disk partitions",
        ar: "تنسخ جدول الموظفين كاملا تلقائيا إلى أجزاء قرص منفصلة لمنع التعارض"
      },
      {
        en: "Role names convert an M:N hierarchy into a derived attribute that needs no foreign key column",
        ar: "تحول أسماء الأدوار التسلسل الهرمي إلى صفة مشتقة لا تحتاج إلى عمود مفتاح خارجي"
      }
    ],
    explanation: {
      en: "Because the same entity type participates twice in a recursive relationship, role names (e.g., `supervisor` and `subordinate`) disambiguate both sides and guide column naming (like `manager_id`).",
      ar: "بما أن الكيان نفسه يشارك مرتين في العلاقة التكرارية، تحدد أسماء الأدوار وظيفة كل طرف وتمنع الالتباس عند التحويل إلى مفتاح خارجي."
    }
  },

  // unit-db-relational-foundations / sess-db-rel-schema-mapping (2)
  {
    id: "V2-T4-004",
    unitId: "unit-db-relational-foundations",
    sessionId: "sess-db-rel-schema-mapping",
    domain: "databases",
    topic: "ER-to-Relational Mapping",
    subtopic: "1:1 Foreign Key Placement",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "When mapping a binary 1:1 relationship where Entity A has partial participation and Entity B has total participation, where is the foreign key best placed?",
      ar: "عند تحويل علاقة ثنائية 1:1 حيث يشارك الكيان A جزئيا ويشارك الكيان B كليا، أين يفضل وضع المفتاح الخارجي؟"
    },
    correct: {
      en: "In Entity B's table with a NOT NULL and UNIQUE constraint referencing Entity A",
      ar: "في جدول الكيان B مع قيدي NOT NULL و UNIQUE للإشارة إلى الكيان A"
    },
    distractors: [
      {
        en: "In Entity A's table as a nullable non-unique column so Entity B can repeat freely",
        ar: "في جدول الكيان A كعمود يقبل NULL وبدون تفرد للسماح بتكرار الكيان B"
      },
      {
        en: "Always inside a brand-new third junction table containing composite primary keys from both tables",
        ar: "دائما داخل جدول ربط ثالث جديد يضم مفتاحا أساسيا مركبا من الجدولين معا"
      },
      {
        en: "In both tables simultaneously with mutually cascading delete triggers enabled by default",
        ar: "في كلا الجدولين في وقت واحد مع تفعيل الحذف المتتالي المتبادل افتراضيا"
      }
    ],
    explanation: {
      en: "Placing the foreign key on the total-participation side (Entity B) eliminates NULL foreign key entries and enforces the 1:1 uniqueness rule cleanly.",
      ar: "وضع المفتاح الخارجي في جانب المشاركة الكلية (B) يمنع وجود قيم NULL فيه، ويضمن قيد UNIQUE بقاء العلاقة 1:1."
    }
  },
  {
    id: "V2-T4-005",
    unitId: "unit-db-relational-foundations",
    sessionId: "sess-db-rel-schema-mapping",
    domain: "databases",
    topic: "ER-to-Relational Mapping",
    subtopic: "Weak Entity and Multivalued Mapping",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How are a weak entity `OrderItem` (owned by `Orders`) and a multivalued attribute `Customer.Phones` mapped to relational tables?",
      ar: "كيف يتم تحويل الكيان الضعيف `OrderItem` التابع لـ `Orders` والصفة متعددة القيم `Customer.Phones` إلى جداول علائقية؟"
    },
    correct: {
      en: "Each gets its own table whose primary key combines the owner's primary key with the partial key or attribute value",
      ar: "يُنشأ لكل منهما جدول مستقل يجمع مفتاحه الأساسي بين المفتاح الأساسي للمالك والمفتاح الجزئي أو قيمة الصفة"
    },
    distractors: [
      {
        en: "Both are stored inside comma-separated VARCHAR columns inside the parent table to preserve first normal form",
        ar: "يُخزنان داخل أعمدة نصية مفصولة بفواصل في الجدول الأب للحفاظ على الصيغة المعيارية الأولى"
      },
      {
        en: "The weak entity merges into `Orders` as numbered columns (`item1`, `item2`), while `Phones` uses a global sequence only",
        ar: "يدمج الكيان الضعيف داخل `Orders` كأعمدة مرقمة، بينما تعتمد أرقام الهواتف على تسلسل عام بدون مفتاح خارجي"
      },
      {
        en: "Neither needs a foreign key constraint because identifying relationships are enforced automatically by attribute names",
        ar: "لا يحتاج أي منهما إلى قيد مفتاح خارجي لأن العلاقة التعريفية تُفرض تلقائيا عبر تطابق أسماء الأعمدة"
      }
    ],
    explanation: {
      en: "Both weak entities and multivalued attributes require separate tables linked via a foreign key to the owner, forming a composite primary key with the discriminator or attribute value.",
      ar: "يتطلب كل من الكيان الضعيف والصفة متعددة القيم جدولا مستقلا يرتبط بمفتاح خارجي مع المالك ويشكل معه مفتاحا أساسيا مركبا."
    }
  },

  // unit-sql-fundamentals / sess-sql-filter-null (4)
  {
    id: "V2-T4-006",
    unitId: "unit-sql-fundamentals",
    sessionId: "sess-sql-filter-null",
    domain: "databases",
    topic: "SQL Filtering & NULL",
    subtopic: "IS NULL vs Equality Operators",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why does `SELECT * FROM users WHERE deleted_at = NULL;` return zero rows even when many rows have `deleted_at` missing?",
      ar: "لماذا يعيد الاستعلام `SELECT * FROM users WHERE deleted_at = NULL;` صفرا من الصفوف حتى لو كانت قيمة `deleted_at` مفقودة في كثير منها؟"
    },
    correct: {
      en: "Comparing anything to NULL with `=` evaluates to UNKNOWN, which WHERE filters out",
      ar: "مقارنة أي قيمة مع NULL باستخدام `=` تعطي نتيجة UNKNOWN فيستبعدها شرط WHERE"
    },
    distractors: [
      {
        en: "SQL converts `NULL` into an empty string `''`, which never matches timestamp columns",
        ar: "يحوّل SQL قيمة `NULL` إلى نص فارغ `''` لا يطابق أعمدة التواريخ أبدا"
      },
      {
        en: "The `=` operator automatically triggers a syntax warning and aborts table scanning",
        ar: "يطلق المعامل `=` تحذيرا نحويا تلقائيا ويوقف فحص الجدول بالكامل"
      },
      {
        en: "Standard SQL forbids comparing nullable columns inside a WHERE clause without CAST",
        ar: "يمنع معيار SQL مقارنة الأعمدة القابلة للعدم داخل WHERE دون استخدام CAST"
      }
    ],
    explanation: {
      en: "In SQL three-valued logic, `x = NULL` and `x != NULL` both evaluate to UNKNOWN. You must use `IS NULL` or `IS NOT NULL` to test for nullness.",
      ar: "في المنطق ثلاثي القيم في SQL، تعطي `= NULL` دائما نتيجة UNKNOWN؛ لذلك يجب استخدام `IS NULL` أو `IS NOT NULL`."
    }
  },
  {
    id: "V2-T4-007",
    unitId: "unit-sql-fundamentals",
    sessionId: "sess-sql-filter-null",
    domain: "databases",
    topic: "SQL Filtering & NULL",
    subtopic: "NOT IN Subquery NULL Trap",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What happens when you run `SELECT id FROM customers WHERE id NOT IN (SELECT customer_id FROM banned);` if `banned.customer_id` contains at least one `NULL`?",
      ar: "ماذا يحدث عند تنفيذ `SELECT id FROM customers WHERE id NOT IN (SELECT customer_id FROM banned);` إذا احتوى `banned.customer_id` على قيمة `NULL` واحدة على الأقل؟"
    },
    correct: {
      en: "The query returns zero rows",
      ar: "يعيد الاستعلام صفرا من الصفوف"
    },
    distractors: [
      {
        en: "It ignores the NULL entry and returns all non-banned customers",
        ar: "يتجاهل قيمة NULL ويعيد جميع العملاء غير المحظورين بشكل طبيعي"
      },
      {
        en: "It throws a runtime division-by-zero style exception before returning results",
        ar: "يرمي استثناء وقت التشغيل ويتوقف الاستعلام قبل إعادة أي نتائج"
      },
      {
        en: "It returns every customer row in the table because NULL negates the exclusion",
        ar: "يعيد جميع صفوف العملاء لأن قيمة NULL تلغي تأثير النفي في الاستبعاد"
      }
    ],
    explanation: {
      en: "`x NOT IN (1, NULL)` expands to `x != 1 AND x != NULL`, which becomes `x != 1 AND UNKNOWN` -> UNKNOWN (never TRUE). Prefer `NOT EXISTS` or filter `WHERE customer_id IS NOT NULL`.",
      ar: "يتحول التعبير إلى `x != 1 AND x != NULL` أي `AND UNKNOWN` فلا يصبح الشرط صحيحا أبدا. الحل الآمن هو استخدام `NOT EXISTS` أو استبعاد `NULL`."
    }
  },
  {
    id: "V2-T4-008",
    unitId: "unit-sql-fundamentals",
    sessionId: "sess-sql-filter-null",
    domain: "databases",
    topic: "SQL Filtering & NULL",
    subtopic: "COALESCE and NULLIF",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "How does `revenue / NULLIF(orders_count, 0)` protect a SQL report query?",
      ar: "كيف يحمي التعبير `revenue / NULLIF(orders_count, 0)` استعلام تقرير في SQL؟"
    },
    correct: {
      en: "It turns `0` into `NULL` so division yields `NULL` instead of raising a division-by-zero error",
      ar: "يحوّل القيمة `0` إلى `NULL` لتصبح نتيجة القسمة `NULL` بدلا من حدوث خطأ القسمة على صفر"
    },
    distractors: [
      {
        en: "It replaces `0` with `1` automatically so every zero-order customer receives their full revenue ratio",
        ar: "يستبدل القيمة `0` بالرقم `1` تلقائيا ليحصل كل عميل بلا طلبات على نسبة كاملة من الإيراد"
      },
      {
        en: "It deletes rows where `orders_count` equals zero from the output set prior to grouping",
        ar: "يحذف الصفوف التي تساوي فيها `orders_count` صفرا من النتائج قبل التجميع"
      },
      {
        en: "It casts `orders_count` into a floating-point infinity constant whenever the denominator is zero",
        ar: "يحوّل `orders_count` إلى ثابت لا نهاية عشري كلما كان المقام مساويا للصفر"
      }
    ],
    explanation: {
      en: "`NULLIF(a, b)` returns `NULL` when `a = b`, and `a` otherwise. Dividing by `NULL` evaluates cleanly to `NULL` in SQL (often paired with `COALESCE(..., 0)`).",
      ar: "تعيد `NULLIF(a, b)` قيمة `NULL` إذا تساوى المعاملان وإلا تعيد `a`، والقسمة على `NULL` تعطي `NULL` بأمان دون تعطل الاستعلام."
    }
  },
  {
    id: "V2-T4-009",
    unitId: "unit-sql-fundamentals",
    sessionId: "sess-sql-filter-null",
    domain: "databases",
    topic: "SQL Filtering & NULL",
    subtopic: "BETWEEN Inclusivity and LIKE Wildcards",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Which statement accurately describes `price BETWEEN 10 AND 20` and `code LIKE 'A_1%'` in standard SQL?",
      ar: "أي عبارة تصف بدقة كلا من `price BETWEEN 10 AND 20` و `code LIKE 'A_1%'` في SQL القياسية؟"
    },
    correct: {
      en: "`BETWEEN` includes both 10 and 20, while `_` matches exactly one character and `%` matches zero or more",
      ar: "يشمل `BETWEEN` الحدين 10 و20، بينما يطابق `_` حرفا واحدا بالضبط ويطابق `%` صفرا أو أكثر من الأحرف"
    },
    distractors: [
      {
        en: "`BETWEEN` excludes 20 like a half-open range `[10, 20)`, while `_` matches optional whitespace only",
        ar: "يستثني `BETWEEN` القيمة 20 مثل المجال نصف المفتوح، بينما يطابق `_` المسافات الاختيارية فقط"
      },
      {
        en: "`BETWEEN` excludes both endpoints `(10, 20)`, while `_` matches one or more digits strictly",
        ar: "يستثني `BETWEEN` كلا الطرفين 10 و20، بينما يطابق `_` رقما واحدا أو أكثر حصرا"
      },
      {
        en: "`BETWEEN` accepts endpoints in either order (`20 AND 10`), while `%` matches exactly one character",
        ar: "يقبل `BETWEEN` الطرفين بأي ترتيب، بينما يطابق `%` حرفا واحدا بالضبط"
      }
    ],
    explanation: {
      en: "`x BETWEEN low AND high` is equivalent to `x >= low AND x <= high` (inclusive). In `LIKE`, `_` is a single-character wildcard and `%` matches any sequence of zero or more characters.",
      ar: "يعادل `BETWEEN` الشرط `<=` و `>=` (شامل للطرفين)، وفي `LIKE` يمثل `_` حرفا واحدا و `%` أي عدد من الأحرف."
    }
  },

  // unit-sql-fundamentals / sess-sql-aggregations (4)
  {
    id: "V2-T4-010",
    unitId: "unit-sql-fundamentals",
    sessionId: "sess-sql-aggregations",
    domain: "databases",
    topic: "SQL Aggregations",
    subtopic: "COUNT Star vs COUNT Column vs DISTINCT",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Given 5 rows in `orders` where `discount_code` is `'SAVE10'`, `'SAVE10'`, `'VIP'`, `NULL`, `NULL`, what do `COUNT(*)`, `COUNT(discount_code)`, and `COUNT(DISTINCT discount_code)` return?",
      ar: "لجدول `orders` يحوي 5 صفوف بقيم `discount_code` هي `'SAVE10'` و`'SAVE10'` و`'VIP'` و`NULL` و`NULL`، ماذا يعيد كل من `COUNT(*)` و`COUNT(discount_code)` و`COUNT(DISTINCT discount_code)`؟"
    },
    correct: {
      en: "5, 3, and 2",
      ar: "5 و 3 و 2"
    },
    distractors: [
      {
        en: "5, 5, and 3 because NULL is counted as one distinct empty category",
        ar: "5 و 5 و 3 لأن قيمة NULL تُعد كقيمة مستقلة متميزة"
      },
      {
        en: "3, 3, and 2 because COUNT(*) skips rows containing any NULL column",
        ar: "3 و 3 و 2 لأن COUNT(*) يتجاهل أي صف يحتوي على عمود NULL"
      },
      {
        en: "5, 3, and 3 because DISTINCT preserves NULL alongside non-null values",
        ar: "5 و 3 و 3 لأن DISTINCT يحتفظ بقيمة NULL مع القيم غير الفارغة"
      }
    ],
    explanation: {
      en: "`COUNT(*)` counts all rows (5). `COUNT(col)` ignores NULLs (3 non-null values). `COUNT(DISTINCT col)` ignores NULLs and counts unique non-null values (`'SAVE10'`, `'VIP'` -> 2).",
      ar: "يحسب `COUNT(*)` جميع الصفوف (5)، ويتجاهل `COUNT(col)` قيم NULL فيعطي 3، ويحسب `COUNT(DISTINCT col)` القيم الفريدة غير الفارغة فيعطي 2."
    }
  },
  {
    id: "V2-T4-011",
    unitId: "unit-sql-fundamentals",
    sessionId: "sess-sql-aggregations",
    domain: "databases",
    topic: "SQL Aggregations",
    subtopic: "GROUP BY Non-Aggregated Columns",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why does `SELECT department_id, job_title, COUNT(*) FROM employees GROUP BY department_id;` fail in PostgreSQL and modern strict MySQL?",
      ar: "لماذا يفشل الاستعلام `SELECT department_id, job_title, COUNT(*) FROM employees GROUP BY department_id;` في PostgreSQL وMySQL الحديث؟"
    },
    correct: {
      en: "`job_title` is neither inside `GROUP BY` nor wrapped in an aggregate function, so its value per department is ambiguous",
      ar: "العمود `job_title` ليس ضمن `GROUP BY` ولا داخل دالة تجميع، لذا تكون قيمته لكل قسم غير محددة"
    },
    distractors: [
      {
        en: "`COUNT(*)` cannot appear in the SELECT list alongside more than one regular column even when grouped",
        ar: "لا يمكن استخدام `COUNT(*)` مع أكثر من عمود عادي في SELECT حتى عند استخدام التجميع"
      },
      {
        en: "SQL requires an ORDER BY clause on `department_id` before any GROUP BY aggregation can execute",
        ar: "يشترط SQL وجود ORDER BY على `department_id` قبل السماح بتنفيذ أي تجميع GROUP BY"
      },
      {
        en: "Text columns like `job_title` can only be selected after grouping if filtered by a HAVING predicate first",
        ar: "الأعمدة النصية مثل `job_title` لا يمكن اختيارها مع التجميع إلا إذا ذُكرت في شرط HAVING أولا"
      }
    ],
    explanation: {
      en: "Each output row of `GROUP BY department_id` represents many employees who may hold different `job_title` values; unless `job_title` is functionally dependent on the group key or aggregated, SQL rejects it.",
      ar: "يمثل كل صف ناتج عن `GROUP BY department_id` عدة موظفين بمسميات وظيفية مختلفة، لذا يجب إدراج `job_title` في `GROUP BY` أو تطبيق دالة تجميع عليه."
    }
  },
  {
    id: "V2-T4-012",
    unitId: "unit-sql-fundamentals",
    sessionId: "sess-sql-aggregations",
    domain: "databases",
    topic: "SQL Aggregations",
    subtopic: "Conditional Aggregation with CASE",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "How can you compute both `paid_count` and `refunded_count` per merchant in a single table scan without writing two separate queries?",
      ar: "كيف يمكنك حساب كل من عدد الطلبات المدفوعة `paid_count` والمسترجعة `refunded_count` لكل تاجر في مسح واحد للجدول؟"
    },
    correct: {
      en: "Use `SUM(CASE WHEN status = 'paid' THEN 1 ELSE 0 END)` and a matching expression for `'refunded'`",
      ar: "استخدام `SUM(CASE WHEN status = 'paid' THEN 1 ELSE 0 END)` وتعبير مماثل لحالة `'refunded'`"
    },
    distractors: [
      {
        en: "Use `COUNT(CASE WHEN status = 'paid' THEN 1 ELSE 0 END)` because `COUNT` sums ones and ignores zeros",
        ar: "استخدام `COUNT(CASE WHEN status = 'paid' THEN 1 ELSE 0 END)` لأن `COUNT` يجمع الآحاد ويتجاهل الأصفار"
      },
      {
        en: "Place `WHERE status = 'paid' AND status = 'refunded'` before `GROUP BY merchant_id`",
        ar: "وضع الشرط `WHERE status = 'paid' AND status = 'refunded'` قبل `GROUP BY merchant_id`"
      },
      {
        en: "Group by `merchant_id` and apply two conflicting `HAVING` clauses separated by a comma",
        ar: "التجميع حسب `merchant_id` ثم كتابة شرطي `HAVING` مختلفين مفصولين بفاصلة"
      }
    ],
    explanation: {
      en: "Conditional aggregation via `SUM(CASE WHEN ... THEN 1 ELSE 0 END)` (or `COUNT(CASE WHEN ... THEN 1 END)` without `ELSE 0`, since `COUNT` counts non-nulls including `0`) pivots multiple status counts in one pass.",
      ar: "تتيح التعبيرات الشرطية مثل `SUM(CASE WHEN ... THEN 1 ELSE 0 END)` حساب عدة تصنيفات في مسح واحد؛ أما `COUNT` مع `ELSE 0` فيحسب الصفر أيضا لأنه غير فارغ."
    }
  },
  {
    id: "V2-T4-013",
    unitId: "unit-sql-fundamentals",
    sessionId: "sess-sql-aggregations",
    domain: "databases",
    topic: "SQL Aggregations",
    subtopic: "Empty Input Aggregate Behavior",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "When `WHERE` filters out every single row (0 matching rows), what is the difference between `SELECT COUNT(*), SUM(amount) FROM t WHERE 1=0;` and `SELECT dept, COUNT(*) FROM t WHERE 1=0 GROUP BY dept;`?",
      ar: "عندما يستبعد شرط `WHERE` جميع الصفوف (0 صف مطابق)، ما الفرق بين `SELECT COUNT(*), SUM(amount) FROM t WHERE 1=0;` و `SELECT dept, COUNT(*) FROM t WHERE 1=0 GROUP BY dept;`؟"
    },
    correct: {
      en: "The first returns 1 row `(0, NULL)`; the second with `GROUP BY` returns 0 rows",
      ar: "يعيد الأول صفا واحدا هو `(0, NULL)`؛ بينما يعيد الثاني مع `GROUP BY` صفرا من الصفوف"
    },
    distractors: [
      {
        en: "Both queries return 1 row containing `(0, 0)` for numeric aggregates on empty sets",
        ar: "يعيد كلا الاستعلامين صفا واحدا بقيم صفرية `(0, 0)` للتجميعات العددية الفارغة"
      },
      {
        en: "Both queries return 0 rows because `WHERE 1=0` clears the result set completely",
        ar: "يعيد كلا الاستعلامين صفرا من الصفوف لأن `WHERE 1=0` يفرغ النتيجة تماما"
      },
      {
        en: "The first raises an error on `SUM(amount)` while the second returns `(NULL, 0)`",
        ar: "يرمي الأول خطأ عند حساب `SUM(amount)` بينما يعيد الثاني `(NULL, 0)`"
      }
    ],
    explanation: {
      en: "An ungrouped aggregate treats the entire filtered table as one group, always emitting 1 row (`COUNT` = 0, `SUM` = NULL). With `GROUP BY`, there are zero groups, so zero rows are emitted.",
      ar: "التجميع بدون `GROUP BY` ينتج دائما صفا واحدا (`COUNT` يساوي 0 و `SUM` يساوي `NULL`)، أما مع `GROUP BY` فلا توجد مجموعات أصلا فتكون النتيجة 0 صف."
    }
  },

  // unit-sql-joins-aggregations / sess-jns-subqueries-ctes (3)
  {
    id: "V2-T4-014",
    unitId: "unit-sql-joins-aggregations",
    sessionId: "sess-jns-subqueries-ctes",
    domain: "databases",
    topic: "Subqueries & CTEs",
    subtopic: "Non-Recursive CTEs and Planner Inlining",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What is the primary purpose of a non-recursive Common Table Expression (`WITH cte AS (...)`), and how do modern optimizers like PostgreSQL 12+ treat it by default?",
      ar: "ما الغرض الأساسي من تعبير الجدول الشائع غير التكراري (`WITH cte AS (...)`)، وكيف تتعامل معه محسنات الاستعلام الحديثة افتراضيا؟"
    },
    correct: {
      en: "Names a readable reusable query block that the optimizer can inline directly for predicate pushdown",
      ar: "يسمي كتلة استعلام مقروءة قابلة لإعادة الاستخدام ويمكن للمحسن دمجها للاستفادة من الفهارس"
    },
    distractors: [
      {
        en: "It persists a permanent physical table on disk that survives across client sessions until explicitly dropped",
        ar: "ينشئ جدولا فيزيائيا دائما على القرص يبقى محفوظا عبر الجلسات حتى يتم حذفه صراحة"
      },
      {
        en: "It forces the engine to lock every referenced base table exclusively for the entire transaction duration",
        ar: "يجبر المحرك على قفل كل جدول مرجعي قفلا حصريا طوال مدة المعاملة"
      },
      {
        en: "It always executes on a separate worker thread pool and disables all B-Tree index scans on outer joins",
        ar: "يُنفذ دائما على خيوط منفصلة ويعطل استخدام فهارس B-Tree في عمليات الربط الخارجية"
      }
    ],
    explanation: {
      en: "A `WITH` CTE acts as a scoped temporary view for one SQL statement. Modern planners can inline single-referenced or pure CTEs (unless marked `MATERIALIZED`), allowing predicates to push down to indexes.",
      ar: "يعمل CTE كمنظور مؤقت ضمن نطاق جملة SQL واحدة، وتستطيع المحسنات الحديثة دمجه (Inlining) لتمرير شروط التصفية إلى الفهارس مباشرة."
    }
  },
  {
    id: "V2-T4-015",
    unitId: "unit-sql-joins-aggregations",
    sessionId: "sess-jns-subqueries-ctes",
    domain: "databases",
    topic: "Subqueries & CTEs",
    subtopic: "Recursive CTE Anatomy",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "In a `WITH RECURSIVE` CTE traversing an employee-manager tree, what happens if the recursive member uses `UNION` vs `UNION ALL` on a graph that might contain a cycle?",
      ar: "في CTE تكراري (`WITH RECURSIVE`) لتتبع شجرة الموظفين والمديرين، ما الفرق بين استخدام `UNION` و `UNION ALL` عند احتمال وجود دورة (Cycle)؟"
    },
    correct: {
      en: "`UNION` deduplicates visited rows halting cycles; `UNION ALL` loops until hit by a limit/cycle guard",
      ar: "`UNION` يزيل التكرارات فيتوقف عند الدورات؛ بينما `UNION ALL` قد يدور ما لم يوقفه حد أو كاشف"
    },
    distractors: [
      {
        en: "`UNION ALL` deduplicates rows faster using a hash set, while `UNION` always aborts whenever any cycle exists",
        ar: "يزيل `UNION ALL` التكرارات بسرعة عبر جدول تجزئة، بينما يتوقف `UNION` بخطأ فوري عند أول دورة"
      },
      {
        en: "Both behave identically in recursive CTEs because SQL forbids `UNION ALL` inside recursive queries",
        ar: "يتصرفان بالطريقة نفسها تماما لأن معيار SQL يمنع استخدام `UNION ALL` داخل الاستعلامات التكرارية"
      },
      {
        en: "`UNION` skips the anchor query and starts directly from leaf nodes, whereas `UNION ALL` runs top-down",
        ar: "يتجاوز `UNION` الاستعلام الأساسي ويبدأ من الأوراق مباشرة بينما يعمل `UNION ALL` من الأعلى للأسفل"
      }
    ],
    explanation: {
      en: "Recursive evaluation feeds newly produced rows from the previous iteration into the next step. `UNION` discards rows already seen (terminating cycles), while `UNION ALL` keeps appending duplicates unless guarded.",
      ar: "يمرر التقييم التكراري الصفوف الجديدة فقط إلى الخطوة التالية؛ يزيل `UNION` الصفوف المكررة فيقطع الدورات، بينما يستمر `UNION ALL` ما لم يوجد حد أقصى أو فحص للدورات."
    }
  },
  {
    id: "V2-T4-016",
    unitId: "unit-sql-joins-aggregations",
    sessionId: "sess-jns-subqueries-ctes",
    domain: "databases",
    topic: "Subqueries & CTEs",
    subtopic: "Scalar Subquery Cardinality Error",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What occurs if a scalar subquery inside `SELECT name, (SELECT email FROM contacts WHERE contacts.user_id = users.id) FROM users;` matches two rows in `contacts` for one user?",
      ar: "ماذا يحدث إذا طابق استعلام فرعي أحادي القيمة (Scalar Subquery) داخل SELECT صفين في `contacts` لمستخدم واحد؟"
    },
    correct: {
      en: "Raises a runtime error since scalar subqueries may return at most 1 row",
      ar: "يرمي خطأ وقت التشغيل لأن الاستعلام الفرعي الأحادي يعيد صفا واحدا على الأكثر"
    },
    distractors: [
      {
        en: "The SQL planner silently keeps the earliest matching email ordered chronologically by primary key",
        ar: "يختار محرك SQL بصمت أول بريد إلكتروني مطابق استنادا إلى ترتيب المفتاح الأساسي بالجدول"
      },
      {
        en: "The outer `users` row automatically duplicates itself twice to show both emails",
        ar: "يتكرر صف المستخدم الخارجي تلقائيا مرتين لعرض البريدين معا"
      },
      {
        en: "The subquery evaluates to `NULL` whenever more than one contact row matches",
        ar: "يعود الاستعلام الفرعي بالقيمة `NULL` كلما تطابق أكثر من صف واحد"
      }
    ],
    explanation: {
      en: "A scalar subquery in a column list or `=` comparison must return 0 rows (yielding `NULL`) or 1 row; returning 2+ rows causes a cardinality violation error.",
      ar: "يجب أن يعيد الاستعلام الفرعي الأحادي صفرا أو صفا واحدا فقط؛ وإذا أعاد صفين أو أكثر يطلق خطأ انتهاك التعددية."
    }
  },

  // unit-sql-joins-aggregations / sess-jns-windows-setops (2)
  {
    id: "V2-T4-017",
    unitId: "unit-sql-joins-aggregations",
    sessionId: "sess-jns-windows-setops",
    domain: "databases",
    topic: "Window Functions & Set Ops",
    subtopic: "ROWS vs RANGE Window Frames",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In `SUM(amount) OVER (ORDER BY tx_date)`, why can two rows with the same `tx_date` unexpectedly show the identical cumulative total instead of stepping one row at a time?",
      ar: "في `SUM(amount) OVER (ORDER BY tx_date)`، لماذا قد يظهر لصفين لهما نفس `tx_date` نفس المجموع التراكمي بدلا من الزيادة التدريجية صفا بصف؟"
    },
    correct: {
      en: "Default `ORDER BY` frame uses `RANGE UNBOUNDED PRECEDING`, grouping ties together",
      ar: "الإطار الافتراضي لـ `ORDER BY` هو `RANGE` الذي يجمع الصفوف المتساوية في قيمة الترتيب معا"
    },
    distractors: [
      {
        en: "Window frames ignore `ORDER BY` sorting completely unless paired explicitly with `PARTITION BY`",
        ar: "تتجاهل دوال النوافذ جملة `ORDER BY` كليا ما لم تُذكر معها جملة `PARTITION BY` صراحة بالاستعلام"
      },
      {
        en: "`SUM()` always returns the grand total of the partition regardless of any window frame",
        ar: "تعيد `SUM()` دائما المجموع الكلي للقسم بغض النظر عن أي إطار نافذة"
      },
      {
        en: "The optimizer sorts rows randomly on tie keys so it averages both amounts across the peers",
        ar: "يرتب المحسن الصفوف عشوائيا عند تساوي المفاتيح ثم يوزع المتوسط على الصفوف المتساوية"
      }
    ],
    explanation: {
      en: "When `ORDER BY` is used without a frame clause, SQL defaults to `RANGE ... CURRENT ROW`, including all ties in the sum. Use `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` for strict row-by-row accumulation.",
      ar: "عند وجود `ORDER BY` دون تحديد الإطار، يكون الافتراضي `RANGE` فيجمع كل القيم المتساوية معا؛ وللجمع صفا بصف نستخدم `ROWS`."
    }
  },
  {
    id: "V2-T4-018",
    unitId: "unit-sql-joins-aggregations",
    sessionId: "sess-jns-windows-setops",
    domain: "databases",
    topic: "Window Functions & Set Ops",
    subtopic: "INTERSECT and EXCEPT Semantics",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What does `SELECT user_id FROM web_logins EXCEPT SELECT user_id FROM mobile_logins;` return, and what does it require of both `SELECT` lists?",
      ar: "ماذا يعيد الاستعلام `SELECT user_id FROM web_logins EXCEPT SELECT user_id FROM mobile_logins;`، وما الذي يشترطه في قائمتي `SELECT`؟"
    },
    correct: {
      en: "Distinct `user_id` values in `web_logins` absent from `mobile_logins` (requiring matching column types)",
      ar: "قيم `user_id` الفريدة بـ `web_logins` وغير الموجودة بـ `mobile_logins` مع توافق عدد الأعمدة والأنواع"
    },
    distractors: [
      {
        en: "Every duplicate `user_id` occurring in both tables, requiring column names to be byte-identical",
        ar: "جميع قيم `user_id` المشتركة في الجدولين، مع اشتراط تطابق أسماء الأعمدة حرفيا"
      },
      {
        en: "The symmetric difference of both tables, returning rows that appear in mobile but not web as well",
        ar: "الفرق المتماثل بين الجدولين، فيعيد أيضا الصفوف الموجودة في الهاتف وغير الموجودة في الويب"
      },
      {
        en: "All rows from `web_logins` including duplicates and NULLs excluded, while permitting mismatched column counts",
        ar: "جميع صفوف `web_logins` بتكراراتها مع السماح باختلاف عدد الأعمدة بين الاستعلامين"
      }
    ],
    explanation: {
      en: "`EXCEPT` (called `MINUS` in Oracle) returns distinct rows from the left query that do not appear in the right query. All SQL set operators require the same number of columns with compatible types.",
      ar: "يعيد `EXCEPT` الصفوف الفريدة في الاستعلام الأيسر غير الموجودة في الأيمن، ويشترط تساوي عدد الأعمدة وتوافق أنواع البيانات."
    }
  },

  // unit-db-normalization-foundations / sess-nrm-anomalies-fds (1)
  {
    id: "V2-T4-019",
    unitId: "unit-db-normalization-foundations",
    sessionId: "sess-nrm-anomalies-fds",
    domain: "databases",
    topic: "Database Normalization",
    subtopic: "Attribute Closure and Candidate Keys",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Given relation `R(A, B, C, D)` with functional dependencies `A -> B`, `BC -> D`, and `D -> A`, what is the attribute closure `{A, C}+`?",
      ar: "للعلاقة `R(A, B, C, D)` مع الاعتماديات الوظيفية `A -> B` و `BC -> D` و `D -> A`، ما هو انغلاق الصفات `{A, C}+`؟"
    },
    correct: {
      en: "`{A, B, C, D}`, making `{A, C}` a superkey",
      ar: "`{A, B, C, D}`، مما يجعل `{A, C}` مفتاحا فائقا (Superkey)"
    },
    distractors: [
      {
        en: "`{A, B, C}` only, because `D` cannot be derived from `{A, C}`",
        ar: "`{A, B, C}` فقط لأن `D` لا يمكن اشتقاقه من `{A, C}`"
      },
      {
        en: "`{A, C, D}` only, because `A -> B` does not apply once `C` is included",
        ar: "`{A, C, D}` فقط لأن `A -> B` يتعطل عند وجود `C`"
      },
      {
        en: "`{A, C}` only, because functional dependencies cannot chain transitively",
        ar: "`{A, C}` فقط لأن الاعتماديات الوظيفية لا تتسلسل تعديا"
      }
    ],
    explanation: {
      en: "Start with `{A, C}`. Using `A -> B` gives `{A, B, C}`. Then `BC -> D` adds `D`, yielding `{A, B, C, D}` - all attributes of `R`, so `{A, C}` is a superkey (and in fact a candidate key since neither `A+` nor `C+` covers `R`).",
      ar: "نبدأ بـ `{A, C}`، ومن `A -> B` نصل إلى `{A, B, C}`، ثم من `BC -> D` نضيف `D` لنحصل على جميع صفات العلاقة `{A, B, C, D}`."
    }
  },

  // unit-db-normalization-foundations / sess-nrm-bcnf-denorm (4)
  {
    id: "V2-T4-020",
    unitId: "unit-db-normalization-foundations",
    sessionId: "sess-nrm-bcnf-denorm",
    domain: "databases",
    topic: "BCNF & Denormalization",
    subtopic: "BCNF Superkey Determinant Rule",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "When is a relation schema `R` in Boyce-Codd Normal Form (BCNF)?",
      ar: "متى تكون العلاقة `R` في صيغة بويس-كود المعيارية (BCNF)؟"
    },
    correct: {
      en: "For every nontrivial functional dependency `X -> Y`, `X` is a superkey of `R`",
      ar: "لكل اعتمادية وظيفية غير بديهية `X -> Y`، يكون الطرف الأيسر `X` مفتاحا فائقا (Superkey) للعلاقة `R`"
    },
    distractors: [
      {
        en: "Every non-prime attribute is allowed to depend transitively on a candidate key provided `Y` is a single attribute",
        ar: "يُسمح فيها باعتماد صفة غير رئيسية تعديا على مفتاح مرشح بشرط أن يكون `Y` صفة واحدة"
      },
      {
        en: "All attributes in `R` are atomic and there are no repeating groups, regardless of partial dependencies",
        ar: "تكون جميع الصفات ذرية دون مجموعات متكررة، بغض النظر عن وجود اعتماديات جزئية"
      },
      {
        en: "Every nontrivial functional dependency `X -> Y` has `Y` as a superkey while `X` is any non-prime attribute",
        ar: "يكون الطرف الأيمن `Y` مفتاحا فائقا بينما يكون `X` أي صفة غير رئيسية"
      }
    ],
    explanation: {
      en: "BCNF strengthens 3NF by removing the exception for prime attributes on the right-hand side: every nontrivial determinant `X` must be a superkey.",
      ar: "تشدد BCNF شروط 3NF بإلغاء استثناء الصفات الرئيسية، فيجب أن يكون المحدد `X` في كل اعتمادية غير بديهية مفتاحا فائقا."
    }
  },
  {
    id: "V2-T4-021",
    unitId: "unit-db-normalization-foundations",
    sessionId: "sess-nrm-bcnf-denorm",
    domain: "databases",
    topic: "BCNF & Denormalization",
    subtopic: "3NF vs BCNF Dependency Preservation",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why might a database architect deliberately stop at 3NF instead of decomposing a schema all the way into BCNF?",
      ar: "لماذا قد يتوقف مهندس قواعد البيانات عمدا عند الصيغة المعيارية الثالثة (3NF) بدلا من التفكيك إلى BCNF؟"
    },
    correct: {
      en: "Some schemas can't reach BCNF and still preserve all functional dependencies locally",
      ar: "بعض المخططات لا تتفكك إلى BCNF مع إبقاء كل الاعتماديات دون ربط جداول"
    },
    distractors: [
      {
        en: "BCNF deletes all primary key declarations, rendering foreign key constraints impossible inside SQL tables",
        ar: "تلغي صيغة BCNF كل المفاتيح الأساسية تماما فتصبح قيود المفاتيح الخارجية مستحيلة في SQL"
      },
      {
        en: "3NF guarantees zero redundancy for every possible functional dependency whereas BCNF reintroduces insertion anomalies",
        ar: "تضمن 3NF انعدام التكرار تماما لكل الاعتماديات بينما تعيد BCNF شذوذ الإدراج"
      },
      {
        en: "BCNF tables cannot support B-Tree indexes on composite columns in relational database engines",
        ar: "لا تدعم جداول BCNF إنشاء فهارس B-Tree على الأعمدة المركبة في المحركات العلائقية"
      }
    ],
    explanation: {
      en: "Every schema has a lossless, dependency-preserving 3NF decomposition, whereas achieving BCNF is always lossless but occasionally sacrifices dependency preservation (forcing a join to check a constraint).",
      ar: "تضمن 3NF دائما تفكيكا بلا فقدان مع حفظ الاعتماديات، بينما قد تضطر BCNF أحيانا للتضحية بحفظ إحدى الاعتماديات عبر جدول واحد."
    }
  },
  {
    id: "V2-T4-022",
    unitId: "unit-db-normalization-foundations",
    sessionId: "sess-nrm-bcnf-denorm",
    domain: "databases",
    topic: "BCNF & Denormalization",
    subtopic: "Lossless-Join Decomposition Condition",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "When decomposing relation `R` into `R1` and `R2`, what guarantees that joining `R1` and `R2` back together produces no spurious (false) tuples?",
      ar: "عند تفكيك العلاقة `R` إلى `R1` و `R2`، ما الذي يضمن أن إعادة ربطهما لا تولد صفوفا زائفة (Spurious Tuples)؟"
    },
    correct: {
      en: "Shared columns `R1 ∩ R2` functionally determine all attributes of `R1` or `R2` (a superkey in one)",
      ar: "تحدد الصفات المشتركة `R1 ∩ R2` جميع صفات `R1` أو `R2` وظيفيا (مفتاح فائق بأحدهما)"
    },
    distractors: [
      {
        en: "Both `R1` and `R2` must contain the exact same number of columns and identical row counts",
        ar: "أن يحتوي كل من `R1` و `R2` على العدد نفسه تماما من الأعمدة والصفوف"
      },
      {
        en: "`R1` and `R2` must have completely disjoint attribute sets (`R1 ∩ R2 = empty`)",
        ar: "أن تكون مجموعتا صفات `R1` و `R2` منفصلتين تماما دون أي صفات مشتركة"
      },
      {
        en: "Every attribute in `R1` and `R2` must be nullable so OUTER JOIN reconstructs missing rows",
        ar: "أن تقبل جميع صفات `R1` و `R2` القيمة NULL لكي يعيد الربط الخارجي بناء الصفوف المفقودة"
      }
    ],
    explanation: {
      en: "Heath's theorem states that decomposing `R` into `R1` and `R2` is lossless iff `(R1 ∩ R2) -> R1` or `(R1 ∩ R2) -> R2` holds.",
      ar: "ينص شرط التفكيك بلا فقدان (Lossless Join) على وجوب أن يكون تقاطع الصفات المشتركة مفتاحا فائقا لأحد الجدولين الناتجين على الأقل."
    }
  },
  {
    id: "V2-T4-023",
    unitId: "unit-db-normalization-foundations",
    sessionId: "sess-nrm-bcnf-denorm",
    domain: "databases",
    topic: "BCNF & Denormalization",
    subtopic: "Safe Denormalization Patterns",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "When a read-heavy storefront page must show `product.review_count` and `product.avg_rating` for 50 items per request, what is a clean, controlled denormalization strategy?",
      ar: "عندما تعرض صفحة متجر كثيفة القراءة عدد التقييمات ومتوسط التقييم لـ 50 منتجا في كل طلب، ما استراتيجية إلغاء التطبيع المنضبطة المناسبة؟"
    },
    correct: {
      en: "Keep summary columns on `products` alongside normalized `reviews`, synced transactionally or via views",
      ar: "حفظ أعمدة ملخصة في `products` بجانب بقاء `reviews` مطبعا مع تحديثها بمعاملة أو منظور مادي"
    },
    distractors: [
      {
        en: "Delete the `reviews` table entirely and append raw JSON text blocks inside a single column on `products`",
        ar: "حذف جدول `reviews` تماما ودمج كل نصوص التقييمات داخل عمود JSON واحد في جدول المنتجات"
      },
      {
        en: "Disable foreign key constraints across the whole database so product writes skip validation checks",
        ar: "تعطيل قيود المفاتيح الخارجية في قاعدة البيانات كلها لتسريع كتابة بيانات المنتجات"
      },
      {
        en: "Duplicate the full customer profile row inside every review record to avoid joining user names",
        ar: "نسخ سجل ملف العميل كاملا داخل كل تقييم لتجنب ربط أسماء المستخدمين"
      }
    ],
    explanation: {
      en: "Keeping the normalized source of truth (`reviews`) while maintaining derived summary columns (`review_count`) via atomic transactions, triggers, or materialized views speeds up reads while remaining auditable and repairable.",
      ar: "الحفاظ على الجدول الأصلي المطبّع كمصدر للحقيقة مع صيانة أعمدة ملخصة محسوبة بشكل ذري يسرّع القراءة مع بقاء البيانات قابلة للتحقق وإعادة الحساب."
    }
  },

  // unit-db-indexing-foundations / sess-idx-composite-sargable (4)
  {
    id: "V2-T4-024",
    unitId: "unit-db-indexing-foundations",
    sessionId: "sess-idx-composite-sargable",
    domain: "databases",
    topic: "Indexing & Query Tuning",
    subtopic: "Composite Index Leftmost Prefix",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Given a B-Tree composite index on `(tenant_id, status, created_at)`, which query predicate CANNOT effectively use the index tree structure for a direct seek?",
      ar: "بوجود فهرس B-Tree مركب على `(tenant_id, status, created_at)`، أي شرط بحث لا يمكنه الاستفادة الفعالة من البحث المباشر في بنية الفهرس؟"
    },
    correct: {
      en: "`WHERE status = 'open' AND created_at >= '2026-01-01'`",
      ar: "`WHERE status = 'open' AND created_at >= '2026-01-01'`"
    },
    distractors: [
      {
        en: "`WHERE tenant_id = 42`",
        ar: "`WHERE tenant_id = 42`"
      },
      {
        en: "`WHERE tenant_id = 42 AND status = 'open'`",
        ar: "`WHERE tenant_id = 42 AND status = 'open'`"
      },
      {
        en: "`WHERE tenant_id = 42 AND status = 'open' AND created_at >= '2026-01-01'`",
        ar: "`WHERE tenant_id = 42 AND status = 'open' AND created_at >= '2026-01-01'`"
      }
    ],
    explanation: {
      en: "A B-Tree composite index is sorted first by `tenant_id`, then `status`, then `created_at`. Skipping the leading column `tenant_id` prevents a narrow range seek (leftmost prefix rule).",
      ar: "يرتب فهرس B-Tree المركب المفاتيح أولا حسب `tenant_id` ثم `status` ثم `created_at`؛ وتجاوز العمود الأول يمنع البحث المباشر في الشجرة."
    }
  },
  {
    id: "V2-T4-025",
    unitId: "unit-db-indexing-foundations",
    sessionId: "sess-idx-composite-sargable",
    domain: "databases",
    topic: "Indexing & Query Tuning",
    subtopic: "Equality Before Range Column Order",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "To optimize `SELECT * FROM events WHERE user_id = 7 AND created_at >= '2026-10-01' AND event_type = 'login';`, what column order makes the single composite B-Tree index narrowest?",
      ar: "لتحسين الاستعلام `SELECT * FROM events WHERE user_id = 7 AND created_at >= '2026-10-01' AND event_type = 'login';`، ما ترتيب الأعمدة الذي يجعل فهرس B-Tree المركب أكثر دقة؟"
    },
    correct: {
      en: "`(user_id, event_type, created_at)` - equality columns before the range column",
      ar: "`(user_id, event_type, created_at)` - وضع أعمدة المساواة قبل عمود المجال"
    },
    distractors: [
      {
        en: "`(created_at, user_id, event_type)` so the timestamp range filters all old records first",
        ar: "`(created_at, user_id, event_type)` لتصفية السجلات القديمة عبر مجال التاريخ أولا"
      },
      {
        en: "`(user_id, created_at, event_type)` because range predicates always narrow B-Trees better than equality",
        ar: "`(user_id, created_at, event_type)` لأن شروط المجال تضيق شجرة B-Tree أفضل من المساواة"
      },
      {
        en: "Any permutation performs identically because B-Tree keys are hashed independently per column",
        ar: "أي ترتيب يعطي الأداء نفسه لأن مفاتيح B-Tree تُجزأ بشكل مستقل لكل عمود"
      }
    ],
    explanation: {
      en: "Once a B-Tree encounters a range predicate (`created_at >= ...`), subsequent columns in the index (`event_type`) are no longer contiguous for a single range scan. Putting equality predicates (`user_id`, `event_type`) first yields one tight contiguous range.",
      ar: "بمجرد وجود شرط مجال (`>=`) يتوقف الترتيب المتصل للأعمدة التالية، لذا نضع أعمدة المساواة أولا ثم عمود المجال في النهاية."
    }
  },
  {
    id: "V2-T4-026",
    unitId: "unit-db-indexing-foundations",
    sessionId: "sess-idx-composite-sargable",
    domain: "databases",
    topic: "Indexing & Query Tuning",
    subtopic: "Prefix vs Leading Wildcard LIKE",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "With a standard B-Tree index on `users(email)`, why can `LIKE 'alice%'` use an index range scan while `LIKE '%@example.com'` normally cannot?",
      ar: "مع وجود فهرس B-Tree قياسي على `users(email)`، لماذا يستخدم `LIKE 'alice%'` مسح مجال الفهرس بينما يعجز `LIKE '%@example.com'` عن ذلك عادة؟"
    },
    correct: {
      en: "Lexical B-Tree order narrows fixed prefixes, while leading `%` forces scanning all keys",
      ar: "ترتيب B-Tree المعجمي يحصر البادئات الثابتة، بينما تجبر `%` البادئة على مسح كل القيم"
    },
    distractors: [
      {
        en: "The `@` character triggers regex compilation inside SQL engines, which disables index lookup",
        ar: "يفرض الحرف `@` تفعيل التعبيرات النمطية داخل محرك SQL مما يعطل الفهرس"
      },
      {
        en: "`LIKE '%@example.com'` only fails when the column uses UTF-8 encoding instead of ASCII",
        ar: "يفشل `LIKE '%@example.com'` فقط إذا كان العمود بترميز UTF-8 بدلا من ASCII"
      },
      {
        en: "B-Tree indexes only store the first four characters of text columns and discard suffixes",
        ar: "تخزن فهارس B-Tree أول أربعة أحرف فقط من النصوص وتتجاهل اللواحق"
      }
    ],
    explanation: {
      en: "Because strings in a B-Tree are sorted alphabetically from left to right, `'alice%'` maps to a contiguous slice (`>= 'alice' AND < 'alicf'`), while `'%@example.com'` can appear under any starting letter (requiring trigram/inverted indexes instead).",
      ar: "تُرتب النصوص أبجديا من البداية في B-Tree، لذا تمثل البادئة نطاقا متصلا، أما اللاحقة فتتبعثر عبر كل الحروف وتحتاج فهرسا ثلاثيا (Trigram) أو عكسيا."
    }
  },
  {
    id: "V2-T4-027",
    unitId: "unit-db-indexing-foundations",
    sessionId: "sess-idx-composite-sargable",
    domain: "databases",
    topic: "Indexing & Query Tuning",
    subtopic: "Implicit Type Conversion Non-SARGable",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "If `phone_number` is an indexed `VARCHAR` column, why is `WHERE phone_number = 5550199` dangerous for performance?",
      ar: "إذا كان `phone_number` عمودا نصيا مفهرسا (`VARCHAR`)، فلماذا يعد الشرط `WHERE phone_number = 5550199` خطرا على الأداء؟"
    },
    correct: {
      en: "Implicitly casting `VARCHAR` to int disables B-Tree index use forcing a full scan",
      ar: "التحويل الضمني للنص إلى رقم يعطل فهرس B-Tree ويجبر المحرك على مسح الجدول كاملا ببطء"
    },
    distractors: [
      {
        en: "Mixed type filters automatically erase leading zeros across stored table keys during disk scans",
        ar: "مقارنة النصوص بالأرقام تحذف الأصفار البادئة من القيم المخزنة داخل الصفوف أثناء القراءة"
      },
      {
        en: "The database automatically builds a second temporary numeric B-Tree on every query execution",
        ar: "تبني قاعدة البيانات فهرسا رقميا مؤقتا ثانيا مع كل تنفيذ للاستعلام"
      },
      {
        en: "It causes a deadlock with concurrent `INSERT` statements because numeric literals acquire table locks",
        ar: "يسبب تعارضا وقفل جدول عند مقارنته بثوابت رقمية مع عمليات الإدراج المتزامنة"
      }
    ],
    explanation: {
      en: "In engines like MySQL, comparing a `VARCHAR` column to an unquoted integer casts every row's column value to a number (`CAST(phone_number AS SIGNED) = 5550199`), making the predicate non-SARGable and matching `'05550199'` too. Always match parameter types (`'5550199'`).",
      ar: "تحويل العمود النصي إلى رقم في كل صف يعطل الترتيب المعجمي للفهرس ويمنع البحث المباشر فيه؛ لذا يجب مطابقة نوع القيمة الممررة كسلسلة نصية."
    }
  },

  // unit-db-indexing-foundations / sess-idx-explain-tradeoffs (3)
  {
    id: "V2-T4-028",
    unitId: "unit-db-indexing-foundations",
    sessionId: "sess-idx-explain-tradeoffs",
    domain: "databases",
    topic: "Indexing & Query Tuning",
    subtopic: "Index Write Amplification Tradeoff",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why is adding 15 secondary indexes to a write-heavy `orders` table an anti-pattern?",
      ar: "لماذا يعد إضافة 15 فهرسا ثانويا إلى جدول `orders` كثيف الكتابة ممارسة خاطئة؟"
    },
    correct: {
      en: "Every insert, delete, and indexed update must update all 15 B-Trees + WAL logs, slowing writes!",
      ar: "يجب تحديث الأشجار الـ 15 وسجلات WAL مع كل كتابة وتعديل وحذف، مما يبطئ الأداء ويضخم المساحة"
    },
    distractors: [
      {
        en: "SQL planners are hard-coded to crash whenever a single table owns more than eight B-Tree files",
        ar: "تنهار محسنات SQL تلقائيا بمجرد امتلاك الجدول الواحد لأكثر من ثمانية ملفات فهارس"
      },
      {
        en: "Having many indexes forces `SELECT` queries to merge every index sequentially before reading any row",
        ar: "يجبر وجود فهارس كثيرة استعلامات القراءة على دمج كل الفهارس تسلسليا قبل جلب أي صف"
      },
      {
        en: "Secondary indexes block `READ COMMITTED` transactions from reading unchanged rows concurrently",
        ar: "تمنع الفهارس الثانوية معاملات القراءة المتزامنة من قراءة الصفوف غير المعدلة"
      }
    ],
    explanation: {
      en: "Indexes accelerate reads at the cost of disk/RAM footprint and write amplification: each row mutation updates the heap/clustered table plus every affected index structure.",
      ar: "تسرّع الفهارس القراءة على حساب استهلاك الذاكرة والقرص وتضخيم عمليات الكتابة، إذ تتطلب كل عملية تعديل تحديث كل فهرس متأثر."
    }
  },
  {
    id: "V2-T4-029",
    unitId: "unit-db-indexing-foundations",
    sessionId: "sess-idx-explain-tradeoffs",
    domain: "databases",
    topic: "Indexing & Query Tuning",
    subtopic: "Low Selectivity vs Sequential Scan",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why does the query optimizer often choose a Sequential (Full Table) Scan instead of using an index on `is_active = true` when 85% of rows are active?",
      ar: "لماذا يختار محسن الاستعلامات غالبا مسح الجدول كاملا (Sequential Scan) بدلا من فهرس `is_active = true` عندما تكون 85% من الصفوف نشطة؟"
    },
    correct: {
      en: "Random index page hops across 85% of rows lose heavily against sequential reads",
      ar: "جلب 85% من الصفوف بقفزات عشوائية من الفهرس أبطأ بكثير من القراءة المتسلسلة للجدول"
    },
    distractors: [
      {
        en: "Relational storage engines prohibit packing boolean flags cleanly into B-Tree leaf index blocks",
        ar: "تمنع محركات التخزين العلائقية وضع الأعمدة المنطقية (Boolean) داخل أوراق فهارس B-Tree"
      },
      {
        en: "Sequential scans bypass transaction isolation checks and return cached stale pages directly",
        ar: "يتجاوز المسح المتسلسل فحوصات عزل المعاملات ويعيد الصفحات المخزنة مؤقتا مباشرة"
      },
      {
        en: "Indexes automatically deactivate themselves once a table exceeds ten thousand total rows",
        ar: "تتعطل الفهارس تلقائيا بمجرد تجاوز الجدول عشرة آلاف صف"
      }
    ],
    explanation: {
      en: "Low-selectivity predicates touch nearly every data page anyway. Sequential I/O (with OS/engine prefetching) beats bouncing back and forth between index leaves and random heap pages.",
      ar: "عندما يطابق الشرط نسبة كبيرة من الجدول، تمر القراءة بكل صفحات البيانات تقريبا، وتتفوق القراءة المتسلسلة على الوصول العشوائي المكلف عبر الفهرس."
    }
  },
  {
    id: "V2-T4-030",
    unitId: "unit-db-indexing-foundations",
    sessionId: "sess-idx-explain-tradeoffs",
    domain: "databases",
    topic: "Indexing & Query Tuning",
    subtopic: "Clustered vs Secondary Index Lookup",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "In InnoDB (MySQL), how does a non-covering secondary index lookup retrieve non-indexed columns of a matching row?",
      ar: "في محرك InnoDB بقاعدة بيانات MySQL، كيف يجلب البحث عبر فهرس ثانوي غير مغطٍ بقية الأعمدة غير المفهرسة للصف المطابق؟"
    },
    correct: {
      en: "Reads the primary key inside the secondary index leaf, then traverses the clustered PK tree",
      ar: "يقرأ المفتاح الأساسي من ورقة الفهرس الثانوي، ثم يبحث ثانية في الشجرة العنقودية للأساسي"
    },
    distractors: [
      {
        en: "It stores a full copy of every table column inside each secondary index leaf page by default",
        ar: "يخزن نسخة كاملة من جميع أعمدة الجدول داخل كل صفحة ورقية للفهرس الثانوي افتراضيا"
      },
      {
        en: "It follows a fixed byte offset straight to the physical disk sector without consulting the primary key",
        ar: "يتبع إزاحة بايت ثابتة مباشرة إلى قطاع القرص الفيزيائي دون الرجوع إلى المفتاح الأساسي"
      },
      {
        en: "It scans the transaction undo log sequentially until it reconstructs the missing column values",
        ar: "يمسح سجل التراجع (Undo Log) تسلسليا حتى يعيد بناء قيم الأعمدة المفقودة"
      }
    ],
    explanation: {
      en: "Because InnoDB organizes table rows inside the clustered index (primary key B-Tree), secondary index leaves store the primary key rather than physical row addresses, requiring a double lookup unless the query is covered.",
      ar: "تُرتب صفوف الجدول في InnoDB داخل شجرة المفتاح الأساسي العنقودية، لذا تحتوي أوراق الفهارس الثانوية على المفتاح الأساسي وتحتاج بحثا إضافيا ما لم يكن الفهرس مغطيا."
    }
  },

  // unit-db-acid-transactions / sess-acd-isolation-anomalies (3)
  {
    id: "V2-T4-031",
    unitId: "unit-db-acid-transactions",
    sessionId: "sess-acd-isolation-anomalies",
    domain: "databases",
    topic: "Transactions & Isolation",
    subtopic: "ANSI Isolation Levels Comparison",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Under standard ANSI SQL isolation semantics, which anomaly is prevented by `REPEATABLE READ` (snapshot/locking) that can still occur under `READ COMMITTED`?",
      ar: "وفقا لمستويات العزل القياسية في SQL، أي شذوذ يمنعه مستوى `REPEATABLE READ` بينما قد يظل ممكنا في `READ COMMITTED`؟"
    },
    correct: {
      en: "Non-repeatable read (re-reading a row in one tx sees another committed tx's change)",
      ar: "قراءة غير قابلة للتكرار (إعادة قراءة نفس الصف بالمعاملة ترى تعديل معاملة أخرى ملتزمة)"
    },
    distractors: [
      {
        en: "Dirty read (reading uncommitted changes that another transaction later rolls back)",
        ar: "القراءة القذرة (قراءة تعديلات غير ملتزمة قد تتراجع عنها المعاملة الأخرى لاحقا)"
      },
      {
        en: "Hardware disk sector corruption caused by an unexpected power loss mid-commit",
        ar: "تلف قطاعات القرص الصلب الناتج عن انقطاع مفاجئ للتيار الكهربائي أثناء الحفظ"
      },
      {
        en: "Foreign key constraint bypass when inserting child rows without a matching parent record",
        ar: "تجاوز قيود المفتاح الخارجي عند إدراج صفوف فرعية دون سجل أب مطابق"
      }
    ],
    explanation: {
      en: "`READ COMMITTED` already prevents dirty reads, but each statement sees freshly committed data. `REPEATABLE READ` guarantees that reading the same row again within the transaction yields the same value.",
      ar: "يمنع `READ COMMITTED` القراءة القذرة لكن كل جملة ترى آخر التعديلات الملتزمة، بينما يضمن `REPEATABLE READ` ثبات قراءة الصف نفسه خلال المعاملة."
    }
  },
  {
    id: "V2-T4-032",
    unitId: "unit-db-acid-transactions",
    sessionId: "sess-acd-isolation-anomalies",
    domain: "databases",
    topic: "Transactions & Isolation",
    subtopic: "Write Skew Under Snapshot Isolation",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Two on-call doctors simultaneously check that at least 2 doctors are on duty, and each takes themselves off call by updating their own distinct row. Under Snapshot Isolation, what anomaly occurs?",
      ar: "يتحقق طبيبان مناوبان في وقت واحد من وجود طبيبين على الأقل في الخدمة، ثم يزيل كل منهما نفسه بتحديث صفه المستقل. تحت عزل اللقطة (Snapshot Isolation)، ما الشذوذ الذي يحدث؟"
    },
    correct: {
      en: "Write skew: both inspect the same snapshot, write disjoint rows, commit cleanly -> 0 doctors!",
      ar: "انحراف الكتابة: تقرأ المعاملتان اللقطة نفسها وتعدلان صفين مختلفين فتلتزمان معا -> 0 أطباء!"
    },
    distractors: [
      {
        en: "Dirty write - each transaction overwrites uncommitted bytes written by the other in the same row",
        ar: "الكتابة القذرة - تكتب كل معاملة فوق بيانات غير ملتزمة كتبتها المعاملة الأخرى في الصف نفسه"
      },
      {
        en: "Dirty read - the second doctor sees the first doctor's rollback state before committing",
        ar: "القراءة القذرة - يقرأ الطبيب الثاني حالة غير ملتزمة تراجع عنها الطبيب الأول لاحقا"
      },
      {
        en: "Deadlock - Snapshot Isolation always aborts both transactions whenever two distinct rows are updated concurrently",
        ar: "التوقف التبادلي (Deadlock) - يجهض عزل اللقطة كل معاملتين تعدلان صفين مختلفين بالتزامن"
      }
    ],
    explanation: {
      en: "Because the two transactions update disjoint rows, first-committer-wins write-conflict detection does not trigger under Snapshot Isolation, violating the multi-row invariant. Fix with `SERIALIZABLE` (SSI) or explicit locking (`SELECT ... FOR UPDATE`).",
      ar: "لأن المعاملتين تعدلان صفين مختلفين، لا يكتشف عزل اللقطة تضارب الكتابة فتكسران القاعدة المشتركة؛ والحل هو مستوى `SERIALIZABLE` أو القفل الصريح."
    }
  },
  {
    id: "V2-T4-033",
    unitId: "unit-db-acid-transactions",
    sessionId: "sess-acd-isolation-anomalies",
    domain: "databases",
    topic: "Transactions & Isolation",
    subtopic: "Write-Ahead Logging for Atomicity and Durability",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "How does Write-Ahead Logging (WAL) uphold ACID Durability and Atomicity across sudden power failures?",
      ar: "كيف يحافظ التسجيل المسبق للكتابة (WAL) على الذرية (Atomicity) والديمومة (Durability) عند انقطاع التيار المفاجئ؟"
    },
    correct: {
      en: "Updates append sequentially and flush to disk WAL BEFORE data pages modify, enabling redo/undo recovery",
      ar: "تُفرغ التعديلات لسجل WAL بالقرص أولا قبل صفحات البيانات، ما يضمن الإعادة والتراجع بعد العطل"
    },
    distractors: [
      {
        en: "It keeps all committed changes solely in volatile RAM for speed and relies on UPS batteries for persistence",
        ar: "يبقي كل التعديلات الملتزمة في الذاكرة العشوائية RAM فقط للسرعة ويعتمد على بطاريات الطوارئ للحفظ"
      },
      {
        en: "It clones the entire database file on every `COMMIT` so crashes can swap back to the previous file copy",
        ar: "ينسخ ملف قاعدة البيانات كاملا عند كل `COMMIT` للعودة إلى النسخة السابقة عند التعطل"
      },
      {
        en: "It prevents multiple clients from connecting concurrently so crash recovery never encounters partial transactions",
        ar: "يمنع اتصال أكثر من عميل واحد في الوقت نفسه حتى لا توجد معاملات جزئية عند التعافي"
      }
    ],
    explanation: {
      en: "WAL logs every change sequentially (much faster than random page writes) and fsyncs the log on commit. On crash restart, committed changes not yet in data files are redone, and uncommitted changes are undone.",
      ar: "يسجل WAL التغييرات تسلسليا على القرص قبل تعديل صفحات البيانات؛ وعند إعادة التشغيل بعد العطل يُعيد تنفيذ المعاملات الملتزمة ويتراجع عن غير الملتزمة."
    }
  },

  // unit-db-acid-transactions / sess-acd-mvcc-locking (4)
  {
    id: "V2-T4-034",
    unitId: "unit-db-acid-transactions",
    sessionId: "sess-acd-mvcc-locking",
    domain: "databases",
    topic: "MVCC & Locking",
    subtopic: "Optimistic vs Pessimistic Concurrency Control",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "When is Optimistic Concurrency Control (e.g., `UPDATE ... WHERE id = ? AND version = ?`) preferred over Pessimistic Locking (`SELECT ... FOR UPDATE`)?",
      ar: "متى يُفضّل التحكم المتفائل بالتزامن (`WHERE version = ?`) على القفل المتشائم (`SELECT ... FOR UPDATE`)؟"
    },
    correct: {
      en: "When conflicts are rare or transactions span human think-time, avoiding long-held row locks",
      ar: "عندما تكون التعارضات نادرة أو تتخلل المعاملة فترات انتظار بشرية، لتجنب حجز أقفال الصفوف لفترات طويلة"
    },
    distractors: [
      {
        en: "When hundreds of workers hammer the exact same inventory counter row every millisecond",
        ar: "عندما تتنافس مئات الطلبات على تحديث صف عداد المخزون نفسه كل جزء من الثانية"
      },
      {
        en: "When the database has no atomic `UPDATE` statement and must allow dirty reads to finish faster",
        ar: "عندما لا تدعم قاعدة البيانات التحديث الذري وتسمح بالقراءات القذرة لزيادة السرعة"
      },
      {
        en: "When you want the database to automatically wait and queue conflicting writers without retrying",
        ar: "عندما تريد من قاعدة البيانات إيقاف الكتّاب المتعارضين في طابور انتظار دون الحاجة لإعادة المحاولة"
      }
    ],
    explanation: {
      en: "Optimistic locking holds no lock across reads/think-time and detects stale writes via a version check (`0 rows affected` -> retry). Under high contention on one hot row, pessimistic locking avoids wasted retry loops.",
      ar: "لا يحجز التحكم المتفائل أقفالا أثناء التفكير أو القراءة ويكتشف التضارب عبر رقم الإصدار، بينما يناسب القفل المتشائم حالات التنافس الشديد لتفادي فشل المحاولات المتكررة."
    }
  },
  {
    id: "V2-T4-035",
    unitId: "unit-db-acid-transactions",
    sessionId: "sess-acd-mvcc-locking",
    domain: "databases",
    topic: "MVCC & Locking",
    subtopic: "Deadlocks and Canonical Lock Ordering",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Transaction T1 transfers money from Account 10 to Account 20, while T2 simultaneously transfers from Account 20 to Account 10. How do you prevent deadlocks in SQL?",
      ar: "تحول المعاملة T1 مبلغا من الحساب 10 إلى 20، بينما تحول T2 في الوقت نفسه من 20 إلى 10. كيف تمنع حدوث التوقف التبادلي (Deadlock)؟"
    },
    correct: {
      en: "Always lock rows in a consistent canonical order (e.g., smaller account ID first)",
      ar: "قفل الصفوف دائما بترتيب موحد ثابت (مثلا الحساب ذو المعرف الأصغر أولا)"
    },
    distractors: [
      {
        en: "Drop the transaction wrapper completely and run two independent auto-commit statements",
        ar: "إزالة كتلة المعاملة بالكامل وتشغيل كل تحديث في جملة مستقلة تلقائية الالتزام"
      },
      {
        en: "Sleep for a fixed 500ms delay between acquiring the first lock and the second lock in both transactions",
        ar: "إضافة تأخير زمني ثابت 500 ملي ثانية بين أخذ القفل الأول والثاني في كلتا المعاملتين"
      },
      {
        en: "Switch the isolation level down to `READ UNCOMMITTED` so exclusive write locks are skipped",
        ar: "خفض مستوى العزل إلى `READ UNCOMMITTED` لتعطيل أقفال الكتابة الحصرية"
      }
    ],
    explanation: {
      en: "Deadlocks require circular wait. Ordering locks consistently (`MIN(a, b)` then `MAX(a, b)`) breaks circularity completely; otherwise the engine detects the cycle and aborts one victim transaction.",
      ar: "يحدث التوقف التبادلي بسبب الانتظار الدائري؛ وتوحيد ترتيب أخذ الأقفال (المعرف الأصغر ثم الأكبر) يكسر الحلقة ويمنع المشكلة جذريا."
    }
  },
  {
    id: "V2-T4-036",
    unitId: "unit-db-acid-transactions",
    sessionId: "sess-acd-mvcc-locking",
    domain: "databases",
    topic: "MVCC & Locking",
    subtopic: "Shared, Exclusive, and Intention Locks",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why do locking engines acquire an Intention Exclusive (`IX`) lock on a table before acquiring an Exclusive (`X`) lock on a single row?",
      ar: "لماذا تحجز محركات الأقفال قفل نية حصري (`IX`) على الجدول قبل حجز قفل حصري (`X`) على صف واحد؟"
    },
    correct: {
      en: "Allows whole-table lock requests to detect row-level conflicts at the table node in O(1) directly",
      ar: "لكي يكتشف طالب قفل الجدول تعارضه مع أقفال الصفوف فورا في O(1) عند عقدة الجدول"
    },
    distractors: [
      {
        en: "Because `IX` locks grant all other writers simultaneous permission to modify the exact same row",
        ar: "لأن قفل `IX` يسمح لجميع الكتّاب الآخرين بتعديل الصف نفسه بالتزامن دون انتظار"
      },
      {
        en: "To flush dirty buffer pool pages directly to cold archive storage before updating the row",
        ar: "لإفراغ صفحات الذاكرة المعدلة إلى الأرشيف البارد قبل تعديل الصف"
      },
      {
        en: "Because SQL forbids row locks unless the entire table has first been copied into memory",
        ar: "لأن SQL يمنع أقفال الصفوف ما لم يُنسخ الجدول كاملا إلى الذاكرة أولا"
      }
    ],
    explanation: {
      en: "Multiple-granularity locking uses `IS`/`IX` at coarser levels (table/page) so a coarse lock request (e.g., `ALTER TABLE` needing table `X` or `S`) only checks the table-level lock compatibility matrix rather than traversing millions of row locks.",
      ar: "تتيح أقفال النية (`IS`/`IX`) على مستوى الجدول اكتشاف وجود أقفال صفية داخله في خطوة واحدة دون البحث في ملايين الصفوف."
    }
  },
  {
    id: "V2-T4-037",
    unitId: "unit-db-acid-transactions",
    sessionId: "sess-acd-mvcc-locking",
    domain: "databases",
    topic: "MVCC & Locking",
    subtopic: "MVCC Row Versioning and Vacuum",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "In PostgreSQL-style MVCC, why do frequent `UPDATE`s create table bloat unless `VACUUM` runs periodically?",
      ar: "في نظام MVCC على غرار PostgreSQL، لماذا تؤدي عمليات `UPDATE` المتكررة إلى تضخم الجدول إذا لم يعمل `VACUUM` دوريا؟"
    },
    correct: {
      en: "`UPDATE` writes new tuples marking old ones obsolete; `VACUUM` frees dead rows once no snapshot sees them",
      ar: "`UPDATE` يكتب نسخة جديدة ويوسم القديمة كمنتهية، ثم يحرر `VACUUM` مساحتها بعد زوال الرؤية"
    },
    distractors: [
      {
        en: "PostgreSQL duplicates the whole database schema per transaction and never overwrites deleted bytes",
        ar: "ينسخ PostgreSQL مخطط قاعدة البيانات كاملا مع كل معاملة ولا يعيد استخدام أي مساحة محذوفة أبدا"
      },
      {
        en: "MVCC disables B-Tree page splits permanently until an administrator executes a full server reboot",
        ar: "يعطل MVCC تقسيم صفحات B-Tree نهائيا حتى يعيد المسؤول تشغيل الخادم"
      },
      {
        en: "Every `UPDATE` stores uncompressed binary diffs inside the client connection socket buffer",
        ar: "تخزن كل عملية `UPDATE` الفروقات الثنائية غير المضغوطة داخل ذاكرة اتصال العميل"
      }
    ],
    explanation: {
      en: "MVCC keeps older row versions (`xmin`/`xmax` visibility) so concurrent snapshots read consistent history without blocking writers. Once older snapshots finish, `VACUUM` marks those dead tuple slots reusable.",
      ar: "يحتفظ MVCC بالنسخ القديمة لتقرأ المعاملات الجارية لقطة متسقة دون حجب الكتّاب، وبعد انتهائها يعيد `VACUUM` إتاحة مساحة النسخ الميتة."
    }
  },

  // =========================================================================
  // COMPETITIVE PROGRAMMING (21 questions: V2-T4-038 .. V2-T4-058)
  // =========================================================================

  // unit-cp-introduction / sess-cpi-constraints-verdicts (4)
  {
    id: "V2-T4-038",
    unitId: "unit-cp-introduction",
    sessionId: "sess-cpi-constraints-verdicts",
    domain: "competitive-programming",
    topic: "Contest Fundamentals",
    subtopic: "Constraints to Complexity Heuristic",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "A problem gives a 1-second time limit and `N <= 2 * 10^5`. Which worst-case time complexity is safe to pass, vs one that will almost certainly TLE?",
      ar: "تمنح مسألة حد زمن قدره ثانية واحدة مع `N <= 2 * 10^5`. أي تعقيد زمني أسوأ حالة ينجح بأمان، وأيهما سيحصل على TLE غالبا؟"
    },
    correct: {
      en: "`O(N log N)` runs ~3.5e6 ops cleanly; `O(N^2)` hits `4e10` ops causing TLE",
      ar: "ينجح `O(N log N)` (~3.5M عملية)، بينما يبلغ `O(N^2)` نحو `4e10` عملية فينتهي بالمهلة TLE"
    },
    distractors: [
      {
        en: "Quadratic `O(N^2)` finishes comfortably under 1 second because judges process 10^12 ops/sec",
        ar: "ينجح `O(N^2)` بسهولة دون ثانية لأن خوادم التحكيم الحديثة تنفذ `10^12` عملية في الثانية الواحدة"
      },
      {
        en: "Only `O(log N)` can pass for `N = 2 * 10^5`, because reading the input array itself is ignored",
        ar: "لا ينجح إلا `O(log N)` عند `N = 2 * 10^5` لأن زمن قراءة المدخلات يُستبعد من الحساب"
      },
      {
        en: "`O(2^N)` passes in C++ whenever `-O2` optimization converts recursion into constant-time bitshifts",
        ar: "ينجح `O(2^N)` في C++ عندما يحول تحسين `-O2` الاستدعاء الذاتي إلى إزاحات بتات بزمن ثابت"
      }
    ],
    explanation: {
      en: "As a rule of thumb in C++/Java/Rust, ~10^8 simple operations take ~1 second. For `N = 2 * 10^5`, `O(N)` and `O(N log N)` are well under the budget, whereas `O(N^2)` needs ~4 * 10^10 operations.",
      ar: "القاعدة التقريبية هي أن الثانية تتسع لنحو 10^8 عملية بسيطة؛ لذا يناسب `N = 2 * 10^5` تعقيد `O(N)` أو `O(N log N)`، أما `O(N^2)` فيستغرق مئات الثواني."
    }
  },
  {
    id: "V2-T4-039",
    unitId: "unit-cp-introduction",
    sessionId: "sess-cpi-constraints-verdicts",
    domain: "competitive-programming",
    topic: "Contest Fundamentals",
    subtopic: "Fast IO Synchronization",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "What do `ios::sync_with_stdio(false);` and `cin.tie(nullptr);` actually change in C++?",
      ar: "ماذا يغير كل من `ios::sync_with_stdio(false);` و `cin.tie(nullptr);` فعليا في لغة C++؟"
    },
    correct: {
      en: "They decouple C++ streams from C stdio buffers and stop `cin` from flushing `cout` before every read",
      ar: "يفصلان مجاري C++ عن مخازن stdio الخاصة بـ C ويمنعان `cin` من تفريغ `cout` قبل كل عملية قراءة"
    },
    distractors: [
      {
        en: "They disable integer overflow checks and allow `int` variables to automatically widen to 64-bit",
        ar: "يعطلان فحص طفحان الأعداد الصحيحة ويسمحان لمتغيرات `int` بالتوسع تلقائيا إلى 64 بت"
      },
      {
        en: "They enable parallel multi-threaded file reading across all CPU cores simultaneously",
        ar: "يفعّلان القراءة المتوازية للملفات عبر جميع أنوية المعالج في آن واحد"
      },
      {
        en: "They make `scanf` and `cin` interleave safely in any order without buffer mismatches",
        ar: "يجعلان خلط `scanf` و `cin` آمنا بأي ترتيب دون أي تعارض في المخازن المؤقتة"
      }
    ],
    explanation: {
      en: "`sync_with_stdio(false)` lets C++ `iostream` use independent buffering (so never mix `cin/cout` with `scanf/printf` afterward), and `cin.tie(nullptr)` stops automatic `cout.flush()` on every `cin >> x`.",
      ar: "يلغي الأول التزامن المكلف مع مكتبة C (لذا يُمنع خلطهما معا)، ويمنع الثاني إفراغ مخزن `cout` تلقائيا عند كل عملية إدخال عبر `cin`."
    }
  },
  {
    id: "V2-T4-040",
    unitId: "unit-cp-introduction",
    sessionId: "sess-cpi-constraints-verdicts",
    domain: "competitive-programming",
    topic: "Contest Fundamentals",
    subtopic: "Judge Verdicts Diagnosis",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Your local test passes, but the online judge reports Runtime Error (RE) on hidden tests. Which bug causes RE rather than WA or TLE?",
      ar: "ينجح الكود محليا، لكن منصة التحكيم تعطي خطأ وقت التشغيل (RE) في الاختبارات المخفية. أي خطأ يسبب RE وليس WA أو TLE؟"
    },
    correct: {
      en: "Out-of-bounds array/vector access, division by zero, or dereferencing a null/invalid iterator",
      ar: "تجاوز حدود المصفوفة أو المتجه، أو القسمة على صفر، أو استخدام مؤشر/مكرر غير صالح"
    },
    distractors: [
      {
        en: "Using a 32-bit signed `int` for a sum that overflows silently into a negative integer",
        ar: "استخدام `int` ذي 32 بت لمجموع يطفح بصمت ويتحول إلى قيمة سالبة خاطئة"
      },
      {
        en: "Writing an `O(N^2)` loop when constraints allow `N <= 10^5` within a 1-second limit",
        ar: "كتابة حلقة `O(N^2)` عندما تكون القيود `N <= 10^5` وحد الزمن ثانية واحدة"
      },
      {
        en: "Printing an extra trailing space or forgetting to take the final answer modulo `10^9 + 7`",
        ar: "طباعة مسافة زائدة أو نسيان أخذ باقي القسمة على `10^9 + 7` في الناتج النهائي"
      }
    ],
    explanation: {
      en: "Memory access violations (`SIGSEGV`), `SIGFPE` (divide by zero), unhandled exceptions, and stack overflows trigger RE. Silent integer overflow or wrong modulo gives WA, and slow loops give TLE.",
      ar: "أخطاء الذاكرة والقسمة على صفر وتجاوز مكدس الاستدعاءات تسبب RE، أما الطفحان الصامت فغالبا يسبب WA، والبطء يسبب TLE."
    }
  },
  {
    id: "V2-T4-041",
    unitId: "unit-cp-introduction",
    sessionId: "sess-cpi-constraints-verdicts",
    domain: "competitive-programming",
    topic: "Contest Fundamentals",
    subtopic: "Stack Overflow vs Heap Allocation",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "A recursive DFS runs cleanly on a tree of 1,000 nodes locally, but crashes with RE when the judge gives a single line graph of `N = 3 * 10^5` nodes on a Linux/Windows judge with an 8 MB stack limit. Why?",
      ar: "يعمل DFS العودي بنجاح على شجرة من 1000 عقدة، لكنه ينهار بـ RE عند وجود خط مستقيم من `3 * 10^5` عقدة مع حد مكدس 8 ميجابايت. لماذا؟"
    },
    correct: {
      en: "300,000 nested call stack frames exceed the OS call stack limit",
      ar: "تتجاوز 300,000 إطار استدعاء متداخل الحد الأقصى لحجم مكدس التنفيذ (Call Stack)"
    },
    distractors: [
      {
        en: "The `vector<int> adj[]` adjacency list is always capped at 65,536 nodes by C++ compilers",
        ar: "قائمة المجاورة `vector` محصورة دائما بحد أقصى 65,536 عقدة في مترجمات C++"
      },
      {
        en: "Recursive functions cannot read global arrays once depth exceeds 10,000",
        ar: "لا تستطيع الدوال العودية قراءة المصفوفات العامة إذا تجاوز العمق 10,000 مستوى"
      },
      {
        en: "The judge interprets deep recursion automatically as an infinite loop and converts it to RE",
        ar: "يعتبر المحكّم الاستدعاء العميق تلقائيا حلقة لا نهائية ويحوله إلى خطأ وقت تشغيل"
      }
    ],
    explanation: {
      en: "Each recursive frame pushes return addresses, saved registers, and local variables onto the call stack (~32-96 bytes/frame), overflowing an 8 MB stack on skewed paths of length `3 * 10^5`. Switching to an explicit `std::stack` on the heap fixes it.",
      ar: "يحجز كل استدعاء عودي مساحة على مكدس التنفيذ؛ وعند عمق `3 * 10^5` قد يتجاوز حد 8 ميجابايت، ويُحل ذلك بتحويله إلى DFS تكراري باستخدام مكدس صريح."
    }
  },

  // unit-array-cp-patterns / sess-acp-diff-arrays (4)
  {
    id: "V2-T4-042",
    unitId: "unit-array-cp-patterns",
    sessionId: "sess-acp-diff-arrays",
    domain: "competitive-programming",
    topic: "Difference Arrays",
    subtopic: "Prefix Sum Reconstruction",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Starting from a zeroed 0-indexed array of length 5 (using difference array `diff[0..5]`), you apply range adds `+3` on `[1, 3]` and `+2` on `[2, 4]`. After taking the prefix sum of `diff`, what is the final array?",
      ar: "بدءا من مصفوفة أصفار بطول 5 (بفهرسة من 0 ومصفوفة فروق `diff[0..5]`)، نضيف `+3` على المجال `[1, 3]` و `+2` على `[2, 4]`. بعد حساب المجموع البادئ لـ `diff`، ما المصفوفة النهائية؟"
    },
    correct: {
      en: "`[0, 3, 5, 5, 2]`",
      ar: "`[0, 3, 5, 5, 2]`"
    },
    distractors: [
      {
        en: "`[0, 3, 5, 2, 2]` because `+3` ends at index 2",
        ar: "`[0, 3, 5, 2, 2]` لأن تأثير `+3` ينتهي عند الفهرس 2"
      },
      {
        en: "`[3, 5, 5, 2, 0]` because difference arrays shift indices left by one",
        ar: "`[3, 5, 5, 2, 0]` لأن مصفوفة الفروق تزيح الفهارس لليسار بمقدار واحد"
      },
      {
        en: "`[0, 3, 2, 5, 2]` because updates overwrite earlier range increments",
        ar: "`[0, 3, 2, 5, 2]` لأن التحديثات اللاحقة تستبدل زيادات المجالات السابقة"
      }
    ],
    explanation: {
      en: "`diff[1] += 3, diff[4] -= 3` and `diff[2] += 2, diff[5] -= 2` gives `diff = [0, 3, 2, 0, -3, -2]`. Taking prefix sums across indices `0..4` produces `[0, 3, 5, 5, 2]`.",
      ar: "نضيف في `diff` عند البداية ونطرح بعد النهاية بخطوة (`diff[r+1]`)، ثم بجمع المجاميع البادئة نحصل على `[0, 3, 5, 5, 2]`."
    }
  },
  {
    id: "V2-T4-043",
    unitId: "unit-array-cp-patterns",
    sessionId: "sess-acp-diff-arrays",
    domain: "competitive-programming",
    topic: "Difference Arrays",
    subtopic: "Offline vs Interleaved Point Queries",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why can a plain difference array NOT answer `Q = 10^5` range-add updates interleaved arbitrarily with `Q = 10^5` point queries in `O(Q + N)`?",
      ar: "لماذا لا تستطيع مصفوفة الفروق العادية الإجابة عن `10^5` تحديث مجال متداخلة عشوائيا مع `10^5` استعلام نقطة في زمن `O(Q + N)`؟"
    },
    correct: {
      en: "Rebuilding prefixes per update costs `O(N)` each, inflating `Q` steps into `O(Q * N)`",
      ar: "إعادة بناء المجموع بعد كل تحديث تكلف `O(N)` مما يرفع إجمالي الزمن إلى `O(Q * N)`"
    },
    distractors: [
      {
        en: "Difference arrays strictly reject adding negative integers right after applying any positive deltas",
        ar: "تمنع مصفوفات الفروق طرح أي قيم أو إضافة أرقام سالبة بعد إجراء تحديث موجب في الفترة"
      },
      {
        en: "Reconstructing a single element `A[i]` requires knowing `A[i+1]` through `A[N-1]` in reverse order",
        ar: "إعادة بناء عنصر واحد `A[i]` تتطلب قراءة العناصر من `i+1` حتى `N-1` بترتيب عكسي"
      },
      {
        en: "Prefix sums lose 64-bit precision whenever updates arrive out of sorted index order",
        ar: "تفقد المجاميع البادئة الدقة العددية إذا وصلت التحديثات بغير ترتيب تصاعدي للفهارس"
      }
    ],
    explanation: {
      en: "Plain difference arrays require all updates to happen offline before one final `O(N)` sweep. For online interleaved updates and point queries, store the difference array inside a Fenwick Tree or Segment Tree for `O(log N)` queries.",
      ar: "تناسب مصفوفة الفروق التحديثات المجمعة قبل استخلاص النتيجة بمسح واحد `O(N)`، أما مع الاستعلامات المتداخلة فتُدار عبر شجرة فينويك أو شجرة القطع."
    }
  },
  {
    id: "V2-T4-044",
    unitId: "unit-array-cp-patterns",
    sessionId: "sess-acp-diff-arrays",
    domain: "competitive-programming",
    topic: "Difference Arrays",
    subtopic: "2D Difference Array Corners",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "To add `+v` to every cell in submatrix `(r1, c1)` through `(r2, c2)` inclusive in a 2D difference array `D` before a final 2D prefix sum sweep, which four cells of `D` are updated?",
      ar: "لإضافة `+v` إلى جميع خلايا المصفوفة الجزئية من `(r1, c1)` إلى `(r2, c2)` شاملة في مصفوفة فروق ثنائية الأبعاد `D` قبل حساب المجموع البادئ الثنائي، ما التحديثات الأربع على `D`؟"
    },
    correct: {
      en: "`D[r1][c1] += v`, `D[r2+1][c1] -= v`, `D[r1][c2+1] -= v`, `D[r2+1][c2+1] += v`",
      ar: "`D[r1][c1] += v`, `D[r2+1][c1] -= v`, `D[r1][c2+1] -= v`, `D[r2+1][c2+1] += v`"
    },
    distractors: [
      {
        en: "`D[r1][c1] += v`, `D[r2][c1] -= v`, `D[r1][c2] -= v`, `D[r2][c2] += v`",
        ar: "`D[r1][c1] += v`, `D[r2][c1] -= v`, `D[r1][c2] -= v`, `D[r2][c2] += v`"
      },
      {
        en: "`D[r1][c1] += v`, `D[r2+1][c1] -= v`, `D[r1][c2+1] -= v`, `D[r2+1][c2+1] -= v`",
        ar: "`D[r1][c1] += v`, `D[r2+1][c1] -= v`, `D[r1][c2+1] -= v`, `D[r2+1][c2+1] -= v`"
      },
      {
        en: "Only two corners `D[r1][c1] += v` and `D[r2+1][c2+1] -= v` are needed in 2D",
        ar: "يكفي تحديث زاويتين فقط هما `D[r1][c1] += v` و `D[r2+1][c2+1] -= v` في البعدين"
      }
    ],
    explanation: {
      en: "In the 2D prefix sum, `+v` at `(r1, c1)` propagates to the entire bottom-right quadrant. Subtracting `v` at `(r2+1, c1)` and `(r1, c2+1)` cancels below and right, and adding `+v` at `(r2+1, c2+1)` compensates for double subtraction.",
      ar: "بمبدأ التضمين والاستبعاد، يعمم `+v` في الزاوية العليا اليسرى على الربع كله، ثم نلغيه خارج المستطيل بطرح `v` عند `r2+1` و`c2+1` ونعيد جمعه عند تقاطعهما."
    }
  },
  {
    id: "V2-T4-045",
    unitId: "unit-array-cp-patterns",
    sessionId: "sess-acp-diff-arrays",
    domain: "competitive-programming",
    topic: "Difference Arrays",
    subtopic: "Second-Order Difference Array",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "How can you process `Q` offline queries that each add an arithmetic progression (`+1, +2, +3, ..., +(r-l+1)`) onto range `[l, r]` in `O(Q + N)` total time?",
      ar: "كيف يمكنك معالجة `Q` استعلاما مجمعا يضيف كل منها متوالية حسابية (`+1, +2, ..., +(r-l+1)`) على المجال `[l, r]` بزمن كلي `O(Q + N)`؟"
    },
    correct: {
      en: "Use a 2nd-order difference array (`d2[l]+=1`, `d2[r+1]-=(r-l+2)`, `d2[r+2]+=(r-l+1)`) + 2 prefix sums",
      ar: "مصفوفة فروق من الدرجة الثانية (`d2[l]+=1`, `d2[r+1]-=(r-l+2)`, `d2[r+2]+=(r-l+1)`) وتمريرتا جمع"
    },
    distractors: [
      {
        en: "Run a single loop from `l` to `r` for each query because arithmetic progressions cannot be compressed into O(1) edits",
        ar: "تنفيذ حلقة من `l` إلى `r` لكل استعلام لأن المتواليات الحسابية لا يمكن اختصارها في تعديلات ثابتة الزمن"
      },
      {
        en: "Sort all queries by length `r - l` and apply a single standard difference array pass at the end",
        ar: "فرز الاستعلامات حسب الطول ثم تطبيق تمريرة مصفوفة فروق أحادية عادية في النهاية"
      },
      {
        en: "Apply `diff[l] += 1` and `diff[r+1] -= 1` once, then multiply each final element by its array index",
        ar: "تطبيق `diff[l] += 1` و `diff[r+1] -= 1` مرة واحدة ثم ضرب كل عنصر نهائي في فهرسه"
      }
    ],
    explanation: {
      en: "The first difference of `[1, 2, ..., k]` inside `[l, r]` is `+1` at `l..r` and `-k` at `r+1`. Applying a difference-of-difference trick (`+1` at `l`, `-(k+1)` at `r+1`, `+k` at `r+2`) lets two consecutive prefix sweeps reconstruct the exact progression.",
      ar: "الفرق الأول للمتوالية هو `+1` طوال المجال و`-k` عند `r+1`، وبأخذ فرق ثانٍ تصبح التعديلات ثلاث نقاط فقط ثم نعيد البناء بتمريرتي مجموع بادئ."
    }
  },

  // unit-binary-search-on-answer / sess-boa-monotonic-predicate (1)
  {
    id: "V2-T4-046",
    unitId: "unit-binary-search-on-answer",
    sessionId: "sess-boa-monotonic-predicate",
    domain: "competitive-programming",
    topic: "Binary Search on Answer",
    subtopic: "Midpoint Overflow and Infinite Loop Guard",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In a `while (lo < hi)` binary search looking for the LAST `true` index where `ok(mid)` sets `lo = mid`, why does `mid = lo + (hi - lo) / 2` hang in an infinite loop when `hi == lo + 1` and `ok(mid)` is true?",
      ar: "في بحث ثنائي `while (lo < hi)` يبحث عن آخر فهرس يحقق `ok(mid)` ويحدّث `lo = mid`، لماذا يدخل في حلقة لا نهائية عند `hi == lo + 1` عندما يكون `ok(mid)` صحيحا إذا حسبنا `mid = lo + (hi - lo) / 2`؟"
    },
    correct: {
      en: "Integer floor division yields `mid == lo`, freezing `[lo, hi]` when setting `lo = mid`",
      ar: "القسمة تقرب `mid` للأسفل فيساوي `lo` فتعلق الحلقة عند إسناد `lo = mid` بلا تقليص"
    },
    distractors: [
      {
        en: "Unsigned subtraction `(hi - lo)` underflows negative whenever index `hi` stands one step above `lo`",
        ar: "يحدث طفحان سالب في الطرح `(hi - lo)` كلما زاد المؤشر `hi` بمقدار واحد فقط عن `lo`"
      },
      {
        en: "Binary search requires `hi` to stay strictly odd at every step so midpoints land on integers",
        ar: "يشترط البحث الثنائي بقاء `hi` عددا فرديا دائما لضمان وقوع المنتصف على عدد صحيح"
      },
      {
        en: "Because `lo + (hi - lo) / 2` evaluates to `hi` instead of `lo`, skipping the final candidate",
        ar: "لأن `lo + (hi - lo) / 2` يعطي `hi` بدلا من `lo` فيتجاوز المرشح الأخير"
      }
    ],
    explanation: {
      en: "When `lo = 4, hi = 5`, `lo + (hi - lo) / 2 = 4`. If `ok(4)` is true and you set `lo = mid`, `lo` stays 4 forever. For last-true with `lo = mid`, round up using `mid = lo + (hi - lo + 1) / 2` (or use `ans` variable with `lo = mid + 1`).",
      ar: "عند `lo = 4, hi = 5` يعطي التقريب للأسفل `mid = 4` فلا يتغير `lo`. عند البحث عن آخر `true` مع `lo = mid` يجب التقريب للأعلى `lo + (hi - lo + 1) / 2` أو حفظ الجواب وتحريك `lo = mid + 1`."
    }
  },

  // unit-cp-number-theory / sess-cnt-sieve-primes (4)
  {
    id: "V2-T4-047",
    unitId: "unit-cp-number-theory",
    sessionId: "sess-cnt-sieve-primes",
    domain: "competitive-programming",
    topic: "Number Theory",
    subtopic: "Sieve Inner Loop Start i*i and Complexity",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In the Sieve of Eratosthenes up to `N`, why can the inner loop for prime `p` safely start crossing out multiples at `p * p` instead of `2 * p`, and what is the sieve's time complexity?",
      ar: "في غربال إراتوستينس حتى `N`، لماذا يبدأ شطب مضاعفات العدد الأولي `p` من `p * p` بدلا من `2 * p`، وما التعقيد الزمني للغربال؟"
    },
    correct: {
      en: "Smaller `k * p` (`k < p`) was already crossed by smaller primes -> `O(N log log N)`",
      ar: "كل مضاعف أصغر `k * p` (`k < p`) شُطب بعامل أولي أصغر مسبقا، فالتعقيد `O(N log log N)`"
    },
    distractors: [
      {
        en: "Composite products `< p * p` remain strictly prime numbers until prime `p` exceeds `sqrt(N)` bounds",
        ar: "تظل المضاعفات الأصغر من `p * p` أعدادا أولية بحد ذاتها حتى يتجاوز `p` الجذر التربيعي للعدد"
      },
      {
        en: "Starting at `p * p` skips even numbers only, reducing total time from `O(N^2)` down to `O(N sqrt(N))`",
        ar: "البدء من `p * p` يتجاوز الأعداد الزوجية فقط، مما يخفض الزمن من `O(N^2)` إلى `O(N sqrt(N))`"
      },
      {
        en: "Starting at `p * p` makes every number marked exactly once, guaranteeing linear `O(N)` runtime for Eratosthenes",
        ar: "يجعل البدء من `p * p` كل عدد مركب يُشطب مرة واحدة فقط فيتحقق زمن خطي `O(N)` لغربال إراتوستينس"
      }
    ],
    explanation: {
      en: "Any composite `k * p` with `2 <= k < p` has a prime divisor `<= k < p`, so it was already marked when processing smaller primes. Summing `N / p` over primes `<= sqrt(N)` yields `O(N log log N)`.",
      ar: "أي عدد `k * p` حيث `k < p` يملك عاملا أوليا أصغر من `p` ولذلك شُطب سابقا. ومجموع `N / p` للأعداد الأولية يعطي `O(N log log N)`."
    }
  },
  {
    id: "V2-T4-048",
    unitId: "unit-cp-number-theory",
    sessionId: "sess-cnt-sieve-primes",
    domain: "competitive-programming",
    topic: "Number Theory",
    subtopic: "Segmented Sieve for Large Ranges",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "A problem asks for all prime numbers in `[L, R]` where `1 <= L <= R <= 10^12` and `R - L <= 10^6`. A plain boolean array of size `10^12` gets MLE. How do you solve it?",
      ar: "تطلب مسألة إيجاد جميع الأعداد الأولية في `[L, R]` حيث `1 <= L <= R <= 10^12` و `R - L <= 10^6`. مصفوفة بحجم `10^12` تعطي MLE؛ كيف تحلها؟"
    },
    correct: {
      en: "Sieve primes `<= sqrt(R)`, then run a Segmented Sieve over a shifted `[L..R]` boolean array",
      ar: "غربلة الأعداد الأولية حتى `sqrt(R)` ثم تطبيق الغربال المجزأ على مصفوفة مزاحة بطول `R - L + 1`"
    },
    distractors: [
      {
        en: "Run deterministic Miller-Rabin inside a single loop from `L` to `R` with an `O(N)` bitset of size `R`",
        ar: "تشغيل اختبار ميلر-رابين داخل حلقة مع تخصيص مصفوفة بتات بحجم `R` كاملا"
      },
      {
        en: "Sieve only up to `10^6` and treat every integer above `10^6` that is odd as prime",
        ar: "تشغيل الغربال حتى `10^6` فقط واعتبار كل عدد فردي أكبر من `10^6` عددا أوليا"
      },
      {
        en: "Factorize each number in `[L, R]` using `O(sqrt(R))` trial division independently",
        ar: "فحص كل عدد في `[L, R]` بالقسمة التجريبية بتعقيد `O(sqrt(R))` لكل عدد على حدة"
      }
    ],
    explanation: {
      en: "Any composite in `[L, R]` has a prime factor `<= sqrt(R) <= 10^6`. Precomputing primes up to `sqrt(R)` and marking their multiples inside `[L, R]` using index `x - L` uses `O(R - L + sqrt(R))` memory and time.",
      ar: "كل عدد مركب حتى `10^12` يمتلك عاملا أوليا لا يتجاوز `10^6`، لذا نشطب مضاعفات تلك الأوليات داخل مصفوفة صغيرة تمثل `[L, R]` بالإزاحة `x - L`."
    }
  },
  {
    id: "V2-T4-049",
    unitId: "unit-cp-number-theory",
    sessionId: "sess-cnt-sieve-primes",
    domain: "competitive-programming",
    topic: "Number Theory",
    subtopic: "Trial Division vs Sieve Tradeoff",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "When should you choose `O(sqrt(N))` trial division over a precomputed SPF sieve?",
      ar: "متى تفضل القسمة التجريبية `O(sqrt(N))` على غربال أصغر عامل أولي (SPF Sieve)؟"
    },
    correct: {
      en: "When factoring one or a few huge numbers up to `10^12`, because an SPF array of size `N` would exceed memory limits",
      ar: "عند تحليل عدد واحد أو أعداد قليلة تصل إلى `10^12` لأن مصفوفة SPF بحجم `N` تتجاوز حد الذاكرة"
    },
    distractors: [
      {
        en: "When answering `10^5` factorization queries for numbers `<= 10^6`, because trial division is faster per query",
        ar: "عند الإجابة عن `10^5` استعلام تحليل لأعداد `<= 10^6` لأن القسمة التجريبية أسرع لكل استعلام"
      },
      {
        en: "Whenever `N` is even, because SPF sieves only work for odd composite numbers",
        ar: "كلما كان `N` زوجيا لأن غربال SPF يعمل فقط للأعداد الفردية المركبة"
      },
      {
        en: "Whenever you need prime exponents, since SPF sieves only count distinct primes without multiplicity",
        ar: "عندما تحتاج إلى أسس العوامل الأولية لأن SPF يحسب الأوليات المتميزة فقط دون تكرارها"
      }
    ],
    explanation: {
      en: "Trial division needs `O(1)` memory and ~`10^6` steps for a single `10^12` integer, whereas SPF requires `O(M)` memory (feasible up to `M ~ 10^7`) and gives `O(log N)` factorization for many queries.",
      ar: "تعمل القسمة التجريبية بذاكرة ثابتة لعدد كبير منفرد حتى `10^12`، بينما يناسب SPF كثرة الاستعلامات ضمن نطاق `M <= 10^7`."
    }
  },
  {
    id: "V2-T4-050",
    unitId: "unit-cp-number-theory",
    sessionId: "sess-cnt-sieve-primes",
    domain: "competitive-programming",
    topic: "Number Theory",
    subtopic: "Divisor Count from Prime Factorization",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "If an integer factors into primes as `n = p1^e1 * p2^e2 * ... * pk^ek`, how many positive divisors `d(n)` does `n` have?",
      ar: "إذا تحلل عدد صحيح إلى عوامله الأولية على الصورة `n = p1^e1 * p2^e2 * ... * pk^ek`، فكم عدد قواسمه الموجبة `d(n)`؟"
    },
    correct: {
      en: "`(e1 + 1) * (e2 + 1) * ... * (ek + 1)`",
      ar: "`(e1 + 1) * (e2 + 1) * ... * (ek + 1)`"
    },
    distractors: [
      {
        en: "`e1 * e2 * ... * ek` because choosing 0 copies of a prime is disallowed",
        ar: "`e1 * e2 * ... * ek` لأن اختيار الأس صفر غير مسموح به"
      },
      {
        en: "`(e1 + e2 + ... + ek) + 1` because exponents combine additively across distinct primes",
        ar: "`(e1 + e2 + ... + ek) + 1` لأن الأسس تُجمع عبر الأوليات المختلفة"
      },
      {
        en: "`2^k` regardless of the exponent values `e1..ek`",
        ar: "`2^k` بغض النظر عن قيم الأسس `e1..ek`"
      }
    ],
    explanation: {
      en: "For each prime `pi`, a divisor can include `pi` between `0` and `ei` times (`ei + 1` independent choices). By the multiplication principle, `d(n) = prod(ei + 1)`.",
      ar: "لكل عامل أولي `pi` يمكن اختيار أس له من `0` إلى `ei` أي `(ei + 1)` خيارا مستقلا، وبمبدأ الضرب نضرب هذه الخيارات معا."
    }
  },

  // unit-cp-number-theory / sess-cnt-binpow-combinatorics (2)
  {
    id: "V2-T4-051",
    unitId: "unit-cp-number-theory",
    sessionId: "sess-cnt-binpow-combinatorics",
    domain: "competitive-programming",
    topic: "Modular Combinatorics",
    subtopic: "Precomputed Factorials and Inverse Factorials",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "To answer `10^5` queries of `C(n, r) mod P` (`n <= 10^6`, prime `P = 10^9 + 7`), how do you precompute `invFact[0..N]` in `O(N + log P)` instead of `O(N log P)`?",
      ar: "للإجابة عن `10^5` استعلام لـ `C(n, r) mod P` (`n <= 10^6` والعدد الأولي `P = 10^9 + 7`)، كيف تحسب `invFact[0..N]` مسبقا في زمن `O(N + log P)` بدلا من `O(N log P)`؟"
    },
    correct: {
      en: "Compute `invFact[N] = modPow(fact[N], P-2, P)`, then loop down `invFact[i-1] = invFact[i]*i % P`",
      ar: "حساب `invFact[N]` بفيرما مرة واحدة، ثم التراجع `invFact[i-1] = invFact[i] * i % P`"
    },
    distractors: [
      {
        en: "Compute `invFact[0] = 1` and sweep forward via `invFact[i] = invFact[i - 1] / i % P` using integer division",
        ar: "حساب `invFact[0] = 1` والتقدم للأمام بالقسمة الصحيحة `invFact[i - 1] / i % P`"
      },
      {
        en: "Build Pascal's triangle of size `10^6 x 10^6` and look up `dp[n][r]` directly in `O(1)`",
        ar: "بناء مثلث باسكال بحجم `10^6 x 10^6` والقراءة من `dp[n][r]` مباشرة بزمن `O(1)`"
      },
      {
        en: "Run `modPow(i, P - 2, P)` inside a loop for every `i` from `1` to `N` and multiply them together",
        ar: "تنفيذ `modPow(i, P - 2, P)` داخل حلقة لكل `i` من `1` إلى `N` وضرب النتائج ببعضها"
      }
    ],
    explanation: {
      en: "Since `1 / (i-1)! = i * (1 / i!)`, a single modular exponentiation at `N` plus a linear backward pass gives all `invFact[0..N]` in `O(N + log P)` time, making each `C(n, r)` query `O(1)`.",
      ar: "بما أن `1/(i-1)! = i / i!`، يكفي رفع `fact[N]` للأس `P-2` مرة واحدة ثم الضرب التراجعي في `i` للحصول على كل المعكوسات المضروبية في زمن خطي."
    }
  },
  {
    id: "V2-T4-052",
    unitId: "unit-cp-number-theory",
    sessionId: "sess-cnt-binpow-combinatorics",
    domain: "competitive-programming",
    topic: "Modular Combinatorics",
    subtopic: "Modular Inverse for Non-Prime Modulus",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why does `modPow(a, M - 2, M)` fail to compute the modular inverse of `a` modulo `M = 10^9`, and what works instead when `gcd(a, M) = 1`?",
      ar: "لماذا يفشل `modPow(a, M - 2, M)` في حساب المعكوس الضربي لـ `a` باقي `M = 10^9`، وما البديل الصحيح عندما يكون `gcd(a, M) = 1`؟"
    },
    correct: {
      en: "Fermat demands prime `M`; use Extended Euclidean Algorithm (`a*x + M*y = 1`) for composite `M`",
      ar: "فيرما تشترط أولية `M`؛ نستخدم خوارزمية إقليدس الموسعة (`a*x + M*y = 1`) للمقياس المركب"
    },
    distractors: [
      {
        en: "It fails because `10^9` is even, and switching the exponent to `M - 1` fixes it for any composite modulus",
        ar: "يفشل لأن `10^9` زوجي، وتغيير الأس إلى `M - 1` يصلحه لأي مقياس مركب"
      },
      {
        en: "No integer can ever have a modular inverse modulo a composite number `M`",
        ar: "لا يوجد معكوس ضربي لأي عدد صحيح على الإطلاق عندما يكون المقياس `M` مركبا"
      },
      {
        en: "Simply divide `M` by `2` before calling `modPow` so Fermat's theorem applies to half the modulus",
        ar: "يكفي قسمة `M` على `2` قبل استدعاء `modPow` لتنطبق مبرهنة فيرما على نصف المقياس"
      }
    ],
    explanation: {
      en: "Fermat's Little Theorem holds only for prime `P`. When `M` is composite and `gcd(a, M) = 1`, Extended GCD finds integer `x` with `a*x + M*y = 1`, giving `x mod M` as the inverse (or Euler's totient `a^(phi(M)-1)`).",
      ar: "تعمل مبرهنة فيرما للأعداد الأولية فقط؛ أما عند المقياس المركب مع `gcd(a, M) = 1` فنستخرج المعكوس بخوارزمية إقليدس الموسعة."
    }
  },

  // unit-cp-range-queries-graphs / sess-crq-fenwick-bit (3)
  {
    id: "V2-T4-053",
    unitId: "unit-cp-range-queries-graphs",
    sessionId: "sess-crq-fenwick-bit",
    domain: "competitive-programming",
    topic: "Range Queries",
    subtopic: "1-Based Indexing in Fenwick Tree",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why are standard Fenwick Trees (Binary Indexed Trees) implemented with 1-based indices (`1..N`) rather than starting at index `0`?",
      ar: "لماذا تُبنى شجرة فينويك (BIT) القياسية بفهرسة تبدأ من `1` (`1..N`) بدلا من البدء من الفهرس `0`؟"
    },
    correct: {
      en: "Because `0 + (0 & -0) == 0` traps the update loop in an infinite loop at index 0",
      ar: "لأن `0 + (0 & -0)` يساوي `0` مما يوقع حلقة التحديث في تكرار لا نهائي عند الفهرس 0"
    },
    distractors: [
      {
        en: "Because negative array indices are required by C++ when querying prefix sum zero",
        ar: "لأن C++ تشترط فهارس سالبة عند الاستعلام عن المجموع البادئ للعنصر الأول"
      },
      {
        en: "Because bit `0` in two's complement cannot distinguish positive integers from floating-point numbers",
        ar: "لأن البت `0` في المتمم الثنائي لا يفرق بين الأعداد الصحيحة والعشرية"
      },
      {
        en: "Because 0-based indexing doubles the memory footprint from `N` to `2N` elements",
        ar: "لأن الفهرسة من 0 تضاعف استهلاك الذاكرة من `N` إلى `2N` عنصر"
      }
    ],
    explanation: {
      en: "The update step advances via `idx += idx & (-idx)`. At `idx = 0`, `0 & 0 = 0`, so `idx` never increases. Using 1-based indexing (`idx` from `1` to `N`) ensures `idx & -idx >= 1`.",
      ar: "تتحرك حلقة التحديث بـ `idx += idx & (-idx)`، وعند الصفر يظل الناتج صفرا إلى الأبد، بينما تضمن الفهرسة من `1` التقدم الدائم."
    }
  },
  {
    id: "V2-T4-054",
    unitId: "unit-cp-range-queries-graphs",
    sessionId: "sess-crq-fenwick-bit",
    domain: "competitive-programming",
    topic: "Range Queries",
    subtopic: "Range Update Point Query via BIT",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How can a single Fenwick Tree support online `add(l, r, v)` range updates and `get(i)` point queries in `O(log N)` each?",
      ar: "كيف يمكن لشجرة فينويك واحدة دعم تحديثات المجال `add(l, r, v)` واستعلامات النقطة `get(i)` عبر الإنترنت بزمن `O(log N)` لكل عملية؟"
    },
    correct: {
      en: "Hold a difference array in BIT: `add(l, r, v)` runs `bit.add(l,+v); bit.add(r+1,-v)`, `get(i)` queries sum",
      ar: "تخزين مصفوفة الفروق: `add(l, r, v)` ينفذ `add(l,+v)` و `add(r+1,-v)` و`get(i)` المجموع"
    },
    distractors: [
      {
        en: "Call `bit.add(k, v)` inside a loop for every `k` from `l` to `r` and read `bit[i]` directly",
        ar: "استدعاء `bit.add(k, v)` داخل حلقة لكل `k` من `l` إلى `r` ثم قراءة `bit[i]` مباشرة"
      },
      {
        en: "Store raw values in the BIT and compute `bit.prefixSum(r) - bit.prefixSum(l - 1)` for point queries",
        ar: "تخزين القيم الأصلية في الشجرة وحساب `bit.prefixSum(r) - bit.prefixSum(l - 1)` لاستعلام النقطة"
      },
      {
        en: "A Fenwick Tree is mathematically restricted to point updates only and cannot perform range updates",
        ar: "شجرة فينويك مقصورة رياضيا على تحديث النقاط ولا يمكنها أبدا دعم تحديثات المجالات"
      }
    ],
    explanation: {
      en: "Maintaining the difference array `D` inside a BIT turns range-add `[l, r]` into two point updates on `D` (`O(log N)`) and point lookup `A[i]` into prefix sum `sum(D[1..i])` (`O(log N)`).",
      ar: "بوضع مصفوفة الفروق داخل BIT يتحول تحديث المجال إلى نقطتين `O(log N)`، وتتحول قراءة قيمة العنصر إلى مجموع بادئ `O(log N)`."
    }
  },
  {
    id: "V2-T4-055",
    unitId: "unit-cp-range-queries-graphs",
    sessionId: "sess-crq-fenwick-bit",
    domain: "competitive-programming",
    topic: "Range Queries",
    subtopic: "Fenwick Binary Lifting K-th Order Statistic",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "How do you find the smallest index `idx` whose Fenwick Tree prefix sum is `>= K` (K-th smallest element in a frequency BIT) in `O(log N)` instead of `O(log^2 N)`?",
      ar: "كيف تجد أصغر فهرس `idx` يكون مجموعه البادئ في شجرة فينويك `>= K` (العنصر رقم K) بزمن `O(log N)` بدلا من `O(log^2 N)`؟"
    },
    correct: {
      en: "Binary-lift descending powers of 2, adding `pos += step` when `sum + bit[pos+step] < K`",
      ar: "القفز الثنائي نزولا بقوى 2، بالتقدم `pos += step` ما دام `sum + bit[pos+step] < K`"
    },
    distractors: [
      {
        en: "Run plain `std::lower_bound` calling `prefixSum(mid)` sequentially inside every binary probe",
        ar: "تشغيل بحث ثنائي تقليدي يستدعي دالة `prefixSum(mid)` عند كل نقطة اختبار بالمسار"
      },
      {
        en: "Scan `bit[1..N]` sequentially from left to right summing buckets until the total meets `K`",
        ar: "مسح `bit[1..N]` تسلسليا من اليسار إلى اليمين وجمع القيم حتى بلوغ `K`"
      },
      {
        en: "Sort `bit[]` in place after each insertion so `bit[K]` always holds the answer",
        ar: "فرز المصفوفة `bit[]` موضعيا بعد كل إدراج ليبقى الجواب دائما في `bit[K]`"
      }
    ],
    explanation: {
      en: "Because `bit[pos + 2^p]` already stores the sum of `(pos, pos + 2^p]` whenever `pos` is a multiple of `2^(p+1)`, descending powers of 2 accumulate the prefix sum in a single `O(log N)` pass.",
      ar: "تخزن عقدة `bit[pos + 2^p]` مجموع المجال التالي مباشرة؛ لذا فإن إنقاص قوى الاثنين تدريجيا يحسب المجموع البادئ ويجد الفهرس في تمريرة واحدة `O(log N)`."
    }
  },

  // unit-cp-range-queries-graphs / sess-crq-segment-lazy (3)
  {
    id: "V2-T4-056",
    unitId: "unit-cp-range-queries-graphs",
    sessionId: "sess-crq-segment-lazy",
    domain: "competitive-programming",
    topic: "Segment Trees & Lazy",
    subtopic: "Associative Non-Commutative Merge",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "What algebraic property must a binary combine operation `merge(left, right)` satisfy to work correctly in a Segment Tree (for example, maximum subarray sum or matrix multiplication)?",
      ar: "ما الخاصية الجبرية التي يجب أن تحققها عملية الدمج الثنائية `merge(left, right)` لتعمل بشكل صحيح في شجرة القطع (مثل أقصى مجموع لقطعة جزئية أو ضرب المصفوفات)؟"
    },
    correct: {
      en: "Associativity (`(A * B) * C == A * (B * C)`), even if the operation is NOT commutative",
      ar: "التجميعية (`(A * B) * C == A * (B * C)`)، حتى لو لم تكن العملية إبدالية"
    },
    distractors: [
      {
        en: "Invertibility, so any suffix answer can be obtained by subtracting a prefix from the total",
        ar: "وجود معكوس، بحيث يمكن طرح المجموع البادئ من الكل للحصول على أي مجال"
      },
      {
        en: "Commutativity (`A * B == B * A`), otherwise left and right children cannot be merged",
        ar: "الإبدالية (`A * B == B * A`)، وإلا لا يمكن دمج الابن الأيسر مع الأيمن"
      },
      {
        en: "Distributivity over division so lazy tags can scale child segments proportionally",
        ar: "التوزيعية على القسمة لكي توزع وسوم الكسل التحديثات على الأبناء"
      }
    ],
    explanation: {
      en: "A Segment Tree preserves left-to-right order (`merge(leftResult, rightResult)`), so commutativity is NOT needed (matrices and max-subarray structs are non-commutative!), but associativity is mandatory.",
      ar: "تحافظ شجرة القطع على الترتيب من اليسار إلى اليمين عند الدمج؛ لذا لا تشترط الإبدالية بل تكفي التجميعية."
    }
  },
  {
    id: "V2-T4-057",
    unitId: "unit-cp-range-queries-graphs",
    sessionId: "sess-crq-segment-lazy",
    domain: "competitive-programming",
    topic: "Segment Trees & Lazy",
    subtopic: "Composing Multiple Lazy Tags",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "A Lazy Segment Tree supports two updates: `RangeMultiply(l, r, m)` (`x -> x * m`) and `RangeAdd(l, r, a)` (`x -> x + a`), storing an affine tag `(mul, add)` meaning `x -> mul * x + add`. When pushing a new multiplication `* m` onto a node that already has `(mul, add)`, how must its tag update?",
      ar: "تدعم شجرة قطع كسولة الضرب في مجال (`x -> x * m`) والجمع في مجال (`x -> x + a`) بتمثيل وسم خطي `(mul, add)` يعني `x -> mul * x + add`. عند تطبيق ضرب جديد `* m` على عقدة تحمل `(mul, add)`، كيف يُحدّث الوسم؟"
    },
    correct: {
      en: "`mul = mul * m` and `add = add * m`",
      ar: "`mul = mul * m` و `add = add * m`"
    },
    distractors: [
      {
        en: "`mul = mul * m` while `add` stays unchanged because multiplication never touches pending additions",
        ar: "`mul = mul * m` مع إبقاء `add` كما هو لأن الضرب لا يؤثر على الجمع المؤجل"
      },
      {
        en: "`mul = mul + m` and `add = add * m` to preserve evaluation priority",
        ar: "`mul = mul + m` و `add = add * m` للحفاظ على أولوية العمليات"
      },
      {
        en: "Discard `(mul, add)` and overwrite both with `(m, 0)` since multiplication supersedes earlier tags",
        ar: "تجاهل `(mul, add)` واستبدالهما بـ `(m, 0)` لأن الضرب يلغي الوسوم السابقة"
      }
    ],
    explanation: {
      en: "Applying `* m` after `(mul * x + add)` gives `m * (mul * x + add) = (mul * m) * x + (add * m)`. Thus both `mul` and `add` must be multiplied by `m` (modulo P if needed).",
      ar: "تطبيق `* m` بعد `(mul * x + add)` يعطي `(mul * m) * x + (add * m)`، لذا يجب ضرب كل من `mul` و `add` في `m`."
    }
  },
  {
    id: "V2-T4-058",
    unitId: "unit-cp-range-queries-graphs",
    sessionId: "sess-crq-segment-lazy",
    domain: "competitive-programming",
    topic: "Segment Trees & Lazy",
    subtopic: "Segment Tree vs Fenwick Tree Choice",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Why must you use a Segment Tree rather than a plain Fenwick Tree when answering arbitrary `[l, r]` Range Minimum Queries (RMQ) with point updates?",
      ar: "لماذا يجب استخدام شجرة القطع بدلا من شجرة فينويك العادية عند الإجابة عن استعلامات الحد الأدنى لمجال عشوائي `[l, r]` مع تحديثات نقاط؟"
    },
    correct: {
      en: "`min` lacks an inverse operation, so `[1..r]` can't cancel `[1..l-1]` cleanly like sums",
      ar: "`min` لا تملك عملية عكسية، فلا يمكن طرح فترة `[1, l-1]` من `[1, r]` كما نفعل بالجمع"
    },
    distractors: [
      {
        en: "Binary Indexed Fenwick Trees consume `O(N)` per update while Segment Trees always update in `O(1)`",
        ar: "تستغرق شجرة فينويك `O(N)` عند كل تحديث نقطة بينما تنفذ شجرة المقاطع التحديث في زمن `O(1)`"
      },
      {
        en: "Fenwick Trees only store boolean flags and cannot hold signed 32-bit integers",
        ar: "تخزن شجرة فينويك قيما منطقية فقط ولا تقبل الأعداد الصحيحة"
      },
      {
        en: "Segment Trees use a smaller `1 * N` array while Fenwick Trees require `4 * N` nodes",
        ar: "تستخدم شجرة القطع مصفوفة بحجم `1 * N` بينما تحتاج فينويك إلى `4 * N`"
      }
    ],
    explanation: {
      en: "A Fenwick Tree computes prefix aggregates `[1, x]` and relies on an inverse (like subtraction for sum or XOR for XOR) to isolate `[l, r]`. Non-invertible operations like `min`, `max`, or `gcd` require a Segment Tree.",
      ar: "تعتمد شجرة فينويك على وجود معكوس لطرح البادئة `[1, l-1]` من `[1, r]`، أما العمليات غير القابلة للعكس مثل `min` و `max` و `gcd` فتتطلب شجرة القطع."
    }
  },

  // =========================================================================
  // SOFTWARE ENGINEERING (16 questions: V2-T4-059 .. V2-T4-074)
  // =========================================================================

  // unit-se-architecture / sess-se-arch-layered-hexagonal (1)
  {
    id: "V2-T4-059",
    unitId: "unit-se-architecture",
    sessionId: "sess-se-arch-layered-hexagonal",
    domain: "software-engineering",
    topic: "Software Architecture",
    subtopic: "Domain-Owned Ports in Hexagonal Architecture",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In Hexagonal (Ports & Adapters) architecture, who defines the signature and data types of an outbound Port interface like `PaymentGateway`?",
      ar: "في المعمارية السداسية (Ports & Adapters)، من يحدد توقيع واجهة المنفذ الصادر (Outbound Port) مثل `PaymentGateway` وأنواع بياناته؟"
    },
    correct: {
      en: "The core application/domain layer, using domain types so adapters translate external SDK details",
      ar: "طبقة النطاق/التطبيق الأساسية باستخدام أنواع النطاق، بينما تترجم المحولات تفاصيل الحزم الخارجية"
    },
    distractors: [
      {
        en: "The third-party Stripe or PayPal SDK package, so domain entities reuse vendor webhook payloads directly",
        ar: "حزمة الدفع الخارجية مباشرة، حتى تعيد كيانات النطاق استخدام هياكل بيانات المزود كما هي"
      },
      {
        en: "The relational database migration script, which exports generated ORM table rows as the port contract",
        ar: "سكربت ترحيل قاعدة البيانات الذي يصدر صفوف ORM كعقد لواجهة المنفذ"
      },
      {
        en: "The frontend UI component tree, so backend controllers mirror React form field names one-to-one",
        ar: "شجرة مكونات واجهة المستخدم حتى تطابق متحكمات الخادم أسماء حقول النماذج حرفيا"
      }
    ],
    explanation: {
      en: "Ports belong to the inside (hexagon core) and speak the domain's language (`Money`, `OrderId`). External adapters (Stripe, Postgres, REST) implement those ports and absorb third-party schema churn.",
      ar: "تُعرَّف المنافذ داخل نواة النطاق وتستخدم مفاهيمه الخاصة، بينما تتولى المحولات الخارجية تنفيذها وعزل النطاق عن تغيرات المكتبات الخارجية."
    }
  },

  // unit-se-design-principles / sess-sed-srp-ocp (4)
  {
    id: "V2-T4-060",
    unitId: "unit-se-design-principles",
    sessionId: "sess-sed-srp-ocp",
    domain: "software-engineering",
    topic: "Clean Design Principles",
    subtopic: "Open-Closed Principle OCP",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "How does the Open-Closed Principle (OCP) recommend handling a billing service that currently uses a growing `switch (tier)` statement for discount calculation?",
      ar: "كيف يوصي مبدأ الانفتاح/الانغلاق (OCP) بمعالجة خدمة فواتير تعتمد على جملة `switch (tier)` متزايدة لحساب الخصومات؟"
    },
    correct: {
      en: "Depend on a `DiscountPolicy` contract so new tiers add new classes, zero core edits",
      ar: "الاعتماد على واجهة `DiscountPolicy` لإضافة الفئات بأصناف جديدة دون مساس بنواة الفوترة"
    },
    distractors: [
      {
        en: "Seal the billing controller `final` and ban future feature branches across repository rules cleanly",
        ar: "جعل صنف الفوترة نهائيا `final` ومنع إضافة أي فئات خصم مستقبلية في قواعد المستودع تماما"
      },
      {
        en: "Copy and paste the entire billing service class into a new file for every new customer tier",
        ar: "نسخ ولصق صنف الفوترة كاملا في ملف جديد لكل فئة عملاء جديدة"
      },
      {
        en: "Move the `switch` statement into a SQL stored procedure so the application code never opens again",
        ar: "نقل جملة `switch` إلى إجراء مخزن في SQL حتى لا يتغير كود التطبيق"
      }
    ],
    explanation: {
      en: "Open for extension, closed for modification: introducing a polymorphic interface/strategy lets you add new behavior (a new `DiscountPolicy` implementation) without modifying tested orchestration code.",
      ar: "مفتوح للتوسعة ومغلق للتعديل: يتيح التجريد وتعدد الأشكال إضافة سلوكيات جديدة عبر أصناف جديدة دون المساس بالكود الأساسي المختبَر."
    }
  },
  {
    id: "V2-T4-061",
    unitId: "unit-se-design-principles",
    sessionId: "sess-sed-srp-ocp",
    domain: "software-engineering",
    topic: "Clean Design Principles",
    subtopic: "Liskov Substitution Principle LSP",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why does making `Square` inherit from a mutable `Rectangle` (where `setWidth` overrides both width and height) violate the Liskov Substitution Principle (LSP)?",
      ar: "لماذا ينتهك جعل `Square` يرث من `Rectangle` قابل للتعديل (حيث يغير `setWidth` العرض والارتفاع معا) مبدأ استبدال ليسكوف (LSP)؟"
    },
    correct: {
      en: "Callers expecting a `Rectangle` assume width edits keep height fixed - substituting `Square` breaks it",
      ar: "مستخدمو `Rectangle` يفترضون ثبات الارتفاع عند تغيير العرض، فاستبداله بـ `Square` يكسر العقد"
    },
    distractors: [
      {
        en: "Object-oriented compilers forbid subclassing geometric shapes whenever a parent has two integer fields",
        ar: "تمنع المترجمات كائنية التوجه توريث الأشكال الهندسية إذا امتلك الصنف الأب حقلين صحيحين"
      },
      {
        en: "Subclasses in LSP are required to add at least three new public methods beyond the base class",
        ar: "يشترط LSP أن يضيف الصنف الفرعي ثلاث دوال عامة جديدة على الأقل فوق الصنف الأب"
      },
      {
        en: "Inheriting from `Rectangle` prevents `Square` from computing `area()` in `O(1)` time",
        ar: "توريث `Rectangle` يمنع `Square` من حساب المساحة في زمن ثابت `O(1)`"
      }
    ],
    explanation: {
      en: "LSP requires behavioral substitutability: a subtype must honor the base type's postconditions and invariants. A mutable `Square` weakens `Rectangle`'s independent-axis guarantee (unlike immutable value types, where `Square` is safe).",
      ar: "يشترط LSP صحة الاستبدال السلوكي؛ فإذا أخلّ الابن بشروط الأب أو فروضه المتوقعة من المستدعي كُسر المبدأ."
    }
  },
  {
    id: "V2-T4-062",
    unitId: "unit-se-design-principles",
    sessionId: "sess-sed-srp-ocp",
    domain: "software-engineering",
    topic: "Clean Design Principles",
    subtopic: "Interface Segregation Principle ISP",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "What problem does the Interface Segregation Principle (ISP) solve when a `Worker` interface forces a `RobotWorker` class to throw `UnsupportedOperationException` in `eatLunch()`?",
      ar: "ما المشكلة التي يحلها مبدأ عزل الواجهات (ISP) عندما تجبر واجهة `Worker` صنف `RobotWorker` على رمي استثناء غير مدعوم في `eatLunch()`؟"
    },
    correct: {
      en: "Forces empty dummy methods on callers; small role interfaces (`Workable`, `Feedable`) remove dead weight",
      ar: "إجبار العملاء على تنفيذ دوال فارغة لا يحتاجونها؛ تقسيمها لواجهات أدوار صغيرة يمنع العبء"
    },
    distractors: [
      {
        en: "Removing interfaces completely and using raw `Object` casts everywhere eliminates compile-time coupling",
        ar: "إزالة الواجهات تماما واستخدام التحويل القسري من `Object` يلغي الاقتران وقت الترجمة"
      },
      {
        en: "Combining every method in the system into one master interface reduces the number of source files",
        ar: "دمج جميع دوال النظام في واجهة شاملة واحدة يقلل عدد الملفات ويحقق العزل"
      },
      {
        en: "Adding a default empty method body in `RobotWorker` makes the fat interface strictly compliant with ISP",
        ar: "ترك جسم الدالة فارغا في `RobotWorker` يجعل الواجهة الضخمة متوافقة تماما مع ISP"
      }
    ],
    explanation: {
      en: "ISP states that no client should be forced to depend on methods it does not use. Fine-grained role interfaces prevent unused stubs, broken LSP contracts, and unnecessary recompilation.",
      ar: "ينص ISP على عدم إجبار أي صنف على الاعتماد على دوال لا يستخدمها، وذلك بتفكيك الواجهات السمينة إلى واجهات مركزة."
    }
  },
  {
    id: "V2-T4-063",
    unitId: "unit-se-design-principles",
    sessionId: "sess-sed-srp-ocp",
    domain: "software-engineering",
    topic: "Clean Design Principles",
    subtopic: "Dependency Inversion Principle DIP",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "What is the key architectural difference between plain Dependency Injection and the Dependency Inversion Principle (DIP)?",
      ar: "ما الفارق المعماري الجوهري بين حقن التبعيات (Dependency Injection) ومبدأ عكس التبعيات (DIP)؟"
    },
    correct: {
      en: "Reverses source dependencies so high-level policy defines the abstraction low-level code implements",
      ar: "يعكس الاعتماديات فتملك السياسة العليا التجريد المجرد وتنفذه التفاصيل منخفضة المستوى"
    },
    distractors: [
      {
        en: "DIP requires using an annotation-based IoC container framework at runtime rather than constructor parameters",
        ar: "يشترط DIP استخدام إطار عمل IoC يعتمد على التعليقات التوضيحية وقت التشغيل بدلا من تمرير الباني"
      },
      {
        en: "Dependency Injection only works with static singleton classes whereas DIP requires abstract base classes",
        ar: "يعمل حقن التبعيات مع الأصناف الأحادية الساكنة فقط بينما يشترط DIP أصنافا مجردة"
      },
      {
        en: "DIP dictates that low-level database drivers should define and export the domain's business rules",
        ar: "ينص DIP على أن محركات قواعد البيانات منخفضة المستوى هي التي تعرّف قواعد العمل العليا"
      }
    ],
    explanation: {
      en: "You can inject a concrete `MySQLUserRepo` via DI without inverting dependencies. DIP insists that the high-level module depends on an interface it defines (e.g., `UserStore`), and the low-level module depends on that interface.",
      ar: "حقن التبعيات أسلوب لتمرير الاعتماديات، أما DIP فيفرض أن تعتمد الطبقات الدنيا على تجريدات تملكها السياسات العليا لا العكس."
    }
  },

  // unit-se-design-principles / sess-sed-creational-structural (4)
  {
    id: "V2-T4-064",
    unitId: "unit-se-design-principles",
    sessionId: "sess-sed-creational-structural",
    domain: "software-engineering",
    topic: "Design Patterns",
    subtopic: "Factory Method vs Abstract Factory",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "When building a cross-platform UI toolkit where Windows widgets (`WinButton`, `WinCheckbox`) must never be mixed with macOS widgets (`MacButton`, `MacCheckbox`), which creational pattern enforces compatible product families?",
      ar: "عند بناء مكتبة واجهات رسومية متعددة المنصات حيث يجب ألا تختلط عناصر Windows بعناصر macOS، أي نمط إنشائي يضمن توافق عائلة المنتجات؟"
    },
    correct: {
      en: "Abstract Factory",
      ar: "المصنع المجرد (Abstract Factory)"
    },
    distractors: [
      {
        en: "Singleton, storing one shared global widget instance for every screen",
        ar: "النمط الأحادي (Singleton)، بتخزين عنصر واجهة عام مشترك لكل الشاشات"
      },
      {
        en: "Flyweight, sharing mutable click callbacks across different operating systems",
        ar: "الوزن الخفيف (Flyweight)، بمشاركة دوال النقر المتغيرة بين أنظمة التشغيل"
      },
      {
        en: "Chain of Responsibility, forwarding button clicks up to the OS window manager",
        ar: "سلسلة المسؤولية (Chain of Responsibility)، بتمرير النقرات إلى مدير النوافذ"
      }
    ],
    explanation: {
      en: "Factory Method creates one product via subclass/hook; Abstract Factory groups creation methods (`createButton()`, `createCheckbox()`) under one theme/platform factory to guarantee family consistency.",
      ar: "ينشئ Factory Method منتجا واحدا، بينما يوفر Abstract Factory واجهة لإنشاء عائلة متكاملة من المنتجات المتوافقة معا."
    }
  },
  {
    id: "V2-T4-065",
    unitId: "unit-se-design-principles",
    sessionId: "sess-sed-creational-structural",
    domain: "software-engineering",
    topic: "Design Patterns",
    subtopic: "Builder Pattern for Complex Objects",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why use the Builder pattern for an immutable `HttpRequest` with 2 required fields and 8 optional fields (timeout, retries, headers, proxy, etc.)?",
      ar: "لماذا يُستخدم نمط الباني (Builder) لكائن `HttpRequest` غير قابل للتعديل يملك حقلين إلزاميين و8 حقول اختيارية؟"
    },
    correct: {
      en: "Prevents telescoping constructors and validates fields once before freezing immutable state at `build()`",
      ar: "يتجنب البواني الطويلة المتشعبة ويتحقق من الصحة مرة واحدة قبل إنشاء كائن ثابت عند `build()`"
    },
    distractors: [
      {
        en: "It allows callers to mutate the constructed `HttpRequest` fields freely in parallel threads after `build()` returns",
        ar: "يسمح للمستدعين بتعديل حقول `HttpRequest` بحرية عبر خيوط متوازية بعد انتهاء `build()`"
      },
      {
        en: "It guarantees only one `HttpRequest` object can ever exist in JVM or Node heap memory at a time",
        ar: "يضمن وجود كائن `HttpRequest` واحد فقط في الذاكرة طوال وقت تشغيل البرنامج"
      },
      {
        en: "It eliminates the need for network serialization by executing HTTP sockets inside each setter call",
        ar: "يلغي الحاجة إلى التسلسل الشبكي عبر فتح مقبس HTTP داخل كل دالة ضبط"
      }
    ],
    explanation: {
      en: "Builders solve the telescoping-constructor anti-pattern (`new Req(a, b, null, null, 30, ...)`), keep construction readable, validate cross-field invariants in `build()`, and yield a truly immutable product.",
      ar: "يحل Builder مشكلة البوانِي المزدحمة بالمعاملات، ويجمع الحقول الاختيارية بوضوح ثم يتحقق منها وينتج كائنا ثابتا عند `build()`."
    }
  },
  {
    id: "V2-T4-066",
    unitId: "unit-se-design-principles",
    sessionId: "sess-sed-creational-structural",
    domain: "software-engineering",
    topic: "Design Patterns",
    subtopic: "Facade Pattern",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 2,
    question: {
      en: "Which structural pattern best describes a `VideoConverter.convert(file, 'mp4')` class that hides codec probing, audio demuxing, bitrate normalization, and muxing classes behind one clean entry point?",
      ar: "أي نمط هيكلي يصف صنف `VideoConverter.convert(file, 'mp4')` الذي يخفي تعقيد فك الترميز وضبط الصوت والدمج خلف واجهة بسيطة واحدة؟"
    },
    correct: {
      en: "Facade",
      ar: "الواجهة المبسطة (Facade)"
    },
    distractors: [
      {
        en: "Bridge, splitting the abstraction hierarchy from its platform implementation",
        ar: "الجسر (Bridge)، بفصل تسلسل التجريد عن تسلسل التنفيذ"
      },
      {
        en: "Composite, treating individual audio frames and video playlists identically as a tree",
        ar: "المركب (Composite)، بمعاملة الإطارات الفردية وقوائم التشغيل بشكل موحد كشجرة"
      },
      {
        en: "Prototype, cloning an already encoded MP4 byte buffer instead of initializing classes",
        ar: "النموذج الأولي (Prototype)، باستنساخ مخزن MP4 مشفر مسبقا"
      }
    ],
    explanation: {
      en: "Facade provides a simplified high-level interface to a complex subsystem without restricting advanced callers from accessing subsystem classes directly if needed.",
      ar: "يقدم Facade واجهة مبسطة موحدة لنظام فرعي معقد دون منع المستخدمين المتقدمين من الوصول إلى مكوناته الداخلية عند الحاجة."
    }
  },
  {
    id: "V2-T4-067",
    unitId: "unit-se-design-principles",
    sessionId: "sess-sed-creational-structural",
    domain: "software-engineering",
    topic: "Design Patterns",
    subtopic: "Proxy vs Decorator",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 3,
    question: {
      en: "Both Proxy and Decorator implement the same interface as the real object they wrap. What primarily distinguishes a Proxy from a Decorator?",
      ar: "ينفذ كل من الوكيل (Proxy) والمزخرف (Decorator) الواجهة نفسها التي ينفذها الكائن الحقيقي. ما الذي يميز Proxy عن Decorator أساسا؟"
    },
    correct: {
      en: "Proxy governs access/lifecycle (lazy load, auth, cache); Decorator layers extra behaviors dynamically",
      ar: "Proxy يتحكم بالوصول/الحياة (كسول/صلاحية)؛ بينما Decorator يكدس سلوكيات إضافية ديناميكيا"
    },
    distractors: [
      {
        en: "Decorator can only wrap static utility classes, whereas Proxy requires network sockets between caller and target",
        ar: "يغلف Decorator الأصناف الساكنة فقط، بينما يشترط Proxy وجود اتصال شبكي"
      },
      {
        en: "Proxy always alters the method names of the wrapped object to match a legacy schema",
        ar: "يغير Proxy دائما أسماء دوال الكائن المغلّف لتطابق واجهة قديمة"
      },
      {
        en: "Decorator manages the real object's internal creation privately while Proxy always receives it via constructor injection",
        ar: "يدير Decorator إنشاء الكائن الحقيقي داخليا دائما بينما يستقبله Proxy عبر الباني فقط"
      }
    ],
    explanation: {
      en: "While structurally similar, Decorator enhances behavior via flexible recursive wrapping (`new BufferedStream(new GzipStream(file))`), whereas Proxy acts as a surrogate controlling access, caching, or deferred instantiation of its subject.",
      ar: "رغم تشابه البنية، يهدف Decorator لتراكب الميزات على الكائن الممرر، بينما ينوب Proxy عن الهدف للتحكم في الوصول أو تأجيل الإنشاء أو التخزين المؤقت."
    }
  },

  // unit-se-design-principles / sess-sed-behavioral-clean (2)
  {
    id: "V2-T4-068",
    unitId: "unit-se-design-principles",
    sessionId: "sess-sed-behavioral-clean",
    domain: "software-engineering",
    topic: "Design Patterns",
    subtopic: "Command Pattern for Undo and Queuing",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why does encapsulating an operation inside a Command object (`execute()`, `undo()`) solve undo/redo, task queuing, and audit logging cleanly?",
      ar: "لماذا يحل تغليف العملية داخل كائن أمر (`execute()`, `undo()`) ميزات التراجع والإعادة، وجدولة المهام، وسجل التدقيق بشكل أنيق؟"
    },
    correct: {
      en: "Objects wrap requests cleanly so callers queue, log undo history, or reverse steps systematically",
      ar: "تحويل الطلب لكائن يتيح حفظه بمكدس التراجع أو صفه في طابور أو إعادة تنفيذه بانتظام"
    },
    distractors: [
      {
        en: "Command interfaces automatically snapshot the entire process heap before dispatching every method call",
        ar: "واجهات الأوامر تأخذ لقطة ثنائية كاملة من الـ Heap للعملية قبل تنفيذ كل استدعاء دالة تلقائيا"
      },
      {
        en: "Because Command forces every UI button to talk directly to SQL tables without controller decoupling",
        ar: "لأن النمط يجبر كل زر في الواجهة على الاتصال بقاعدة البيانات مباشرة دون وسيط"
      },
      {
        en: "Because Command converts synchronous loops into lock-free GPU kernels",
        ar: "لأن النمط يحول الحلقات المتزامنة تلقائيا إلى مهام متوازية على معالج الرسوميات"
      }
    ],
    explanation: {
      en: "The Command pattern decouples the invoker (button, scheduler) from the receiver by turning actions into first-class objects that carry parameters and inverse state.",
      ar: "يفصل نمط Command المستدعي عن المنفذ بتحويل الإجراء إلى كائن مستقل يمكن حفظه في سجل التراجع أو وضعه في طابور تنفيذ."
    }
  },
  {
    id: "V2-T4-069",
    unitId: "unit-se-design-principles",
    sessionId: "sess-sed-behavioral-clean",
    domain: "software-engineering",
    topic: "Clean Code Judgment",
    subtopic: "Guard Clauses and Shallow Nesting",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "How do guard clauses (early returns) improve a function buried inside four nested `if (valid) { ... } else { return err; }` blocks?",
      ar: "كيف تحسّن جمل الحراسة (Guard Clauses / الإرجاع المبكر) دالة غارقة في أربع طبقات متداخلة من `if/else`؟"
    },
    correct: {
      en: "They handle error/edge conditions up front and keep the main happy path flat at top indentation",
      ar: "تعالج حالات الخطأ والحدود في البداية وتبقي المسار الأساسي مسطحا عند أقل مستوى إزاحة"
    },
    distractors: [
      {
        en: "They make the compiler inline every error branch and double execution speed on all CPU architectures",
        ar: "تجعل المترجم يدمج فروع الخطأ ويضاعف سرعة التنفيذ على كل المعالجات"
      },
      {
        en: "They eliminate the need to write unit tests for invalid inputs because early returns cannot fail",
        ar: "تلغي الحاجة لاختبارات الوحدة للمدخلات الخاطئة لأن الإرجاع المبكر معصوم من الأخطاء"
      },
      {
        en: "They merge multiple return types into one untyped tuple automatically",
        ar: "تدمج عدة أنواع إرجاع مختلفة في بنية غير محددة النوع تلقائيا"
      }
    ],
    explanation: {
      en: "Validating preconditions with early returns (`if (!user) return Err(...)`) removes nested pyramid-of-doom indentation, making invariants explicit and the core logic easy to read.",
      ar: "التحقق من الشروط المسبقة والإرجاع المبكر يزيل التداخل العميق ويجعل منطق الدالة الأساسي واضحا وسهل القراءة."
    }
  },

  // unit-se-sdlc / sess-se-sdlc-waterfall-v (1)
  {
    id: "V2-T4-070",
    unitId: "unit-se-sdlc",
    sessionId: "sess-se-sdlc-waterfall-v",
    domain: "software-engineering",
    topic: "SDLC Models",
    subtopic: "Waterfall Change Control Cost",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "In a strict Waterfall project, why are requirement changes introduced during the Testing phase especially disruptive?",
      ar: "في مشروع يتبع نموذج الشلال (Waterfall) بصرامة، لماذا يكون إدخال تغييرات على المتطلبات أثناء مرحلة الاختبار مكلفا ومربكا للغاية؟"
    },
    correct: {
      en: "Frozen SRS, architecture, code & test plans must all reopen backward sequentially",
      ar: "يلزم إعادة فتح ومراجعة وثائق المتطلبات والمعمارية والكود والاختبارات عبر البوابات السابقة"
    },
    distractors: [
      {
        en: "Waterfall strictly prohibits writing automated unit tests anytime during active source coding phases",
        ar: "يمنع نموذج الشلال تقنيا كتابة اختبارات الوحدات البرمجية أثناء مرحلة كتابة الشيفرة"
      },
      {
        en: "Version control systems like Git cannot create branches in Waterfall projects",
        ar: "لا تستطيع أنظمة التحكم بالإصدار مثل Git إنشاء فروع في مشاريع الشلال"
      },
      {
        en: "Testing in Waterfall happens before any system requirements are ever documented",
        ar: "يتم الاختبار في نموذج الشلال قبل توثيق أي متطلبات للنظام"
      }
    ],
    explanation: {
      en: "Waterfall assumes requirements are stable and frozen early; late changes ripple backward through signed-off design, implementation, and test specifications, incurring heavy rework.",
      ar: "يفترض نموذج الشلال ثبات المتطلبات مبكرا، لذا فإن التغييرات المتأخرة ترتد على التصميم والتنفيذ والاختبارات المعتمدة بتكلفة عالية."
    }
  },

  // unit-se-testing-methodologies / sess-se-tst-tdd-doubles (1)
  {
    id: "V2-T4-071",
    unitId: "unit-se-testing-methodologies",
    sessionId: "sess-se-tst-tdd-doubles",
    domain: "software-engineering",
    topic: "TDD & Test Doubles",
    subtopic: "Dummy vs Spy and State vs Interaction",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "How does a Spy differ from a Dummy test double, and when should you test observable state instead of interaction assertions?",
      ar: "كيف يختلف الجاسوس (Spy) عن الدمية (Dummy) في بدائل الاختبار، ومتى يفضل اختبار الحالة الناتجة بدلا من التحقق من التفاعلات؟"
    },
    correct: {
      en: "Dummy satisfies an unused param while Spy logs calls; check final state unless the call itself is the effect",
      ar: "الدمية تملأ معاملا غير مستعمل والجاسوس يسجل النداءات؛ افحص الحالة إلا إذا كان النداء هو الهدف"
    },
    distractors: [
      {
        en: "A Dummy runs a full in-memory SQL engine while a Spy throws an error on every call",
        ar: "تشغّل الدمية محرك SQL كاملا في الذاكرة بينما يرمي الجاسوس خطأ عند كل استدعاء"
      },
      {
        en: "A Spy replaces the entire production database with live network calls while a Dummy records call arguments",
        ar: "يستبدل الجاسوس قاعدة البيانات باتصال شبكي حقيقي بينما تسجل الدمية معاملات الاستدعاء"
      },
      {
        en: "Interaction assertions should replace every state assertion because private helper call order never changes during refactoring",
        ar: "يجب استبدال كل فحوصات الحالة بفحص التفاعلات لأن ترتيب استدعاء الدوال الخاصة لا يتغير أبدا"
      }
    ],
    explanation: {
      en: "Dummies fill unused signature slots (e.g., an unused `Logger`). Spies record invocations (e.g., verifying an email sender was called once). Checking final state keeps tests resilient to internal refactoring.",
      ar: "تملأ الدمية المعاملات غير المستخدمة، بينما يسجل الجاسوس تفاصيل الاستدعاءات للتحقق من آثار جانبية؛ وفحص الحالة النهائية يمنع هشاشة الاختبارات."
    }
  },

  // unit-se-version-control / sess-se-git-internals-dag (1)
  {
    id: "V2-T4-072",
    unitId: "unit-se-version-control",
    sessionId: "sess-se-git-internals-dag",
    domain: "software-engineering",
    topic: "Git Internals",
    subtopic: "Content-Addressable Hashing and Immutability",
    difficulty: "medium",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "Why does amending a commit message (`git commit --amend`) always produce a brand-new commit hash even though not a single source file changed?",
      ar: "لماذا ينتج تعديل رسالة آخر التزام (`git commit --amend`) بصمة التزام (Hash) جديدة تماما رغم عدم تغير أي ملف كود؟"
    },
    correct: {
      en: "Commit SHA hashes tree, parents, author, timestamp & message - making history immutable",
      ar: "تُحسب بصمة الإيداع من الشجرة والآباء والوقت والرسالة مما يجعل كائنات Git غير قابلة للتغيير"
    },
    distractors: [
      {
        en: "Git assigns fresh random UUIDv4 tokens per CLI invocation independently of snapshot tree file bytes",
        ar: "يولد Git معرفا عشوائيا (UUIDv4) مختلفا مع كل أمر طرفي بغض النظر تماما عن محتوى الالتزام"
      },
      {
        en: "Amending re-compresses every blob in `.git/objects` with a rotating salt key",
        ar: "يعيد التعديل ضغط كل الكائنات الثنائية في `.git/objects` بمفتاح عشوائي متغير"
      },
      {
        en: "Because `HEAD` increments an integer counter stored inside `.git/config` on each edit",
        ar: "لأن مؤشر `HEAD` يزيد عدادا رقميا مخزنا في `.git/config` مع كل تعديل"
      }
    ],
    explanation: {
      en: "Git is a content-addressable store: changing any byte of a commit object (including message or timestamp) yields a different cryptographic hash and a new commit node in the DAG.",
      ar: "يعتمد Git على عنونة المحتوى؛ لذا فإن تغيير أي حرف في الرسالة أو التوقيت ينتج بصمة جديدة وكائن التزام جديدا."
    }
  },

  // unit-se-version-control / sess-se-git-branch-rebase (2)
  {
    id: "V2-T4-073",
    unitId: "unit-se-version-control",
    sessionId: "sess-se-git-branch-rebase",
    domain: "software-engineering",
    topic: "Branching & Rebase",
    subtopic: "Fast-Forward vs Three-Way Merge",
    difficulty: "easy",
    type: "multiple-choice",
    slotIndex: 0,
    question: {
      en: "When `main` has received NO new commits since `feature` branched off, what is the difference between `git merge feature` (default) and `git merge --no-ff feature`?",
      ar: "عندما لا يتلقى الفرع `main` أي التزامات جديدة بعد تفرع `feature` منه، ما الفرق بين `git merge feature` الافتراضي و `git merge --no-ff feature`؟"
    },
    correct: {
      en: "Default merge fast-forwards `main` pointer; `--no-ff` creates an explicit commit keeping branch shape",
      ar: "الدمج الافتراضي يقدم المؤشر سريعا (Fast-Forward)، بينما ينشئ `--no-ff` التزام دمج يحفظ الفرع"
    },
    distractors: [
      {
        en: "Default merge deletes all commit history on `feature`, whereas `--no-ff` refuses to run unless conflicts exist",
        ar: "يحذف الدمج الافتراضي تاريخ التزامات `feature`، بينما يرفض `--no-ff` العمل دون وجود تعارضات"
      },
      {
        en: "`--no-ff` rewrites `feature` commits with new hashes on top of `main` like an interactive rebase",
        ar: "يعيد `--no-ff` كتابة التزامات `feature` ببصمات جديدة فوق `main` مثل Rebase"
      },
      {
        en: "Both commands behave identically because Git only creates merge commits when files collide",
        ar: "يتطابق سلوك الأمرين تماما لأن Git لا ينشئ التزام دمج إلا عند تعارض الملفات"
      }
    ],
    explanation: {
      en: "If `main` is a direct ancestor of `feature`, Git simply advances `main` (fast-forward) with no merge commit. Passing `--no-ff` forces a 2-parent merge commit so you can see and revert the feature group as a unit.",
      ar: "إذا لم يتشعب `main`، يقدم Git المؤشر فقط (Fast-Forward)؛ أما `--no-ff` فيفرض إنشاء التزام دمج يوثق حدود الميزة."
    }
  },
  {
    id: "V2-T4-074",
    unitId: "unit-se-version-control",
    sessionId: "sess-se-git-branch-rebase",
    domain: "software-engineering",
    topic: "Branching & Rebase",
    subtopic: "Golden Rule of Rebasing and Force-With-Lease",
    difficulty: "hard",
    type: "multiple-choice",
    slotIndex: 1,
    question: {
      en: "Why should you NEVER rebase commits that teammates have already pulled from a shared branch, and why is `--force-with-lease` safer than `--force` when updating your own PR branch after a rebase?",
      ar: "لماذا يجب عدم تطبيق `rebase` على التزامات سحبها زملاؤك من فرع مشترك، ولماذا يعد `--force-with-lease` أكثر أمانا من `--force` عند تحديث فرع طلب السحب الخاص بك؟"
    },
    correct: {
      en: "Rebase rewrites shared SHAs breaking peers; `--force-with-lease` aborts if remote shifted unexpectedly",
      ar: "Rebase يغير البصمات فيربك الزملاء؛ و`--force-with-lease` يرفض الدفع لو سبقك زميل بالرفع"
    },
    distractors: [
      {
        en: "Rebasing deletes the local `.git` index permanently, and `--force-with-lease` automatically merges incoming remote edits",
        ar: "يحذف Rebase فهرس `.git` المحلي نهائيا، ويدمج `--force-with-lease` التعديلات البعيدة تلقائيا"
      },
      {
        en: "Rebasing duplicates every binary file in repository history, while `--force` skips running local pre-commit hooks",
        ar: "يضاعف Rebase حجم كل الملفات الثنائية، بينما يتجاوز `--force` خطافات ما قبل الالتزام فقط"
      },
      {
        en: "`--force-with-lease` converts rebased commits back into a fast-forward merge commit without updating remote refs",
        ar: "يحوّل `--force-with-lease` الالتزامات المعاد بناؤها إلى دمج سريع دون تغيير المرجع البعيد"
      }
    ],
    explanation: {
      en: "Rebasing replaces old commits with new hashes; if collaborators based work on the old hashes, everyone hits duplicate commits and painful conflicts. `--force-with-lease` checks that the remote tip matches your last fetched state before overwriting.",
      ar: "يبدل Rebase الالتزامات بأخرى جديدة البصمة مما يربك أي عمل بُني على القديمة؛ ويتحقق `--force-with-lease` من عدم وجود دفع جديد على البعيد قبل الاستبدال."
    }
  }
];

export const TOPUP_DB_CP_SE_V2_BUNDLE = buildScopedQuestions(specs);
