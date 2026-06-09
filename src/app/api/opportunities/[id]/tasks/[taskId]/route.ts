import { NextResponse } from "next/server";
import { scoreOpportunity, taskUpdateSchema } from "@/lib/opportunity-model";
import { getStore, getTeamId } from "@/lib/store";

type RouteContext = {
  params: Promise<{
    id: string;
    taskId: string;
  }>;
};

export async function PATCH(request: Request, context: RouteContext) {
  const payload = await request.json().catch(() => null);
  const parsed = taskUpdateSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Invalid task payload",
        issues: parsed.error.issues
      },
      { status: 400 }
    );
  }

  const params = await context.params;

  try {
    const opportunity = await getStore().updateTask(getTeamId(), params.id, params.taskId, parsed.data.done);

    return NextResponse.json({
      opportunity: {
        ...opportunity,
        ...scoreOpportunity(opportunity)
      }
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Task update failed"
      },
      { status: 404 }
    );
  }
}
