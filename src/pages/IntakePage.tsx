import { useState } from 'react';
import { ArrowRight, EyeOff, Info, Lock } from 'lucide-react';
import { CONCERN_CATEGORIES, LANGUAGE_OPTIONS } from '../data/healthContent';
import {
  ConcernCategoryId,
  ConcernIntake,
  DurationOption,
  LanguageCode,
  SeverityLevel,
} from '../types/health';

interface IntakePageProps {
  initialIntake: ConcernIntake | null;
  defaultLanguage: LanguageCode;
  allowLocalStorage: boolean;
  onSubmitIntake: (intake: ConcernIntake) => void;
  onNavigatePrivacy: () => void;
}

const DURATION_OPTIONS: Array<{ value: DurationOption; label: string }> = [
  { value: 'today', label: 'Started today (less than 24 hours)' },
  { value: '1_3_days', label: '1 to 3 days' },
  { value: '4_7_days', label: '4 to 7 days' },
  { value: 'over_week', label: 'More than 1 week' },
  { value: 'ongoing', label: 'Ongoing or recurring over months' },
];

export function IntakePage({
  initialIntake,
  defaultLanguage,
  allowLocalStorage,
  onSubmitIntake,
  onNavigatePrivacy,
}: IntakePageProps) {
  const [category, setCategory] = useState<ConcernCategoryId>(initialIntake?.category ?? 'respiratory');
  const [description, setDescription] = useState(initialIntake?.description ?? '');
  const [duration, setDuration] = useState<DurationOption>(initialIntake?.duration ?? '1_3_days');
  const [severity, setSeverity] = useState<SeverityLevel>(initialIntake?.severity ?? 'mild');
  const [language, setLanguage] = useState<LanguageCode>(initialIntake?.language ?? defaultLanguage);
  const [ephemeralMode, setEphemeralMode] = useState<boolean>(
    initialIntake?.ephemeralMode ?? !allowLocalStorage
  );
  const [errorMsg, setErrorMsg] = useState('');

  const selectedLanguageMeta = LANGUAGE_OPTIONS.find((l) => l.code === language);

  const handleLoadDemoExample = () => {
    setCategory('respiratory');
    setDescription(
      'Illustrative demo example: Dry cough for 4 days, mild tiredness, no fever measured. Looking to understand whether to monitor or schedule a primary care visit.'
    );
    setDuration('4_7_days');
    setSeverity('mild');
    setErrorMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (description.trim().length < 8) {
      setErrorMsg('Please enter at least a brief sentence describing your concern (8+ characters) so we can carry it into your visit summary.');
      return;
    }
    setErrorMsg('');
    onSubmitIntake({
      id: `intake_${Date.now()}`,
      category,
      description: description.trim(),
      duration,
      severity,
      language,
      ephemeralMode,
      createdAt: new Date().toISOString(),
    });
  };

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-xs font-medium text-teal-800">Step 1 of 4 · Concern Intake</p>
        <h1 className="font-display text-2xl font-bold text-[#0F223D] sm:text-3xl">
          Describe Your Health Concern
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
          Share what is prompting you to look for care today. Next, you will complete a deterministic emergency red-flag
          check before viewing general guidance and visit-preparation tools.
        </p>
      </header>

      {/* Privacy & Ephemeral Mode Choice */}
      <section
        aria-label="Privacy and local saving option"
        className="rounded-xl border border-slate-200 bg-white p-5"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            {ephemeralMode ? (
              <EyeOff className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
            ) : (
              <Lock className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" aria-hidden="true" />
            )}
            <div>
              <p className="text-sm font-semibold text-[#0F223D]">
                {ephemeralMode
                  ? 'Continue Without Saving Locally (Ephemeral Session Active)'
                  : 'Save Locally to Browser Only (No Server Upload)'}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Nothing entered here is sent to any server or third party. Toggle ephemeral mode if you are using a
                shared computer and want this session cleared when you close or refresh the tab.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <label className="inline-flex cursor-pointer items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-[#0F223D]">
              <input
                type="checkbox"
                checked={ephemeralMode}
                onChange={(e) => setEphemeralMode(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-600"
              />
              <span>Continue without saving</span>
            </label>
            <button
              type="button"
              onClick={onNavigatePrivacy}
              className="text-xs font-medium text-teal-800 underline underline-offset-4 hover:text-teal-950 whitespace-nowrap"
            >
              Privacy Center
            </button>
          </div>
        </div>
      </section>

      <form onSubmit={handleSubmit} className="space-y-6 rounded-xl border border-slate-200 bg-white p-6" noValidate>
        {/* Category Selection */}
        <fieldset className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <legend className="font-display text-base font-semibold text-[#0F223D]">
              1. Select the closest category
            </legend>
            <button
              type="button"
              onClick={handleLoadDemoExample}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-[#0F223D] hover:bg-slate-100 whitespace-nowrap"
            >
              Fill Illustrative Demo Example
            </button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {CONCERN_CATEGORIES.map((cat) => {
              const selected = category === cat.id;
              return (
                <label
                  key={cat.id}
                  className={`flex cursor-pointer flex-col rounded-lg border p-3.5 transition-colors ${
                    selected
                      ? 'border-teal-700 bg-teal-50/70'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <input
                      type="radio"
                      name="concern-category"
                      value={cat.id}
                      checked={selected}
                      onChange={() => setCategory(cat.id)}
                      className="mt-1 h-4 w-4 border-slate-300 text-teal-700 focus:ring-teal-600"
                    />
                    <div>
                      <span className="block text-sm font-semibold text-[#0F223D]">{cat.label}</span>
                      <span className="mt-1 block text-xs leading-relaxed text-slate-600">{cat.shortDescription}</span>
                    </div>
                  </div>
                </label>
              );
            })}
          </div>
        </fieldset>

        {/* Description */}
        <div className="space-y-2">
          <label htmlFor="concern-description" className="block font-display text-base font-semibold text-[#0F223D]">
            2. Describe what you are noticing in your own words
          </label>
          <p className="text-xs text-slate-500">
            Include when it started, what makes it better or worse, or any questions you already have. Avoid entering
            sensitive identifiers like government ID numbers.
          </p>
          <textarea
            id="concern-description"
            rows={4}
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              if (errorMsg) setErrorMsg('');
            }}
            placeholder="Example: Persistent dry cough since Tuesday morning, feeling tired after walking upstairs..."
            aria-invalid={Boolean(errorMsg)}
            aria-describedby={errorMsg ? 'intake-error-msg' : undefined}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F223D] placeholder:text-slate-400 focus:border-teal-700 focus:outline-none"
          />
          {errorMsg && (
            <p id="intake-error-msg" role="alert" className="text-xs font-medium text-red-700">
              {errorMsg}
            </p>
          )}
        </div>

        {/* Duration, Severity, Language */}
        <div className="grid gap-6 md:grid-cols-3">
          <div className="space-y-2">
            <label htmlFor="concern-duration" className="block text-sm font-semibold text-[#0F223D]">
              How long has this been happening?
            </label>
            <select
              id="concern-duration"
              value={duration}
              onChange={(e) => setDuration(e.target.value as DurationOption)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-[#0F223D]"
            >
              {DURATION_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <fieldset className="space-y-2">
            <legend className="text-sm font-semibold text-[#0F223D]">How much is it affecting you?</legend>
            <div className="grid grid-cols-3 gap-2">
              {(['mild', 'moderate', 'severe'] as SeverityLevel[]).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSeverity(lvl)}
                  aria-pressed={severity === lvl}
                  className={`rounded-lg border px-3 py-2.5 text-xs font-semibold capitalize transition-colors ${
                    severity === lvl
                      ? 'border-teal-700 bg-teal-700 text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="space-y-2">
            <label htmlFor="intake-language" className="block text-sm font-semibold text-[#0F223D]">
              Preferred Language
            </label>
            <select
              id="intake-language"
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-[#0F223D]"
            >
              {LANGUAGE_OPTIONS.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.label} {lang.status === 'coming_soon' ? '(Coming Soon)' : '(Complete)'}
                </option>
              ))}
            </select>
            {selectedLanguageMeta && selectedLanguageMeta.status === 'coming_soon' && (
              <p className="flex items-start gap-1.5 text-xs text-amber-800">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{selectedLanguageMeta.note}</span>
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
          <p className="text-xs text-slate-500">
            Next step screens for emergency warning signs using transparent rules.
          </p>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 whitespace-nowrap"
          >
            <span>Continue to Safety Check</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
}
