import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SafetyDisclaimerBanner } from '../components/SafetyDisclaimerBanner';
import { PageId } from '../types/health';

interface AboutLimitationsPageProps {
  onNavigate: (page: PageId) => void;
}

const FAQ_ITEMS = [
  {
    q: 'Why does HealthReach AI use deterministic rules instead of a chatbot for safety checks?',
    a: 'Probabilistic text generation can occasionally miss critical emergency phrases or give inconsistent advice. By using explicit, deterministic rules for red-flag screening, every emergency warning sign selected triggers an immediate, predictable instruction to seek emergency care without delay.',
  },
  {
    q: 'Has this prototype been clinically validated or cleared as a medical device?',
    a: 'No. HealthReach AI is an educational and hackathon prototype designed to demonstrate accessible care navigation and visit preparation. It has not undergone clinical trials, FDA/regulatory review, or physician validation.',
  },
  {
    q: 'Are the clinics and urgent care centers in Care Navigation real?',
    a: 'No. Every facility in the Care Navigation directory is clearly labeled as an illustrative sample listing with fictional addresses and phone numbers. It does not check real-time proximity, bed availability, or insurance acceptance.',
  },
  {
    q: 'Does HealthReach AI store my health notes on any server?',
    a: 'No. There is no backend server, database, or external API connection. Unless you turn on "Continue without saving locally," your notes and action plans stay strictly inside your own browser’s localStorage and can be exported or deleted at any time in the Privacy Center.',
  },
];

export function AboutLimitationsPage({ onNavigate }: AboutLimitationsPageProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-xs font-medium text-teal-800">About &amp; Safety Boundaries</p>
        <h1 className="font-display text-2xl font-bold text-[#0F223D] sm:text-3xl">
          Purpose, Safety Boundaries &amp; Prototype Limitations
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
          Transparency is a core safety requirement. Review exactly what HealthReach AI is built to do—and what it must
          never be used for.
        </p>
      </header>

      <SafetyDisclaimerBanner />

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
          <h2 className="font-display text-lg font-semibold text-[#0F223D]">What This Prototype Does</h2>
          <ul className="space-y-2 text-sm leading-relaxed text-slate-700">
            <li>Helps organize health concerns into plain-language summaries before a visit.</li>
            <li>Screens explicitly for common emergency warning signs using transparent rules.</li>
            <li>Provides general, non-diagnostic patient education with clear uncertainty notes.</li>
            <li>Demonstrates accessible, inclusive UI controls (text scaling, reduced motion, contrast).</li>
            <li>Lets you create, edit, export, and print personal appointment checklists locally.</li>
          </ul>
        </section>

        <section className="rounded-xl border border-red-200 bg-red-50/50 p-6 space-y-3">
          <h2 className="font-display text-lg font-semibold text-red-950">Explicit Boundaries &amp; Limitations</h2>
          <ul className="space-y-2 text-sm leading-relaxed text-red-900">
            <li>Does not diagnose any illness, injury, or mental health condition.</li>
            <li>Does not prescribe, dose, or recommend specific medications or treatments.</li>
            <li>Cannot detect every medical emergency—always trust your judgment and call emergency services.</li>
            <li>Does not connect to live clinicians, hospitals, EHRs, or verified provider directories.</li>
            <li>Not clinically validated; built strictly as a frontend prototype for navigation and visit prep.</li>
          </ul>
        </section>
      </div>

      {/* Interactive Accordion */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
        <h2 className="font-display text-lg font-semibold text-[#0F223D]">Frequently Asked Safety Questions</h2>
        <div className="divide-y divide-slate-200">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="py-3">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 py-1.5 text-left text-sm font-semibold text-[#0F223D]"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => onNavigate('safety')}
          className="rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 whitespace-nowrap"
        >
          Open Deterministic Safety Check
        </button>
        <button
          type="button"
          onClick={() => onNavigate('privacy')}
          className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F223D] hover:bg-slate-50 whitespace-nowrap"
        >
          Manage Privacy &amp; Local Data
        </button>
      </div>
    </div>
  );
}
