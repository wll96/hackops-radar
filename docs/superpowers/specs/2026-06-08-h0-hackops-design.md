# H0 HackOps Radar Design

## Event Target

H0: Hack the Zero Stack with Vercel v0 and AWS Databases on Devpost.

Official source summary, verified on June 8, 2026:

- Deadline: June 29, 2026 at 5:00pm PDT.
- Prize pool: $80,000 cash plus AWS credits across four tracks and best-of prizes.
- Required stack: full-stack app using Aurora PostgreSQL, Aurora DSQL, or DynamoDB as the primary back end; front end deployed on Vercel or v0.app.
- Submission materials: text description, database used, demo video under three minutes, published Vercel project link, Vercel Team ID, architecture diagram, and storage configuration screenshot proving AWS Database usage.
- Judging criteria: technical implementation, design, impact and real-world applicability, originality.
- AI tools are allowed, but submissions with no meaningful engineering decisions score poorly on technical implementation.

## Product Choice

Build **HackOps Radar**, a B2B operations console for small product teams, agencies, and developer relations teams that evaluate and execute hackathon or innovation challenge submissions.

The app fits H0 Track 2, Monetizable B2B App. It solves a real operating problem: teams lose time comparing unclear prizes, deadlines, requirements, and submission assets. HackOps Radar turns each opportunity into a scored pipeline with deadline risk, requirement coverage, and a submission checklist.

## Core Features

- Opportunity pipeline with platform, prize, deadline, fit, effort, status, and owner.
- Risk scoring that combines deadline slack, prize clarity, workload, and requirement coverage.
- Submission checklist tailored to hackathon rules: demo video, deploy link, architecture diagram, database proof screenshot, repo, README, and testing instructions.
- Dashboard metrics for active opportunities, imminent deadlines, total prize exposure, and average readiness.
- CRUD API for opportunities and checklist updates.
- Public demo mode with seed opportunities, so judges can test without login.

## Architecture

Use Next.js App Router on Vercel, with API routes running server-side. The data layer exposes a small repository interface. Production uses DynamoDB as the primary back end; local development and tests use an in-process memory store so the project remains runnable without credentials.

The DynamoDB model is intentionally single-table:

- `PK = TEAM#<teamId>`
- `SK = OPP#<opportunityId>` for opportunity records
- `SK = OPP#<opportunityId>#TASK#<taskId>` for checklist records
- Optional `GSI1PK = STATUS#<status>` and `GSI1SK = DEADLINE#<isoDate>#<opportunityId>` for status/deadline queues

This supports tenant-scoped listing, opportunity detail reads, checklist updates, and future worker queues without needing a relational schema.

## Data Flow

1. Browser loads `/` and calls `/api/opportunities`.
2. API route resolves the store based on environment variables.
3. Store reads opportunities and checklist items from DynamoDB or memory.
4. Domain logic enriches records with readiness, urgency, and score.
5. Browser renders the dashboard and lets the user add opportunities or update checklist items.
6. Mutations call API routes; routes validate input with Zod and persist through the store interface.

## Error Handling

- API routes validate all input and return structured JSON errors.
- Store selection fails loudly when DynamoDB mode is requested without required variables.
- The UI shows compact error states and keeps the dashboard usable with existing data.
- No credentials or secrets are committed; deployment uses Vercel environment variables or the Vercel Marketplace integration.

## Testing

- Unit tests for scoring, deadline risk, and default checklist generation.
- Repository tests for create/list/update behavior using the memory store.
- Validation tests for accepted and rejected API payloads.
- Build and type checks before declaring completion.
- Three self-check reports after implementation: functionality, code quality, and requirement match.

## Submission Package

The repository will include:

- `README.md` with project overview, local run steps, DynamoDB setup, Vercel deployment, and testing.
- `docs/h0-requirements.md` with a checklist mapped to H0 rules.
- `docs/architecture.md` with Mermaid architecture diagram and DynamoDB access model.
- `docs/demo-script.md` with a sub-three-minute video script.
- `docs/submission-copy.md` with Devpost-ready text fields and remaining user-owned fields.
- `docs/self-check-report.md` with the required three self-check rounds.

## Boundaries

The project will not auto-login, auto-register, auto-submit, or claim prizes. It will not hide AI assistance. It will prepare compliant submission materials and identify user-owned final actions such as joining the hackathon, deploying to Vercel, taking a storage configuration screenshot, recording the public demo video, and submitting through Devpost.
