# HackOps Radar

HackOps Radar is a full-stack hackathon operations console built for the H0: Hack the Zero Stack challenge. It helps teams compare opportunities, rank prize-adjusted fit, track deadline risk, and complete submission assets before a judging deadline.

## Stack

- Next.js App Router
- React and TypeScript
- DynamoDB production store with a local memory store for development and tests
- Zod validation
- Vitest
- Vercel deployment target

## Local Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

The app runs without AWS credentials in local memory mode. Production should use DynamoDB by setting `AWS_DYNAMODB_TABLE` and standard AWS credentials in Vercel.

## Verification

```bash
npm test -- --run
npm run typecheck
npm run build
npm audit --audit-level=moderate
```

`npm run typecheck` generates Next.js route and layout types before running `tsc`, so it works on a clean checkout.
`npm run build` clears `.next` first so repeated builds stay reliable in this Windows + OneDrive workspace.

## DynamoDB Setup

Create a DynamoDB table with:

- Partition key: `PK` string
- Sort key: `SK` string
- Optional GSI for future queues:
  - `GSI1PK` string
  - `GSI1SK` string

Set these Vercel environment variables:

```bash
AWS_DYNAMODB_TABLE=your-table-name
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
HACKOPS_TEAM_ID=demo-team
```

For H0 submission, capture a screenshot of the Vercel storage or environment configuration proving the DynamoDB connection.

## Project Structure

```text
src/app/                         Next.js UI and API routes
src/lib/opportunity-model.ts     Scoring, validation, and checklist domain logic
src/lib/dashboard-metrics.ts     Dashboard aggregate metrics
src/lib/store/                   Memory and DynamoDB persistence adapters
tests/                           Unit and API route tests
docs/                            Requirements, architecture, demo, submission copy, self-check
```

## Submission Shape

H0 expects one project submission, not separate uploads for frontend, backend, and database modules. The final package is:

- one public GitHub repository
- one live deployed app URL
- one demo video URL
- one storage proof screenshot
- one Devpost project entry with the written fields in `docs/submission-copy.md`

## Submission Notes

The repository prepares the code and submission materials, but final Devpost actions remain user-owned: joining the event, deploying to Vercel, recording the demo video, adding the live URL and Team ID, uploading screenshots, and submitting before the deadline.

Useful submission docs:

- `docs/submission-copy.md`
- `docs/h0-submission-guide-zh.md`
- `docs/h0-deploy-guide-zh.md`
- `docs/h0-final-checklist-zh.md`
- `docs/h0-final-values-template-zh.md`
