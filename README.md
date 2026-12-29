# LearnCS - Adaptive Computer Science Learning Operating System

LearnCS is a full-stack, bilingual (**English / Arabic**, LTR & RTL with strict LTR code preservation) Computer Science & Software Engineering learning platform built with **Next.js 16 (App Router + TypeScript)**, **ASP.NET Core (.NET 10)**, and **PostgreSQL 18 (Entity Framework Core)**.

Rather than disconnected video playlists or isolated courses, LearnCS organizes Computer Science as a **canonical, graph-driven mastery system** backed by interactive simulations, a balanced bilingual question bank, portfolio projects, automated billing gateways, and a multi-layer **Cognitive AI Mentor**.

---

## What Has Been Built (Current Platform Milestone)

### 1. Canonical Curriculum Graph & Focused Study Studio
- **Zero Content Duplication**: `CanonicalConcept` -> `ReusableLearningUnit` -> `UnitSession` -> `UnitSection` (`theory`, `code`, `interactive`, `pitfalls`, `summary`, plus curated external documentation/problem references). Completing a shared foundational unit (such as `unit-arrays-foundations` or `unit-binary-search-foundations`) automatically satisfies progress across every track referencing it.
- **Verified Seeded Scale** *(validated by `scripts/validate-architecture.ts` & `scripts/validate-qbank-quality.ts`)*:
  - **14 Learning Paths** across Core Foundations, CS Systems, Algorithms/CP, Software Engineering, System Design, QA Testing, and Project Management (`Pre-Programming Foundations` through `Software Project Management & Delivery`).
  - **42 Modules**, **69 Canonical Concepts**, **80 Reusable Learning Units** (**8** shared cross-path units).
  - **247 Structured Study Sessions** (every unit contains at least 3 progressive sessions) and **815 Lesson Sections**.
  - **27 Interactive Lab Visualizers** (`frontend/components/curriculum/*-visualizer.tsx`) covering CPU Cycles, Binary Conversion, Truth Tables, Network Packets, Memory Heap, OOP Dispatch, Arrays, Linked Lists, Stacks, Queues, Hash Tables, BST/Heaps, Graph Traversals, Binary Search, Two Pointers, Sorting, DP Tables, SQL Query Pipeline, OS Scheduling, System Analysis, System Design, Git Workflow, PM Scheduling, and QA Testing.
  - **Auto-Resume & Wayfinding**: Persists `LastSectionId` via `POST /api/curriculum/units/{unitId}/visit` with live `[Copy]` and `[Run Trace]` code walkthrough consoles and edge section jump rails.

### 2. Balanced Assessment Engine & Anti-Leak Security
- **2,546 Balanced Bilingual Questions** spanning **26 CS Domains** with **2,756 Unit Mappings** (minimum **30 mapped questions per unit** and **10+ per session**).
- Balanced answer distribution (`{ 0: 650, 1: 626, 2: 636, 3: 634 }`) and strict option-length balance to prevent test-taking gaming.
- **Server-Side Grading & Replay Protection**: Correct answers and explanations are stripped before delivery; unit/session quiz starts exclude recently seen questions across the last 3 attempts when pool size permits, shuffle options per attempt, and require achieving the passing threshold (`>= 60%`) to advance.
- **Diagnostic Baseline & Spaced Daily Revision**: Onboarding diagnostic (`/assessment`) calculates domain strengths/weaknesses and recommends target tracks; Daily Revision (`/revision`) enforces a fair **1x/day** XP limit on free/paid tiers.

### 3. Cognitive AI Mentor & 4-Layer Resilience Engine
- **4-Layer Zero-Downtime Pipeline** (`ConfigurableLlmProvider` + `AiPipelineStateService`):
  1. **Layer 1 (Primary Cloud)** -> **Layer 2 (Secondary Failover)** -> **Layer 3 (Tertiary Cloud or Self-Hosted Ollama / LM Studio)** -> **Layer 4 (`LearnCS Cognitive Brain RAG` - always on)**.
  2. Automatic endpoint URL normalization (`OpenAI`, `Groq`, `OpenRouter`, `DeepSeek`, `Together AI`, `Google Gemini`, `Anthropic Claude`, `Ollama`, `LM Studio`), 45-second circuit breakers with immediate trip on HTTP `429`, configurable DB-backed runtime secrets (`PlatformSetting`), and real-time Server-Sent Events (SSE) token streaming.
