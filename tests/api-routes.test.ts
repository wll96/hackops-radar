import { describe, expect, it } from "vitest";
import { GET, POST } from "@/app/api/opportunities/route";
import { PATCH } from "@/app/api/opportunities/[id]/tasks/[taskId]/route";

describe("opportunity api routes", () => {
  it("lists demo opportunities", async () => {
    const response = await GET();
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.opportunities.length).toBeGreaterThan(0);
    expect(body.opportunities[0].score).toBeTypeOf("number");
  });

  it("creates an opportunity and updates a task", async () => {
    const createResponse = await POST(
      new Request("http://localhost/api/opportunities", {
        method: "POST",
        body: JSON.stringify({
          title: "Launch Partner Sprint",
          platform: "Devpost",
          prizeUsd: 10000,
          deadline: "2026-07-15T12:00:00.000Z",
          track: "B2B",
          fit: 8,
          effort: 5,
          owner: "Ops"
        })
      })
    );
    const createdBody = await createResponse.json();
    const firstTask = createdBody.opportunity.checklist[0];

    const patchResponse = await PATCH(
      new Request("http://localhost/api/opportunities/task", {
        method: "PATCH",
        body: JSON.stringify({ done: true })
      }),
      {
        params: Promise.resolve({
          id: createdBody.opportunity.id,
          taskId: firstTask.id
        })
      }
    );
    const patchBody = await patchResponse.json();

    expect(createResponse.status).toBe(201);
    expect(patchResponse.status).toBe(200);
    expect(patchBody.opportunity.checklist.find((item: { id: string }) => item.id === firstTask.id).done).toBe(true);
  });
});
