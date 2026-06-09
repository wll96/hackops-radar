import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand, QueryCommand } from "@aws-sdk/lib-dynamodb";
import {
  buildDefaultChecklist,
  createOpportunityFromInput,
  type ChecklistItem,
  type Opportunity,
  type OpportunityInput
} from "@/lib/opportunity-model";
import type { OpportunityStore } from "@/lib/store/types";

type DynamoOpportunityItem = Omit<Opportunity, "checklist"> & {
  PK: string;
  SK: string;
  entityType: "opportunity";
  GSI1PK: string;
  GSI1SK: string;
};

type DynamoTaskItem = ChecklistItem & {
  PK: string;
  SK: string;
  entityType: "task";
  opportunityId: string;
};

function teamKey(teamId: string) {
  return `TEAM#${teamId}`;
}

function opportunityKey(opportunityId: string) {
  return `OPP#${opportunityId}`;
}

function taskKey(opportunityId: string, taskId: string) {
  return `OPP#${opportunityId}#TASK#${taskId}`;
}

function toOpportunityItem(teamId: string, opportunity: Opportunity): DynamoOpportunityItem {
  const { checklist: _checklist, ...rest } = opportunity;

  return {
    ...rest,
    PK: teamKey(teamId),
    SK: opportunityKey(opportunity.id),
    entityType: "opportunity",
    GSI1PK: `STATUS#${opportunity.status}`,
    GSI1SK: `DEADLINE#${opportunity.deadline}#${opportunity.id}`
  };
}

function toTaskItem(teamId: string, opportunityId: string, task: ChecklistItem): DynamoTaskItem {
  return {
    ...task,
    PK: teamKey(teamId),
    SK: taskKey(opportunityId, task.id),
    entityType: "task",
    opportunityId
  };
}

function hydrate(items: Record<string, unknown>[]): Opportunity[] {
  const opportunities = new Map<string, Opportunity>();
  const tasks = new Map<string, ChecklistItem[]>();

  for (const item of items) {
    if (item.entityType === "opportunity") {
      const typed = item as unknown as DynamoOpportunityItem;
      opportunities.set(typed.id, {
        id: typed.id,
        title: typed.title,
        platform: typed.platform,
        prizeUsd: typed.prizeUsd,
        deadline: typed.deadline,
        status: typed.status,
        track: typed.track,
        fit: typed.fit,
        effort: typed.effort,
        owner: typed.owner,
        notes: typed.notes,
        createdAt: typed.createdAt,
        updatedAt: typed.updatedAt,
        checklist: []
      });
    }

    if (item.entityType === "task") {
      const typed = item as unknown as DynamoTaskItem;
      const list = tasks.get(typed.opportunityId) ?? [];
      list.push({ id: typed.id, label: typed.label, done: typed.done });
      tasks.set(typed.opportunityId, list);
    }
  }

  for (const [id, opportunity] of opportunities) {
    opportunity.checklist = (tasks.get(id) ?? buildDefaultChecklist()).sort((a, b) => a.label.localeCompare(b.label));
  }

  return [...opportunities.values()].sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime());
}

export function createDynamoStore(tableName: string): OpportunityStore {
  const client = DynamoDBDocumentClient.from(new DynamoDBClient({}));

  return {
    async listOpportunities(teamId) {
      const result = await client.send(
        new QueryCommand({
          TableName: tableName,
          KeyConditionExpression: "PK = :pk",
          ExpressionAttributeValues: {
            ":pk": teamKey(teamId)
          }
        })
      );

      return hydrate((result.Items ?? []) as Record<string, unknown>[]);
    },

    async createOpportunity(teamId, input: OpportunityInput) {
      const opportunity = createOpportunityFromInput(input);
      const records = [
        toOpportunityItem(teamId, opportunity),
        ...opportunity.checklist.map((task) => toTaskItem(teamId, opportunity.id, task))
      ];

      for (const record of records) {
        await client.send(
          new PutCommand({
            TableName: tableName,
            Item: record
          })
        );
      }

      return opportunity;
    },

    async updateTask(teamId, opportunityId, taskId, done) {
      const opportunities = await this.listOpportunities(teamId);
      const opportunity = opportunities.find((item) => item.id === opportunityId);

      if (!opportunity) {
        throw new Error("Opportunity not found");
      }

      const task = opportunity.checklist.find((item) => item.id === taskId);

      if (!task) {
        throw new Error("Task not found");
      }

      const updatedTask = { ...task, done };
      const updatedOpportunity = { ...opportunity, updatedAt: new Date().toISOString() };

      await client.send(
        new PutCommand({
          TableName: tableName,
          Item: toTaskItem(teamId, opportunityId, updatedTask)
        })
      );
      await client.send(
        new PutCommand({
          TableName: tableName,
          Item: toOpportunityItem(teamId, updatedOpportunity)
        })
      );

      return {
        ...updatedOpportunity,
        checklist: updatedOpportunity.checklist.map((item) => (item.id === taskId ? updatedTask : item))
      };
    }
  };
}
