import { useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { EmergencyAlertPanel } from '../components/EmergencyAlertPanel';
import { CONCERN_CATEGORIES, EMERGENCY_RED_FLAGS, URGENT_REVIEW_FLAGS } from '../data/healthContent';
import { ConcernIntake, PageId, SafetyCheckResult } from '../types/health';
import { evaluateDeterministicSafety, getUrgencyDisplay } from '../utils/safetyEngine';

interface SafetyCheckPageProps {
  intake: ConcernIntake | null;
  safetyResult: SafetyCheckResult | null;
  onCompleteSafetyCheck: (result: SafetyCheckResult) => void;
  onNavigate: (page: PageId) => void;
}

export function SafetyCheckPage({
  intake,
  safetyResult,
  onCompleteSafetyCheck,
  onNavigate,
}: SafetyCheckPageProps) {
  const [checkedEmergency, setCheckedEmergency] = useState<string[]>(safetyResult?.checkedEmergencyIds ?? []);
  const [checkedUrgent, setCheckedUrgent] = useState<string[]>(safetyResult?.checkedUrgentIds ?? []);
  const [acknowledgedNone, setAcknowledgedNone] = useState(false);

  // Evaluate immediately so red-flag selection triggers emergency escalation with zero delay
  const liveEvaluation = evaluateDeterministicSafety({
    checkedEmergencyIds: checkedEmergency,
    checkedUrgentIds: checkedUrgent,
    severity: intake?.severity,
  });

  const hasEmergencyFlag = checkedEmergency.length > 0;
  const categoryLabel =
    CONCERN_CATEGORIES.find((c) => c.id === intake?.category)?.label ?? 'No concern intake entered yet';

  const toggleEmergency = (id: string) => {
    setAcknowledgedNone(false);
    setCheckedEmergency((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      const result = evaluateDeterministicSafety({
        checkedEmergencyIds: next,
        checkedUrgentIds: checkedUrgent,
        severity: intake?.severity,
      });
      if (next.length > 0) {
        onCompleteSafetyCheck(result);
      }
      return next;
    });
  };

  const toggleUrgent = (id: string) => {
    setCheckedUrgent((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleConfirmNonEmergencyCheck = () => {
    const result = evaluateDeterministicSafety({
      checkedEmergencyIds: checkedEmergency,
      checkedUrgentIds: checkedUrgent,
      severity: intake?.severity,
    });
    onCompleteSafetyCheck(result);
    onNavigate('guidance');
  };

  const handleResetEmergency = () => {
    setCheckedEmergency([]);
  };

  const urgencyDisplay = getUrgencyDisplay(liveEvaluation.urgencyTier);

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-xs font-medium text-teal-800">Step 2 of 4 · Deterministic Safety Check</p>
        <h1 className="font-display text-2xl font-bold text-[#0F223D] sm:text-3xl">
          Emergency Warning Sign Check
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
          Review these warning signs first. This uses fixed, transparent rules—never probabilistic AI guesswork—to
          highlight when immediate emergency care is needed.
        </p>
      </header>

      {/* Mandatory Non-Diagnostic Limitation Notice */}
      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
          <div className="text-xs leading-relaxed text-slate-700">
            <strong className="text-[#0F223D]">Important limitation:</strong> This questionnaire is{' '}
            <strong>not a diagnostic assessment</strong> and <strong>cannot detect every medical emergency</strong>.
            If you feel severely unwell, trust your judgment and contact emergency services even if your exact symptom is
            not listed below.
          </div>
        </div>
      </section>

      {/* Current Intake Context */}
      <section className="rounded-xl border border-slate-200 bg-white px-5 py-4 text-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs text-slate-500">Reviewing context: </span>
            <span className="font-semibold text-[#0F223D]">{categoryLabel}</span>
            {intake && (
              <span className="text-xs text-slate-500"> · Self-rated {intake.severity}</span>
            )}
          </div>
          <button
            type="button"
            onClick={() => onNavigate('intake')}
            className="text-xs font-semibold text-teal-800 hover:underline whitespace-nowrap"
          >
            {intake ? 'Edit Concern Details' : 'Add Concern Details'}
          </button>
        </div>
      </section>

      {/* Immediate Emergency Escalation Banner — never delayed with further questions */}
      {hasEmergencyFlag && (
        <EmergencyAlertPanel
          safetyResult={liveEvaluation}
          intake={intake}
          onResetCheck={handleResetEmergency}
          onOpenAbout={() => onNavigate('about')}
        />
      )}

      {/* Step A: Emergency Red Flags */}
      <section aria-labelledby="red-flags-heading" className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div>
          <h2 id="red-flags-heading" className="font-display text-lg font-semibold text-[#0F223D]">
            Are any of these emergency warning signs happening right now?
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            Selecting any item below immediately stops routine intake and displays emergency instructions.
          </p>
        </div>

        <div className="space-y-3">
          {EMERGENCY_RED_FLAGS.map((flag) => {
            const checked = checkedEmergency.includes(flag.id);
            return (
              <label
                key={flag.id}
                className={`flex cursor-pointer items-start gap-3.5 rounded-lg border p-4 transition-colors ${
                  checked ? 'border-red-600 bg-red-50' : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleEmergency(flag.id)}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-red-600 focus:ring-red-600"
                />
                <div>
                  <span className={`block text-sm font-semibold ${checked ? 'text-red-950' : 'text-[#0F223D]'}`}>
                    {flag.label}
                  </span>
                  <span className={`mt-1 block text-xs leading-relaxed ${checked ? 'text-red-900' : 'text-slate-600'}`}>
                    {flag.detail}
                  </span>
                </div>
              </label>
            );
          })}
        </div>
      </section>

      {/* Only show non-emergency urgent indicators when NO emergency red flag is active */}
      {!hasEmergencyFlag && (
        <>
          <section aria-labelledby="urgent-flags-heading" className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <div>
              <h2 id="urgent-flags-heading" className="font-display text-lg font-semibold text-[#0F223D]">
                Prompt Same-Day Review Indicators (Optional)
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Check any that apply so your action plan reflects timely same-day clinician review.
              </p>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              {URGENT_REVIEW_FLAGS.map((flag) => {
                const checked = checkedUrgent.includes(flag.id);
                return (
                  <label
                    key={flag.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3.5 transition-colors ${
                      checked ? 'border-amber-500 bg-amber-50/70' : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleUrgent(flag.id)}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-amber-600 focus:ring-amber-600"
                    />
                    <div>
                      <span className="block text-sm font-semibold text-[#0F223D]">{flag.label}</span>
                      <span className="mt-1 block text-xs leading-relaxed text-slate-600">{flag.detail}</span>
                    </div>
                  </label>
                );
              })}
            </div>
          </section>

          {/* Transparent Rule Output Preview + Confirmation */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-display text-base font-semibold text-[#0F223D]">
                  Deterministic Rule Result Preview
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Transparent rule trace based strictly on your checkboxes above.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#0F223D]">{urgencyDisplay.badgeText}</span>
            </div>

            <div className={`rounded-lg border p-4 text-sm ${urgencyDisplay.toneClass}`}>
              <p className="font-semibold">{urgencyDisplay.label}</p>
              <p className="mt-1 text-xs leading-relaxed">{liveEvaluation.ruleSummary}</p>
            </div>

            <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700">
              <input
                type="checkbox"
                checked={acknowledgedNone}
                onChange={(e) => setAcknowledgedNone(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-600"
              />
              <span>
                I understand this check does not diagnose conditions or rule out every emergency, and I will seek urgent
                or emergency care if symptoms worsen or feel severe.
              </span>
            </label>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('intake')}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
              >
                Back to Concern Intake
              </button>
              <button
                type="button"
                disabled={!acknowledgedNone}
                onClick={handleConfirmNonEmergencyCheck}
                className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-slate-300 whitespace-nowrap"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>View General Guidance</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
