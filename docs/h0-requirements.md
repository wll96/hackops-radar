# H0 Requirements Mapping

Source pages:

- https://h01.devpost.com/
- https://h01.devpost.com/rules
- https://h01.devpost.com/resources

Verified date: June 8, 2026.

## Event Requirements

| Requirement | Implementation |
| --- | --- |
| Full-stack application | Next.js App Router UI plus API routes under `src/app/api`. |
| AWS database as primary back end | `src/lib/store/dynamo.ts` implements DynamoDB persistence. Local memory mode is only for dev/test. |
| Deploy on Vercel or v0.app | README documents Vercel deployment environment variables. |
| Technical implementation beyond generic generated code | Domain scoring, checklist readiness, repository abstraction, DynamoDB single-table model, API validation, tests. |
| Demo video under 3 minutes | `docs/demo-script.md` provides a timed script. |
| Architecture diagram | `docs/architecture.md` includes a Mermaid diagram and DynamoDB keys. |
| Storage configuration screenshot | Checklist item and README identify this as a required final user action. |
| Vercel Team ID | Checklist item and submission copy identify this as a required final user action. |
| Public repository and README | `README.md` includes local run, verification, DynamoDB, and deployment notes. |

## Recommended Track

Track 2: Monetizable B2B App.

Rationale: HackOps Radar is an operations tool for teams that repeatedly evaluate and execute external innovation challenges. It has a clear B2B buyer profile: agencies, devrel teams, startup studios, accelerators, and venture studios.

## Remaining User-Owned Submission Actions

- Join the H0 Devpost event with the submitting account.
- Create or connect a DynamoDB table in the deployment environment.
- Deploy to Vercel.
- Record and upload the demo video.
- Capture DynamoDB/Vercel storage proof screenshot.
- Add Vercel Team ID.
- Submit through Devpost before June 29, 2026 at 5:00pm PDT.
