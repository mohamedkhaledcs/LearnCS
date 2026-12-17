using LearnCS.Domain.Assessment;
using LearnCS.Domain.Career;
using LearnCS.Domain.Gamification;
using LearnCS.Domain.Identity;
using LearnCS.Domain.Intelligence;
using LearnCS.Domain.Knowledge;
using LearnCS.Domain.Learning;
using LearnCS.Domain.Platform;
using LearnCS.Domain.Subscriptions;
using LearnCS.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;

namespace LearnCS.Infrastructure.Seeding;

/// <summary>
/// Seeds development data demonstrating the complete LearnCS learner journey.
/// Safe to run multiple times (idempotent checks on slugs/names/codes).
/// </summary>
public static class DataSeeder
{
    private static string? GetConfigOrEnv(IConfiguration? configuration, string envVarName, string configKey)
    {
        var envVal = Environment.GetEnvironmentVariable(envVarName);
        if (!string.IsNullOrWhiteSpace(envVal)) return envVal;
        var cfgVal = configuration?[configKey];
        return string.IsNullOrWhiteSpace(cfgVal) ? null : cfgVal;
    }

    public static async Task SeedAsync(AppDbContext db, IConfiguration? configuration = null)
    {
        await SeedRolesAsync(db);
        await SeedSubscriptionPlansAsync(db);
        await SeedConceptsAndGraphAsync(db);
        await SeedTagsAsync(db);
        await SeedLearningPathAsync(db);
        await SeedAssessmentsAsync(db);
        await SeedProjectsAsync(db);
        await SeedCareerAsync(db);
        await SeedGamificationAsync(db);
        await SeedUsersAsync(db, configuration);
        await CurriculumSeeder.SeedFromJsonIfPresentAsync(db);
    }

