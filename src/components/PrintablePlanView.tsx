import { CONCERN_CATEGORIES } from '../data/healthContent';
import { ActionPlan } from '../types/health';
import { getUrgencyDisplay } from '../utils/safetyEngine';

interface PrintablePlanViewProps {
  plan: ActionPlan;
  onToggleChecklistItem?: (itemId: string) => void;
}

export function PrintablePlanView({ plan, onToggleChecklistItem }: PrintablePlanViewProps) {
  const category = CONCERN_CATEGORIES.find((c) => c.id === plan.category)?.label ?? 'General Health Concern';
  const urgency = getUrgencyDisplay(plan.urgencyTier);
  const completedCount = plan.checklist.filter((c) => c.completed).length;

  return (
    <article className="print-container rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
      <header className="border-b border-slate-200 pb-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span>HealthReach AI Personal Action Plan</span>
          <span aria-hidden="true">·</span>
          <span>{category}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">Updated {new Date(plan.updatedAt).toLocaleDateString()}</span>
          {plan.isSampleDemo && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-amber-800">Illustrative Sample Plan (Demo)</span>
            </>
          )}
        </div>
        <h2 className="mt-2 font-display text-2xl font-bold text-[#0F223D]">{plan.title}</h2>
      </header>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <section className="space-y-2">
          <h3 className="text-sm font-semibold text-[#0F223D]">Concern Summary</h3>
          <p className="text-sm leading-relaxed text-slate-700">{plan.concernSummary || 'No summary added yet.'}</p>
        </section>

        <section className="space-y-2">
          <h3 className="text-sm font-semibold text-[#0F223D]">Safety &amp; Urgency Pathway</h3>
          <div className={`rounded-lg border p-3.5 ${urgency.toneClass}`}>
            <p className="text-sm font-semibold">{urgency.label}</p>
            <p className="mt-1 text-xs leading-relaxed">{plan.urgencyGuidance}</p>
          </div>
        </section>
      </div>

      <div className="mt-6 border-t border-slate-200 pt-6 grid gap-6 md:grid-cols-2">
        <section className="space-y-2">
          <h3 className="text-sm font-semibold text-[#0F223D]">Care Navigation Selection</h3>
          {plan.selectedFacilityName ? (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-sm">
              <p className="font-semibold text-[#0F223D]">{plan.selectedFacilityName}</p>
              <p className="mt-0.5 text-xs text-slate-600">{plan.selectedFacilityCategory}</p>
              {plan.selectedFacilityNote && <p className="mt-2 text-xs text-slate-600">{plan.selectedFacilityNote}</p>}
            </div>
          ) : (
            <p className="text-sm text-slate-500">No illustrative care facility attached yet.</p>
          )}
        </section>

        <section className="space-y-2">
          <h3 className="text-sm font-semibold text-[#0F223D]">Questions to Ask a Clinician</h3>
          {plan.questionsForClinician.length > 0 ? (
            <ol className="list-decimal space-y-1.5 pl-5 text-sm text-slate-700">
              {plan.questionsForClinician.map((q, idx) => (
                <li key={`${idx}-${q}`}>{q}</li>
              ))}
            </ol>
          ) : (
            <p className="text-sm text-slate-500">No clinician questions added yet.</p>
          )}
        </section>
      </div>

      <section className="mt-6 border-t border-slate-200 pt-6">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-[#0F223D]">Personal Next-Steps Checklist</h3>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            {completedCount} of {plan.checklist.length} completed
          </span>
        </div>
        {plan.checklist.length > 0 ? (
          <ul className="mt-3 space-y-2">
            {plan.checklist.map((item) => (
              <li key={item.id}>
                <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm hover:bg-slate-50">
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => onToggleChecklistItem?.(item.id)}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                  />
                  <span className={item.completed ? 'text-slate-400 line-through' : 'text-slate-800'}>
                    {item.label}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-slate-500">No checklist steps added.</p>
        )}
      </section>

      {plan.healthProfileSnapshot &&
        (plan.healthProfileSnapshot.allergies.length > 0 ||
          plan.healthProfileSnapshot.medications.length > 0 ||
          plan.healthProfileSnapshot.procedures.length > 0) && (
          <section className="mt-6 border-t border-slate-200 pt-5 space-y-2">
            <h3 className="text-sm font-semibold text-[#0F223D]">Health Profile Summary</h3>
            <dl className="grid gap-3 text-xs sm:grid-cols-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <dt className="font-semibold text-[#0F223D]">Allergies</dt>
                <dd className="mt-1 text-slate-700">
                  {plan.healthProfileSnapshot.allergies.length > 0
                    ? plan.healthProfileSnapshot.allergies.join(', ')
                    : 'None listed'}
                </dd>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <dt className="font-semibold text-[#0F223D]">Current Medications</dt>
                <dd className="mt-1 text-slate-700">
                  {plan.healthProfileSnapshot.medications.length > 0
                    ? plan.healthProfileSnapshot.medications.join(', ')
                    : 'None listed'}
                </dd>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <dt className="font-semibold text-[#0F223D]">Past Procedures</dt>
                <dd className="mt-1 text-slate-700">
                  {plan.healthProfileSnapshot.procedures.length > 0
                    ? plan.healthProfileSnapshot.procedures.join(', ')
                    : 'None listed'}
                </dd>
              </div>
            </dl>
          </section>
        )}

      {plan.personalNotes && (
        <section className="mt-6 border-t border-slate-200 pt-5">
          <h3 className="text-sm font-semibold text-[#0F223D]">Personal Notes</h3>
          <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-slate-700">{plan.personalNotes}</p>
        </section>
      )}

      <footer className="mt-6 border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-500">
        Disclaimer: This plan is a personal organizational aid created in the HealthReach AI prototype. It is not a
        medical record, diagnosis, or prescription. Seek immediate emergency services if severe warning signs appear.
      </footer>
    </article>
  );
}