- **Curriculum Hybrid RAG & Cognitive Tools**:
  - **BM25 + Character Trigram Retrieval (`CurriculumKnowledgeService`)** across all 80 units, 247 sessions, 2,546 QBank topics, and 20 projects.
  - **Static Code Intelligence Analyzer (`CodeIntelligenceAnalyzer`)** (`POST /api/ai/analyze-code`) detecting language, time complexity (`O(N^2)`, `O(N log N)`, `O(log N)`), auxiliary space complexity, and static bug/edge-case pitfalls before LLM inference.
  - **Learner Digital Twin (`LearnerTwinService`)** adapting mentor guidance to the learner's completed units, weak domains, streak, and active subscription tier.
  - **Full Chat Studio (`/ai`) & Session Tutor (`UnitAiTutor`)**: Multi-mode (`Study`, `Explain`, `Hint` without code spoilers, `Revision`, `Quiz`), code drawer, regenerate reply, rename/delete history drawer, follow-up study chips, grounded unit citations, and custom **Neural Prism AI Mentor Logo** (`AiMentorLogo`).
- **Admin AI Governance & Local Model Foundry (`/admin/ai`)**:
  - Configure and live-test L1-L4 providers, reset circuit breakers, inspect live token usage/telemetry, pull or build a custom offline **`learncs-mentor:latest`** Ollama model, and export bilingual **Supervised Fine-Tuning (SFT) JSONL datasets** (`ChatML` and `ShareGPT`) derived from the LearnCS curriculum & question bank.

### 4. Authentication, OAuth 2.0 & RBAC Governance
- Email/username login, password hashing (BCrypt), JWT access tokens + rotating refresh tokens, editable user email, Display Name greeting sync, and country/city/timezone selector (`country-state-city`).
- **Google & GitHub OAuth 2.0 Authorization Code Flow** (`OAuthService` + `AuthController`):
  - HMAC-SHA256 signed anti-CSRF `state` tokens (10-minute expiry), open-redirect sanitization, verified email linking/auto-provisioning, and `/oauth/callback/[provider]` frontend handler.
  - Credentials editable live via Admin Portal without restarts (`/admin/integrations`).
- **Role-Based Access Control (RBAC)**: `SuperAdmin`, `Admin`, `ContentManager`, and `User`/`Learner` roles with dedicated governance views (`/admin`, `/admin/users`, `/admin/curriculum`, `/admin/subscriptions`, `/admin/integrations`, `/admin/ai`).

### 5. Subscriptions, Quotas, Influencer Promos & Payment Gateways
- **4 Meaningful Subscription Tiers** (`plan-free`, `plan-mini`, `plan-ready`, `plan-high`):
  - Real feature differentiation across sequential vs Fast-Track path access, daily AI Mentor quotas (`5`, `30`, `120`, `Unlimited`), daily assessment caps (`5`, `15`, `40`, `Unlimited`), Intermediate/Advanced portfolio project access, AI GitHub repository verification, and certificates.
  - Enforces **at most one active pending upgrade request per user** (`ix_subscription_requests_user_active_pending`), preserves active plans during pending review, supports "Are you sure?" cancel-at-period-end scheduling, and includes creator promo codes (`PromoCode`) with discount percentages, redemption caps, and referral conversion tracking.
- **Automated Gateways & Configurable Merchant Accounts** (`/plans` & `/admin/integrations#payments`):
  - **PayPal REST Orders v2** (`create-order` & `capture`) with Sandbox/Live toggle and instant plan activation.
  - **Paymob Accept Egypt** (Visa/Mastercard iFrame, Mobile Wallet, Fawry Kiosk reference generator) with **HMAC-SHA512 webhook verification** (`/api/subscriptions/paymob/webhook`) for idempotent auto-activation and promo attribution.
  - **DB-Editable Manual Channels**: Fawry service code, InstaPay IPA, Vodafone Cash wallet, Airtm email, and PayPal merchant email fallback.
- **Applied Practice, Gamification & Career**:
  - **20 Portfolio Projects** (`5` Beginner, `9` Intermediate, `6` Advanced) with AI-assisted Git repository alignment check, **7 Career Tracks**, live XP & Study Streaks, and **11 progressively tracked Achievements** (`GamificationEvaluator`).

