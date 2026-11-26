import { AlertTriangle, PhoneCall, Printer } from 'lucide-react';
import { ConcernIntake, SafetyCheckResult } from '../types/health';
import { CONCERN_CATEGORIES } from '../data/healthContent';

interface EmergencyAlertPanelProps {
  safetyResult: SafetyCheckResult;
  intake: ConcernIntake | null;
  onResetCheck?: () => void;
  onOpenAbout?: () => void;
}

export function EmergencyAlertPanel({
  safetyResult,
  intake,
  onResetCheck,
  onOpenAbout,
}: EmergencyAlertPanelProps) {
  const categoryLabel =
    CONCERN_CATEGORIES.find((c) => c.id === intake?.category)?.label ?? 'General Health Concern';

  return (
    <section
      role="alert"
      aria-live="assertive"
      className="rounded-xl border-2 border-red-600 bg-red-50 p-6 text-red-950"
    >
      <div className="flex flex-col gap-5">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-red-600 text-white">
            <AlertTriangle className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-red-800">
              Immediate Emergency Action Required
            </p>
            <h2 className="font-display text-2xl font-bold text-red-950 text-balance">
              Seek Emergency Medical Help Immediately
            </h2>
            <p className="max-w-3xl text-base leading-relaxed text-red-900">
              You selected one or more emergency warning signs. Do not wait or continue routine online forms. Call your
              local emergency number (such as <strong>911</strong> in the US/Canada, <strong>112</strong> in the EU, or{' '}
              <strong>999</strong> in the UK) or have someone take you to the nearest hospital emergency department now.
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-red-200 bg-white p-4">
            <h3 className="text-sm font-semibold text-red-950">Triggered Safety Rules</h3>
            <ul className="mt-2 space-y-1.5 text-sm text-red-900">
              {safetyResult.triggeredRuleReasons.map((reason) => (
                <li key={reason} className="flex items-start gap-2">
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-slate-600">
              If experiencing thoughts of self-harm or a mental health crisis in the US/Canada, call or text{' '}
              <strong className="text-red-900">988</strong> for free, confidential 24/7 support, or contact local
              emergency services.
            </p>
          </div>

          <div className="rounded-lg border border-red-200 bg-white p-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-red-950">Quick Summary to Share With Dispatcher / ER</h3>
              <button
                type="button"
                onClick={() => window.print()}
                className="no-print inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                Print Summary
              </button>
            </div>
            <dl className="mt-2 space-y-1.5 text-sm text-slate-800">
              <div className="flex gap-2">
                <dt className="font-medium text-slate-600">Category:</dt>
                <dd>{categoryLabel}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="font-medium text-slate-600">Notes:</dt>
                <dd>{intake?.description?.trim() || 'No written description entered.'}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="font-medium text-slate-600">Checked:</dt>
                <dd className="tabular-nums">{new Date(safetyResult.evaluatedAt).toLocaleString()}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="no-print flex flex-wrap items-center gap-3 border-t border-red-200 pt-4">
          <div className="inline-flex items-center gap-2 rounded-lg bg-red-700 px-4 py-2.5 text-sm font-semibold text-white">
            <PhoneCall className="h-4 w-4" aria-hidden="true" />
            <span>Call Local Emergency Services (911 / 112 / 999)</span>
          </div>
          {onResetCheck && (
            <button
              type="button"
              onClick={onResetCheck}
              className="rounded-lg border border-red-300 bg-white px-4 py-2.5 text-sm font-medium text-red-900 transition-colors hover:bg-red-100 whitespace-nowrap"
            >
              Review or Change Selections
            </button>
          )}
          {onOpenAbout && (
            <button
              type="button"
              onClick={onOpenAbout}
              className="text-sm font-medium text-red-900 underline underline-offset-4 hover:text-red-950 whitespace-nowrap"
            >
              View Emergency Rule Scope &amp; Limitations
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
