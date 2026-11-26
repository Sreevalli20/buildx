import { useMemo, useState } from 'react';
import { Accessibility, Check, Clock, Info, MapPin, Phone, Search, X } from 'lucide-react';
import { ILLUSTRATIVE_FACILITIES } from '../data/healthContent';
import { FacilityCategory, IllustrativeFacility, PageId } from '../types/health';

interface CareNavigationPageProps {
  selectedFacility: IllustrativeFacility | null;
  onSelectFacility: (facility: IllustrativeFacility) => void;
  onNavigate: (page: PageId) => void;
}

const CATEGORY_TABS: Array<{ id: 'all' | FacilityCategory; label: string }> = [
  { id: 'all', label: 'All Sample Types' },
  { id: 'community_clinic', label: 'Community Clinic' },
  { id: 'urgent_care', label: 'Urgent Care' },
  { id: 'telehealth_hub', label: 'Telehealth Hub' },
  { id: 'pharmacy_walkin', label: 'Pharmacy Walk-In' },
  { id: 'behavioral_support', label: 'Behavioral Support' },
  { id: 'emergency_dept', label: 'Emergency Dept' },
];

export function CareNavigationPage({
  selectedFacility,
  onSelectFacility,
  onNavigate,
}: CareNavigationPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [locationText, setLocationText] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | FacilityCategory>('all');
  const [onlyStepFree, setOnlyStepFree] = useState(false);
  const [onlySlidingScale, setOnlySlidingScale] = useState(false);
  const [detailFacility, setDetailFacility] = useState<IllustrativeFacility | null>(null);

  const filteredFacilities = useMemo(() => {
    return ILLUSTRATIVE_FACILITIES.filter((fac) => {
      if (activeCategory !== 'all' && fac.category !== activeCategory) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesQuery =
          fac.name.toLowerCase().includes(q) ||
          fac.categoryLabel.toLowerCase().includes(q) ||
          fac.services.some((s) => s.toLowerCase().includes(q)) ||
          fac.languageNotes.toLowerCase().includes(q);
        if (!matchesQuery) return false;
      }

      if (locationText.trim()) {
        const loc = locationText.toLowerCase();
        const matchesLoc =
          fac.district.toLowerCase().includes(loc) ||
          fac.postalCode.toLowerCase().includes(loc) ||
          fac.illustrativeAddress.toLowerCase().includes(loc);
        if (!matchesLoc) return false;
      }

      if (onlyStepFree) {
        const hasAccess = fac.accessibilityFeatures.some(
          (f) =>
            f.toLowerCase().includes('step-free') ||
            f.toLowerCase().includes('ground-level') ||
            f.toLowerCase().includes('wheelchair') ||
            f.toLowerCase().includes('screen-reader')
        );
        if (!hasAccess) return false;
      }

      if (onlySlidingScale) {
        const hasLowCost =
          fac.costNote.toLowerCase().includes('sliding-scale') ||
          fac.costNote.toLowerCase().includes('free') ||
          fac.costNote.toLowerCase().includes('low-cost') ||
          fac.costNote.toLowerCase().includes('zero-cost');
        if (!hasLowCost) return false;
      }

      return true;
    });
  }, [activeCategory, searchQuery, locationText, onlyStepFree, onlySlidingScale]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setLocationText('');
    setActiveCategory('all');
    setOnlyStepFree(false);
    setOnlySlidingScale(false);
  };

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-xs font-medium text-teal-800">Care Navigation · Illustrative Sample Directory</p>
        <h1 className="font-display text-2xl font-bold text-[#0F223D] sm:text-3xl">
          Explore Types of Care &amp; Sample Listings
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
          Compare community clinics, urgent care, telehealth desks, pharmacy walk-ins, and emergency departments to
          choose the right care setting for your action plan.
        </p>
      </header>

      {/* Prominent Illustrative Sample Disclosure */}
      <section
        aria-label="Illustrative sample directory disclosure"
        className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-950"
      >
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-800" aria-hidden="true" />
          <div className="space-y-1 text-xs leading-relaxed">
            <p className="font-semibold">
              Illustrative Sample Data Only — Not Real-World Providers or Live Availability
            </p>
            <p>
              All facility names, addresses, districts (e.g., 10001–10007), phone numbers, hours, and cost notes below
              are fictional examples created to demonstrate care navigation workflows. HealthReach AI does not access GPS
              proximity, real-time wait times, or verified clinic directories.
            </p>
          </div>
        </div>
      </section>

      {/* Search, Location Text Entry, and Filters */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="dir-search" className="block text-xs font-semibold text-[#0F223D]">
              Search sample services or clinic name
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="dir-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Try: primary care, x-ray, medication, telehealth..."
                className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-[#0F223D]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="dir-location" className="block text-xs font-semibold text-[#0F223D]">
              Filter by sample district or postal code (e.g., Midtown, 10001)
            </label>
            <div className="relative">
              <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="dir-location"
                type="text"
                value={locationText}
                onChange={(e) => setLocationText(e.target.value)}
                placeholder="Enter sample district (Northside, Midtown) or 10001..."
                className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-[#0F223D]"
              />
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-1.5 pt-1" role="tablist" aria-label="Care category filters">
          {CATEGORY_TABS.map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#0F223D] text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Accessibility & Cost Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-3">
          <div className="flex flex-wrap items-center gap-5 text-xs text-slate-700">
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={onlyStepFree}
                onChange={(e) => setOnlyStepFree(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-teal-700"
              />
              <span>Accessibility &amp; step-free features noted</span>
            </label>
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={onlySlidingScale}
                onChange={(e) => setOnlySlidingScale(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-teal-700"
              />
              <span>Sliding-scale or low-cost sample option</span>
            </label>
          </div>
          <span className="text-xs text-slate-500 tabular-nums">
            Showing {filteredFacilities.length} of {ILLUSTRATIVE_FACILITIES.length} sample listings
          </span>
        </div>
      </section>

      {/* Results Grid */}
      {filteredFacilities.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <p className="font-display text-base font-semibold text-[#0F223D]">No illustrative listings match those filters</p>
          <p className="mt-1 text-sm text-slate-600">
            Try clearing the district filter or switching back to all sample care types.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-4 rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800 whitespace-nowrap"
          >
            Reset Directory Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredFacilities.map((fac) => {
            const isSelected = selectedFacility?.id === fac.id;
            return (
              <article
                key={fac.id}
                className={`flex flex-col justify-between rounded-xl border bg-white p-5 transition-colors ${
                  isSelected ? 'border-teal-700 ring-1 ring-teal-700' : 'border-slate-200'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-medium text-teal-800">{fac.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{fac.district}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{fac.postalCode}</span>
                  </div>

                  <h2 className="font-display text-lg font-semibold text-[#0F223D]">{fac.name}</h2>

                  <div className="space-y-1.5 text-xs text-slate-600">
                    <p className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                      <span>{fac.illustrativeAddress}</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                      <span>{fac.illustrativeHours}</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <Accessibility className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                      <span>{fac.accessibilityFeatures.join(' · ')}</span>
                    </p>
                  </div>

                  <p className="text-xs text-slate-500">
                    Sample services: {fac.services.join(', ')}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setDetailFacility(fac)}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#0F223D] hover:bg-slate-50 whitespace-nowrap"
                  >
                    View Sample Details
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectFacility(fac)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      isSelected
                        ? 'bg-emerald-700 text-white'
                        : 'bg-teal-700 text-white hover:bg-teal-800'
                    }`}
                  >
                    {isSelected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                    <span>{isSelected ? 'Attached to Action Plan' : 'Use in Action Plan'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {selectedFacility && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-teal-200 bg-teal-50/70 p-4">
          <div className="text-sm text-[#0F223D]">
            <span className="font-semibold">Selected sample setting:</span> {selectedFacility.name}
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('prep')}
              className="rounded-lg border border-teal-700 bg-white px-3.5 py-2 text-xs font-semibold text-teal-800 hover:bg-teal-50 whitespace-nowrap"
            >
              Appointment Prep
            </button>
            <button
              type="button"
              onClick={() => onNavigate('plan')}
              className="rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800 whitespace-nowrap"
            >
              Go to Action Plan
            </button>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {detailFacility && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="fac-detail-title"
          onClick={() => setDetailFacility(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-medium text-amber-800">
                  Illustrative Sample Facility · Fictional Demo Information
                </p>
                <h2 id="fac-detail-title" className="mt-1 font-display text-xl font-bold text-[#0F223D]">
                  {detailFacility.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDetailFacility(null)}
                aria-label="Close facility details"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-xs font-semibold text-slate-500">Category &amp; Sample District</dt>
                <dd className="mt-0.5 text-[#0F223D]">
                  {detailFacility.categoryLabel} · {detailFacility.district} ({detailFacility.postalCode})
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-500">Illustrative Address &amp; Contact</dt>
                <dd className="mt-0.5 text-slate-700">{detailFacility.illustrativeAddress}</dd>
                <dd className="mt-1 flex items-center gap-1.5 text-slate-700">
                  <Phone className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  <span>{detailFacility.illustrativePhone}</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-500">Illustrative Hours</dt>
                <dd className="mt-0.5 text-slate-700">{detailFacility.illustrativeHours}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-500">Sample Services</dt>
                <dd className="mt-0.5 text-slate-700">{detailFacility.services.join(' · ')}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-500">Accessibility &amp; Language Notes</dt>
                <dd className="mt-0.5 text-slate-700">
                  {detailFacility.accessibilityFeatures.join(' · ')}. {detailFacility.languageNotes}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-500">Cost &amp; Intake Guidance (Illustrative)</dt>
                <dd className="mt-0.5 text-slate-700">
                  {detailFacility.costNote} {detailFacility.intakeInstructions}
                </dd>
              </div>
            </dl>

            <div className="flex items-center justify-end gap-3 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => setDetailFacility(null)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectFacility(detailFacility);
                  setDetailFacility(null);
                }}
                className="rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800 whitespace-nowrap"
              >
                Attach Sample Listing to Action Plan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