---

## Roadmap & Future Vision (Where, What & How)

This section outlines where LearnCS is heading next, what capabilities are planned, and how they fit into the existing architecture.

### Where We Are Taking the Platform
- **Target Positioning**: Evolve LearnCS from a structured CS curriculum + AI study tutor into an **end-to-end bilingual CS Engineering & Career Operating System** bridging academic CS fundamentals (OS, Networks, Databases, Discrete Math, Algorithms) with industry verification (Projects, Testing QA, System Design).
- **Geographic & Language Reach**: Purpose-built for **MENA & global self-taught learners / CS students**, maintaining natural Arabic explanations alongside authentic English engineering terminology (`Big-O`, `Binary Search`, `ACID`, `Deadlock`) and local + international payment rails (`Paymob`, `Fawry`, `InstaPay`, `PayPal`, `Airtm`).

### What We Plan to Build & How We Will Execute It
1. **Phase 6 - Fine-Tuned Open-Weight `learncs-mentor` Models (LoRA / QLoRA)**:
   - *What*: Train a dedicated bilingual Computer Science model optimized for Socratic tutoring, Arabic-English mixed CS explanations, and bug hints.
   - *How*: Export curated bilingual pairs from `/api/admin/ai/dataset/export` (`ChatML` / `ShareGPT JSONL`), run LoRA/QLoRA fine-tuning (e.g., via Unsloth/Axolotl on `Qwen2.5-Coder`), package quantized GGUF weights into Ollama as Layer 3 (`learncs-mentor`), and benchmark response quality against cloud L1/L2 baselines.
2. **Phase 7 - Sandboxed Live Code Execution & Auto-Graded Problem Runner**:
   - *What*: Replace static-only code walkthrough traces with genuine multi-language execution and automated test-case verification directly inside units and Competitive Programming tracks.
   - *How*: Deploy isolated worker containers (Docker/gVisor or WebAssembly sandboxes) behind an asynchronous judge queue executing `C++`, `Python`, `C#`, and `SQL` submissions with strict CPU/memory time limits, returning runtime verdicts into the Learner Digital Twin.
3. **Phase 8 - Deep Project Verification & Mock Technical Interviews**:
   - *What*: Automated codebase grading on submitted GitHub repositories plus interactive System Design & Technical Interview simulations with the AI Mentor.
   - *How*: Connect GitHub App installation tokens / webhooks to inspect real repository structure, test suites, and CI workflows (`ProjectLinkValidatorService` v2), and pair `SystemDesignVisualizer` canvases with timed AI interviewer rubrics issuing verifiable public skill transcripts (`/u/[username]`).
4. **Phase 9 - Spaced-Repetition Mastery Engine & Production Cloud Scale**:
   - *What*: Adaptive FSRS/SM-2 memory decay scheduling inside Daily Revision, collaborative study rooms, email/push notifications, and zero-downtime cloud deployment.
   - *How*: Upgrade Daily Revision scheduling using per-concept recall intervals (`IntelligenceRepository`), integrate containerized CI/CD (GitHub Actions -> Docker Hub / Cloud Run or VPS + managed PostgreSQL 18 + Redis rate-limiting/SSE pub-sub), and add Prometheus/OpenTelemetry observability dashboards.

---

## Project Structure

- `backend/src/LearnCS.Domain`: Core domain entities & invariants (`Identity`, `Curriculum`, `Assessments`, `Intelligence`, `Gamification`, `Career`, `Subscriptions`, `Platform`).
- `backend/src/LearnCS.Application`: Use-case services, DTOs, contracts (`IAuthService`, `IOAuthService`, `IAiConversationService`, `IBillingGatewayService`, `IProjectService`, `ISubscriptionQuotaService`).
- `backend/src/LearnCS.Infrastructure`: EF Core `AppDbContext` + PostgreSQL migrations, `DataSeeder` & `CurriculumSeeder`, `OAuthService`, `BillingGatewayService`, and AI pipeline (`AiPipelineStateService`, `ConfigurableLlmProvider`, `LearnCSCognitiveEngine`, `CurriculumKnowledgeService`, `CodeIntelligenceAnalyzer`, `LearnerTwinService`, `LocalModelStudioService`).
- `backend/src/LearnCS.API`: Versioned REST + SSE endpoints (`AuthController`, `UsersController`, `CurriculumController`, `AiController`, `ProjectsController`, `SubscriptionsController`, `AdminController`, `AdminAiController`, `AdminIntegrationsController`, `AssessmentsController`, `CareerController`, `AchievementsController`, `ProgressController`).
- `backend/tests/LearnCS.Application.Tests`: **184** xUnit unit, failover, security, webhook, and controller tests.
- `frontend/`: Next.js 16 App Router (`30` routes across landing/public discovery, auth + OAuth callback, learner platform workspace, and 6 Admin Portal sections), `27` interactive CS visualizers, and TypeScript validators (`frontend/scripts/`).
- `scripts/`: Windows PowerShell helpers (`dev.ps1`, `health-check.ps1`, `stop-dev.ps1`).
- `ARCHITECTURE.md`: Architectural specifications, curriculum graph invariants, AI pipeline, OAuth 2.0, billing gateways, and roadmap.

