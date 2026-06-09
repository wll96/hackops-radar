# H0 HackOps Radar Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a production-ready Next.js demo for H0 that manages hackathon opportunities, checklist readiness, and deadline risk with DynamoDB as the production data store.

**Architecture:** Next.js App Router serves both UI and JSON APIs. A repository interface isolates persistence, with DynamoDB for production and memory storage for local/test. Domain scoring logic stays framework-independent and testable.

**Tech Stack:** Next.js, React, TypeScript, Zod, AWS SDK for DynamoDB, Vitest, CSS modules/global CSS.

---

## File Map

- `package.json`: scripts and dependencies.
- `next.config.ts`, `tsconfig.json`, `vitest.config.ts`: build and test configuration.
- `src/lib/opportunity-model.ts`: domain types, scoring, deadline state, checklist defaults, input parsing helpers.
- `src/lib/store/types.ts`: persistence interface.
- `src/lib/store/memory.ts`: in-memory store for local demo and tests.
- `src/lib/store/dynamo.ts`: DynamoDB implementation.
- `src/lib/store/index.ts`: environment-based store resolver.
- `src/app/api/opportunities/route.ts`: list and create opportunities.
- `src/app/api/opportunities/[id]/tasks/[taskId]/route.ts`: update checklist task completion.
- `src/app/page.tsx`: dashboard page.
- `src/app/dashboard.tsx`: client component for interactions.
- `src/app/globals.css`: visual system and responsive layout.
- `tests/opportunity-model.test.ts`: domain behavior tests.
- `tests/memory-store.test.ts`: repository behavior tests.
- `tests/api-validation.test.ts`: input validation tests.
- `docs/*.md`: requirements, architecture, demo, submission copy, self-check reports.

## Tasks

### Task 1: Project Configuration and Tests

**Files:**
- Create: `package.json`
- Create: `next.config.ts`
- Create: `tsconfig.json`
- Create: `vitest.config.ts`
- Create: `next-env.d.ts`
- Create: `.gitignore`
- Create: `tests/opportunity-model.test.ts`
- Create: `tests/memory-store.test.ts`
- Create: `tests/api-validation.test.ts`

- [ ] Add scripts for `dev`, `build`, `start`, `test`, and `typecheck`.
- [ ] Install runtime dependencies: Next.js, React, Zod, AWS SDK, Lucide icons.
- [ ] Install dev dependencies: TypeScript, Vitest, jsdom, React/Node types.
- [ ] Write failing domain tests for scoring, deadline state, checklist progress, and payload validation.
- [ ] Write failing memory store tests for list/create/task update behavior.
- [ ] Run `npm test -- --run` and confirm failures are due to missing implementation modules.

### Task 2: Domain Model

**Files:**
- Create: `src/lib/opportunity-model.ts`

- [ ] Implement opportunity, checklist, score, and payload types.
- [ ] Implement `getDeadlineState` to return `urgent`, `soon`, `healthy`, or `closed`.
- [ ] Implement `buildDefaultChecklist` with H0-compatible submission assets.
- [ ] Implement `getChecklistProgress`.
- [ ] Implement `scoreOpportunity` with deadline, prize, fit, effort, and readiness signals.
- [ ] Implement `createOpportunitySchema` and `taskUpdateSchema` with Zod.
- [ ] Run `npm test -- --run tests/opportunity-model.test.ts` and confirm it passes.

### Task 3: Repository Layer

**Files:**
- Create: `src/lib/store/types.ts`
- Create: `src/lib/store/memory.ts`
- Create: `src/lib/store/dynamo.ts`
- Create: `src/lib/store/index.ts`

- [ ] Define `OpportunityStore` with `listOpportunities`, `createOpportunity`, and `updateTask`.
- [ ] Implement memory store with seeded opportunities.
- [ ] Implement DynamoDB store with single-table keys and UpdateCommand task writes.
- [ ] Implement environment resolver: DynamoDB when `AWS_DYNAMODB_TABLE` is present, memory otherwise.
- [ ] Run `npm test -- --run tests/memory-store.test.ts` and confirm it passes.

### Task 4: API Routes

**Files:**
- Create: `src/app/api/opportunities/route.ts`
- Create: `src/app/api/opportunities/[id]/tasks/[taskId]/route.ts`

- [ ] Add `GET /api/opportunities` to return enriched opportunities.
- [ ] Add `POST /api/opportunities` with Zod validation.
- [ ] Add `PATCH /api/opportunities/:id/tasks/:taskId` with validation.
- [ ] Return clear JSON errors for invalid input and missing records.
- [ ] Run `npm test -- --run tests/api-validation.test.ts` and confirm it passes.

### Task 5: Frontend

**Files:**
- Create: `src/app/layout.tsx`
- Create: `src/app/page.tsx`
- Create: `src/app/dashboard.tsx`
- Create: `src/app/globals.css`

- [ ] Render dashboard metrics and prioritized opportunities.
- [ ] Add form for new opportunities.
- [ ] Add checklist toggles with optimistic refresh.
- [ ] Add deadline, score, status, and prize visual treatments.
- [ ] Keep layout responsive for desktop and mobile.
- [ ] Run `npm run typecheck` and `npm run build`.

### Task 6: Documentation and Submission Assets

**Files:**
- Create: `README.md`
- Create: `docs/h0-requirements.md`
- Create: `docs/architecture.md`
- Create: `docs/demo-script.md`
- Create: `docs/submission-copy.md`
- Create: `docs/self-check-report.md`
- Create: `.env.example`

- [ ] Document local run, tests, DynamoDB table, and Vercel deployment.
- [ ] Add architecture diagram using Mermaid.
- [ ] Add Devpost-ready description and testing instructions.
- [ ] Add demo script under three minutes.
- [ ] Add self-check report after running verification.

### Task 7: Verification

**Files:**
- Update: `docs/self-check-report.md`

- [ ] Run `npm test -- --run`.
- [ ] Run `npm run typecheck`.
- [ ] Run `npm run build`.
- [ ] Start local dev server and inspect the app in browser.
- [ ] Complete three self-check rounds: functionality, code quality, requirement match.
- [ ] Fix any failure and restart all three self-check rounds.
