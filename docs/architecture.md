# Architecture

```mermaid
flowchart LR
  Browser["Browser dashboard"] --> Page["Next.js app page"]
  Page --> API["API routes"]
  API --> Validator["Zod validation"]
  API --> Store["OpportunityStore interface"]
  Store --> Memory["Memory store for local and tests"]
  Store --> Dynamo["DynamoDB store for production"]
  Dynamo --> Table["Single DynamoDB table"]
```

## Runtime Flow

1. The dashboard loads seeded or stored opportunities through `GET /api/opportunities`.
2. API routes resolve `OpportunityStore` using environment variables.
3. In production, `AWS_DYNAMODB_TABLE` selects the DynamoDB adapter.
4. In local development and tests, the memory adapter keeps the app runnable without credentials.
5. Domain logic computes score, readiness, deadline state, and recommendation outside the UI.

## DynamoDB Table

| Field | Purpose |
| --- | --- |
| `PK = TEAM#<teamId>` | Tenant partition. |
| `SK = OPP#<opportunityId>` | Opportunity record. |
| `SK = OPP#<opportunityId>#TASK#<taskId>` | Checklist task record. |
| `GSI1PK = STATUS#<status>` | Optional status queue partition. |
| `GSI1SK = DEADLINE#<isoDate>#<opportunityId>` | Optional deadline-prioritized queue sort key. |

This model supports team-scoped list reads, opportunity creation, checklist updates, and future status/deadline queues without schema migration.
