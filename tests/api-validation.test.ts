import { describe, expect, it } from "vitest";
import { createOpportunitySchema, taskUpdateSchema } from "@/lib/opportunity-model";

describe("api validation", () => {
  it("accepts a compact opportunity payload", () => {
    const result = createOpportunitySchema.safeParse({
      title: "H0 Hackathon",
      platform: "Devpost",
      prizeUsd: 80000,
      deadline: "2026-06-29T17:00:00.000-07:00",
      track: "B2B",
      fit: 9,
      effort: 4,
      owner: "Builder"
    });

    expect(result.success).toBe(true);
  });

  it("requires task update payloads to use a boolean done flag", () => {
    expect(taskUpdateSchema.safeParse({ done: true }).success).toBe(true);
    expect(taskUpdateSchema.safeParse({ done: "yes" }).success).toBe(false);
  });
});