---

## Local Setup & Running

### 1. Prerequisites
- **.NET 10 SDK**
- **Node.js 20+** & npm
- **PostgreSQL 18** running locally on `127.0.0.1:5432`
- *(Optional)* **Ollama** running locally on `http://localhost:11434` for offline Layer 3 AI inference

### 2. Environment Configuration
1. Copy `backend/src/LearnCS.API/appsettings.Development.Example.json` to `backend/src/LearnCS.API/appsettings.Development.json` and set your PostgreSQL connection string (`learncs_dev`) and 32+ character `Jwt:SecretKey`. *(Never commit real secrets; `.gitignore` excludes local secret files and `.env*`.)*
2. Copy `frontend/.env.example` to `frontend/.env.local` (or let `scripts/dev.ps1` create it automatically) so Next.js proxies `/api/*` requests to `http://127.0.0.1:5058`.

### 3. Database Migration & Automatic Seeding
```powershell
dotnet ef database update --project backend/src/LearnCS.Infrastructure --startup-project backend/src/LearnCS.API
```

In Development, API startup runs `DataSeeder` and `CurriculumSeeder` idempotently to populate roles, 4 subscription tiers, 2 promo codes, 11 achievements, 7 career tracks, 20 portfolio projects, 14 learning paths, 42 modules, 69 concepts, 80 units, 247 sessions, 815 sections, and 2,546 balanced questions.

**Required environment / secret variables for development accounts:**

| Variable | Purpose |
|---|---|
| `LEARNCS_DEV_ADMIN_PASSWORD` | Password for the SuperAdmin bootstrap account (`admin@learncs.dev`). |
| `LEARNCS_DEV_LEARNER_PASSWORD` | Password for demo learner account 1 (`ahmed@learncs.dev`). |
| `LEARNCS_DEV_LEARNER2_PASSWORD` | Password for demo learner account 2 (`sara@learncs.dev`). |
| `LEARNCS_RESET_DEV_ADMIN` | *(Optional)* Set to `true` to reset the SuperAdmin password on startup. |

*(External AI API keys, Google/GitHub OAuth credentials, PayPal REST credentials, Paymob keys/HMAC secrets, and merchant payout accounts can be configured directly at runtime through the Admin Portal at `/admin/ai` and `/admin/integrations` and are stored in `platform.platform_settings`.)*

### 4. Start & Verify Development Servers
```powershell
./scripts/dev.ps1
./scripts/health-check.ps1
# Stop servers cleanly when done:
./scripts/stop-dev.ps1
```

- Frontend: `http://localhost:3000`
- Backend API & Swagger: `http://localhost:5058` (`/swagger`, `/api/health`)

---

## Verification & Validation Commands

```powershell
# 1. Backend unit, controller, OAuth, Paymob webhook & AI failover test suite (184 tests)
dotnet test backend/LearnCS.sln --no-restore

# 2. Curriculum graph, architecture, QBank balance, punctuation guard & engine validators
cd frontend
npx tsx scripts/validate-architecture.ts
npx tsx scripts/validate-curriculum.ts
npx tsx scripts/validate-qbank-quality.ts
npx tsx scripts/validate-punctuation.ts
npx tsx scripts/test-engine.ts

# 3. Frontend TypeScript type-check & production Next.js build (30 routes)
npx tsc --noEmit
npm run build
```
