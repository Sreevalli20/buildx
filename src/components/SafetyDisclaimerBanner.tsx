import { ShieldAlert } from 'lucide-react';

interface SafetyDisclaimerBannerProps {
  compact?: boolean;
  onLearnMore?: () => void;
}

export function SafetyDisclaimerBanner({ compact = false, onLearnMore }: SafetyDisclaimerBannerProps) {
  return (
    <section
      aria-label="Safety and prototype boundary notice"
      className={`rounded-xl border border-slate-200 bg-white ${compact ? 'px-4 py-3' : 'px-5 py-4'}`}
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" aria-hidden="true" />
          <div className="space-y-1">
            <p className="text-sm font-semibold text-[#0F223D]">
              Information &amp; Navigation Prototype · Not Medical Care
            </p>
            <p className="text-sm leading-relaxed text-slate-600">
              HealthReach AI uses transparent local rules to help you organize concerns and prepare for clinician visits.
              It does not diagnose conditions, prescribe treatment, or replace a licensed healthcare professional. If you
              think you are having a medical emergency, call local emergency services immediately.
            </p>
          </div>
        </div>
        {onLearnMore && (
          <button
            type="button"
            onClick={onLearnMore}
            className="shrink-0 self-start rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-[#0F223D] transition-colors hover:bg-slate-100 whitespace-nowrap"
          >
            Read Limitations
          </button>
        )}
      </div>
    </section>
  );
}
