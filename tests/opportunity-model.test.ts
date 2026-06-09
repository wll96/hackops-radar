import { describe, expect, it } from "vitest";
import {
  buildDefaultChecklist,
  createOpportunitySchema,
  getChecklistProgress,
  getDeadlineState,
  scoreOpportunity
} from "@/lib/opportunity-model";

describe("opportunity model", () => {
  it("marks deadlines inside 48 hours as urgent", () => {
    const now = new Date("2026-06-08T12:00:00.000Z");
    const deadline = "2026-06-09T18:00:00.000Z";

    expect(getDeadlineState(deadline, now)).toBe("urgent");
  });

  it("builds a checklist that covers H0 submission assets", () => {
    const labels = buildDefaultChecklist().map((item) => item.label);

    expect(labels).toContain("Published Vercel project link");
    expect(labels).toContain("Architecture diagram");
    expect(labels).toContain("Storage configuration screenshot");
    expect(labels).toContain("Demo video under 3 minutes");
  });

  it("calculates checklist readiness as a percentage", () => {
    const checklist = buildDefaultChecklist().map((item, index) => ({
      ...item,
      done: index < 3
    }));

    expect(getChecklistProgress(checklist)).toBe(43);
  });

  it("scores high-fit, high-prize opportunities above weak ones", () => {
    const now = new Date("2026-06-08T12:00:00.000Z");
    const checklist = buildDefaultChecklist().map((item) => ({ ...item, done: true }));
    const strongOpportunity = {
      id: "h0",
      title: "H0",
      platform: "Devpost",
      prizeUsd: 80000,
      deadline: "2026-06-29T17:00:00.000-07:00",
      status: "active" as const,
      track: "B2B",
      fit: 9,
      effort: 4,
      owner: "Solo founder",
      notes: "Full-stack AWS/Vercel app",
      checklist,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString()
    };
    const strong = scoreOpportunity(strongOpportunity, now);
    const weak = scoreOpportunity(
      {
        ...strongOpportunity,
        id: "weak",
        prizeUsd: 0,
        fit: 3,
        effort: 9,
        deadline: "2026-06-09T12:00:00.000Z",
        checklist: buildDefaultChecklist()
      },
      now
    );

    expect(strong.score).toBeGreaterThan(weak.score);
    expect(strong.recommendation).toBe("go");
    expect(weak.recommendation).toBe("skip");
  });

  it("rejects malformed create payloads", () => {
    const result = createOpportunitySchema.safeParse({
      title: "",
      platform: "Devpost",
      deadline: "not-a-date",
      fit: 12,
      effort: 1
    });

    expect(result.success).toBe(false);
  });
});
