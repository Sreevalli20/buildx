import { ArrowRight, BookOpen, CalendarCheck, Compass, Info } from 'lucide-react';
import { useState } from 'react';
import { EmergencyAlertPanel } from '../components/EmergencyAlertPanel';
import { CONCERN_CATEGORIES, GUIDANCE_BY_CATEGORY } from '../data/healthContent';
import { ConcernCategoryId, ConcernIntake, PageId, SafetyCheckResult } from '../types/health';
import { getUrgencyDisplay } from '../utils/safetyEngine';

interface GuidancePageProps {
  intake: ConcernIntake | null;
  safetyResult: SafetyCheckResult | null;
  onNavigate: (page: PageId) => void;
  onAddSuggestedQuestions: (questions: string[]) => void;
}

export function GuidancePage({
  intake,
  safetyResult,
  onNavigate,
  onAddSuggestedQuestions,
}: GuidancePageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ConcernCategoryId>(
    intake?.category ?? 'respiratory'
  );

  const guidance = GUIDANCE_BY_CATEGORY[selectedCategory];
  const categoryObj = CONCERN_CATEGORIES.find((c) => c.id === selectedCategory);
  const urgency = safetyResult ? getUrgencyDisplay(safetyResult.urgencyTier) : null;

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-xs font-medium text-teal-800">Step 3 of 4 · General Health Information</p>
        <h1 className="font-display text-2xl font-bold text-[#0F223D] sm:text-3xl">
          General Guidance &amp; Next Steps
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
          Plain-language educational information from predefined local rulesets. This page never generates diagnoses or
          medication prescriptions.
        </p>
      </header>

      {/* If emergency tier is active from Safety Check, keep emergency alert prominent */}
      {safetyResult?.urgencyTier === 'emergency' && (
        <EmergencyAlertPanel
          safetyResult={safetyResult}
          intake={intake}
          onResetCheck={() => onNavigate('safety')}
          onOpenAbout={() => onNavigate('about')}
        />
      )}

      {/* Safety Check Outcome Strip */}
      {safetyResult && safetyResult.urgencyTier !== 'emergency' && urgency && (
        <section className={`rounded-xl border p-5 ${urgency.toneClass}`}>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide">{urgency.badgeText}</p>
              <h2 className="mt-0.5 font-display text-lg font-bold">{urgency.label}</h2>
              <p className="mt-1 text-sm">{urgency.shortAction}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('safety')}
              className="self-start rounded-lg border border-current/30 bg-white/80 px-3.5 py-2 text-xs font-semibold hover:bg-white whitespace-nowrap shrink-0"
            >
              Re-run Safety Check
            </button>
          </div>
        </section>
      )}

      {!safetyResult && (
        <section className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>
              You have not completed the deterministic Safety Check for this session yet. We recommend running it first
              to screen for emergency warning signs.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('safety')}
              className="self-start rounded-lg bg-amber-800 px-3.5 py-2 text-xs font-semibold text-white hover:bg-amber-900 whitespace-nowrap shrink-0"
            >
              Run Safety Check Now
            </button>
          </div>
        </section>
      )}

      {/* Category Browser */}
      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <label htmlFor="guidance-category-select" className="text-sm font-semibold text-[#0F223D]">
            Viewing General Topic:
          </label>
          <select
            id="guidance-category-select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value as ConcernCategoryId)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#0F223D] sm:w-80"
          >
            {CONCERN_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Main Guidance Card */}
      <article className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
        <div className="space-y-2 border-b border-slate-200 pb-5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <BookOpen className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
            <span>{guidance.sourceLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{guidance.reviewedNote}</span>
          </div>
          <h2 className="font-display text-2xl font-bold text-[#0F223D]">{guidance.title}</h2>
          <p className="text-sm leading-relaxed text-slate-700">{guidance.overview}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="space-y-3">
            <h3 className="font-display text-base font-semibold text-[#0F223D]">
              General Preparation &amp; Comfort Notes
            </h3>
            <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700">
              {guidance.generalComfortNotes.map((note) => (
                <li key={note} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-700" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-4">
            <div className="space-y-2.5">
              <h3 className="font-display text-base font-semibold text-[#0F223D]">
                When to Schedule or Contact a Clinician
              </h3>
              <ul className="space-y-2 text-sm leading-relaxed text-slate-700">
                {guidance.whenToSeekClinician.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-red-200 bg-red-50/70 p-4 space-y-2">
              <h3 className="text-sm font-semibold text-red-950">Emergency Warning Signs to Watch For</h3>
              <ul className="space-y-1.5 text-xs leading-relaxed text-red-900">
                {guidance.whenToSeekEmergency.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        {/* Limitations & Uncertainty */}
        <section className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-600" aria-hidden="true" />
            <div className="space-y-1 text-xs leading-relaxed text-slate-700">
              <p className="font-semibold text-[#0F223D]">Scope, Limitations &amp; Uncertainty</p>
              <p>{guidance.limitationsAndUncertainty}</p>
            </div>
          </div>
        </section>

        {/* Suggested Questions & Next Actions */}
        {categoryObj && (
          <section className="border-t border-slate-200 pt-5 space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-base font-semibold text-[#0F223D]">
                  Suggested Questions for Your Clinician
                </h3>
                <p className="text-xs text-slate-500">
                  Add these directly to your Appointment Preparation checklist.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onAddSuggestedQuestions(categoryObj.suggestedQuestions)}
                className="rounded-lg border border-teal-700 px-3.5 py-2 text-xs font-semibold text-teal-800 hover:bg-teal-50 whitespace-nowrap shrink-0"
              >
                Add Questions to Appointment Prep
              </button>
            </div>
            <ul className="grid gap-2.5 md:grid-cols-3">
              {categoryObj.suggestedQuestions.map((q) => (
                <li key={q} className="rounded-lg border border-slate-200 bg-[#FAFAF8] p-3 text-xs leading-relaxed text-slate-700">
                  “{q}”
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>

      {/* Workflow Transitions */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5">
        <button
          type="button"
          onClick={() => onNavigate('navigation')}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F223D] hover:bg-slate-50 whitespace-nowrap"
        >
          <Compass className="h-4 w-4 text-blue-700" aria-hidden="true" />
          <span>Explore Illustrative Care Options</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('prep')}
          className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 whitespace-nowrap"
        >
          <CalendarCheck className="h-4 w-4" aria-hidden="true" />
          <span>Prepare for Your Appointment</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
