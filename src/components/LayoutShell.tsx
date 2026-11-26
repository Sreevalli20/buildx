import { ReactNode, useEffect, useState } from 'react';
import {
  Activity,
  BarChart3,
  BookOpen,
  CalendarCheck,
  ClipboardCheck,
  Compass,
  FileText,
  HeartPulse,
  Home,
  Info,
  Lock,
  Menu,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { PageId } from '../types/health';

interface NavGroup {
  heading: string;
  items: Array<{
    id: PageId;
    label: string;
    icon: typeof Home;
  }>;
}

const NAV_GROUPS: NavGroup[] = [
  {
    heading: 'Overview',
    items: [
      { id: 'dashboard', label: 'Home Dashboard', icon: Home },
      { id: 'welcome', label: 'Welcome Overview', icon: Activity },
    ],
  },
  {
    heading: 'Care Workflow',
    items: [
      { id: 'intake', label: 'Concern Intake', icon: FileText },
      { id: 'safety', label: 'Safety Check', icon: ShieldCheck },
      { id: 'guidance', label: 'General Guidance', icon: BookOpen },
      { id: 'navigation', label: 'Care Navigation', icon: Compass },
      { id: 'prep', label: 'Appointment Prep', icon: CalendarCheck },
      { id: 'plan', label: 'Action Plans', icon: ClipboardCheck },
      { id: 'profile', label: 'Health Profile', icon: HeartPulse },
    ],
  },
  {
    heading: 'Preferences & Trust',
    items: [
      { id: 'accessibility', label: 'Language & Access', icon: SlidersHorizontal },
      { id: 'insights', label: 'Impact & Insights', icon: BarChart3 },
      { id: 'privacy', label: 'Privacy Center', icon: Lock },
      { id: 'about', label: 'About & Limitations', icon: Info },
    ],
  },
];

export const PAGE_TITLES: Record<PageId, string> = {
  welcome: 'Welcome to HealthReach AI',
  dashboard: 'Home Dashboard',
  intake: 'Concern Intake',
  safety: 'Deterministic Safety Check',
  guidance: 'General Health Guidance',
  navigation: 'Illustrative Care Navigation',
  prep: 'Appointment Preparation',
  plan: 'Personal Action Plan',
  profile: 'Health Profile',
  accessibility: 'Language & Accessibility',
  insights: 'Impact & Insights',
  privacy: 'Privacy Center',
  about: 'About & Limitations',
};

interface LayoutShellProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  ephemeralMode: boolean;
  allowLocalStorage: boolean;
  children: ReactNode;
}

export function LayoutShell({
  currentPage,
  onNavigate,
  ephemeralMode,
  allowLocalStorage,
  children,
}: LayoutShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileMenuOpen]);

  const handleSelectPage = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  const storageStatusLabel = ephemeralMode
    ? 'Session mode: Ephemeral (not saved)'
    : allowLocalStorage
    ? 'Saved locally in browser'
    : 'Local saving paused';

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#0F223D]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#0F223D] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <div className="flex min-h-screen">
        {/* Desktop Sidebar */}
        <aside
          aria-label="Workspace navigation"
          className="no-print hidden lg:flex lg:w-[264px] lg:shrink-0 lg:flex-col lg:border-r lg:border-slate-200 lg:bg-white"
        >
          <div className="flex h-16 items-center border-b border-slate-200 px-6">
            <button
              type="button"
              onClick={() => handleSelectPage('welcome')}
              className="font-display text-lg font-bold tracking-tight text-[#0F223D] whitespace-nowrap"
            >
              HealthReach AI
            </button>
          </div>

          <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
            {NAV_GROUPS.map((group) => (
              <div key={group.heading}>
                <p className="px-3 text-xs font-semibold text-slate-400">{group.heading}</p>
                <ul className="mt-2 space-y-0.5">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const active = currentPage === item.id;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => handleSelectPage(item.id)}
                          aria-current={active ? 'page' : undefined}
                          className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                            active
                              ? 'bg-teal-50 text-teal-900'
                              : 'text-slate-600 hover:bg-slate-50 hover:text-[#0F223D]'
                          }`}
                        >
                          <Icon
                            className={`h-4 w-4 shrink-0 ${active ? 'text-teal-700' : 'text-slate-400'}`}
                            aria-hidden="true"
                          />
                          <span className="truncate">{item.label}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>

          <div className="border-t border-slate-200 p-4 text-xs text-slate-500">
            <p className="font-medium text-slate-700">Non-Diagnostic Prototype</p>
            <p className="mt-1 leading-relaxed">{storageStatusLabel}</p>
          </div>
        </aside>

        {/* Main Column */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Top Workspace Bar */}
          <header className="no-print sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileMenuOpen}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="hidden sm:inline">HealthReach AI</span>
                  <span className="hidden sm:inline" aria-hidden="true">
                    /
                  </span>
                  <span className="truncate font-medium text-[#0F223D]">{PAGE_TITLES[currentPage]}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span className="hidden md:inline text-xs text-slate-500 whitespace-nowrap">
                {storageStatusLabel}
              </span>
              <button
                type="button"
                onClick={() => handleSelectPage('safety')}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#0F223D] transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                Safety Check
              </button>
              <button
                type="button"
                onClick={() => handleSelectPage('intake')}
                className="rounded-lg bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-800 whitespace-nowrap shrink-0"
              >
                Start Intake
              </button>
            </div>
          </header>

          {/* Main Viewport */}
          <main id="main-content" className="flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
            <div className="mx-auto w-full max-w-[1160px]">{children}</div>
          </main>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="no-print fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="fixed inset-0 bg-slate-900/40" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative z-10 flex w-72 max-w-[85vw] flex-col bg-white shadow-xl">
            <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5">
              <span className="font-display text-lg font-bold text-[#0F223D]">HealthReach AI</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
              {NAV_GROUPS.map((group) => (
                <div key={group.heading}>
                  <p className="px-3 text-xs font-semibold text-slate-400">{group.heading}</p>
                  <ul className="mt-1.5 space-y-0.5">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const active = currentPage === item.id;
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => handleSelectPage(item.id)}
                            aria-current={active ? 'page' : undefined}
                            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
                              active ? 'bg-teal-50 text-teal-900' : 'text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            <Icon
                              className={`h-4 w-4 shrink-0 ${active ? 'text-teal-700' : 'text-slate-400'}`}
                              aria-hidden="true"
                            />
                            <span>{item.label}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}
