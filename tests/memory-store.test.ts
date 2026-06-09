import { describe, expect, it } from "vitest";
import { createMemoryStore } from "@/lib/store/memory";

describe("memory store", () => {
  it("lists seeded opportunities with checklist items", async () => {
    const store = createMemoryStore();
    const opportunities = await store.listOpportunities("demo-team");

    expect(opportunities.length).toBeGreaterThan(0);
    expect(opportunities[0].checklist.length).toBeGreaterThan(4);
  });

  it("creates an opportunity and returns it in the team list", async () => {
    const store = createMemoryStore();

    const created = await store.createOpportunity("demo-team", {
      title: "Customer AI Sprint",
      platform: "Hackathon.com",
      prizeUsd: 15000,
      deadline: "2026-07-01T03:59:00.000Z",
      track: "AI",
      fit: 8,
      effort: 5,
      owner: "Ops"
    });

    const opportunities = await store.listOpportunities("demo-team");

    expect(created.id).toMatch(/^opp_/);
    expect(opportunities.some((item) => item.id === created.id)).toBe(true);
  });

  it("updates a checklist task", async () => {
    const store = createMemoryStore();
    const [opportunity] = await store.listOpportunities("demo-team");
    const task = opportunity.checklist[0];

    const updated = await store.updateTask("demo-team", opportunity.id, task.id, true);

    expect(updated.checklist.find((item) => item.id === task.id)?.done).toBe(true);
  });
});
