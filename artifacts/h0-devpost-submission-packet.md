# H0 Devpost Submission Packet

Use this file when you are on the Devpost submission form.

## Event

H0: Hack the Zero Stack

## Project Name

HackOps Radar

## Fill These Real Values First

Replace the placeholders below before submitting.

```text
GITHUB_REPOSITORY_URL=https://github.com/<your-account>/hackops-radar
LIVE_PROJECT_URL=https://<your-project>.vercel.app
DEMO_VIDEO_URL=https://<your-video-url>
VERCEL_TEAM_ID=<your-vercel-team-id>
STORAGE_SCREENSHOT=<your-upload-file>
```

## Tagline

A DynamoDB-backed operations console for ranking hackathon opportunities and finishing submission assets before the deadline.

## Inspiration

Hackathon teams often lose time before they write code: comparing events, checking prize clarity, tracking platform-specific requirements, and remembering assets like demo videos, architecture diagrams, deployment links, and database proof screenshots. HackOps Radar turns that process into a live operating dashboard.

## What It Does

HackOps Radar tracks each opportunity with platform, prize, deadline, fit, effort, owner, notes, and status. It computes a recommendation score, shows deadline risk, calculates readiness from a submission checklist, and lets teams add opportunities or update required assets through a full-stack interface.

## How We Built It

The app uses Next.js App Router, React, TypeScript, Zod, and DynamoDB. API routes validate input and call an `OpportunityStore` interface. Production uses a DynamoDB single-table model; local development and tests use a memory store so judges can run the app quickly.

## Challenges

The main engineering tradeoff was keeping the demo simple enough for judges to inspect while still showing a real persistence boundary. The repository abstraction keeps DynamoDB primary in production without blocking local setup.

## Accomplishments

- Full-stack dashboard with API routes and client-side interactions.
- DynamoDB-ready single-table persistence model.
- Tested scoring, validation, memory persistence, API routes, and dashboard metrics.
- Submission-oriented checklist aligned to H0 requirements.

## What's Next

Add authenticated workspaces, import from official platform APIs where allowed, add reminder workflows, and add GSI-backed deadline queues for teams managing many submissions.

## Built With

Next.js, React, TypeScript, DynamoDB, AWS SDK, Zod, Vitest, Vercel.

## Link Fields

- GitHub repository URL: `GITHUB_REPOSITORY_URL`
- Live project URL: `LIVE_PROJECT_URL`
- Demo video URL: `DEMO_VIDEO_URL`
- Vercel Team ID: `VERCEL_TEAM_ID`
- Storage screenshot upload: `STORAGE_SCREENSHOT`

## Final Click Check

- Project name is `HackOps Radar`
- All three links open
- Screenshot is ready
- Vercel Team ID is filled
- Event is `H0: Hack the Zero Stack`
