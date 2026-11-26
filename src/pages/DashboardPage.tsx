import { useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  ClipboardCheck,
  Compass,
  FileText,
  HeartPulse,
  Lock,
  ShieldCheck,
  SlidersHorizontal,
  User,
} from 'lucide-react';
import { SafetyDisclaimerBanner } from '../components/SafetyDisclaimerBanner';
import { CONCERN_CATEGORIES } from '../data/healthContent';
import {
  ActionPlan,
  ConcernIntake,
  LocalActivityItem,
  PageId,
  SafetyCheckResult,
  UserProfilePrefs,
} from '../types/health';
import { getUrgencyDisplay } from '../utils/safetyEngine';

interface DashboardPageProps {
  profile: UserProfilePrefs;
  onUpdateProfile: (name: string) => void;
  currentIntake: ConcernIntake | null;
  currentSafety: SafetyCheckResult | null;
  savedPlans: ActionPlan[];
  activityLog: LocalActivityItem[];
  healthProfileCount: number;
  onNavigate: (page: PageId) => void;
  onSelectPlan: (planId: string) => void;
  onLoadSamplePlan: () => void;
}

export function DashboardPage({
  profile,
  onUpdateProfile,
  currentIntake,
  currentSafety,
  savedPlans,
  activityLog,
  healthProfileCount,
  onNavigate,
  onSelectPlan,
  onLoadSamplePlan,
}: DashboardPageProps) {
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(profile.preferredName);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(nameInput.trim());
    setEditingName(false);
  };

  const greetingName = profile.preferredName.trim();
  const activeCategory = CONCERN_CATEGORIES.find((c) => c.id === currentIntake?.category);
  const urgency = currentSafety ? getUrgencyDisplay(currentSafety.urgencyTier) : null;

  return (
    <div className="space-y-8">
      {/* Greeting & Local Profile Preference */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-teal-800">
              Personal Workspace · Local Browser Session
            </p>
            <h1 className="font-display text-2xl font-bold text-[#0F223D] sm:text-3xl">
              {greetingName ? `Welcome back, ${greetingName}` : 'Welcome to your HealthReach workspace'}
            </h1>
            <p className="max-w-2xl text-sm text-slate-600">
              Start a new concern check, review emergency warning signs, browse the illustrative care directory, or open
              your saved visit preparation plans.
            </p>
          </div>

          <div className="shrink-0">
            {!editingName ? (
              <button
                type="button"
                onClick={() => {
                  setNameInput(profile.preferredName);
                  setEditingName(true);
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-[#0F223D] hover:bg-slate-100 whitespace-nowrap"
              >
                <User className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{greetingName ? 'Edit Local Name' : 'Personalize Greeting'}</span>
              </button>
            ) : (
              <form onSubmit={handleSaveName} className="flex items-center gap-2">
                <label htmlFor="dashboard-name-input" className="sr-only">
                  Preferred greeting name
                </label>
                <input
                  id="dashboard-name-input"
                  type="text"
                  maxLength={40}
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="First name or nickname"
                  className="w-44 rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-[#0F223D]"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-800 whitespace-nowrap"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setEditingName(false)}
                  className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 whitespace-nowrap"
                >
                  Cancel
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Quick Actions Grid */}
      <section aria-labelledby="quick-actions-heading" className="space-y-4">
        <h2 id="quick-actions-heading" className="font-display text-lg font-semibold text-[#0F223D]">
          Quick Actions
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <button
            type="button"
            onClick={() => onNavigate('intake')}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-teal-600"
          >
            <div>
              <FileText className="h-5 w-5 text-teal-700" aria-hidden="true" />
              <p className="mt-3 font-display text-base font-semibold text-[#0F223D]">Describe a Concern</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Log a category, timeline, and choose whether to save locally or keep ephemeral.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-teal-800">
              Start Intake <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('safety')}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-teal-600"
          >
            <div>
              <ShieldCheck className="h-5 w-5 text-red-700" aria-hidden="true" />
              <p className="mt-3 font-display text-base font-semibold text-[#0F223D]">Run Safety Check</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Transparent red-flag checklist to spot emergency warning signs immediately.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-teal-800">
              Open Checklist <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('navigation')}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-teal-600"
          >
            <div>
              <Compass className="h-5 w-5 text-blue-700" aria-hidden="true" />
              <p className="mt-3 font-display text-base font-semibold text-[#0F223D]">Care Navigation</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Explore clearly labeled illustrative sample clinics, telehealth, and support options.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-teal-800">
              Browse Directory <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('prep')}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-teal-600"
          >
            <div>
              <CalendarCheck className="h-5 w-5 text-teal-700" aria-hidden="true" />
              <p className="mt-3 font-display text-base font-semibold text-[#0F223D]">Appointment Prep</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Build your list of clinician questions, symptoms to mention, and documents.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-teal-800">
              Open Checklist <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>
        </div>
      </section>

      {/* Current Session & Saved Plans Split */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Saved Action Plans */}
        <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#0F223D]">Saved Action Plans</h2>
              <p className="text-xs text-slate-500 tabular-nums">
                {savedPlans.length} {savedPlans.length === 1 ? 'plan' : 'plans'} available in this session
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('plan')}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#0F223D] hover:bg-slate-50 whitespace-nowrap"
            >
              View All Plans
            </button>
          </div>

          {savedPlans.length === 0 ? (
            <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50/70 p-6 text-center">
              <ClipboardCheck className="mx-auto h-7 w-7 text-slate-400" aria-hidden="true" />
              <p className="mt-2 text-sm font-medium text-[#0F223D]">No saved action plans yet</p>
              <p className="mt-1 text-xs text-slate-600">
                Complete a concern workflow to generate your own plan, or load an illustrative sample plan to test
                editing and printing.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('intake')}
                  className="rounded-lg bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-800 whitespace-nowrap"
                >
                  Create Action Plan
                </button>
                <button
                  type="button"
                  onClick={onLoadSamplePlan}
                  className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F223D] hover:bg-slate-50 whitespace-nowrap"
                >
                  Load Illustrative Sample Plan
                </button>
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {savedPlans.slice(0, 4).map((plan) => {
                const done = plan.checklist.filter((i) => i.completed).length;
                return (
                  <li key={plan.id} className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span>{getUrgencyDisplay(plan.urgencyTier).badgeText}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {done}/{plan.checklist.length} steps done
                        </span>
                        {plan.isSampleDemo && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-medium text-amber-800">Illustrative Demo</span>
                          </>
                        )}
                      </div>
                      <p className="mt-0.5 truncate font-display text-sm font-semibold text-[#0F223D]">{plan.title}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectPlan(plan.id)}
                      className="self-start rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-teal-800 hover:bg-teal-50 sm:self-center whitespace-nowrap shrink-0"
                    >
                      Open Plan
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* Active Workflow State & Recent Local Activity */}
        <section className="space-y-6 lg:col-span-5">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-display text-lg font-semibold text-[#0F223D]">Current Workflow Context</h2>
            {currentIntake ? (
              <div className="mt-3 space-y-3 text-sm">
                <div className="text-xs text-slate-500">
                  <span>{activeCategory?.label ?? 'Concern'}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="capitalize">{currentIntake.severity}</span>
                  {currentIntake.ephemeralMode && (
                    <>
                      <span aria-hidden="true"> · </span>
                      <span>Ephemeral session</span>
                    </>
                  )}
                </div>
                <p className="line-clamp-3 text-slate-700">{currentIntake.description}</p>
                {urgency && (
                  <div className={`rounded-lg border p-3 text-xs ${urgency.toneClass}`}>
                    <p className="font-semibold">{urgency.label}</p>
                  </div>
                )}
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onNavigate(currentSafety ? 'guidance' : 'safety')}
                    className="rounded-lg bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-800 whitespace-nowrap"
                  >
                    {currentSafety ? 'Continue to Guidance' : 'Continue to Safety Check'}
                  </button>
                </div>
              </div>
            ) : (
              <p className="mt-2 text-sm text-slate-600">
                No active concern in progress. Start a concern intake whenever you are ready.
              </p>
            )}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-[#0F223D]">Recent Local Activity</h2>
              <button
                type="button"
                onClick={() => onNavigate('insights')}
                className="text-xs font-semibold text-teal-800 hover:underline whitespace-nowrap"
              >
                View Insights
              </button>
            </div>
            {activityLog.length === 0 ? (
              <p className="mt-3 text-xs text-slate-500">
                No local activity recorded yet. Only actions you perform in this browser appear here.
              </p>
            ) : (
              <ul className="mt-3 divide-y divide-slate-100">
                {activityLog.slice(0, 4).map((item) => (
                  <li key={item.id} className="py-2.5 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-[#0F223D]">{item.action}</span>
                      <span className="shrink-0 text-slate-400 tabular-nums">
                        {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="mt-0.5 text-slate-500 truncate">{item.detail}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>

      {/* Healthcare Access Shortcuts */}
      <section className="grid gap-4 sm:grid-cols-3">
        <button
          type="button"
          onClick={() => onNavigate('profile')}
          className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 text-left hover:bg-slate-50"
        >
          <div className="flex items-center gap-3.5">
            <HeartPulse className="h-5 w-5 text-teal-700 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-display text-sm font-semibold text-[#0F223D]">Health Profile</p>
              <p className="text-xs text-slate-500 tabular-nums">
                {healthProfileCount} {healthProfileCount === 1 ? 'entry' : 'entries'} saved (allergies, meds, procedures)
              </p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate('accessibility')}
          className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 text-left hover:bg-slate-50"
        >
          <div className="flex items-center gap-3.5">
            <SlidersHorizontal className="h-5 w-5 text-teal-700 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-display text-sm font-semibold text-[#0F223D]">Font Size &amp; Accessibility</p>
              <p className="text-xs text-slate-500">Adjust readability, contrast, and motion preferences.</p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate('privacy')}
          className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 text-left hover:bg-slate-50"
        >
          <div className="flex items-center gap-3.5">
            <Lock className="h-5 w-5 text-teal-700 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-display text-sm font-semibold text-[#0F223D]">Privacy Center &amp; Export</p>
              <p className="text-xs text-slate-500">Inspect browser storage or delete all local data.</p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
        </button>
      </section>

      <SafetyDisclaimerBanner compact onLearnMore={() => onNavigate('about')} />
    </div>
  );
}
