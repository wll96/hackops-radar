import { describe, expect, it } from "vitest";
import { buildDashboardMetrics } from "@/lib/dashboard-metrics";
import { buildDefaultChecklist, type Opportunity } from "@/lib/opportunity-model";

const now = new Date("2026-06-08T12:00:00.000Z");

function opportunity(overrides: Partial<Opportunity>): Opportunity {
  return {
    id: "opp",
    title: "Opportunity",
    platform: "Devpost",
    prizeUsd: 10000,
    deadline: "2026-07-01T00:00:00.000Z",
    status: "active",
    track: "B2B",
    fit: 8,
    effort: 5,
    owner: "Ops",
    notes: "",
    checklist: buildDefaultChecklist(),
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
    ...overrides
  };
}

describe("dashboard metrics", () => {
  it("summarizes active opportunities and prize exposure", () => {
    const metrics = buildDashboardMetrics(
      [
        opportunity({ id: "a", prizeUsd: 80000, status: "building" }),
        opportunity({ id: "b", prizeUsd: 36000, status: "watching" }),
        opportunity({ id: "c", prizeUsd: 5000, status: "skipped" })
      ],
      now
    );

    expect(metrics.activeCount).toBe(2);
    expect(metrics.prizeExposure).toBe(116000);
  });

  it("counts urgent deadlines", () => {
    const metrics = buildDashboardMetrics(
      [
        opportunity({ id: "a", deadline: "2026-06-09T12:00:00.000Z" }),
        opportunity({ id: "b", deadline: "2026-07-09T12:00:00.000Z" })
      ],
      now
    );

    expect(metrics.urgentCount).toBe(1);
  });
});
