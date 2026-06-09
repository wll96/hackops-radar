import { getChecklistProgress, getDeadlineState, type Opportunity } from "@/lib/opportunity-model";

export type DashboardMetrics = {
  activeCount: number;
  urgentCount: number;
  prizeExposure: number;
  averageReadiness: number;
};

export function buildDashboardMetrics(opportunities: Opportunity[], now = new Date()): DashboardMetrics {
  const active = opportunities.filter((item) => item.status !== "skipped" && item.status !== "submitted");
  const urgentCount = active.filter((item) => getDeadlineState(item.deadline, now) === "urgent").length;
  const prizeExposure = active.reduce((total, item) => total + item.prizeUsd, 0);
  const readinessTotal = active.reduce((total, item) => total + getChecklistProgress(item.checklist), 0);

  return {
    activeCount: active.length,
    urgentCount,
    prizeExposure,
    averageReadiness: active.length === 0 ? 0 : Math.round(readinessTotal / active.length)
  };
}
