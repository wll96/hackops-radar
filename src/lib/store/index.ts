import { createDynamoStore } from "@/lib/store/dynamo";
import { createMemoryStore } from "@/lib/store/memory";
import type { OpportunityStore } from "@/lib/store/types";

const globalStore = globalThis as typeof globalThis & {
  hackOpsMemoryStore?: OpportunityStore;
};

export function getTeamId() {
  return process.env.HACKOPS_TEAM_ID ?? "demo-team";
}

export function getStore(): OpportunityStore {
  const tableName = process.env.AWS_DYNAMODB_TABLE;

  if (tableName) {
    return createDynamoStore(tableName);
  }

  globalStore.hackOpsMemoryStore ??= createMemoryStore();
  return globalStore.hackOpsMemoryStore;
}
