import { useState } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { SafetyDisclaimerBanner } from '../components/SafetyDisclaimerBanner';
import { PageId } from '../types/health';

interface WelcomePageProps {
  onNavigate: (page: PageId) => void;
  hasSavedActivity: boolean;
}

export function WelcomePage({ onNavigate, hasSavedActivity }: WelcomePageProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const workflowSteps = [
    {
      num: '01',
      title: 'Express Your Concern Privately',
      body: 'Choose a category, describe what you are experiencing in plain words, or continue without saving anything to your browser.',
      target: 'intake' as PageId,
      cta: 'Open Concern Intake',
    },
    {
      num: '02',
      title: 'Deterministic Red-Flag Check',
      body: 'Screen immediately for emergency warning signs using transparent, predictable rules that never delay urgent care.',
      target: 'safety' as PageId,
      cta: 'Run Safety Check',
    },
    {
      num: '03',
      title: 'Explore Guidance & Sample Care Options',
      body: 'Read non-diagnostic health information with clear source limits and search an illustrative care directory.',
      target: 'navigation' as PageId,
      cta: 'Browse Sample Directory',
    },
    {
      num: '04',
      title: 'Prepare & Print Your Action Plan',
      body: 'Organize questions for your clinician, check off documents to bring, and save or print a personal plan locally.',
      target: 'prep' as PageId,
      cta: 'Prepare for a Visit',
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#0F223D]">
      {/* Top Bar following 3-zone contract */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-lg font-bold tracking-tight text-[#0F223D] whitespace-nowrap shrink-0"
          >
            HealthReach AI
          </a>

          <nav aria-label="Landing sections" className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#workflow" className="hover:text-[#0F223D] transition-colors whitespace-nowrap shrink-0">
              How It Works
            </a>
            <button
              type="button"
              onClick={() => onNavigate('safety')}
              className="hover:text-[#0F223D] transition-colors whitespace-nowrap shrink-0"
            >
              Safety Check
            </button>
            <button
              type="button"
              onClick={() => onNavigate('navigation')}
              className="hover:text-[#0F223D] transition-colors whitespace-nowrap shrink-0"
            >
              Care Directory
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="hover:text-[#0F223D] transition-colors whitespace-nowrap shrink-0"
            >
              Limitations
            </button>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onNavigate(hasSavedActivity ? 'dashboard' : 'intake')}
              className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-800 whitespace-nowrap shrink-0"
            >
              {hasSavedActivity ? 'Open Dashboard' : 'Get Started'}
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-[1200px] px-6 py-10 sm:py-14 space-y-14">
        {/* Hero Split */}
        <section className="grid items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between space-y-6 lg:col-span-6">
            <div className="space-y-4">
              <p className="text-xs font-medium text-teal-800">
                Accessible Healthcare Navigation · Local-First Prototype
              </p>
              <h1 className="font-display text-4xl font-bold tracking-tight text-[#0F223D] sm:text-5xl text-balance leading-[1.12]">
                Clearer next steps from health concern to clinician visit
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-slate-600">
                HealthReach AI helps people recognize emergency warning signs early, understand general non-diagnostic
                care options, and arrive at appointments with organized questions and checklists—stored strictly on your
                own device.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('intake')}
                  className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-800 whitespace-nowrap"
                >
                  <span>Get Started</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('dashboard')}
                  className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0F223D] transition-colors hover:bg-slate-50 whitespace-nowrap"
                >
                  Enter Workspace
                </button>
              </div>
              <p className="text-xs leading-relaxed text-slate-500">
                Prototype notice: Not a medical device. Never diagnoses, prescribes, or connects to live clinics.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] overflow-hidden rounded-xl border border-slate-200 bg-white">
              {!imgFailed ? (
                <img
                  src="/src/assets/images/healthreach_welcome_editorial_1795694469442.jpg"
                  alt="Calm sunlit community health clinic reception desk with welcoming staff and seating area"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-gradient-to-br from-teal-50 via-white to-slate-100 p-8 text-center">
                  <ShieldCheck className="h-12 w-12 text-teal-700" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg font-semibold text-[#0F223D]">
                    Safety-First Healthcare Navigation
                  </p>
                  <p className="mt-1 max-w-sm text-sm text-slate-600">
                    Deterministic red-flag screening, plain-language preparation, and local privacy controls.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Prominent Safety Disclaimer */}
        <SafetyDisclaimerBanner onLearnMore={() => onNavigate('about')} />

        {/* Workflow Overview */}
        <section id="workflow" className="space-y-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0F223D]">
                How the HealthReach AI Workflow Works
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Every stage uses transparent local rules and saves nothing externally.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="self-start text-sm font-medium text-teal-800 underline underline-offset-4 hover:text-teal-950 whitespace-nowrap"
            >
              Inspect Privacy &amp; Local Storage
            </button>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {workflowSteps.map((step) => (
              <div
                key={step.num}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <span className="font-mono-tabular text-xs font-medium text-teal-700">{step.num}.</span>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-[#0F223D]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.body}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onNavigate(step.target)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 hover:text-teal-950 whitespace-nowrap"
                  >
                    <span>{step.cta}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quiet Footer */}
        <footer className="border-t border-slate-200 pt-8 pb-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-500">
            <p>
              HealthReach AI · Informational &amp; Visit-Preparation Prototype · No external servers or clinical validation
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigate('accessibility')}
                className="hover:text-[#0F223D] whitespace-nowrap"
              >
                Accessibility Settings
              </button>
              <button
                type="button"
                onClick={() => onNavigate('privacy')}
                className="hover:text-[#0F223D] whitespace-nowrap"
              >
                Privacy Center
              </button>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="hover:text-[#0F223D] whitespace-nowrap"
              >
                About &amp; Limitations
              </button>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
