import { useState } from 'react';
import { Info } from 'lucide-react';
import { CONCERN_CATEGORIES, ILLUSTRATIVE_DEMO_INSIGHTS } from '../data/healthContent';
import { ActionPlan, AppointmentPrepData, LocalActivityItem, PageId, SafetyCheckResult } from '../types/health';

interface InsightsPageProps {
  savedPlans: ActionPlan[];
  prepData: AppointmentPrepData;
  safetyResult: SafetyCheckResult | null;
  activityLog: LocalActivityItem[];
  onNavigate: (page: PageId) => void;
}

export function InsightsPage({
  savedPlans,
  prepData,
  safetyResult,
  activityLog,
  onNavigate,
}: InsightsPageProps) {
  const [viewMode, setViewMode] = useState<'local' | 'demo'>('local');

  const totalChecklistSteps = savedPlans.reduce((acc, p) => acc + p.checklist.length, 0);
  const completedChecklistSteps = savedPlans.reduce(
    (acc, p) => acc + p.checklist.filter((c) => c.completed).length,
    0
  );

  // Real local distribution of saved plans by category
  const localCategoryCounts = CONCERN_CATEGORIES.map((cat) => ({
    label: cat.label,
    count: savedPlans.filter((p) => p.category === cat.id).length,
  })).filter((c) => c.count > 0);

  const maxDemoCategory = Math.max(...ILLUSTRATIVE_DEMO_INSIGHTS.categoryBreakdown.map((c) => c.count), 1);
  const maxLocalCategory = Math.max(...localCategoryCounts.map((c) => c.count), 1);

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-teal-800">Impact &amp; Insights · Transparent Data Scope</p>
          <h1 className="font-display text-2xl font-bold text-[#0F223D] sm:text-3xl">
            Session Activity &amp; Illustrative Insights
          </h1>
          <p className="max-w-2xl text-sm text-slate-600">
            View calculations from your own browser session or inspect explicitly labeled illustrative demo data. We
            never invent clinical success rates or medical accuracy scores.
          </p>
        </div>

        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 shrink-0" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'local'}
            onClick={() => setViewMode('local')}
            className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              viewMode === 'local' ? 'bg-[#0F223D] text-white' : 'text-slate-600 hover:text-[#0F223D]'
            }`}
          >
            Your Local Activity
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'demo'}
            onClick={() => setViewMode('demo')}
            className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              viewMode === 'demo' ? 'bg-[#0F223D] text-white' : 'text-slate-600 hover:text-[#0F223D]'
            }`}
          >
            Illustrative Demo Cohort
          </button>
        </div>
      </header>

      {viewMode === 'local' ? (
        <div className="space-y-6">
          {/* Actual Local Counts */}
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-xs text-slate-500">Saved Action Plans</p>
              <p className="mt-1 font-display text-3xl font-bold text-[#0F223D] tabular-nums">{savedPlans.length}</p>
              <p className="mt-1 text-xs text-slate-500">Stored locally in this browser</p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-xs text-slate-500">Action Steps Checked Off</p>
              <p className="mt-1 font-display text-3xl font-bold text-[#0F223D] tabular-nums">
                {completedChecklistSteps}/{totalChecklistSteps}
              </p>
              <p className="mt-1 text-xs text-slate-500">Across all saved plans</p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-xs text-slate-500">Clinician Questions Prepared</p>
              <p className="mt-1 font-display text-3xl font-bold text-[#0F223D] tabular-nums">
                {prepData.questions.length}
              </p>
              <p className="mt-1 text-xs text-slate-500">In Appointment Prep builder</p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-xs text-slate-500">Recorded Local Events</p>
              <p className="mt-1 font-display text-3xl font-bold text-[#0F223D] tabular-nums">
                {activityLog.length}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {safetyResult ? 'Safety check completed' : 'No safety check logged yet'}
              </p>
            </div>
          </section>

          <div className="grid gap-6 lg:grid-cols-12">
            <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4 lg:col-span-6">
              <h2 className="font-display text-lg font-semibold text-[#0F223D]">
                Your Saved Plans by Category
              </h2>
              {localCategoryCounts.length === 0 ? (
                <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-6 text-center space-y-2">
                  <p className="text-sm font-medium text-[#0F223D]">No local plan data yet</p>
                  <p className="text-xs text-slate-600">
                    Create an action plan or switch to the Illustrative Demo Cohort tab to preview aggregated visuals.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('intake')}
                    className="mt-2 rounded-lg bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-800 whitespace-nowrap"
                  >
                    Start Concern Intake
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {localCategoryCounts.map((row) => (
                    <div key={row.label} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="font-medium text-[#0F223D]">{row.label}</span>
                        <span className="font-mono-tabular text-slate-600">{row.count}</span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-teal-700"
                          style={{ width: `${(row.count / maxLocalCategory) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4 lg:col-span-6">
              <h2 className="font-display text-lg font-semibold text-[#0F223D]">Local Session Activity Log</h2>
              {activityLog.length === 0 ? (
                <p className="text-sm text-slate-500">
                  No local events recorded yet. Actions appear here only when local activity logging is enabled in the
                  Privacy Center.
                </p>
              ) : (
                <ul className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
                  {activityLog.map((item) => (
                    <li key={item.id} className="py-2.5 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-[#0F223D]">{item.action}</span>
                        <span className="font-mono-tabular text-slate-400">
                          {new Date(item.timestamp).toLocaleString()}
                        </span>
                      </div>
                      <p className="mt-0.5 text-slate-600">{item.detail}</p>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <section className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-800" aria-hidden="true" />
              <div>
                <p className="font-semibold">{ILLUSTRATIVE_DEMO_INSIGHTS.label}</p>
                <p className="mt-1">{ILLUSTRATIVE_DEMO_INSIGHTS.note}</p>
              </div>
            </div>
          </section>

          <div className="grid gap-6 lg:grid-cols-12">
            <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4 lg:col-span-7">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold text-[#0F223D]">
                  Sample Navigation Sessions by Category (Demo)
                </h2>
                <span className="font-mono-tabular text-xs text-slate-500">
                  n = {ILLUSTRATIVE_DEMO_INSIGHTS.sampleWorkflowCount} fictional sessions
                </span>
              </div>
              <div className="space-y-3.5">
                {ILLUSTRATIVE_DEMO_INSIGHTS.categoryBreakdown.map((item) => (
                  <div key={item.category} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium text-[#0F223D]">{item.category}</span>
                      <span className="font-mono-tabular text-slate-600">{item.count}</span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-blue-700"
                        style={{ width: `${(item.count / maxDemoCategory) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4 lg:col-span-5">
              <h2 className="font-display text-lg font-semibold text-[#0F223D]">
                Sample Urgency Pathways Triggered (Demo)
              </h2>
              <div className="space-y-3">
                {ILLUSTRATIVE_DEMO_INSIGHTS.urgencyDistribution.map((u) => (
                  <div key={u.tier} className="rounded-lg border border-slate-200 bg-[#FAFAF8] p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-[#0F223D]">{u.tier}</span>
                      <span className="font-mono-tabular text-base font-bold text-[#0F223D]">{u.count}</span>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs leading-relaxed text-slate-500">
                Illustrative counts only—HealthReach AI does not claim clinical triage validation, diagnostic accuracy,
                or patient outcome metrics.
              </p>
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
