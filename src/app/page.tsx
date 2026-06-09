import Dashboard from "@/app/dashboard";
import { scoreOpportunity } from "@/lib/opportunity-model";
import { getStore, getTeamId } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function Home() {
  const opportunities = await getStore().listOpportunities(getTeamId());

  return <Dashboard initialOpportunities={opportunities.map((item) => ({ ...item, ...scoreOpportunity(item) }))} />;
}
