import type { Opportunity, OpportunityInput } from "@/lib/opportunity-model";

export type OpportunityStore = {
  listOpportunities(teamId: string): Promise<Opportunity[]>;
  createOpportunity(teamId: string, input: OpportunityInput): Promise<Opportunity>;
  updateTask(teamId: string, opportunityId: string, taskId: string, done: boolean): Promise<Opportunity>;
};
