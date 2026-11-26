import { useState } from 'react';
import { ArrowRight, HeartPulse, Info, Plus, Trash2 } from 'lucide-react';
import { ConfirmModal } from '../components/ConfirmModal';
import { HealthProfileData, HealthProfileItem, PageId } from '../types/health';

interface HealthProfilePageProps {
  healthProfile: HealthProfileData;
  allowLocalStorage: boolean;
  onUpdateHealthProfile: (next: HealthProfileData) => void;
  onSyncToPrep: () => void;
  onNavigate: (page: PageId) => void;
}

type SectionKey = 'allergies' | 'medications' | 'procedures';

export function HealthProfilePage({
  healthProfile,
  allowLocalStorage,
  onUpdateHealthProfile,
  onSyncToPrep,
  onNavigate,
}: HealthProfilePageProps) {
  const [allergyName, setAllergyName] = useState('');
  const [allergyDetail, setAllergyDetail] = useState('');

  const [medName, setMedName] = useState('');
  const [medDetail, setMedDetail] = useState('');

  const [procName, setProcName] = useState('');
  const [procDetail, setProcDetail] = useState('');

  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  const addItem = (section: SectionKey, name: string, detail: string, clearInputs: () => void) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const newItem: HealthProfileItem = {
      id: `${section}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name: trimmed,
      detail: detail.trim(),
    };
    onUpdateHealthProfile({
      ...healthProfile,
      [section]: [...healthProfile[section], newItem],
      updatedAt: new Date().toISOString(),
    });
    clearInputs();
  };

  const removeItem = (section: SectionKey, id: string) => {
    onUpdateHealthProfile({
      ...healthProfile,
      [section]: healthProfile[section].filter((item) => item.id !== id),
      updatedAt: new Date().toISOString(),
    });
  };

  const handleLoadIllustrativeProfile = () => {
    onUpdateHealthProfile({
      allergies: [
        { id: 'demo_alg_1', name: 'Penicillin (Illustrative Sample)', detail: 'Hives / rash' },
        { id: 'demo_alg_2', name: 'Latex (Illustrative Sample)', detail: 'Skin irritation' },
      ],
      medications: [
        { id: 'demo_med_1', name: 'Vitamin D3 (Illustrative Sample)', detail: '1000 IU once daily' },
        { id: 'demo_med_2', name: 'Cetirizine (Illustrative Sample)', detail: '10 mg as needed for seasonal allergies' },
      ],
      procedures: [
        { id: 'demo_proc_1', name: 'Appendectomy (Illustrative Sample)', detail: '2019' },
      ],
      updatedAt: new Date().toISOString(),
    });
  };

  const handleClearAll = () => {
    onUpdateHealthProfile({
      allergies: [],
      medications: [],
      procedures: [],
      updatedAt: new Date().toISOString(),
    });
    setConfirmClearOpen(false);
  };

  const totalEntries =
    healthProfile.allergies.length + healthProfile.medications.length + healthProfile.procedures.length;

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-teal-800">Health Profile · Local Visit Readiness</p>
          <h1 className="font-display text-2xl font-bold text-[#0F223D] sm:text-3xl">
            Allergies, Medications &amp; Past Procedures
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
            Save your key health history notes once on your device. Whenever you create a new Action Plan or visit
            Appointment Preparation, these entries automatically populate your visit checklist.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleLoadIllustrativeProfile}
            className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F223D] hover:bg-slate-50 whitespace-nowrap"
          >
            Load Illustrative Demo Profile
          </button>
          {totalEntries > 0 && (
            <button
              type="button"
              onClick={() => setConfirmClearOpen(true)}
              className="rounded-lg border border-red-200 bg-white px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 whitespace-nowrap"
            >
              Clear Profile
            </button>
          )}
        </div>
      </header>

      {/* Storage & Auto-Populate Notice */}
      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" aria-hidden="true" />
            <div className="text-xs leading-relaxed text-slate-600">
              <p className="font-semibold text-[#0F223D]">
                {allowLocalStorage
                  ? 'Saved strictly in browser localStorage · Never sent to external servers'
                  : 'Local browser saving is currently paused in Privacy Center (changes remain in this session only)'}
              </p>
              <p className="mt-0.5">
                HealthReach AI does not verify dosages or check drug interactions. Always confirm medication and allergy
                details directly with your pharmacist or clinician.
              </p>
            </div>
          </div>
          <span className="font-mono-tabular text-xs font-medium text-slate-500 whitespace-nowrap shrink-0">
            {totalEntries} {totalEntries === 1 ? 'entry' : 'entries'} saved
          </span>
        </div>
      </section>

      {/* Three Structured Profile Sections */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* 1. Allergies */}
        <section aria-labelledby="allergies-heading" className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 id="allergies-heading" className="font-display text-base font-semibold text-[#0F223D]">
              Allergies
            </h2>
            <span className="font-mono-tabular text-xs text-slate-500">{healthProfile.allergies.length}</span>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              addItem('allergies', allergyName, allergyDetail, () => {
                setAllergyName('');
                setAllergyDetail('');
              });
            }}
            className="space-y-2.5"
          >
            <div>
              <label htmlFor="allergy-name" className="block text-xs font-medium text-slate-700">
                Substance or trigger
              </label>
              <input
                id="allergy-name"
                type="text"
                value={allergyName}
                onChange={(e) => setAllergyName(e.target.value)}
                placeholder="e.g., Penicillin, Peanuts"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0F223D]"
              />
            </div>
            <div>
              <label htmlFor="allergy-detail" className="block text-xs font-medium text-slate-700">
                Reaction note (optional)
              </label>
              <input
                id="allergy-detail"
                type="text"
                value={allergyDetail}
                onChange={(e) => setAllergyDetail(e.target.value)}
                placeholder="e.g., Hives, swelling"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0F223D]"
              />
            </div>
            <button
              type="submit"
              disabled={!allergyName.trim()}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#0F223D] px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add Allergy</span>
            </button>
          </form>

          {healthProfile.allergies.length === 0 ? (
            <div className="flex-1 rounded-lg border border-dashed border-slate-200 bg-[#FAFAF8] p-4 text-center text-xs text-slate-500">
              No allergies recorded. Add known medication, food, or material allergies above.
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {healthProfile.allergies.map((item) => (
                <li key={item.id} className="flex items-start justify-between gap-2 py-2.5 text-sm">
                  <div>
                    <p className="font-medium text-[#0F223D]">{item.name}</p>
                    {item.detail && <p className="text-xs text-slate-500">{item.detail}</p>}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem('allergies', item.id)}
                    aria-label={`Remove allergy ${item.name}`}
                    className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-red-700 shrink-0"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* 2. Current Medications */}
        <section aria-labelledby="meds-heading" className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 id="meds-heading" className="font-display text-base font-semibold text-[#0F223D]">
              Current Medications
            </h2>
            <span className="font-mono-tabular text-xs text-slate-500">{healthProfile.medications.length}</span>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              addItem('medications', medName, medDetail, () => {
                setMedName('');
                setMedDetail('');
              });
            }}
            className="space-y-2.5"
          >
            <div>
              <label htmlFor="med-name" className="block text-xs font-medium text-slate-700">
                Medication or supplement
              </label>
              <input
                id="med-name"
                type="text"
                value={medName}
                onChange={(e) => setMedName(e.target.value)}
                placeholder="e.g., Lisinopril, Vitamin D3"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0F223D]"
              />
            </div>
            <div>
              <label htmlFor="med-detail" className="block text-xs font-medium text-slate-700">
                Dose / schedule note (optional)
              </label>
              <input
                id="med-detail"
                type="text"
                value={medDetail}
                onChange={(e) => setMedDetail(e.target.value)}
                placeholder="e.g., 10 mg daily in morning"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0F223D]"
              />
            </div>
            <button
              type="submit"
              disabled={!medName.trim()}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#0F223D] px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add Medication</span>
            </button>
          </form>

          {healthProfile.medications.length === 0 ? (
            <div className="flex-1 rounded-lg border border-dashed border-slate-200 bg-[#FAFAF8] p-4 text-center text-xs text-slate-500">
              No medications recorded. Include prescriptions, OTC pills, or daily supplements.
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {healthProfile.medications.map((item) => (
                <li key={item.id} className="flex items-start justify-between gap-2 py-2.5 text-sm">
                  <div>
                    <p className="font-medium text-[#0F223D]">{item.name}</p>
                    {item.detail && <p className="text-xs text-slate-500">{item.detail}</p>}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem('medications', item.id)}
                    aria-label={`Remove medication ${item.name}`}
                    className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-red-700 shrink-0"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* 3. Past Procedures */}
        <section aria-labelledby="procedures-heading" className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 id="procedures-heading" className="font-display text-base font-semibold text-[#0F223D]">
              Past Procedures
            </h2>
            <span className="font-mono-tabular text-xs text-slate-500">{healthProfile.procedures.length}</span>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              addItem('procedures', procName, procDetail, () => {
                setProcName('');
                setProcDetail('');
              });
            }}
            className="space-y-2.5"
          >
            <div>
              <label htmlFor="proc-name" className="block text-xs font-medium text-slate-700">
                Procedure or surgery
              </label>
              <input
                id="proc-name"
                type="text"
                value={procName}
                onChange={(e) => setProcName(e.target.value)}
                placeholder="e.g., Appendectomy, Knee arthroscopy"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0F223D]"
              />
            </div>
            <div>
              <label htmlFor="proc-detail" className="block text-xs font-medium text-slate-700">
                Year or notes (optional)
              </label>
              <input
                id="proc-detail"
                type="text"
                value={procDetail}
                onChange={(e) => setProcDetail(e.target.value)}
                placeholder="e.g., 2021"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0F223D]"
              />
            </div>
            <button
              type="submit"
              disabled={!procName.trim()}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#0F223D] px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add Procedure</span>
            </button>
          </form>

          {healthProfile.procedures.length === 0 ? (
            <div className="flex-1 rounded-lg border border-dashed border-slate-200 bg-[#FAFAF8] p-4 text-center text-xs text-slate-500">
              No past procedures recorded. Add prior surgeries or notable hospital procedures.
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {healthProfile.procedures.map((item) => (
                <li key={item.id} className="flex items-start justify-between gap-2 py-2.5 text-sm">
                  <div>
                    <p className="font-medium text-[#0F223D]">{item.name}</p>
                    {item.detail && <p className="text-xs text-slate-500">{item.detail}</p>}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem('procedures', item.id)}
                    aria-label={`Remove procedure ${item.name}`}
                    className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-red-700 shrink-0"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Direct Sync & Workflow Action Bar */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-center gap-3">
          <HeartPulse className="h-5 w-5 text-teal-700 shrink-0" aria-hidden="true" />
          <p className="text-sm text-slate-600">
            Your Health Profile entries automatically populate the Appointment Preparation checklist whenever you create
            a new plan or sync below.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              onSyncToPrep();
              onNavigate('prep');
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-teal-800 whitespace-nowrap"
          >
            <span>Open Appointment Prep</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      <ConfirmModal
        open={confirmClearOpen}
        title="Clear all Health Profile entries?"
        description="This will remove all saved allergies, medications, and past procedures from your local profile."
        confirmLabel="Clear Profile"
        destructive
        onCancel={() => setConfirmClearOpen(false)}
        onConfirm={handleClearAll}
      />
    </div>
  );
}
