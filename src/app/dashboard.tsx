"use client";

import { AlertCircle, CheckCircle2, Circle, Database, Loader2, Plus, Radar, Timer, Trophy } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { buildDashboardMetrics } from "@/lib/dashboard-metrics";
import type { Opportunity, OpportunityScore, Recommendation } from "@/lib/opportunity-model";

type ScoredOpportunity = Opportunity & OpportunityScore;

const recommendationOrder: Record<Recommendation, number> = {
  go: 0,
  watch: 1,
  skip: 2
};

function currency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);
}

function shortDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric"
  }).format(new Date(value));
}

export default function Dashboard({ initialOpportunities }: { initialOpportunities: ScoredOpportunity[] }) {
  const [opportunities, setOpportunities] = useState(initialOpportunities);
  const [error, setError] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [busyTask, setBusyTask] = useState("");

  const metrics = useMemo(() => buildDashboardMetrics(opportunities), [opportunities]);
  const ranked = useMemo(
    () =>
      [...opportunities].sort((a, b) => {
        const recommendationDelta = recommendationOrder[a.recommendation] - recommendationOrder[b.recommendation];
        return recommendationDelta === 0 ? b.score - a.score : recommendationDelta;
      }),
    [opportunities]
  );

  async function refresh() {
    const response = await fetch("/api/opportunities");
    const body = await response.json();
    setOpportunities(body.opportunities);
  }

  async function toggleTask(opportunityId: string, taskId: string, done: boolean) {
    setError("");
    setBusyTask(`${opportunityId}:${taskId}`);

    try {
      const response = await fetch(`/api/opportunities/${opportunityId}/tasks/${taskId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ done })
      });
      const body = await response.json();

      if (!response.ok) {
        throw new Error(body.error ?? "Task update failed");
      }

      setOpportunities((items) => items.map((item) => (item.id === opportunityId ? body.opportunity : item)));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Task update failed");
    } finally {
      setBusyTask("");
    }
  }

  async function createOpportunity(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsCreating(true);

    const form = new FormData(event.currentTarget);
    const payload = {
      title: String(form.get("title") ?? ""),
      platform: String(form.get("platform") ?? ""),
      prizeUsd: Number(form.get("prizeUsd") ?? 0),
      deadline: String(form.get("deadline") ?? ""),
      track: String(form.get("track") ?? ""),
      fit: Number(form.get("fit") ?? 5),
      effort: Number(form.get("effort") ?? 5),
      owner: String(form.get("owner") ?? ""),
      notes: String(form.get("notes") ?? "")
    };

    try {
      const response = await fetch("/api/opportunities", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const body = await response.json();

      if (!response.ok) {
        throw new Error(body.error ?? "Opportunity creation failed");
      }

      await refresh();
      event.currentTarget.reset();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Opportunity creation failed");
    } finally {
      setIsCreating(false);
    }
  }

  return (
    <main className="shell">
      <header className="topbar">
        <div className="brand">
          <span className="brandMark">
            <Radar size={22} aria-hidden />
          </span>
          <div>
            <p className="eyebrow">H0 submission workspace</p>
            <h1>HackOps Radar</h1>
          </div>
        </div>
        <div className="dataBadge">
          <Database size={16} aria-hidden />
          DynamoDB-ready
        </div>
      </header>

      <section className="metricGrid" aria-label="Dashboard metrics">
        <div className="metric">
          <Trophy size={18} aria-hidden />
          <span>Prize exposure</span>
          <strong>{currency(metrics.prizeExposure)}</strong>
        </div>
        <div className="metric">
          <Radar size={18} aria-hidden />
          <span>Active targets</span>
          <strong>{metrics.activeCount}</strong>
        </div>
        <div className="metric">
          <Timer size={18} aria-hidden />
          <span>Urgent deadlines</span>
          <strong>{metrics.urgentCount}</strong>
        </div>
        <div className="metric">
          <CheckCircle2 size={18} aria-hidden />
          <span>Avg readiness</span>
          <strong>{metrics.averageReadiness}%</strong>
        </div>
      </section>

      {error ? (
        <div className="error" role="alert">
          <AlertCircle size={18} aria-hidden />
          {error}
        </div>
      ) : null}

      <div className="workspace">
        <section className="opportunityList" aria-label="Prioritized opportunities">
          {ranked.map((opportunity) => (
            <article className="opportunity" key={opportunity.id}>
              <div className="opportunityHeader">
                <div>
                  <div className="metaLine">
                    <span>{opportunity.platform}</span>
                    <span>{opportunity.track}</span>
                    <span>{shortDate(opportunity.deadline)}</span>
                  </div>
                  <h2>{opportunity.title}</h2>
                </div>
                <div className={`score ${opportunity.recommendation}`}>
                  <span>{opportunity.recommendation}</span>
                  <strong>{opportunity.score}</strong>
                </div>
              </div>

              <p className="notes">{opportunity.notes}</p>

              <div className="opportunityStats">
                <span>{currency(opportunity.prizeUsd)}</span>
                <span>Fit {opportunity.fit}/10</span>
                <span>Effort {opportunity.effort}/10</span>
                <span className={opportunity.deadlineState}>{opportunity.deadlineState}</span>
              </div>

              <div className="progressRow">
                <div className="progressTrack" aria-label={`${opportunity.readiness}% ready`}>
                  <span style={{ width: `${opportunity.readiness}%` }} />
                </div>
                <strong>{opportunity.readiness}% ready</strong>
              </div>

              <ul className="checklist">
                {opportunity.checklist.map((task) => {
                  const taskKey = `${opportunity.id}:${task.id}`;
                  const isBusy = busyTask === taskKey;

                  return (
                    <li key={task.id}>
                      <button
                        type="button"
                        className="taskButton"
                        onClick={() => toggleTask(opportunity.id, task.id, !task.done)}
                        aria-label={`${task.done ? "Mark incomplete" : "Mark complete"}: ${task.label}`}
                        title={`${task.done ? "Mark incomplete" : "Mark complete"}: ${task.label}`}
                      >
                        {isBusy ? (
                          <Loader2 className="spin" size={18} aria-hidden />
                        ) : task.done ? (
                          <CheckCircle2 size={18} aria-hidden />
                        ) : (
                          <Circle size={18} aria-hidden />
                        )}
                      </button>
                      <span>{task.label}</span>
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </section>

        <aside className="createPanel" aria-label="Add opportunity">
          <div className="panelHeader">
            <Plus size={18} aria-hidden />
            <h2>Add target</h2>
          </div>
          <form onSubmit={createOpportunity}>
            <label>
              Title
              <input name="title" minLength={3} maxLength={120} required placeholder="Partner AI sprint" />
            </label>
            <label>
              Platform
              <select name="platform" defaultValue="Devpost">
                <option>Devpost</option>
                <option>DoraHacks</option>
                <option>ETHGlobal</option>
                <option>Hackathon.com</option>
              </select>
            </label>
            <label>
              Prize USD
              <input name="prizeUsd" type="number" min={0} max={1000000} defaultValue={10000} />
            </label>
            <label>
              Deadline
              <input name="deadline" type="datetime-local" required />
            </label>
            <label>
              Track
              <input name="track" minLength={2} maxLength={80} required placeholder="B2B" />
            </label>
            <div className="split">
              <label>
                Fit
                <input name="fit" type="number" min={1} max={10} defaultValue={7} />
              </label>
              <label>
                Effort
                <input name="effort" type="number" min={1} max={10} defaultValue={5} />
              </label>
            </div>
            <label>
              Owner
              <input name="owner" minLength={2} maxLength={80} required placeholder="Builder" />
            </label>
            <label>
              Notes
              <textarea name="notes" maxLength={500} rows={4} placeholder="Key constraints and submission risks" />
            </label>
            <button className="primaryButton" type="submit" disabled={isCreating}>
              {isCreating ? <Loader2 className="spin" size={18} aria-hidden /> : <Plus size={18} aria-hidden />}
              Add target
            </button>
          </form>
        </aside>
      </div>
    </main>
  );
}
