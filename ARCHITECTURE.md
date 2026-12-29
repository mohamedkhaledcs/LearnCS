# LearnCS System & Curriculum Architecture

This document defines the complete multi-layer curriculum architecture, learning paths, prerequisite DAG, interactive visualizers, Cognitive AI Mentor pipeline, OAuth 2.0 & billing gateways, administrative governance, and roadmap for LearnCS.

---

## 1. Architectural Philosophy

LearnCS avoids monolithic, siloed courses. In traditional systems, "Arrays" or "Binary Search" are taught separately inside an Algorithms course and duplicated inside a Competitive Programming course, leading to duplicated content and redundant work for learners.

In LearnCS:
- **Canonical Concept:** Every Computer Science subject has **ONE** stable canonical identity (`CanonicalConcept`).
- **Reusable Learning Units:** A concept is decomposed into pedagogical depth layers (`ReusableLearningUnit`).
- **Structured Sessions & Sections:** Each unit contains progressive `UnitSession` modules (`>= 3` per unit) subdivided into `UnitSection` blocks (`theory`, `code`, `interactive`, `pitfalls`, `summary`, plus curated documentation/problem references).
- **Learning Paths & Modules:** Paths do not "own" content; they **reference** reusable units cleanly via `ModuleUnitPlacement`.
- **Unified Progress:** Progress is permanently bound to the global `unitId`. Completing a foundational unit once automatically counts across every path referencing it.
- **Graph-Driven Prerequisites:** Locks and unlocks are computed on the backend from the prerequisite DAG plus active subscription entitlements (`Sequential` on Free vs `Fast-Track` on Mini/Ready/High).

```
CanonicalConcept (e.g. concept-binary-search)
   ├── ReusableLearningUnit [Foundations] (e.g. unit-binary-search-foundations)
   │     ├── 3+ UnitSessions (Theory / Code / Visualizer / Pitfalls / Session Quiz)
   │     └── Referenced by: Algorithms Path & Competitive Programming Path
   └── ReusableLearningUnit [Advanced CP] (e.g. unit-binary-search-on-answer)
         ├── Monotonic Feasibility Predicates
         └── Referenced by: Competitive Programming Path (Requires Foundations)
```

---

## 2. Core Curriculum Graph (Verified Scale)

- **14 Learning Paths**, **42 Modules**, **69 Canonical Concepts**, **80 Reusable Learning Units**, **8 Shared Cross-Path Units**, **247 Study Sessions**, **815 Lesson Sections**.
- **Seed Source of Truth:** `backend/src/LearnCS.Infrastructure/Seeding/curriculum-seed.json` & `question-bank-seed.json`, synced automatically on API startup via `CurriculumSeeder`.

### 2.1 All 14 Registered Learning Paths
1. `pre-programming`: Hardware fundamentals, Von Neumann architecture, binary representation, logic, internet/web fundamentals.
2. `programming-fundamentals`: Variables, memory/pointers, conditions, loops, functions, arrays, recursion, and string/file foundations.
3. `object-oriented-programming`: Classes, encapsulation, inheritance, polymorphism, abstraction/interfaces, composition, and OOP design patterns.
4. `discrete-mathematics`: Propositional/predicate logic, sets/relations, proof methods, counting/combinatorics, recurrences, graphs/trees, modular arithmetic.
5. `data-structures`: Arrays, linked lists, stacks/queues, hash tables, binary trees/BST/heaps, tries, and graph representations.
6. `algorithms`: Asymptotic complexity, searching, sorting, backtracking, greedy algorithms, dynamic programming, graph algorithms (BFS/DFS/Dijkstra/MST).
7. `competitive-programming`: Contest complexity constraints, two pointers & sliding window, prefix sums/difference arrays, binary search on answer, number theory, segment trees & DSU.
8. `databases`: Relational algebra, SQL fundamentals, joins & aggregations, normalization (1NF-BCNF), B+ Tree indexing, ACID transactions & isolation.
9. `operating-systems`: OS architecture, processes/threads, CPU scheduling, concurrency/synchronization, deadlocks, memory & virtual paging, file systems.
10. `computer-networking`: OSI/TCP-IP stack, switching/ARP/VLANs, IP/CIDR/routing, TCP/UDP transport reliability, HTTP/DNS protocols, TLS & sockets.
11. `software-engineering`: SDLC models, requirements & SRS, SOLID principles, clean architecture, version control (Git), CI/CD, maintenance/refactoring.
12. `system-design`: Latency/throughput, caching & CDNs, sharding & replication, load balancing, async queues/event-driven architectures, observability.
13. `software-testing-qa`: Verification vs validation, unit/integration testing, TDD/BDD, mocking/test doubles, API & performance/security QA.
14. `project-management`: Charter/scope & WBS, PERT/CPM critical path estimation, Agile/Scrum ceremonies, Kanban flow & WIP metrics, risk registers & EVM.

---

## 3. Assessment Bank & Security Invariants

