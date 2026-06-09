import {
  buildDefaultChecklist,
  createOpportunityFromInput,
  type Opportunity,
  type OpportunityInput
} from "@/lib/opportunity-model";
import type { OpportunityStore } from "@/lib/store/types";

const seedTime = "2026-06-08T12:00:00.000Z";

function createSeedOpportunities(): Opportunity[] {
  return [
    {
      id: "opp_h0_zero_stack",
      title: "H0: Hack the Zero Stack",
      platform: "Devpost",
      prizeUsd: 80000,
      deadline: "2026-06-30T00:00:00.000Z",
      status: "building",
      track: "Monetizable B2B App",
      fit: 9,
      effort: 5,
      owner: "Builder",
      notes: "Use Vercel plus DynamoDB as the main backend. Prepare Vercel link, architecture diagram, and storage proof.",
      checklist: buildDefaultChecklist().map((item) => ({
        ...item,
        done: item.id === "repo" || item.id === "readme"
      })),
      createdAt: seedTime,
      updatedAt: seedTime
    },
    {
      id: "opp_bnb_agent",
      title: "BNB HACK Agent Stack",
      platform: "DoraHacks",
      prizeUsd: 36000,
      deadline: "2026-06-21T12:00:00.000Z",
      status: "watching",
      track: "Web3 Trading Agent",
      fit: 6,
      effort: 8,
      owner: "Research",
      notes: "Requires trading-agent implementation and sponsor SDK integration.",
      checklist: buildDefaultChecklist(),
      createdAt: seedTime,
      updatedAt: seedTime
    },
    {
      id: "opp_ibm_ai_builders",
      title: "AI Builders Challenge",
      platform: "Hackathon.com",
      prizeUsd: 15000,
      deadline: "2026-07-01T03:59:00.000Z",
      status: "watching",
      track: "AI",
      fit: 7,
      effort: 6,
      owner: "Product",
      notes: "Student eligibility must be verified before entering.",
      checklist: buildDefaultChecklist(),
      createdAt: seedTime,
      updatedAt: seedTime
    }
  ];
}

export function createMemoryStore(initial = createSeedOpportunities()): OpportunityStore {
  const teams = new Map<string, Opportunity[]>();

  function getTeamItems(teamId: string): Opportunity[] {
    if (!teams.has(teamId)) {
      teams.set(
        teamId,
        initial.map((item) => ({ ...item, checklist: item.checklist.map((task) => ({ ...task })) }))
      );
    }

    return teams.get(teamId) ?? [];
  }

  return {
    async listOpportunities(teamId) {
      return getTeamItems(teamId).map((item) => ({
        ...item,
        checklist: item.checklist.map((task) => ({ ...task }))
      }));
    },

    async createOpportunity(teamId, input: OpportunityInput) {
      const opportunity = createOpportunityFromInput(input);
      getTeamItems(teamId).push(opportunity);
      return { ...opportunity, checklist: opportunity.checklist.map((task) => ({ ...task })) };
    },

    async updateTask(teamId, opportunityId, taskId, done) {
      const opportunity = getTeamItems(teamId).find((item) => item.id === opportunityId);

      if (!opportunity) {
        throw new Error("Opportunity not found");
      }

      const task = opportunity.checklist.find((item) => item.id === taskId);

      if (!task) {
        throw new Error("Task not found");
      }

      task.done = done;
      opportunity.updatedAt = new Date().toISOString();

      return { ...opportunity, checklist: opportunity.checklist.map((item) => ({ ...item })) };
    }
  };
}
