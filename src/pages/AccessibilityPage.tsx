import { Check, Info, Keyboard } from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../data/healthContent';
import { AccessibilitySettings, LanguageCode } from '../types/health';

interface AccessibilityPageProps {
  settings: AccessibilitySettings;
  onUpdateSettings: (next: AccessibilitySettings) => void;
}

export function AccessibilityPage({ settings, onUpdateSettings }: AccessibilityPageProps) {
  const selectedLang = LANGUAGE_OPTIONS.find((l) => l.code === settings.language);

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-xs font-medium text-teal-800">Language &amp; Accessibility</p>
        <h1 className="font-display text-2xl font-bold text-[#0F223D] sm:text-3xl">
          Reading Comfort &amp; Language Settings
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
          Customize text size, motion behavior, focus visibility, and language preferences. Changes apply immediately
          and are saved locally if browser storage is enabled.
        </p>
      </header>

      {/* Language Selector */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div>
          <h2 className="font-display text-lg font-semibold text-[#0F223D]">Interface Language</h2>
          <p className="mt-1 text-xs text-slate-600">
            Health information requires clinically reviewed translations. Only languages with complete translations are
            active; upcoming languages are clearly marked below.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {LANGUAGE_OPTIONS.map((lang) => {
            const active = settings.language === lang.code;
            const isComplete = lang.status === 'complete';
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => onUpdateSettings({ ...settings, language: lang.code as LanguageCode })}
                aria-pressed={active}
                className={`flex flex-col justify-between rounded-lg border p-4 text-left transition-colors ${
                  active ? 'border-teal-700 bg-teal-50/70' : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="font-display text-sm font-semibold text-[#0F223D]">{lang.label}</span>
                    <span className="ml-2 text-xs text-slate-500">{lang.nativeLabel}</span>
                  </div>
                  {active && <Check className="h-4 w-4 text-teal-700 shrink-0" aria-hidden="true" />}
                </div>
                <p className="mt-2 text-xs text-slate-600">
                  {isComplete ? 'Complete translation active' : 'Coming soon (displays in English)'}
                </p>
              </button>
            );
          })}
        </div>

        {selectedLang && selectedLang.status === 'coming_soon' && (
          <div className="flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              <strong>{selectedLang.label}</strong> preference saved, and full translation is marked as coming soon so we
              never display unverified machine-translated medical guidance. All interface text currently renders in
              English.
            </span>
          </div>
        )}
      </section>

      {/* Typography & Display Controls */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#0F223D]">Text Size</h2>
            <p className="mt-1 text-xs text-slate-600">
              Scales all headings, forms, and guidance copy proportionally across the application.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5" role="group" aria-label="Text size options">
            {[
              { id: 'normal', label: 'Standard', sizeNote: '16px base' },
              { id: 'large', label: 'Large', sizeNote: '18px base' },
              { id: 'xlarge', label: 'Extra Large', sizeNote: '20px base' },
            ].map((opt) => {
              const selected = settings.fontSize === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() =>
                    onUpdateSettings({
                      ...settings,
                      fontSize: opt.id as AccessibilitySettings['fontSize'],
                    })
                  }
                  className={`rounded-lg border p-3 text-left transition-colors ${
                    selected
                      ? 'border-teal-700 bg-teal-700 text-white'
                      : 'border-slate-200 bg-white text-[#0F223D] hover:bg-slate-50'
                  }`}
                >
                  <span className="block text-sm font-semibold">{opt.label}</span>
                  <span className={`block text-xs ${selected ? 'text-teal-100' : 'text-slate-500'}`}>
                    {opt.sizeNote}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#0F223D]">Motion &amp; Focus Contrast</h2>
            <p className="mt-1 text-xs text-slate-600">
              Reduce interface transitions or strengthen text contrast and keyboard focus outlines.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4 rounded-lg border border-slate-200 p-3.5">
              <div>
                <p className="text-sm font-semibold text-[#0F223D]">Reduced Motion</p>
                <p className="text-xs text-slate-500">
                  Disables view transitions and respects OS prefers-reduced-motion.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.reducedMotion === 'reduce'}
                onClick={() =>
                  onUpdateSettings({
                    ...settings,
                    reducedMotion: settings.reducedMotion === 'reduce' ? 'system' : 'reduce',
                  })
                }
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  settings.reducedMotion === 'reduce'
                    ? 'bg-teal-700 text-white'
                    : 'border border-slate-300 bg-slate-50 text-[#0F223D]'
                }`}
              >
                {settings.reducedMotion === 'reduce' ? 'Reduced On' : 'System Default'}
              </button>
            </div>

            <div className="flex items-center justify-between gap-4 rounded-lg border border-slate-200 p-3.5">
              <div>
                <p className="text-sm font-semibold text-[#0F223D]">Enhanced Focus &amp; Contrast</p>
                <p className="text-xs text-slate-500">
                  Increases body text darkness and thickens keyboard focus outlines.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.enhancedContrast}
                onClick={() =>
                  onUpdateSettings({
                    ...settings,
                    enhancedContrast: !settings.enhancedContrast,
                  })
                }
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  settings.enhancedContrast
                    ? 'bg-teal-700 text-white'
                    : 'border border-slate-300 bg-slate-50 text-[#0F223D]'
                }`}
              >
                {settings.enhancedContrast ? 'Enhanced On' : 'Standard'}
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Keyboard Navigation Guide */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
        <div className="flex items-center gap-2">
          <Keyboard className="h-5 w-5 text-teal-700" aria-hidden="true" />
          <h2 className="font-display text-lg font-semibold text-[#0F223D]">Keyboard Navigation Reference</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
          <div className="rounded-lg border border-slate-200 bg-[#FAFAF8] p-3">
            <p className="font-mono-tabular font-semibold text-[#0F223D]">Tab / Shift + Tab</p>
            <p className="mt-1 text-slate-600">Move forward or backward across links, forms, and controls.</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-[#FAFAF8] p-3">
            <p className="font-mono-tabular font-semibold text-[#0F223D]">Enter / Space</p>
            <p className="mt-1 text-slate-600">Activate buttons, toggle checkboxes, and open sample facility details.</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-[#FAFAF8] p-3">
            <p className="font-mono-tabular font-semibold text-[#0F223D]">Escape</p>
            <p className="mt-1 text-slate-600">Close mobile navigation drawer, confirmation dialogs, or detail modals.</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-[#FAFAF8] p-3">
            <p className="font-mono-tabular font-semibold text-[#0F223D]">Skip to Main Content</p>
            <p className="mt-1 text-slate-600">Press Tab at the top of any page to jump straight past sidebar navigation.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
