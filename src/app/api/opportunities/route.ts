import { NextResponse } from "next/server";
import { createOpportunitySchema, scoreOpportunity } from "@/lib/opportunity-model";
import { getStore, getTeamId } from "@/lib/store";

export async function GET() {
  const store = getStore();
  const opportunities = await store.listOpportunities(getTeamId());

  return NextResponse.json({
    opportunities: opportunities.map((opportunity) => ({
      ...opportunity,
      ...scoreOpportunity(opportunity)
    }))
  });
}

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const parsed = createOpportunitySchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Invalid opportunity payload",
        issues: parsed.error.issues
      },
      { status: 400 }
    );
  }

  const opportunity = await getStore().createOpportunity(getTeamId(), parsed.data);

  return NextResponse.json(
    {
      opportunity: {
        ...opportunity,
        ...scoreOpportunity(opportunity)
      }
    },
    { status: 201 }
  );
}
