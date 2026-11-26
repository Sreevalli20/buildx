import { useState } from 'react';
import { ArrowRight, HeartPulse, Plus, Trash2 } from 'lucide-react';
import { CONCERN_CATEGORIES } from '../data/healthContent';
import { AppointmentPrepData, ConcernIntake, HealthProfileData, PageId } from '../types/health';

interface AppointmentPrepPageProps {
  prepData: AppointmentPrepData;
  intake: ConcernIntake | null;
  healthProfile: HealthProfileData;
  onUpdatePrep: (next: AppointmentPrepData) => void;
  onSyncHealthProfile: () => void;
  onGenerateActionPlan: () => void;
  onNavigate: (page: PageId) => void;
}

export function AppointmentPrepPage({
  prepData,
  intake,
  healthProfile,
  onUpdatePrep,
  onSyncHealthProfile,
  onGenerateActionPlan,
  onNavigate,
}: AppointmentPrepPageProps) {
  const [newQuestion, setNewQuestion] = useState('');
  const [newDoc, setNewDoc] = useState('');

  const category = CONCERN_CATEGORIES.find((c) => c.id === (intake?.category ?? 'respiratory'));

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newQuestion.trim();
    if (!trimmed) return;
    onUpdatePrep({
      ...prepData,
      questions: [
        ...prepData.questions,
        { id: `q_${Date.now()}`, text: trimmed, checked: true },
      ],
      updatedAt: new Date().toISOString(),
    });
    setNewQuestion('');
  };

  const handleAddSuggested = (text: string) => {
    if (prepData.questions.some((q) => q.text === text)) return;
    onUpdatePrep({
      ...prepData,
      questions: [...prepData.questions, { id: `q_${Date.now()}_${Math.random()}`, text, checked: true }],
      updatedAt: new Date().toISOString(),
    });
  };

  const toggleQuestion = (id: string) => {
    onUpdatePrep({
      ...prepData,
      questions: prepData.questions.map((q) => (q.id === id ? { ...q, checked: !q.checked } : q)),
      updatedAt: new Date().toISOString(),
    });
  };

  const removeQuestion = (id: string) => {
    onUpdatePrep({
      ...prepData,
      questions: prepData.questions.filter((q) => q.id !== id),
      updatedAt: new Date().toISOString(),
    });
  };

  const toggleDocument = (id: string) => {
    onUpdatePrep({
      ...prepData,
      documents: prepData.documents.map((d) => (d.id === id ? { ...d, checked: !d.checked } : d)),
      updatedAt: new Date().toISOString(),
    });
  };

  const handleAddDoc = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newDoc.trim();
    if (!trimmed) return;
    onUpdatePrep({
      ...prepData,
      documents: [...prepData.documents, { id: `doc_${Date.now()}`, text: trimmed, checked: false }],
      updatedAt: new Date().toISOString(),
    });
    setNewDoc('');
  };

  const updateSymptomNotes = (val: string) => {
    onUpdatePrep({
      ...prepData,
      symptomNotes: val,
      updatedAt: new Date().toISOString(),
    });
  };

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-xs font-medium text-teal-800">Step 4 of 4 · Appointment Preparation</p>
        <h1 className="font-display text-2xl font-bold text-[#0F223D] sm:text-3xl">
          Prepare for Your Clinician Visit
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
          Short appointments move fast. Organize the questions you want answered, symptom details to mention, and
          documents to bring—saved locally on your device.
        </p>
      </header>

      {/* Health Profile Auto-Population Banner */}
      <section
        aria-label="Health Profile checklist integration"
        className="rounded-xl border border-slate-200 bg-white p-4"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <HeartPulse className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" aria-hidden="true" />
            <div className="text-xs leading-relaxed text-slate-600">
              <p className="font-semibold text-[#0F223D]">
                Health Profile Integration ({healthProfile.allergies.length} allergies ·{' '}
                {healthProfile.medications.length} medications · {healthProfile.procedures.length} past procedures)
              </p>
              <p className="mt-0.5">
                {healthProfile.allergies.length +
                  healthProfile.medications.length +
                  healthProfile.procedures.length >
                0
                  ? 'Your Health Profile entries automatically populate your checklist below and carry into any new Action Plan.'
                  : 'Add allergies, current medications, or past procedures in Health Profile to auto-populate this checklist.'}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onSyncHealthProfile}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-[#0F223D] hover:bg-slate-100 whitespace-nowrap"
            >
              Sync From Profile
            </button>
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className="rounded-lg border border-teal-700 px-3 py-1.5 text-xs font-semibold text-teal-800 hover:bg-teal-50 whitespace-nowrap"
            >
              Edit Health Profile
            </button>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Questions Builder */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-5 lg:col-span-7">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#0F223D]">Questions to Ask a Clinician</h2>
            <p className="mt-1 text-xs text-slate-500">
              Select the questions you want included in your printable Action Plan.
            </p>
          </div>

          <form onSubmit={handleAddQuestion} className="flex gap-2">
            <label htmlFor="new-question-input" className="sr-only">
              Add a question for your clinician
            </label>
            <input
              id="new-question-input"
              type="text"
              value={newQuestion}
              onChange={(e) => setNewQuestion(e.target.value)}
              placeholder="Write a question (e.g., Should I schedule a follow-up lab?)"
              className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-[#0F223D]"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F223D] px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add</span>
            </button>
          </form>

          {prepData.questions.length === 0 ? (
            <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-5 text-center">
              <p className="text-sm font-medium text-[#0F223D]">No questions added yet</p>
              <p className="mt-1 text-xs text-slate-600">
                Type your own question above or add one of the suggested prompts below.
              </p>
            </div>
          ) : (
            <ul className="space-y-2">
              {prepData.questions.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 px-3.5 py-2.5"
                >
                  <label className="flex cursor-pointer items-start gap-3 text-sm text-[#0F223D]">
                    <input
                      type="checkbox"
                      checked={item.checked}
                      onChange={() => toggleQuestion(item.id)}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-teal-700"
                    />
                    <span>{item.text}</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => removeQuestion(item.id)}
                    aria-label={`Remove question: ${item.text}`}
                    className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-red-700 shrink-0"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}

          {category && (
            <div className="border-t border-slate-100 pt-4 space-y-2.5">
              <p className="text-xs font-semibold text-slate-500">
                Suggested prompts for {category.label}
              </p>
              <div className="flex flex-col gap-2">
                {category.suggestedQuestions.map((sq) => {
                  const alreadyAdded = prepData.questions.some((q) => q.text === sq);
                  return (
                    <button
                      key={sq}
                      type="button"
                      disabled={alreadyAdded}
                      onClick={() => handleAddSuggested(sq)}
                      className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-[#FAFAF8] px-3.5 py-2 text-left text-xs text-slate-700 hover:bg-slate-100 disabled:opacity-50"
                    >
                      <span>{sq}</span>
                      <span className="shrink-0 font-semibold text-teal-800 whitespace-nowrap">
                        {alreadyAdded ? 'Added' : '+ Add'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* Symptoms & Documents Column */}
        <div className="space-y-6 lg:col-span-5">
          <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
            <label htmlFor="prep-symptom-notes" className="block font-display text-lg font-semibold text-[#0F223D]">
              Symptoms &amp; Timeline to Mention
            </label>
            <p className="text-xs text-slate-500">
              Include start date, triggers, home readings (e.g., temperature), or changes over time.
            </p>
            <textarea
              id="prep-symptom-notes"
              rows={5}
              value={prepData.symptomNotes}
              onChange={(e) => updateSymptomNotes(e.target.value)}
              placeholder={
                intake?.description ||
                'Example: Symptoms started 4 days ago, slightly worse in the evening...'
              }
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F223D]"
            />
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#0F223D]">Documents &amp; Items to Bring</h2>
              <p className="mt-1 text-xs text-slate-500">Check off items as you gather them.</p>
            </div>

            <ul className="space-y-2">
              {prepData.documents.map((doc) => (
                <li key={doc.id}>
                  <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 px-3 py-2 text-xs sm:text-sm hover:bg-slate-50">
                    <input
                      type="checkbox"
                      checked={doc.checked}
                      onChange={() => toggleDocument(doc.id)}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-700"
                    />
                    <span className={doc.checked ? 'text-slate-400 line-through' : 'text-[#0F223D]'}>
                      {doc.text}
                    </span>
                  </label>
                </li>
              ))}
            </ul>

            <form onSubmit={handleAddDoc} className="flex gap-2">
              <label htmlFor="new-doc-input" className="sr-only">
                Add custom document or item to bring
              </label>
              <input
                id="new-doc-input"
                type="text"
                value={newDoc}
                onChange={(e) => setNewDoc(e.target.value)}
                placeholder="Add custom item (e.g., recent lab printout)"
                className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs text-[#0F223D]"
              />
              <button
                type="submit"
                className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-[#0F223D] hover:bg-slate-100 whitespace-nowrap"
              >
                Add Item
              </button>
            </form>
          </section>
        </div>
      </div>

      {/* Generate Action Plan CTA */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5">
        <p className="text-sm text-slate-600">
          Ready to combine your concern summary, safety guidance, care choice, and visit checklist?
        </p>
        <button
          type="button"
          onClick={onGenerateActionPlan}
          className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 whitespace-nowrap"
        >
          <span>Generate Personal Action Plan</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
