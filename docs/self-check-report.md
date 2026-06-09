# Self-Check Report

Final verification date: June 9, 2026.

## Round 1: Basic Functionality

Checks:

- Syntax, unit tests, API route tests, type checks, production build.
- Dashboard renders seeded opportunities.
- Opportunity creation and checklist task updates have tested API paths.
- App runs locally in memory mode without AWS credentials.

Result: Passed after updating the typecheck script to generate Next route types first and clearing `.next` before production builds.

Evidence:

- `npm test -- --run`: 8 test files passed, 18 tests passed.
- `npm run typecheck`: `next typegen && tsc --noEmit` completed with exit code 0.
- `npm run build`: Next.js production build completed with exit code 0.
- Browser check: `http://localhost:3000` rendered the dashboard, opportunity cards, and checklist controls in local memory mode.
- Build reliability note: `prebuild` clears `.next` to avoid Windows OneDrive reparse-point build failures during repeated local verification.

## Round 2: Code Quality

Checks:

- Domain logic is isolated from UI.
- Persistence is hidden behind `OpportunityStore`.
- DynamoDB adapter uses a single-table model.
- Input validation uses Zod.
- No committed secrets.
- npm audit at moderate level or higher.

Result: Passed.

Evidence:

- Domain logic is in `src/lib/opportunity-model.ts`.
- Dashboard metrics are in `src/lib/dashboard-metrics.ts`.
- Persistence adapters implement `OpportunityStore` in `src/lib/store`.
- API inputs use Zod schemas.
- `.env.example` contains only empty example variables.
- `npm audit --audit-level=moderate`: found 0 vulnerabilities.

## Round 3: Requirement Match

Checks:

- Full-stack app with UI and API.
- DynamoDB production store.
- Vercel deployment path documented.
- Architecture diagram present.
- Demo script under three minutes.
- README and submission copy present.
- Storage screenshot, Team ID, live URL, and video URL marked as final user-owned submission fields.

Result: Passed with final user-owned submission fields remaining.

Evidence:

- Full-stack UI and API are implemented in `src/app`.
- DynamoDB production adapter is implemented in `src/lib/store/dynamo.ts`.
- Vercel deployment path is documented in `README.md`.
- Architecture diagram is present in `docs/architecture.md`.
- Demo script is present in `docs/demo-script.md` and targets 2 minutes 30 seconds.
- Devpost submission copy is present in `docs/submission-copy.md`.
- Storage screenshot, Team ID, live URL, repository URL, and video URL are explicitly listed as user-owned final submission fields.