- **Scale:** **2,546 Bilingual Questions** across **26 Domains**, mapped via **2,756 Unit Mappings** (minimum **30 mapped questions per unit**, minimum **10 per session**).
- **Anti-Bias Balance:** 4-option slots are balanced evenly (`{ 0: 650, 1: 626, 2: 636, 3: 634 }`) with strict length-bias controls checked by `frontend/scripts/validate-qbank-quality.ts`.
- **Anti-Leak Enforcement:** `GET /curriculum/...` and `POST /api/curriculum/units/{unitId}/quiz/start` strip correct answers and explanations before serialization. Options are randomized per attempt and recently attempted questions (last 3 attempts) are excluded when pool size permits. Passing requires `>= 60%` server-side grading.

---

## 4. Interactive Learning Visualizers (27 Labs)

Governed by `frontend/components/curriculum/interactive-registry.tsx`:
1. `cpu-cycle-visualizer.tsx`: Fetch-Decode-Execute CPU pipeline & registers.
2. `binary-converter-visualizer.tsx`: Base conversions & character encoding.
3. `truth-table-visualizer.tsx`: Boolean logic gates & truth tables.
4. `network-packet-visualizer.tsx`: Encapsulation layers, DNS/HTTP & TCP handshake.
5. `variables-visualizer.tsx`: Typed memory cells & mutations.
6. `loops-visualizer.tsx`: Iteration step tracing & loop invariants.
7. `array-visualizer.tsx`: Contiguous indexing, shifts & sliding/prefix patterns.
8. `recursion-visualizer.tsx`: Call stack frame push/unwind tracing.
9. `memory-heap-visualizer.tsx`: Stack frames, heap allocation & virtual paging.
10. `oop-dispatch-visualizer.tsx`: Class hierarchy & dynamic vtable dispatch.
11. `linked-list-visualizer.tsx`: Node pointer links & insertions/deletions.
12. `stack-visualizer.tsx`: LIFO push/pop/peek state simulator.
13. `queue-visualizer.tsx`: FIFO circular buffer enqueue/dequeue (`queue-visualizer` & `fifo-queue`).
14. `hash-table-visualizer.tsx`: Hashing & collision probing/chaining.
15. `tree-bst-visualizer.tsx`: BST insertion & DFS/BFS traversals.
16. `graph-traversal-visualizer.tsx`: Weighted/unweighted BFS & DFS exploration.
17. `binary-search-visualizer.tsx`: Monotonic `low/mid/high` invariant tracing.
18. `two-pointers-visualizer.tsx`: Dual-index & sliding window array scanning.
19. `sorting-visualizer.tsx`: Step-by-step comparisons, swaps & partitioning.
20. `dp-table-visualizer.tsx`: Bottom-up DP state transition table.
21. `sql-query-visualizer.tsx`: Relational `SELECT / JOIN / GROUP BY` pipeline.
22. `os-scheduler-visualizer.tsx`: FCFS, SJF, Priority & Round Robin Gantt charts.
23. `system-analysis-visualizer.tsx`: Structured requirements & data-flow analysis.
24. `system-design-visualizer.tsx`: Load balancers, caches, queues & replication topology.
25. `git-workflow-visualizer.tsx`: Commits, branches, merges, rebases & CI pipelines.
26. `pm-scheduler-visualizer.tsx`: Critical path, Kanban flow & sprint scheduling.
27. `testing-qa-visualizer.tsx`: Test pyramid, assertions, coverage & QA workflows.

---

## 5. Cognitive AI Mentor & 4-Layer Resilience Engine

Implemented across `LearnCS.Application.Features.AI` and `LearnCS.Infrastructure.AI`:
- **Routing Chain (`ConfigurableLlmProvider` + `AiPipelineStateService`):**
  - Evaluates `Layer 1 (Primary Cloud)` -> `Layer 2 (Secondary Failover)` -> `Layer 3 (Tertiary / Local Ollama)` -> `Layer 4 (LearnCS Cognitive Brain RAG)`.
  - Persists configuration overrides in PostgreSQL (`platform.platform_settings` key `ai.runtime.config`) cleanly without exposing raw secrets in API responses.
  - Enforces per-layer **45-second circuit breakers** (opening immediately on HTTP `429` or after 2 consecutive failures) and normalizes provider endpoints cleanly (`NormalizeOpenAiEndpoint`, `NormalizeGeminiEndpoint`).
- **Pre-Inference Intelligence & Grounding:**
  - `CodeIntelligenceAnalyzer`: Extracts language, estimates Big-O time & space complexity, flags common pitfalls (nested loops, recursion depth, mutation risks), and classifies user intent (`ConceptExplanation`, `CodeDebugAndComplexity`, `Comparison`, `PracticeAndQuiz`, `SocraticHint`, `ProjectCoaching`, `ProgressReview`).
  - `CurriculumKnowledgeService`: Hybrid BM25 + character trigram retrieval across published units, sessions, and projects.
  - `LearnerTwinService`: Summarizes completed units, weak domains, streak, and subscription context for adaptive responses.