    // ─────────────────────────────────────────────────────────────────────────
    // IDENTITY
    // ─────────────────────────────────────────────────────────────────────────
    private static async Task SeedRolesAsync(AppDbContext db)
    {
        var requiredRoles = new[]
        {
            ("SuperAdmin", "Platform owner with unrestricted administrative and curriculum governance"),
            ("Admin", "Platform administrator"),
            ("ContentManager", "Curriculum and question bank author"),
            ("User", "Standard learner account"),
            ("Learner", "Standard learner account")
        };

        var existingNames = await db.Roles
            .Select(r => r.Name.ToLower())
            .ToListAsync();

        var existingSet = new HashSet<string>(existingNames);
        var added = false;

        foreach (var (name, desc) in requiredRoles)
        {
            if (!existingSet.Contains(name.ToLowerInvariant()))
            {
                db.Roles.Add(Role.Create(name, desc, isSystemRole: true));
                added = true;
            }
        }

        if (added)
        {
            await db.SaveChangesAsync();
        }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // KNOWLEDGE GRAPH
    // ─────────────────────────────────────────────────────────────────────────
    private static async Task SeedConceptsAndGraphAsync(AppDbContext db)
    {
        if (await db.Concepts.AnyAsync()) return;

        // Create concepts
        var progBasics = CreateConcept("Programming Basics", "programming-basics", "Programming", ConceptDifficulty.Beginner, "Introduction to programming concepts", 30);
        var variables = CreateConcept("Variables & Data Types", "variables-data-types", "Programming", ConceptDifficulty.Beginner, "Understanding variables, constants, and primitive data types", 45);
        var controlFlow = CreateConcept("Control Flow", "control-flow", "Programming", ConceptDifficulty.Beginner, "If-else, switch statements and conditional logic", 60);
        var loops = CreateConcept("Loops & Iteration", "loops-iteration", "Programming", ConceptDifficulty.Beginner, "for, while, do-while loops and iteration patterns", 60);
        var functions = CreateConcept("Functions & Methods", "functions-methods", "Programming", ConceptDifficulty.Beginner, "Defining and calling functions, parameters, return values", 90);
        var arrays = CreateConcept("Arrays & Lists", "arrays-lists", "Data Structures", ConceptDifficulty.Elementary, "Array operations, indexing, and list data structures", 90);
        var strings = CreateConcept("Strings & Text Processing", "strings-text", "Programming", ConceptDifficulty.Elementary, "String manipulation, pattern matching, and text processing", 60);
        var oop = CreateConcept("Object-Oriented Programming", "oop", "Programming", ConceptDifficulty.Intermediate, "Classes, objects, inheritance, polymorphism, encapsulation", 120);
        var recursion = CreateConcept("Recursion", "recursion", "Programming", ConceptDifficulty.Intermediate, "Recursive thinking, base cases, stack frames", 90);
        var linkedLists = CreateConcept("Linked Lists", "linked-lists", "Data Structures", ConceptDifficulty.Intermediate, "Singly and doubly linked lists, traversal, insertion, deletion", 90);
        var sorting = CreateConcept("Sorting Algorithms", "sorting-algorithms", "Algorithms", ConceptDifficulty.Intermediate, "Bubble, selection, insertion, merge, quick sort", 120);
        var searching = CreateConcept("Searching Algorithms", "searching-algorithms", "Algorithms", ConceptDifficulty.Intermediate, "Linear search, binary search, hash-based lookup", 90);
        var bigO = CreateConcept("Big-O Notation", "big-o-notation", "Algorithms", ConceptDifficulty.Intermediate, "Time and space complexity analysis", 90);
        var databases = CreateConcept("Databases Introduction", "databases-intro", "Databases", ConceptDifficulty.Elementary, "Relational databases, tables, rows, columns", 60);
        var sql = CreateConcept("SQL Fundamentals", "sql-fundamentals", "Databases", ConceptDifficulty.Intermediate, "SELECT, INSERT, UPDATE, DELETE, joins, aggregations", 120);

        var concepts = new[] { progBasics, variables, controlFlow, loops, functions, arrays, strings,
            oop, recursion, linkedLists, sorting, searching, bigO, databases, sql };

        foreach (var c in concepts) { c.Publish(); db.Concepts.Add(c); }
        await db.SaveChangesAsync();

        // Knowledge Graph Edges (prerequisite relationships)
        var edges = new List<ConceptRelationship>
        {
            // Programming chain
            ConceptRelationship.Create(progBasics.Id, variables.Id, RelationType.Prerequisite),
            ConceptRelationship.Create(variables.Id, controlFlow.Id, RelationType.Prerequisite),
            ConceptRelationship.Create(controlFlow.Id, loops.Id, RelationType.Prerequisite),
            ConceptRelationship.Create(loops.Id, functions.Id, RelationType.Prerequisite),
            ConceptRelationship.Create(functions.Id, arrays.Id, RelationType.Prerequisite),
            ConceptRelationship.Create(functions.Id, strings.Id, RelationType.Prerequisite),
            ConceptRelationship.Create(arrays.Id, oop.Id, RelationType.Prerequisite),
            ConceptRelationship.Create(functions.Id, recursion.Id, RelationType.Prerequisite),
            ConceptRelationship.Create(arrays.Id, linkedLists.Id, RelationType.Prerequisite),
            ConceptRelationship.Create(arrays.Id, sorting.Id, RelationType.Prerequisite),
            ConceptRelationship.Create(arrays.Id, searching.Id, RelationType.Prerequisite),
            ConceptRelationship.Create(sorting.Id, bigO.Id, RelationType.BuildsOn),
            ConceptRelationship.Create(searching.Id, bigO.Id, RelationType.BuildsOn),
            // Related
            ConceptRelationship.Create(oop.Id, databases.Id, RelationType.Related),
            ConceptRelationship.Create(databases.Id, sql.Id, RelationType.Prerequisite),
        };

        db.ConceptRelationships.AddRange(edges);
        await db.SaveChangesAsync();

        // Learning Objectives
        var objectives = new[]
        {
            LearningObjective.Create(variables.Id, "Declare variables of different types", BloomLevel.Apply, displayOrder: 1),
            LearningObjective.Create(variables.Id, "Explain the difference between mutable and immutable values", BloomLevel.Understand, displayOrder: 2),
            LearningObjective.Create(functions.Id, "Write reusable functions with parameters and return values", BloomLevel.Apply, displayOrder: 1),
            LearningObjective.Create(recursion.Id, "Identify base cases and recursive cases", BloomLevel.Analyze, displayOrder: 1),
            LearningObjective.Create(sorting.Id, "Implement bubble sort and explain its O(n²) complexity", BloomLevel.Evaluate, displayOrder: 1),
        };

        db.LearningObjectives.AddRange(objectives);
        await db.SaveChangesAsync();
    }

    private static Concept CreateConcept(string title, string slug, string category,
        ConceptDifficulty difficulty, string? desc, int? mins)
        => Concept.Create(title, slug, category, difficulty, desc, mins);

    // ─────────────────────────────────────────────────────────────────────────
    // TAGS
    // ─────────────────────────────────────────────────────────────────────────
    private static async Task SeedTagsAsync(AppDbContext db)
    {
        if (await db.Tags.AnyAsync()) return;

        var tags = new[]
        {
            Tag.Create("Beginner Friendly", "beginner-friendly", "#22c55e"),
            Tag.Create("Core Concept", "core-concept", "#3b82f6"),
            Tag.Create("Practice Heavy", "practice-heavy", "#f59e0b"),
            Tag.Create("Theory", "theory", "#8b5cf6"),
            Tag.Create("Algorithm", "algorithm", "#ef4444"),
        };

        db.Tags.AddRange(tags);
        await db.SaveChangesAsync();
    }

    // ─────────────────────────────────────────────────────────────────────────
    // LEARNING PATH
    // ─────────────────────────────────────────────────────────────────────────
    private static async Task SeedLearningPathAsync(AppDbContext db)
    {
        if (await db.LearningPaths.AnyAsync()) return;

        var path = LearningPath.Create(
            "CS Foundations",
            "cs-foundations",
            ConceptDifficulty.Beginner,
            estimatedHours: 40,
            "Build a solid foundation in Computer Science, from basic programming through data structures and algorithms."
        );
        path.Publish();
        db.LearningPaths.Add(path);
        await db.SaveChangesAsync();

        // Track 1: Programming Fundamentals
        var track1 = Track.Create(path.Id, "Programming Fundamentals", 1,
            "Master the core building blocks of programming");
        db.Tracks.Add(track1);
        await db.SaveChangesAsync();

        // Module 1.1: Getting Started
        var mod1 = Module.Create(track1.Id, "Getting Started with Programming", 1, estimatedMinutes: 90);
        db.Modules.Add(mod1);
        await db.SaveChangesAsync();

        var varConcept = await db.Concepts.FirstAsync(c => c.Slug == "variables-data-types");
        var cfConcept = await db.Concepts.FirstAsync(c => c.Slug == "control-flow");
        var loopConcept = await db.Concepts.FirstAsync(c => c.Slug == "loops-iteration");

        var lessons1 = new[]
        {
            Lesson.Create(mod1.Id, "What is Programming?", "what-is-programming", LessonType.Text, 1, 15),
            Lesson.Create(mod1.Id, "Variables and Data Types", "variables-data-types-lesson", LessonType.Text, 2, 30, varConcept.Id),
            Lesson.Create(mod1.Id, "Making Decisions with If-Else", "if-else-decisions", LessonType.Interactive, 3, 30, cfConcept.Id),
            Lesson.Create(mod1.Id, "Loops and Repetition", "loops-repetition", LessonType.Interactive, 4, 30, loopConcept.Id),
        };

        foreach (var l in lessons1) { l.Publish(); db.Lessons.Add(l); }

        // Module 1.2: Functions
        var mod2 = Module.Create(track1.Id, "Functions and Modularity", 2, estimatedMinutes: 120);
        db.Modules.Add(mod2);
        await db.SaveChangesAsync();

        var funcConcept = await db.Concepts.FirstAsync(c => c.Slug == "functions-methods");
        var recConcept = await db.Concepts.FirstAsync(c => c.Slug == "recursion");

        var lessons2 = new[]
        {
            Lesson.Create(mod2.Id, "Defining Functions", "defining-functions", LessonType.Text, 1, 30, funcConcept.Id),
            Lesson.Create(mod2.Id, "Parameters and Return Values", "params-return", LessonType.Interactive, 2, 30, funcConcept.Id),
            Lesson.Create(mod2.Id, "Introduction to Recursion", "intro-recursion", LessonType.Text, 3, 45, recConcept.Id),
        };

        foreach (var l in lessons2) { l.Publish(); db.Lessons.Add(l); }

        // Track 2: Data Structures & Algorithms
        var track2 = Track.Create(path.Id, "Data Structures & Algorithms", 2,
            "Learn essential data structures and algorithm design");
        db.Tracks.Add(track2);
        await db.SaveChangesAsync();

        var mod3 = Module.Create(track2.Id, "Arrays and Lists", 1, estimatedMinutes: 90);
        db.Modules.Add(mod3);
        await db.SaveChangesAsync();

        var arrayConcept = await db.Concepts.FirstAsync(c => c.Slug == "arrays-lists");
        var sortConcept = await db.Concepts.FirstAsync(c => c.Slug == "sorting-algorithms");

        var lessons3 = new[]
        {
            Lesson.Create(mod3.Id, "Working with Arrays", "working-arrays", LessonType.Interactive, 1, 30, arrayConcept.Id),
            Lesson.Create(mod3.Id, "Sorting Algorithms", "sorting-algorithms-lesson", LessonType.Video, 2, 45, sortConcept.Id),
        };

        foreach (var l in lessons3) { l.Publish(); db.Lessons.Add(l); }

        // Add some learning resources
        var resources = new[]
        {
            LearningResource.Create("Python for Beginners - Full Course", "https://www.youtube.com/watch?v=eWRfhZUzrAc", ResourceType.Video, "Complete beginner Python course", varConcept.Id, 270),
            LearningResource.Create("CS50: Introduction to Computer Science", "https://cs50.harvard.edu/x/", ResourceType.Documentation, "Harvard's famous intro CS course", null, null),
            LearningResource.Create("Visualizing Sorting Algorithms", "https://visualgo.net/en/sorting", ResourceType.Article, "Interactive visualizations of sorting algorithms", sortConcept.Id, 20),
        };

        db.LearningResources.AddRange(resources);
        await db.SaveChangesAsync();
    }

    // ─────────────────────────────────────────────────────────────────────────
    // ASSESSMENTS
    // ─────────────────────────────────────────────────────────────────────────
    private static async Task SeedAssessmentsAsync(AppDbContext db)
    {
        if (await db.Assessments.AnyAsync()) return;

        var varConcept = await db.Concepts.FirstAsync(c => c.Slug == "variables-data-types");
        var cfConcept = await db.Concepts.FirstAsync(c => c.Slug == "control-flow");
        var loopConcept = await db.Concepts.FirstAsync(c => c.Slug == "loops-iteration");
        var funcConcept = await db.Concepts.FirstAsync(c => c.Slug == "functions-methods");
        var arrayConcept = await db.Concepts.FirstAsync(c => c.Slug == "arrays-lists");

        // ── Initial Assessment ───────────────────────────────────────────────
        var initialAssessment = Domain.Assessment.Assessment.Create(
            "Initial Knowledge Assessment",
            AssessmentType.Initial,
            "Helps us understand your current CS knowledge level to recommend the best starting point.",
            timeLimitMinutes: 20,
            passScore: 60
        );
        initialAssessment.Publish();
        db.Assessments.Add(initialAssessment);
        await db.SaveChangesAsync();

        var questions = new List<Question>
        {
            // Variables
            CreateMCQ("What is a variable?", varConcept.Id, QuestionDifficulty.Easy,
                ("A named memory location that stores a value", true),
                ("A fixed constant that never changes", false),
                ("A type of loop", false),
                ("A function parameter only", false)),
            // Data Types
            CreateMCQ("Which of these is NOT a primitive data type?", varConcept.Id, QuestionDifficulty.Easy,
                ("Array", true),
                ("Integer", false),
                ("Boolean", false),
                ("String", false)),
            // Control flow
            CreateMCQ("What does an if-else statement do?", cfConcept.Id, QuestionDifficulty.Easy,
                ("Executes different code blocks based on a condition", true),
                ("Repeats code multiple times", false),
                ("Defines a reusable block of code", false),
                ("Stores a list of values", false)),
            // Loops
            CreateMCQ("A 'for' loop is best used when:", loopConcept.Id, QuestionDifficulty.Easy,
                ("You know the number of iterations in advance", true),
                ("You want to run code forever", false),
                ("You need to define a function", false),
                ("You want to store multiple values", false)),
            // Functions
            CreateMCQ("What is the purpose of a function's return value?", funcConcept.Id, QuestionDifficulty.Medium,
                ("To send a result back to the caller", true),
                ("To repeat the function automatically", false),
                ("To declare a new variable", false),
                ("To stop the program", false)),
            // Functions TF
            CreateTrueFalse("A function can only have one parameter.", funcConcept.Id, false),
            // Arrays
            CreateMCQ("What is the index of the first element in an array?", arrayConcept.Id, QuestionDifficulty.Easy,
                ("0", true),
                ("1", false),
                ("-1", false),
                ("Depends on the language", false)),
            // Arrays
            CreateMCQ("What happens when you access an array index that doesn't exist?", arrayConcept.Id, QuestionDifficulty.Medium,
                ("An error or exception is thrown", true),
                ("It returns 0", false),
                ("It returns null always", false),
                ("The array grows automatically", false)),
            // Sorting
            CreateMCQ("Which sorting algorithm has an average time complexity of O(n log n)?", null, QuestionDifficulty.Hard,
                ("Merge Sort", true),
                ("Bubble Sort", false),
                ("Selection Sort", false),
                ("Insertion Sort", false)),
            // Recursion TF
            CreateTrueFalse("Every recursive function must have a base case to avoid infinite recursion.", null, true),
        };

        foreach (var q in questions) db.Questions.Add(q);
        await db.SaveChangesAsync();

        // Link questions to assessment
        for (int i = 0; i < questions.Count; i++)
        {
            db.AssessmentQuestions.Add(
                AssessmentQuestion.Create(initialAssessment.Id, questions[i].Id, i + 1, 10));
        }
        await db.SaveChangesAsync();

        // ── Concept Quiz: Functions ──────────────────────────────────────────
        var funcQuiz = Domain.Assessment.Assessment.Create(
            "Functions & Recursion Quiz",
            AssessmentType.ConceptQuiz,
            "Test your understanding of functions and recursion.",
            passScore: 70
        );
        funcQuiz.Publish();
        db.Assessments.Add(funcQuiz);
        await db.SaveChangesAsync();
    }

    private static Question CreateMCQ(string text, Guid? conceptId, QuestionDifficulty difficulty,
        (string text, bool correct) a,
        (string text, bool correct) b,
        (string text, bool correct) c,
        (string text, bool correct) d)
    {
        var q = Question.Create(text, QuestionType.MultipleChoice, difficulty, conceptId, defaultPoints: 10);
        var opts = new[] { a, b, c, d };
        for (int i = 0; i < opts.Length; i++)
            q.Options.Add(QuestionOption.Create(q.Id, opts[i].text, opts[i].correct, i + 1));
        return q;
    }

    private static Question CreateTrueFalse(string text, Guid? conceptId, bool correctIsTrue)
    {
        var q = Question.Create(text, QuestionType.TrueFalse, QuestionDifficulty.Easy, conceptId, defaultPoints: 5);
        q.Options.Add(QuestionOption.Create(q.Id, "True", correctIsTrue, 1));
        q.Options.Add(QuestionOption.Create(q.Id, "False", !correctIsTrue, 2));
        return q;
    }

    // ─────────────────────────────────────────────────────────────────────────
    // PROJECTS
    // ─────────────────────────────────────────────────────────────────────────
    private static async Task SeedProjectsAsync(AppDbContext db)
    {
        var specs = new (
            string Title,
            string Slug,
            ProjectDifficulty Difficulty,
            int Hours,
            string Description,
            string Instructions,
            string SkillsJson)[]
        {
            (
                "Build a Simple Calculator",
                "simple-calculator",
                ProjectDifficulty.Beginner,
                3,
                "Create a clean CLI or web calculator handling arithmetic expressions, parentheses, operator precedence, and zero-division guards.",
                """
                ### Objective
                Build an expression calculator that evaluates `+`, `-`, `*`, `/` safely with explicit error handling.

                ### Core Requirements
                1. Implement safe division guarding against zero denominators with a descriptive message.
                2. Handle negative values and operator precedence (`*` and `/` before `+` and `-`).
                3. Keep calculation logic in pure reusable functions separate from UI/CLI input parsing.
                4. Write at least 6 unit test cases covering valid expressions and edge cases.
                """,
                "[\"variables\",\"control-flow\",\"functions\",\"unit-testing\"]"
            ),
            (
                "Implement a To-Do List Manager",
                "todo-list",
                ProjectDifficulty.Beginner,
                5,
                "Build a persistent task manager with add, toggle complete, filter by priority, and edit operations backed by clean state modeling.",
                """
                ### Objective
                Build a stateful To-Do application focusing on clean data structures and deterministic state transitions.

                ### Core Requirements
                1. Model each task explicitly (`id`, `title`, `priority`, `completed`, `createdAt`).
                2. Support filtering (`All`, `Active`, `Completed`) and sorting by priority or creation time.
                3. Persist state locally (`localStorage`, JSON file, or SQLite) without losing tasks across restarts.
                4. Validate non-empty titles and handle invalid input cleanly.
                """,
                "[\"arrays\",\"state-management\",\"crud\",\"persistence\"]"
            ),
            (
                "Sorting Algorithm Visualizer",
                "sorting-visualizer",
                ProjectDifficulty.Intermediate,
                10,
                "Create a step-by-step interactive visualizer comparing Bubble, Insertion, Merge, and Quick Sort with comparison and swap counters.",
                """
                ### Objective
                Turn O(N^2) vs O(N log N) sorting mechanics into live animated bars or array traces with real metrics.

                ### Core Requirements
                1. Animate array comparisons, swaps, and merged writes cleanly with adjustable speed.
                2. Track total **Comparisons**, **Swaps/Writes**, and **Wall/Step Count** on random vs nearly-sorted arrays.
                3. Compare at least two quadratic sorts and two divide-and-conquer sorts (`Merge Sort` / `Quick Sort`).
                4. Document why Merge Sort allocates `O(N)` auxiliary array space while Quick Sort stays in-place `O(log N)` stack space.
                """,
                "[\"sorting\",\"divide-and-conquer\",\"big-o\",\"recursion\"]"
            ),
            (
                "OS CPU Process Scheduler Simulator",
                "process-scheduler-sim",
                ProjectDifficulty.Intermediate,
                12,
                "Simulate FCFS, Non-Preemptive SJF, SRTF, and Round Robin scheduling with Gantt charts and Turnaround/Waiting Time tables.",
                """
                ### Objective
                Implement an Operating Systems CPU scheduling simulator accepting arbitrary `(PID, ArrivalTime, BurstTime)` inputs.

                ### Core Requirements
                1. Generate an ordered execution Gantt timeline including explicit CPU `IDLE` slots.
                2. Compute per-process **Completion Time**, **Turnaround Time (`CT - AT`)**, and **Waiting Time (`TAT - BT`)**.
                3. Support configurable **Time Quantum `q`** for Round Robin and observe context-switch overhead vs latency.
                4. Demonstrate the **Convoy Effect** in FCFS with a worked sample workload in your README.
                """,
                "[\"operating-systems\",\"cpu-scheduling\",\"queues\",\"heaps\"]"
            ),
            (
                "System Analysis & IEEE-830 SRS Blueprint",
                "srs-requirements-blueprint",
                ProjectDifficulty.Intermediate,
                10,
                "Author a complete System Analysis & Requirements pack: TELOS feasibility, Functional/NFR SLAs, DFD Level-1, Decision Table, and Use Cases.",
                """
                ### Objective
                Design a production-grade Software Requirements Specification (SRS) for a real system (e.g., Library Management or Clinic Booking).

                ### Core Requirements
                1. Conduct a **TELOS Feasibility** check with 3-year **Payback / ROI** calculation.
                2. Write at least 8 testable **Functional Requirements** and 5 measurable **NFRs** (e.g., `p95 < 200ms`).
                3. Include a **Context Diagram (Level-0)**, balanced **DFD Level-1**, and a **Decision Table** for business rules.
                4. Attach a **Requirements Traceability Matrix (RTM)** mapping `REQ-ID -> Module -> TestCase-ID`.
                """,
                "[\"system-analysis\",\"requirements-engineering\",\"srs\",\"uml\"]"
            ),
            (
                "Thread-Safe LRU & TTL Cache Engine",
                "concurrent-kv-cache",
                ProjectDifficulty.Advanced,
                16,
                "Build a thread-safe O(1) LRU key-value cache combining Hash Map + Doubly Linked List, TTL expiration, and hit-ratio telemetry.",
                """
                ### Objective
                Engineer an in-memory cache service matching `O(1)` lookup and eviction semantics under concurrent read/write load.

                ### Core Requirements
                1. Combine a Hash Table (`key -> Node*`) with a custom Doubly Linked List for `O(1)` `get`, `put`, and tail eviction.
                2. Add per-key **TTL (Time-To-Live)** expiration and lazy/active cleanup.
                3. Protect mutations against data races using clean lock ordering or sharded mutex buckets.
                4. Benchmark cache hit ratio and throughput across skewed Zipfian keys in your README.
                """,
                "[\"hash-tables\",\"linked-lists\",\"concurrency\",\"caching\"]"
            ),
            (
                "Mini Relational Database Engine",
                "mini-database",
                ProjectDifficulty.Advanced,
                20,
                "Build a simplified storage and query engine supporting CREATE TABLE, INSERT, B-Tree indexed SELECT, WHERE filtering, and WAL durability.",
                """
                ### Objective
                Explore how SQL queries execute beneath the abstraction layer by implementing storage pages, indexing, and parsing.

                ### Core Requirements
                1. Parse basic SQL (`CREATE TABLE`, `INSERT`, `SELECT ... WHERE ...`).
                2. Persist table rows to disk and maintain an in-memory **B-Tree** or sorted primary key index.
                3. Implement an append-only **Write-Ahead Log (WAL)** so uncommitted writes recover safely on restart.
                4. Measure full table scan latency vs indexed lookup latency on 10,000+ rows.
                """,
                "[\"databases\",\"trees\",\"file-systems\",\"indexing\"]"
            ),
            (
                "Distributed URL Shortener Architecture & API",
                "distributed-url-shortener",
                ProjectDifficulty.Advanced,
                18,
                "Design and implement a high-throughput URL shortener with Base62 key generation, Cache-Aside Redis layer, rate limiting, and read replicas.",
                """
                ### Objective
                Translate System Design scalability theory into a runnable backend service and clean architecture document.

                ### Core Requirements
                1. Generate collision-free short codes (`Base62`) for `POST /shorten` and redirect `GET /:code` with `302` or `301` intentionally justified.
                2. Apply **Cache-Aside** caching with negative caching or Bloom filter protection against cache penetration.
                3. Add a **Token Bucket** or sliding-window Rate Limiter per client IP on creation endpoints.
                4. Include capacity math (100M writes/month, read/write ratio, storage estimate, sharding key) in `ARCHITECTURE.md`.
                """,
                "[\"system-design\",\"distributed-systems\",\"caching\",\"rate-limiting\"]"
            ),
            (
                "Dijkstra & BFS Interactive Pathfinding Studio",
                "graph-pathfinder-studio",
                ProjectDifficulty.Intermediate,
                10,
                "Build a grid and weighted graph explorer comparing BFS unweighted traversal against Dijkstra shortest-path relaxation with obstacles and trace costs.",
                """
                ### Objective
                Visualize how Graph Traversal and Priority Queues compute optimal paths on real 2D grids and weighted networks.

                ### Core Requirements
                1. Implement **Breadth-First Search (BFS)** cleanly using a mark-on-push queue for unweighted shortest hop discovery.
                2. Implement **Dijkstra's Algorithm** using a Min-Heap priority queue with lazy stale-entry skipping (`dist > d`).
                3. Support interactive wall placement, weighted terrain weights, and step-by-step visited frontier replay.
                4. Compare visited cell count and runtime between BFS, Dijkstra, and greedy heuristic ordering in your README.
                """,
                "[\"graphs\",\"bfs\",\"dijkstra\",\"heaps\",\"shortest-path\"]"
            ),
            (
                "Recursive-Descent Expression & AST Evaluator",
                "regex-expression-ast-evaluator",
                ProjectDifficulty.Intermediate,
                9,
                "Implement a zero-eval lexer, parser, Abstract Syntax Tree (AST), and evaluator handling variables, functions, and operator precedence.",
                """
                ### Objective
                Understand how compilers tokenize source text, parse recursive grammar cleanly, and evaluate AST nodes safely.

                ### Core Requirements
                1. Write a Tokenizer/Lexer converting raw formulas (`let x = 2 * (3 + 4)^2`) into typed tokens (`NUM`, `IDENT`, `OP`, `LPAREN`).
                2. Build an explicit **Recursive-Descent Parser** producing an Abstract Syntax Tree enforcing unary, power, multiplicative, and additive precedence.
                3. Evaluate AST nodes using a scoped symbol table environment (`Map<string, number>`) with crisp syntax error messages and line columns.
                4. Write 12+ automated tests covering nested parentheses, undefined variables, and malformed expressions.
                """,
                "[\"recursion\",\"trees\",\"stacks\",\"parsing\",\"compilers\"]"
            ),
            (
                "HTTP L7 Reverse Proxy & Token-Bucket Gateway",
                "http-reverse-proxy-rate-limiter",
                ProjectDifficulty.Advanced,
                14,
                "Build an HTTP reverse proxy featuring round-robin/least-connections load balancing, active health checks, response caching, and per-IP rate limits.",
                """
                ### Objective
                Bridge Computer Networking and Backend Systems by routing real HTTP traffic across resilient backend pools.

                ### Core Requirements
                1. Forward inbound HTTP requests across multiple configurable upstream worker nodes with **Round-Robin** and **Least-Connections** strategies.
                2. Implement background `/health` checks ejecting dead backends and cleanly draining connections on shutdown.
                3. Enforce **Token Bucket** or **Sliding Window** per-client rate limiting returning standard `429 Too Many Requests` + `Retry-After`.
                4. Add a lightweight TTL response cache for safe `GET` routes and report `X-Cache: HIT / MISS`.
                """,
                "[\"networking\",\"http\",\"load-balancing\",\"rate-limiting\",\"caching\"]"
            ),
            (
                "E-Commerce 3NF Relational Schema & Analytics SQL",
                "sql-ecommerce-analytics-schema",
                ProjectDifficulty.Intermediate,
                8,
                "Design a strict 3NF PostgreSQL database schema for an online marketplace with composite indexes, ACID checkout transactions, and Window KPI queries.",
                """
                ### Objective
                Apply Relational Algebra, 3NF normalization, MVCC transaction isolation, and B+Tree indexing to realistic analytical and OLTP workloads.

                ### Core Requirements
                1. Author SQL migrations modeling `Customers`, `Products`, `Orders`, and `OrderItems` in **3NF** with price snapshots at purchase time.
                2. Protect concurrent checkout stock deductions against Lost Updates using atomic conditional updates or `SELECT ... FOR UPDATE`.
                3. Write 6 complex queries using `LEFT JOIN`, `GROUP BY/HAVING`, CTEs, and Window Functions (`RANK()`, `SUM() OVER`).
                4. Run `EXPLAIN ANALYZE` before and after creating SARGable composite B+Tree indexes on `(customer_id, created_at)`.
                """,
                "[\"databases\",\"postgresql\",\"sql\",\"normalization\",\"indexing\",\"acid\"]"
            ),
            (
                "Clean Architecture Modular Task API & Test Pyramid",
                "clean-arch-task-api",
                ProjectDifficulty.Intermediate,
                12,
                "Build a Hexagonal / Clean Architecture REST service keeping Domain logic pure behind repository ports, complete with Unit, Integration, and CI checks.",
                """
                ### Objective
                Master SOLID principles, Dependency Inversion, State Machine invariants, and the Testing Pyramid in a realistic service.

                ### Core Requirements
                1. Isolate Core Domain entities and business state transitions (`Draft -> Active -> Archived`) completely from HTTP/ORM imports.
                2. Define clear Repository & Notification **Ports**, backed by concrete Infrastructure Adapters and Dependency Injection.
                3. Achieve high coverage with isolated **Unit Tests** (Arrange-Act-Assert) plus real DB/in-memory **Integration Tests**.
                4. Document two key architectural choices using lightweight **ADR (Architecture Decision Record)** markdown files.
                """,
                "[\"software-engineering\",\"clean-architecture\",\"solid\",\"testing\",\"adr\"]"
            ),
            (
                "CPM Critical Path & Agile Sprint Planner",
                "agile-sprint-cpm-planner",
                ProjectDifficulty.Beginner,
                7,
                "Create a project management planning tool computing Forward/Backward CPM passes, Task Float, 3-Point PERT estimates, and Burnup/WIP health charts.",
                """
                ### Objective
                Turn quantitative Software Project Management theory into an actionable scheduling and forecasting utility.

                ### Core Requirements
                1. Accept a task dependency DAG with durations and run Forward (`ES, EF`) and Backward (`LS, LF`) passes to highlight the **Critical Path (`Float = 0`)**.
                2. Compute **3-Point PERT** expected duration `E = (O + 4M + P) / 6` and 95% confidence ranges per milestone.
                3. Visualize Sprint WIP limits, Throughput, and Average Cycle Time using **Little's Law**.
                4. Include a worked realistic software launch scenario exporting a RACI stakeholder matrix cleanly.
                """,
                "[\"project-management\",\"cpm\",\"pert\",\"agile\",\"graphs\"]"
            ),
            (
                "Automated Unit Test Suite & Coverage Lab",
                "qa-unit-test-coverage-lab",
                ProjectDifficulty.Beginner,
                5,
                "Design and automate a disciplined unit test suite applying AAA structure, Equivalence Partitioning, Boundary Value Analysis, and mocking.",
                """
                ### Objective
                Turn Software Testing & QA fundamentals into executable automated verification across edge cases and failure paths.

                ### Core Requirements
                1. Apply **Equivalence Partitioning** and **Boundary Value Analysis (BVA)** to validate a billing/discount calculation engine.
                2. Structure every test strictly with **Arrange-Act-Assert (AAA)** and zero shared mutable test state.
                3. Mock clock and payment gateway interfaces cleanly to test expiration and failure retries deterministically.
                4. Generate a line & branch coverage report demonstrating > 85% critical-path coverage in your README.
                """,
                "[\"testing\",\"qa\",\"unit-testing\",\"bva\",\"mocking\"]"
            ),
            (
                "CLI Log Parser & Stack Trace Analyzer",
                "cli-log-parser-analyzer",
                ProjectDifficulty.Beginner,
                6,
                "Build a memory-bounded streaming CLI analyzer that parses web server logs, groups error stack traces, and computes latency percentiles.",
                """
                ### Objective
                Practice streaming file I/O, hash aggregation, and string parsing on real server log workloads without loading entire files into RAM.

                ### Core Requirements
                1. Stream multi-megabyte log files line-by-line computing HTTP status histograms (`2xx/4xx/5xx`) and top endpoints.
                2. Compute exact `p50`, `p95`, and `p99` response latency using bounded histograms or streaming sorting.
                3. Filter by timestamp range, severity, or substring and output clean JSON/table summaries.
                4. Include sample anonymized fixture logs and reproducible CLI benchmarks.
                """,
                "[\"algorithms\",\"hash-tables\",\"cli\",\"file-io\",\"parsing\"]"
            ),
            (
                "API Contract & Load Testing Harness",
                "api-contract-load-test-harness",
                ProjectDifficulty.Intermediate,
                11,
                "Create an automated REST API test harness verifying JSON response schemas, idempotency guarantees, HTTP error semantics, and p95 latency under concurrency.",
                """
                ### Objective
                Master Integration Testing, Test Data Isolation, Contract Verification, and Performance Regression checks.

                ### Core Requirements
                1. Validate positive and negative API flows (`200/201/400/401/403/404/429`) against strict JSON Schema assertions.
                2. Run concurrent retry tests confirming **idempotency keys** prevent duplicate resource creation under race conditions.
                3. Implement a lightweight worker-pool load generator reporting throughput (`req/s`), error rate, and `p95/p99` latency.
                4. Export a CI-friendly JUnit/Markdown Quality Gate summary failing automatically when SLA thresholds are breached.
                """,
                "[\"testing\",\"qa\",\"api-testing\",\"load-testing\",\"concurrency\"]"
            ),
            (
                "Resilient Circuit Breaker & Rate Limiter Middleware",
                "circuit-breaker-rate-limiter-mid",
                ProjectDifficulty.Intermediate,
                12,
                "Implement a standalone resilience library combining a 3-state Circuit Breaker (Closed/Open/Half-Open) with Sliding-Window Rate Limiting.",
                """
                ### Objective
                Protect downstream microservices from cascading overload using formal reliability state machines from System Design.

                ### Core Requirements
                1. Implement the **Circuit Breaker** state machine (`Closed -> Open -> Half-Open`) triggered by sliding failure thresholds.
                2. Add Exponential Backoff with Full Jitter around retryable transient failures.
                3. Enforce per-tenant **Sliding-Window Log/Counter** rate limits cleanly under simulated concurrent burst traffic.
                4. Write unit and chaos tests injecting synthetic 503 latency spikes and proving fast-fail protection works.
                """,
                "[\"system-design\",\"resilience\",\"circuit-breaker\",\"rate-limiting\",\"concurrency\"]"
            ),
            (
                "Event-Driven Notification Fan-Out & Dead-Letter Queue",
                "event-driven-notification-dlq",
                ProjectDifficulty.Advanced,
                16,
                "Architect an asynchronous multi-channel notification pipeline with idempotent consumers, exponential backoff retries, and a Dead-Letter Queue inspector.",
                """
                ### Objective
                Solve out-of-order delivery, transient downstream failures, and burst fan-out cleanly using Queue/Worker architecture.

                ### Core Requirements
                1. Accept `POST /notifications` enqueueing work asynchronously with correlation IDs and `202 Accepted`.
                2. Fan out events to Email/SMS/Webhook worker adapters with **per-message idempotency keys** so retries never double-send.
                3. Move exhausted deliveries after `N` exponential retries into a **Dead-Letter Queue (DLQ)** with a manual Replay endpoint.
                4. Document throughput bottlenecks, backpressure strategy, and partition ordering trade-offs in `ARCHITECTURE.md`.
                """,
                "[\"system-design\",\"queues\",\"distributed-systems\",\"idempotency\",\"dlq\"]"
            ),
            (
                "Earned Value Management (EVM) & Risk Forecasting Dashboard",
                "evm-risk-forecasting-engine",
                ProjectDifficulty.Advanced,
                14,
                "Build a Project Management & Quantitative Forecasting platform tracking PV, EV, AC, CPI/SPI variances, EAC cost predictions, and Risk Matrices.",
                """
                ### Objective
                Transform quantitative PMI/Agile governance formulas into an interactive decision-support tool for software leads.

                ### Core Requirements
                1. Calculate **PV, EV, AC, CV, SV, CPI, SPI, EAC**, and **TCPI** across multi-milestone sprint timelines cleanly.
                2. Maintain a dynamic **Risk Register** (`Probability x Impact`, EMV contingency reserve, Mitigate/Avoid/Transfer owners).
                3. Support What-If scope creep vs schedule compression (**Crashing / Fast-Tracking**) simulations showing cost-schedule trade-offs.
                4. Provide CSV/JSON report export and unit-tested EVM formula modules with boundary verification.
                """,
                "[\"project-management\",\"evm\",\"risk-management\",\"agile\",\"forecasting\"]"
            )
        };

        var existingBySlug = await db.Projects.ToDictionaryAsync(p => p.Slug);
        foreach (var spec in specs)
        {
            if (!existingBySlug.TryGetValue(spec.Slug, out var proj))
            {
                proj = Project.Create(spec.Title, spec.Slug, spec.Difficulty, spec.Hours,
                    spec.Description, spec.Instructions, spec.SkillsJson);
                proj.Publish();
                db.Projects.Add(proj);
            }
            else
            {
                proj.UpdateCatalogDetails(spec.Title, spec.Difficulty, spec.Hours,
                    spec.Description, spec.Instructions, spec.SkillsJson);
                if (proj.Status != ProjectStatus.Published) proj.Publish();
            }
        }

        await db.SaveChangesAsync();
    }

    // ─────────────────────────────────────────────────────────────────────────
    // CAREER DISCOVERY
    // ─────────────────────────────────────────────────────────────────────────
    private static async Task SeedCareerAsync(AppDbContext db)
    {
        if (await db.CareerProfiles.AnyAsync()) return;

        // Career profiles
        var backend = CareerProfile.Create("Backend Developer", "backend-developer",
            "Build server-side logic, APIs, databases, and the core systems that power applications.");
        var frontend = CareerProfile.Create("Frontend Developer", "frontend-developer",
            "Create beautiful, interactive user interfaces and web experiences.");
        var data = CareerProfile.Create("Data Scientist", "data-scientist",
            "Extract insights from data using statistics, machine learning, and visualization.");
        var ai = CareerProfile.Create("AI / ML Engineer", "ai-ml-engineer",
            "Build and train machine learning models and AI systems.");
        var mobile = CareerProfile.Create("Mobile Developer", "mobile-developer",
            "Build native or cross-platform mobile applications.");
        var devops = CareerProfile.Create("DevOps Engineer", "devops-engineer",
            "Automate deployment, manage infrastructure, and ensure system reliability.");
        var security = CareerProfile.Create("Cybersecurity Engineer", "cybersecurity-engineer",
            "Protect systems, networks, and data from digital threats.");

        var profiles = new[] { backend, frontend, data, ai, mobile, devops, security };
        db.CareerProfiles.AddRange(profiles);
        await db.SaveChangesAsync();

        // Career questions
        var q1 = CareerQuestion.Create("What type of work excites you most?", 1, categoryTag: "work-style");
        var q1o1 = CareerQuestionOption.Create(q1.Id, "Building APIs and server logic that power applications", 1);
        var q1o2 = CareerQuestionOption.Create(q1.Id, "Designing beautiful and interactive user interfaces", 2);
        var q1o3 = CareerQuestionOption.Create(q1.Id, "Analyzing data to find hidden patterns and insights", 3);
        var q1o4 = CareerQuestionOption.Create(q1.Id, "Training AI models to make intelligent decisions", 4);
        var q1o5 = CareerQuestionOption.Create(q1.Id, "Building apps people use on their phones every day", 5);
        q1.Options.Add(q1o1); q1.Options.Add(q1o2); q1.Options.Add(q1o3);
        q1.Options.Add(q1o4); q1.Options.Add(q1o5);

        var q2 = CareerQuestion.Create("How do you prefer to solve problems?", 2, categoryTag: "problem-solving");
        var q2o1 = CareerQuestionOption.Create(q2.Id, "Writing clean, structured code and system architecture", 1);
        var q2o2 = CareerQuestionOption.Create(q2.Id, "Thinking about how users feel and what looks good", 2);
        var q2o3 = CareerQuestionOption.Create(q2.Id, "Running experiments and analyzing results with data", 3);
        var q2o4 = CareerQuestionOption.Create(q2.Id, "Automating repetitive processes and improving efficiency", 4);
        q2.Options.Add(q2o1); q2.Options.Add(q2o2); q2.Options.Add(q2o3); q2.Options.Add(q2o4);

        var q3 = CareerQuestion.Create("Which of these topics do you enjoy learning about most?", 3, categoryTag: "interests");
        var q3o1 = CareerQuestionOption.Create(q3.Id, "Databases, APIs, and server infrastructure", 1);
        var q3o2 = CareerQuestionOption.Create(q3.Id, "CSS, animations, and user experience design", 2);
        var q3o3 = CareerQuestionOption.Create(q3.Id, "Statistics, probability, and data visualization", 3);
        var q3o4 = CareerQuestionOption.Create(q3.Id, "Neural networks, machine learning algorithms", 4);
        var q3o5 = CareerQuestionOption.Create(q3.Id, "Network security, encryption, and threat analysis", 5);
        q3.Options.Add(q3o1); q3.Options.Add(q3o2); q3.Options.Add(q3o3);
        q3.Options.Add(q3o4); q3.Options.Add(q3o5);

        var questions = new[] { q1, q2, q3 };
        db.CareerQuestions.AddRange(questions);
        await db.SaveChangesAsync();

        // Weighted scores per option to career profile mapping
        // This is the scoring engine, NOT "if A then Backend"
        var scores = new[]
        {
            // Q1 options
            CareerOptionScore.Create(q1o1.Id, backend.Id, 10),
            CareerOptionScore.Create(q1o1.Id, devops.Id, 5),
            CareerOptionScore.Create(q1o2.Id, frontend.Id, 10),
            CareerOptionScore.Create(q1o2.Id, mobile.Id, 5),
            CareerOptionScore.Create(q1o3.Id, data.Id, 10),
            CareerOptionScore.Create(q1o3.Id, ai.Id, 5),
            CareerOptionScore.Create(q1o4.Id, ai.Id, 10),
            CareerOptionScore.Create(q1o4.Id, data.Id, 5),
            CareerOptionScore.Create(q1o5.Id, mobile.Id, 10),
            CareerOptionScore.Create(q1o5.Id, frontend.Id, 3),
            // Q2 options
            CareerOptionScore.Create(q2o1.Id, backend.Id, 10),
            CareerOptionScore.Create(q2o1.Id, devops.Id, 5),
            CareerOptionScore.Create(q2o2.Id, frontend.Id, 10),
            CareerOptionScore.Create(q2o2.Id, mobile.Id, 8),
            CareerOptionScore.Create(q2o3.Id, data.Id, 10),
            CareerOptionScore.Create(q2o3.Id, ai.Id, 7),
            CareerOptionScore.Create(q2o4.Id, devops.Id, 10),
            CareerOptionScore.Create(q2o4.Id, backend.Id, 3),
            // Q3 options
            CareerOptionScore.Create(q3o1.Id, backend.Id, 10),
            CareerOptionScore.Create(q3o1.Id, devops.Id, 7),
            CareerOptionScore.Create(q3o2.Id, frontend.Id, 10),
            CareerOptionScore.Create(q3o2.Id, mobile.Id, 5),
            CareerOptionScore.Create(q3o3.Id, data.Id, 10),
            CareerOptionScore.Create(q3o3.Id, ai.Id, 7),
            CareerOptionScore.Create(q3o4.Id, ai.Id, 10),
            CareerOptionScore.Create(q3o4.Id, data.Id, 5),
            CareerOptionScore.Create(q3o5.Id, security.Id, 10),
            CareerOptionScore.Create(q3o5.Id, devops.Id, 3),
        };

        db.CareerOptionScores.AddRange(scores);
        await db.SaveChangesAsync();
    }

    // ─────────────────────────────────────────────────────────────────────────
    // SUBSCRIPTION PLANS & STARTER PROMO CODES
    // ─────────────────────────────────────────────────────────────────────────
    private static async Task SeedSubscriptionPlansAsync(AppDbContext db)
    {
        var specs = new[]
        {
            (
                Id: "plan-free", Name: "Free", Badge: "Starter", IsPopular: false, DisplayOrder: 1,
                Monthly: 0m, OrigMonthly: (decimal?)null, Annual: 0m, OrigAnnual: (decimal?)null,
                DescEn: "Sequential access to Computer Science foundations, visualizers, diagnostic checks, and daily revision.",
                DescAr: "وصول مجاني متدرج لأساسيات Computer Science مع المحاكيات التفاعلية، والاختبار التشخيصي، والمراجعة اليومية.",
                FeatEn: """["Sequential progression unit-by-unit across foundations","5 daily session & unit assessments","5 AI Mentor messages/day + 1 Daily Revision/day","Beginner practical portfolio projects"]""",
                FeatAr: """["تعلم متدرج وحدة بوحدة (يلزم إتمام الوحدة لفتح التالية)","5 اختبارات وتقييمات يومياً","5 رسائل لمساعد AI يومياً + مراجعة ذكية يومية واحدة","المشاريع العملية المبتدئة (Beginner)"]""",
                EntJson: """{"tier":"free","maxPaths":2,"dailyAssessments":5,"aiMessagesPerDay":5,"dailyRevisions":1,"allowIntermediateProjects":false,"allowAdvancedProjects":false,"certificates":false,"cpPractice":false}"""
            ),
            (
                Id: "plan-mini", Name: "Mini", Badge: "Value Start", IsPopular: false, DisplayOrder: 2,
                Monthly: 9m, OrigMonthly: (decimal?)14m, Annual: 84m, OrigAnnual: (decimal?)132m,
                DescEn: "Fast-track access across Core CS paths, expanded daily quiz caps, Intermediate projects, and AI tutoring.",
                DescAr: "فتح سريع لمسارات CS الأساسية مع سعة يومية مضاعفة للاختبارات ومشاريع Intermediate ومساعد AI.",
                FeatEn: """["Fast-track unlock for Core Paths (Pre-Programming to Algorithms)","15 daily session & unit assessments","30 AI Mentor messages/day + 1 Daily Revision/day","Beginner & Intermediate practical portfolio projects"]""",
                FeatAr: """["فتح فوري للمسارات الأساسية دون انتظار تسلسل الوحدات","15 اختباراً وتقييماً يومياً","30 رسالة لمساعد AI يومياً + مراجعة ذكية يومية","مشاريع Beginner وIntermediate العملية"]""",
                EntJson: """{"tier":"mini","maxPaths":6,"dailyAssessments":15,"aiMessagesPerDay":30,"dailyRevisions":1,"allowIntermediateProjects":true,"allowAdvancedProjects":false,"certificates":false,"cpPractice":false}"""
            ),
            (
                Id: "plan-ready", Name: "Ready", Badge: "Most Popular", IsPopular: true, DisplayOrder: 3,
                Monthly: 19m, OrigMonthly: (decimal?)29m, Annual: 180m, OrigAnnual: (decimal?)288m,
                DescEn: "Full CS curriculum mastery across all 14 tracks including OS, Networks, System Design, Testing QA, and CP.",
                DescAr: "إتقان شامل لجميع المسارات التعليمية الـ 14 بما فيها الأنظمة والشبكات وهندسة النظم وضمان الجودة وCP.",
                FeatEn: """["Fast-track unlock for All 14 CS Learning Paths","40 daily assessments across quizzes & topic pools","120 AI Mentor messages/day + AI GitHub repo validation","All Projects (Beginner to Advanced) + Certificates"]""",
                FeatAr: """["فتح فوري لجميع المسارات التعليمية الـ 14 دون قيود","40 تقييماً واختباراً يومياً","120 رسالة AI يومياً + تحقق الذكاء الاصطناعي للمشاريع","جميع المشاريع (المبتدئة والمتقدمة) + الشهادات الموثقة"]""",
                EntJson: """{"tier":"ready","maxPaths":14,"dailyAssessments":40,"aiMessagesPerDay":120,"dailyRevisions":1,"allowIntermediateProjects":true,"allowAdvancedProjects":true,"certificates":true,"cpPractice":true}"""
            ),
            (
                Id: "plan-high", Name: "High", Badge: "Pro Mastery", IsPopular: false, DisplayOrder: 4,
                Monthly: 34m, OrigMonthly: (decimal?)49m, Annual: 324m, OrigAnnual: (decimal?)490m,
                DescEn: "Unlimited AI Mentor & assessments with priority project review across all 14 Engineering & CS mastery tracks.",
                DescAr: "الباقة الاحترافية بحدود مفتوحة تماماً لمساعد AI والاختبارات ومراجعة المشاريع عبر الـ 14 مساراً.",
                FeatEn: """["Unrestricted Fast-track across All 14 Learning Paths","Unlimited daily unit & session assessments","Unlimited AI Mentor guidance & architecture coaching","All Advanced Projects + Priority Portfolio Review"]""",
                FeatAr: """["وصول مفتوح وفوري لجميع المسارات الـ 14 بلا أي قيود","عدد غير محدود من الاختبارات والتقييمات يومياً","استخدام غير محدود لمساعد AI ومراجعة الكود","أولوية مراجعة المشاريع + كل المزايا الاحترافية"]""",
                EntJson: """{"tier":"high","maxPaths":-1,"dailyAssessments":-1,"aiMessagesPerDay":-1,"dailyRevisions":1,"allowIntermediateProjects":true,"allowAdvancedProjects":true,"certificates":true,"cpPractice":true,"priorityReview":true}"""
            )
        };

        var existingPlans = await db.SubscriptionPlans.ToDictionaryAsync(p => p.Id);
        foreach (var s in specs)
        {
            if (!existingPlans.TryGetValue(s.Id, out var plan))
            {
                db.SubscriptionPlans.Add(SubscriptionPlan.Create(
                    s.Id, s.Name, s.DescEn, s.DescAr,
                    s.Monthly, s.OrigMonthly, s.Annual, s.OrigAnnual,
                    s.FeatEn, s.FeatAr, s.EntJson, s.DisplayOrder, s.Badge, s.IsPopular));
            }
            else if (!plan.EntitlementsJson.Contains("dailyAssessments", StringComparison.Ordinal) ||
                     plan.FeaturesEnJson.Contains("All 9 CS", StringComparison.Ordinal))
            {
                plan.Update(
                    plan.Name,
                    plan.Badge ?? s.Badge,
                    s.DescEn,
                    s.DescAr,
                    plan.MonthlyPrice,
                    plan.OriginalMonthlyPrice,
                    plan.AnnualPrice,
                    plan.OriginalAnnualPrice,
                    s.FeatEn,
                    s.FeatAr,
                    s.EntJson,
                    s.IsPopular,
                    plan.IsActive,
                    s.DisplayOrder
                );
            }
        }

        if (!await db.PromoCodes.AnyAsync())
        {
            db.PromoCodes.AddRange(
                PromoCode.Create("WELCOME20", 20, "LearnCS Community", null, 500, DateTime.UtcNow.AddYears(1)),
                PromoCode.Create("CREATOR30", 30, "Tech Influencer Partner", "plan-ready", 100, DateTime.UtcNow.AddMonths(6))
            );
        }

        await db.SaveChangesAsync();
    }

    // ─────────────────────────────────────────────────────────────────────────
    // GAMIFICATION
    // ─────────────────────────────────────────────────────────────────────────
    private static async Task SeedGamificationAsync(AppDbContext db)
    {
        var specs = new[]
        {
            (Code: "first_unit", Name: "First Steps", TitleAr: "الخطوة الأولى", Desc: "Complete your first learning unit.", DescAr: "أكمل وحدتك التعليمية الأولى.", Trigger: AchievementTrigger.FirstLesson, Xp: 50, Category: "Learning", Threshold: 1),
            (Code: "three_units", Name: "Momentum Builder", TitleAr: "باني الزخم", Desc: "Complete 3 reusable learning units across the curriculum.", DescAr: "أكمل 3 وحدات تعليمية في المنهج.", Trigger: AchievementTrigger.ConceptMastered, Xp: 100, Category: "Learning", Threshold: 3),
            (Code: "ten_units", Name: "Curriculum Explorer", TitleAr: "مستكشف المنهج", Desc: "Complete 10 reusable learning units across paths.", DescAr: "أكمل 10 وحدات تعليمية عبر المسارات.", Trigger: AchievementTrigger.ConceptMastered, Xp: 250, Category: "Learning", Threshold: 10),
            (Code: "quiz_ace", Name: "Precision Master", TitleAr: "إتقان التقييم", Desc: "Score 90% or higher on a lesson mastery quiz.", DescAr: "احصل على 90% فأكثر في اختبار وحدة تعليمية.", Trigger: AchievementTrigger.Custom, Xp: 150, Category: "Mastery", Threshold: 90),
            (Code: "first_assessment", Name: "Quiz Taker", TitleAr: "اجتياز الاختبار", Desc: "Complete your first assessment or diagnostic check.", DescAr: "أكمل أول اختبار تقييمي أو تشخيصي.", Trigger: AchievementTrigger.FirstAssessment, Xp: 100, Category: "Assessment", Threshold: 1),
            (Code: "streak_3", Name: "3-Day Habit", TitleAr: "عادة 3 أيام", Desc: "Study 3 days in a row.", DescAr: "حافظ على التعلم لمدة 3 أيام متتالية.", Trigger: AchievementTrigger.Custom, Xp: 80, Category: "Consistency", Threshold: 3),
            (Code: "streak_7", Name: "On a Roll!", TitleAr: "سلسلة أسبوعية!", Desc: "Study 7 days in a row.", DescAr: "تعلّم لمدة 7 أيام متتالية.", Trigger: AchievementTrigger.StreakDays7, Xp: 200, Category: "Consistency", Threshold: 7),
            (Code: "streak_30", Name: "Dedicated Learner", TitleAr: "المتعلم المثابر", Desc: "Study 30 days in a row.", DescAr: "حافظ على التعلم لمدة 30 يوماً متتالية.", Trigger: AchievementTrigger.StreakDays30, Xp: 500, Category: "Consistency", Threshold: 30),
            (Code: "path_complete", Name: "Path Complete!", TitleAr: "إتمام مسار!", Desc: "Complete an entire learning path.", DescAr: "أكمل مساراً تعليمياً كاملاً.", Trigger: AchievementTrigger.PathCompleted, Xp: 1000, Category: "Mastery", Threshold: 1),
            (Code: "builder", Name: "Builder", TitleAr: "الباني العملي", Desc: "Submit your first project.", DescAr: "قدّم مشروعك العملي الأول.", Trigger: AchievementTrigger.ProjectSubmitted, Xp: 300, Category: "Practice", Threshold: 1),
            (Code: "career_discoverer", Name: "Career Discoverer", TitleAr: "مكتشف المسار المهني", Desc: "Complete the career discovery assessment.", DescAr: "أكمل اختبار اكتشاف المسار المهني.", Trigger: AchievementTrigger.CareerAssessmentCompleted, Xp: 200, Category: "Discovery", Threshold: 1)
        };

        var existing = await db.Achievements.ToListAsync();
        var added = false;

        foreach (var s in specs)
        {
            var match = existing.FirstOrDefault(a =>
                string.Equals(a.Code, s.Code, StringComparison.OrdinalIgnoreCase) ||
                string.Equals(a.Name, s.Name, StringComparison.OrdinalIgnoreCase));

            if (match == null)
            {
                db.Achievements.Add(Achievement.Create(
                    s.Name, s.Desc, s.Trigger, s.Xp,
                    code: s.Code, titleAr: s.TitleAr, descriptionAr: s.DescAr,
                    category: s.Category, threshold: s.Threshold
                ));
                added = true;
            }
            else if (string.IsNullOrWhiteSpace(match.Code))
            {
                // Backfill Code/Arabic metadata via EF change tracker SQL or update helper
                await db.Database.ExecuteSqlInterpolatedAsync($"""
                    UPDATE gamification.achievements
                    SET code = {s.Code},
                        title_ar = COALESCE(title_ar, {s.TitleAr}),
                        description_ar = COALESCE(description_ar, {s.DescAr}),
                        category = COALESCE(category, {s.Category}),
                        threshold = {s.Threshold}
                    WHERE id = {match.Id};
                """);
            }
        }

        if (added)
        {
            await db.SaveChangesAsync();
        }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // SAMPLE USERS & PLATFORM OWNER BOOTSTRAP
    // ─────────────────────────────────────────────────────────────────────────
    private static async Task SeedUsersAsync(AppDbContext db, IConfiguration? configuration)
    {
        var adminRole = await db.Roles.FirstAsync(r => r.Name == "Admin");
        var superAdminRole = await db.Roles.FirstAsync(r => r.Name == "SuperAdmin");
        var userRole = await db.Roles.FirstAsync(r => r.Name == "User");
        var learnerRole = await db.Roles.FirstAsync(r => r.Name == "Learner");

        // Ensure platform owner account (admin@learncs.dev) exists, is active, and holds SuperAdmin + Admin roles
        var admin = await db.Users
            .Include(u => u.UserRoles)
            .FirstOrDefaultAsync(u => u.Email == "admin@learncs.dev");

        if (admin == null)
        {
            var bootstrapPassword = GetConfigOrEnv(configuration, "LEARNCS_DEV_ADMIN_PASSWORD", "Bootstrap:SuperAdminPassword")
                ?? throw new InvalidOperationException(
                    "SuperAdmin bootstrap password is not configured. Set environment variable LEARNCS_DEV_ADMIN_PASSWORD "
                    + "or local secret 'Bootstrap:SuperAdminPassword' (via dotnet user-secrets) before first startup.");
            admin = User.Create("admin", "admin@learncs.dev", BCrypt.Net.BCrypt.HashPassword(bootstrapPassword));
            admin.VerifyEmail();
            db.Users.Add(admin);
            await db.SaveChangesAsync();

            db.UserProfiles.Add(UserProfile.Create(admin.Id, "System", "Admin"));
            db.UserSettings.Add(UserSettings.CreateDefaults(admin.Id));
            db.StudyStreaks.Add(StudyStreak.Create(admin.Id));
        }
        else
        {
            if (admin.AccountStatus != AccountStatus.Active)
            {
                admin.Activate();
            }
            if (!admin.EmailVerified)
            {
                admin.VerifyEmail();
            }
            var resetDevPassword = GetConfigOrEnv(configuration, "LEARNCS_RESET_DEV_ADMIN", "Bootstrap:ResetSuperAdmin");
            if (string.Equals(resetDevPassword, "true", StringComparison.OrdinalIgnoreCase))
            {
                var newPassword = GetConfigOrEnv(configuration, "LEARNCS_DEV_ADMIN_PASSWORD", "Bootstrap:SuperAdminPassword")
                    ?? throw new InvalidOperationException(
                        "SuperAdmin reset is enabled, but LEARNCS_DEV_ADMIN_PASSWORD / Bootstrap:SuperAdminPassword is not set.");
                admin.UpdatePasswordHash(BCrypt.Net.BCrypt.HashPassword(newPassword));
                admin.ClearLockout();
            }
            else if (admin.FailedLoginAttempts > 0 || admin.IsLockedOut())
            {
                admin.ClearLockout();
            }
        }

        if (!await db.UserRoles.AnyAsync(ur => ur.UserId == admin.Id && ur.RoleId == adminRole.Id))
        {
            db.UserRoles.Add(UserRole.Create(admin.Id, adminRole.Id));
        }
        if (!await db.UserRoles.AnyAsync(ur => ur.UserId == admin.Id && ur.RoleId == superAdminRole.Id))
        {
            db.UserRoles.Add(UserRole.Create(admin.Id, superAdminRole.Id));
        }

        // Backfill any existing users that were registered without a persisted UserRole record
        var usersWithoutRoles = await db.Users
            .Where(u => !db.UserRoles.Any(ur => ur.UserId == u.Id))
            .Select(u => u.Id)
            .ToListAsync();

        foreach (var uid in usersWithoutRoles)
        {
            db.UserRoles.Add(UserRole.Create(uid, userRole.Id));
        }

        await db.SaveChangesAsync();

        // Backfill default Free subscription for users without an active UserSubscription record
        var usersWithSub = await db.UserSubscriptions
            .Select(s => s.UserId)
            .ToHashSetAsync();
        var allUserIds = await db.Users.Select(u => u.Id).ToListAsync();
        var subAdded = false;
        foreach (var uid in allUserIds)
        {
            if (!usersWithSub.Contains(uid))
            {
                var isPlatformOwner = uid == admin.Id;
                db.UserSubscriptions.Add(UserSubscription.Create(
                    uid,
                    isPlatformOwner ? "plan-high" : "plan-free",
                    SubscriptionStatus.Active,
                    isPlatformOwner ? "OwnerComplimentary" : "Free",
                    paymentStatus: isPlatformOwner ? "OwnerEntitlement" : "FreeTier"
                ));
                subAdded = true;
            }
        }
        if (subAdded)
        {
            await db.SaveChangesAsync();
        }

        // Seed demo learners only on fresh empty user databases (beyond admin)
        if (await db.Users.CountAsync() > 1) return;

        var devDemoPass1 = GetConfigOrEnv(configuration, "LEARNCS_DEV_LEARNER_PASSWORD", "Bootstrap:DemoLearnerPassword");
        if (string.IsNullOrWhiteSpace(devDemoPass1)) return;
        var ahmed = User.Create("ahmed_learner", "ahmed@learncs.dev", BCrypt.Net.BCrypt.HashPassword(devDemoPass1));
        ahmed.VerifyEmail();
        db.Users.Add(ahmed);
        await db.SaveChangesAsync();

        db.UserRoles.Add(UserRole.Create(ahmed.Id, learnerRole.Id));
        db.UserProfiles.Add(UserProfile.Create(ahmed.Id, "Ahmed", "Mohamed"));
        db.UserSettings.Add(UserSettings.CreateDefaults(ahmed.Id));
        db.UserGoals.Add(UserGoal.Create(ahmed.Id, "Become a Backend Developer", "I want to build REST APIs and work with databases."));
        db.StudyStreaks.Add(StudyStreak.Create(ahmed.Id));
        db.LearnerLevelRecords.Add(LearnerLevelRecord.Create(ahmed.Id));

        var devDemoPass2 = GetConfigOrEnv(configuration, "LEARNCS_DEV_LEARNER2_PASSWORD", "Bootstrap:DemoLearner2Password");
        if (string.IsNullOrWhiteSpace(devDemoPass2))
        {
            await db.SaveChangesAsync();
            return;
        }
        var sara = User.Create("sara_dev", "sara@learncs.dev", BCrypt.Net.BCrypt.HashPassword(devDemoPass2));
        sara.VerifyEmail();
        db.Users.Add(sara);
        await db.SaveChangesAsync();

        db.UserRoles.Add(UserRole.Create(sara.Id, learnerRole.Id));
        db.UserProfiles.Add(UserProfile.Create(sara.Id, "Sara", "Ahmed"));
        db.UserSettings.Add(UserSettings.CreateDefaults(sara.Id));
        db.UserGoals.Add(UserGoal.Create(sara.Id, "Learn Data Science", "I enjoy working with data and want to learn ML."));
        db.StudyStreaks.Add(StudyStreak.Create(sara.Id));
        db.LearnerLevelRecords.Add(LearnerLevelRecord.Create(sara.Id));

        await db.SaveChangesAsync();

        // Enroll Ahmed in CS Foundations
        var path = await db.LearningPaths.FirstOrDefaultAsync(p => p.Slug == "cs-foundations");
        if (path != null)
        {
            db.PathEnrollments.Add(PathEnrollment.Create(ahmed.Id, path.Id));
        }

        // Ahmed has completed first lesson
        var firstLesson = await db.Lessons.OrderBy(l => l.DisplayOrder).FirstOrDefaultAsync();
        if (firstLesson != null)
        {
            var lessonProgress = LessonProgress.Create(ahmed.Id, firstLesson.Id);
            lessonProgress.Start();
            lessonProgress.Complete(900);
            db.LessonProgresses.Add(lessonProgress);

            var varConcept = await db.Concepts.FirstOrDefaultAsync(c => c.Slug == "variables-data-types");
            if (varConcept != null)
            {
                var mastery = ConceptMastery.Create(ahmed.Id, varConcept.Id);
                mastery.UpdateFromEvidence(75, false, "{\"source\":\"lesson\"}");
                db.ConceptMasteries.Add(mastery);
            }

            db.UserXpEvents.Add(UserXpEvent.Create(ahmed.Id, 50, "lesson_completion", firstLesson.Id, "Completed first lesson"));
            db.UserXpEvents.Add(UserXpEvent.Create(ahmed.Id, 10, "daily_login", null, "Daily login bonus"));
        }

        await db.SaveChangesAsync();
    }
}
