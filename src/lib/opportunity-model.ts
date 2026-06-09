import { z } from "zod";

export type DeadlineState = "urgent" | "soon" | "healthy" | "closed";
export type OpportunityStatus = "watching" | "active" | "building" | "submitted" | "skipped";
export type Recommendation = "go" | "watch" | "skip";

export type ChecklistItem = {
  id: string;
  label: string;
  done: boolean;
};

export type Opportunity = {
  id: string;
  title: string;
  platform: string;
  prizeUsd: number;
  deadline: string;
  status: OpportunityStatus;
  track: string;
  fit: number;
  effort: number;
  owner: string;
  notes: string;
  checklist: ChecklistItem[];
  createdAt: string;
  updatedAt: string;
};

export type OpportunityInput = {
  title: string;
  platform: string;
  prizeUsd?: number;
  deadline: string;
  track: string;
  fit: number;
  effort: number;
  owner: string;
  notes?: string;
};

export type OpportunityScore = {
  score: number;
  readiness: number;
  deadlineState: DeadlineState;
  recommendation: Recommendation;
};

const dateString = z.string().refine((value) => !Number.isNaN(Date.parse(value)), {
  message: "deadline must be a valid date string"
});

export const createOpportunitySchema = z.object({
  title: z.string().trim().min(3).max(120),
  platform: z.string().trim().min(2).max(40),
  prizeUsd: z.coerce.number().int().min(0).max(1_000_000).optional().default(0),
  deadline: dateString,
  track: z.string().trim().min(2).max(80),
  fit: z.coerce.number().int().min(1).max(10),
  effort: z.coerce.number().int().min(1).max(10),
  owner: z.string().trim().min(2).max(80),
  notes: z.string().trim().max(500).optional().default("")
});

export const taskUpdateSchema = z.object({
  done: z.boolean()
});

export function buildDefaultChecklist(): ChecklistItem[] {
  return [
    { id: "repo", label: "Public GitHub repository", done: false },
    { id: "readme", label: "README with setup and deployment steps", done: false },
    { id: "vercel", label: "Published Vercel project link", done: false },
    { id: "architecture", label: "Architecture diagram", done: false },
    { id: "storage-proof", label: "Storage configuration screenshot", done: false },
    { id: "demo-video", label: "Demo video under 3 minutes", done: false },
    { id: "team-id", label: "Vercel Team ID captured", done: false }
  ];
}

export function getChecklistProgress(checklist: ChecklistItem[]): number {
  if (checklist.length === 0) {
    return 0;
  }

  const done = checklist.filter((item) => item.done).length;
  return Math.round((done / checklist.length) * 100);
}

export function getDeadlineState(deadline: string, now = new Date()): DeadlineState {
  const remainingMs = new Date(deadline).getTime() - now.getTime();
  const remainingHours = remainingMs / 3_600_000;

  if (remainingHours <= 0) {
    return "closed";
  }

  if (remainingHours <= 48) {
    return "urgent";
  }

  if (remainingHours <= 168) {
    return "soon";
  }

  return "healthy";
}

export function scoreOpportunity(opportunity: Opportunity, now = new Date()): OpportunityScore {
  const readiness = getChecklistProgress(opportunity.checklist);
  const deadlineState = getDeadlineState(opportunity.deadline, now);
  const deadlineScore = deadlineState === "healthy" ? 25 : deadlineState === "soon" ? 16 : deadlineState === "urgent" ? 6 : 0;
  const prizeScore = Math.min(20, Math.round(Math.log10(Math.max(opportunity.prizeUsd, 1)) * 4));
  const fitScore = opportunity.fit * 3;
  const effortPenalty = opportunity.effort * 2;
  const readinessScore = Math.round(readiness * 0.25);
  const rawScore = deadlineScore + prizeScore + fitScore + readinessScore - effortPenalty;
  const score = Math.max(0, Math.min(100, rawScore));

  let recommendation: Recommendation = "watch";
  if (score >= 55 && deadlineState !== "closed") {
    recommendation = "go";
  }
  if (score < 35 || deadlineState === "closed") {
    recommendation = "skip";
  }

  return {
    score,
    readiness,
    deadlineState,
    recommendation
  };
}

export function createOpportunityFromInput(input: OpportunityInput, now = new Date()): Opportunity {
  const timestamp = now.toISOString();

  return {
    id: `opp_${crypto.randomUUID().replaceAll("-", "").slice(0, 12)}`,
    title: input.title,
    platform: input.platform,
    prizeUsd: input.prizeUsd ?? 0,
    deadline: input.deadline,
    status: "watching",
    track: input.track,
    fit: input.fit,
    effort: input.effort,
    owner: input.owner,
    notes: input.notes ?? "",
    checklist: buildDefaultChecklist(),
    createdAt: timestamp,
    updatedAt: timestamp
  };
}