- **SSE Streaming & History UX (`/ai` & `UnitAiTutor`):**
  - `POST /api/ai/conversations/{id}/stream` streams `meta` (sources, intent, follow-up chips, static code report), `token` chunks, and `done` completion payloads while enforcing subscription daily AI message quotas cleanly (`HTTP 429` when exceeded; `Regenerate` preserves quota).
- **Local Model Foundry & SFT Exporter (`/admin/ai`, `LocalModelStudioService`):**
  - Inspects local Ollama daemons (`/api/tags`), pulls base GGUF models, generates custom `Modelfile` builds (`learncs-mentor:latest`) enforcing LearnCS Socratic bilingual rules, and exports training JSONL datasets (`ChatML` and `ShareGPT`).

---

## 6. Authentication, OAuth 2.0 & RBAC Governance

- **Identity & Security (`AuthService`, `OAuthService`, `JwtTokenGenerator`):**
  - Standard email/username auth with BCrypt hashing, lockout protection after 5 failed attempts, short-lived JWT Bearer tokens, and rotating 30-day refresh tokens.
  - **OAuth 2.0 (Google & GitHub):** Authorization Code flow with HMAC-SHA256 signed 10-minute `state` payloads, redirect URI binding, open-redirect blocking, automatic user provisioning or verified email linking, and runtime credential management via `AdminIntegrationsController` (`GET/PUT /api/admin/integrations/oauth`).
- **RBAC Tiers:** `SuperAdmin`, `Admin`, `ContentManager` (Curriculum/QBank governance only), and `User`/`Learner`.

---

## 7. Subscriptions, Quotas & Payment Gateways

Located at `/plans`, `/admin/subscriptions`, and `/admin/integrations`:
- **4 Tiers (`SubscriptionQuotaService`):** `plan-free` (Sequential, 5 AI/day, 5 assessments/day, 1 Daily Revision/day, Beginner projects), `plan-mini` (Fast-Track core paths, 30 AI/day, 15 assessments/day, Intermediate projects), `plan-ready` (Fast-Track all 14 paths, 120 AI/day, 40 assessments/day, Advanced projects, AI repo check, Certificates), `plan-high` (Unlimited Fast-Track, assessments & AI, priority review).
- **Single Active Pending Request Invariant:** Enforced transactionally in `SubscriptionsController` and via PostgreSQL partial unique index `ix_subscription_requests_user_active_pending`. Supports "Cancel at Period End" (`cancelAtPeriodEnd`), reverting automatically upon expiry or upgrading immediately once a higher plan is verified.
- **Automated Gateways & Payout Channels (`BillingGatewayService`):**
  - **PayPal REST Orders v2:** `POST /api/subscriptions/paypal/create-order` & `capture` supporting Sandbox and Live modes with automatic subscription activation and promo redemption accounting.
  - **Paymob Accept Egypt:** `POST /api/subscriptions/paymob/initiate` (Card iFrame, Mobile Wallet, Fawry Kiosk) and `POST /api/subscriptions/paymob/webhook` validating the 20-field lexicographical `HMAC-SHA512` signature idempotently.
  - **Configurable Manual Payout Channels:** Fawry code, InstaPay IPA, Vodafone Cash wallet, Airtm email, and PayPal merchant email stored in `platform.platform_settings` (`billing.payment.config`).

---

## 8. Future Platform Roadmap

1. **Custom Fine-Tuned `learncs-mentor` Models (LoRA/QLoRA):** Train compact open-weight bilingual CS tutor models directly on exported `ChatML`/`ShareGPT` datasets from `LocalModelStudioService`, reducing cloud dependency while guaranteeing zero-spoiler Socratic hints.
2. **Sandboxed Multi-Language Code Execution:** Isolated container/WASM runners for `C++`, `Python`, `C#`, and `SQL` exercises and automated test grading inside lessons and Competitive Programming units.
3. **Portfolio GitHub Webhook Grading & AI Mock Interviews:** Automated CI/repo verification for portfolio projects, public shareable graduate transcripts, and interactive System Design + technical interview evaluations.
4. **FSRS Spaced-Repetition Engine & Cloud Production Ops:** Memory-decay adaptive Daily Revision scheduling, collaborative study rooms, and production container orchestration with OpenTelemetry/Prometheus metrics.

---

## 9. Verification & CLI Commands

```powershell
# 1. Backend unit, controller, OAuth, Paymob webhook & AI failover suite (184 tests)
dotnet test backend/LearnCS.sln --no-restore

# 2. Curriculum architecture, QBank balance, punctuation guard & engine tests
cd frontend
npx tsx scripts/validate-architecture.ts
npx tsx scripts/validate-curriculum.ts
npx tsx scripts/validate-qbank-quality.ts
npx tsx scripts/validate-punctuation.ts
npx tsx scripts/test-engine.ts

# 3. Frontend TypeScript compilation & Next.js production build (30 routes)
npx tsc --noEmit
npm run build

# 4. Launch full-stack dev servers & check health
./scripts/dev.ps1
./scripts/health-check.ps1
```
