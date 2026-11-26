import { useEffect, useState } from 'react';
import { ClipboardCheck, Download, Edit3, FileDown, Plus, Printer, Save, Trash2 } from 'lucide-react';
import { ConfirmModal } from '../components/ConfirmModal';
import { PrintablePlanView } from '../components/PrintablePlanView';
import { ActionPlan, PageId } from '../types/health';
import { getUrgencyDisplay } from '../utils/safetyEngine';
import { downloadActionPlanPDF } from '../utils/pdfExport';
import { downloadTextFile, formatActionPlanAsText } from '../utils/storage';

interface ActionPlanPageProps {
  plans: ActionPlan[];
  activePlanId: string | null;
  onSelectPlanId: (id: string) => void;
  onSavePlan: (plan: ActionPlan) => void;
  onDeletePlan: (id: string) => void;
  onGenerateFromWorkflow: () => void;
  onLoadSamplePlan: () => void;
  onPlanDownloaded?: (planTitle: string) => void;
  onNavigate: (page: PageId) => void;
}

export function ActionPlanPage({
  plans,
  activePlanId,
  onSelectPlanId,
  onSavePlan,
  onDeletePlan,
  onGenerateFromWorkflow,
  onLoadSamplePlan,
  onPlanDownloaded,
  onNavigate,
}: ActionPlanPageProps) {
  const activePlan = plans.find((p) => p.id === activePlanId) ?? plans[0] ?? null;

  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftSummary, setDraftSummary] = useState('');
  const [draftNotes, setDraftNotes] = useState('');
  const [draftQuestionsText, setDraftQuestionsText] = useState('');
  const [newStepLabel, setNewStepLabel] = useState('');
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  useEffect(() => {
    if (activePlan) {
      setDraftTitle(activePlan.title);
      setDraftSummary(activePlan.concernSummary);
      setDraftNotes(activePlan.personalNotes);
      setDraftQuestionsText(activePlan.questionsForClinician.join('\n'));
    }
    setIsEditing(false);
  }, [activePlan?.id]);

  const handleStartEdit = () => {
    if (!activePlan) return;
    setDraftTitle(activePlan.title);
    setDraftSummary(activePlan.concernSummary);
    setDraftNotes(activePlan.personalNotes);
    setDraftQuestionsText(activePlan.questionsForClinician.join('\n'));
    setIsEditing(true);
  };

  const handleSaveEdits = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePlan) return;
    onSavePlan({
      ...activePlan,
      title: draftTitle.trim() || 'Untitled Personal Action Plan',
      concernSummary: draftSummary.trim(),
      personalNotes: draftNotes.trim(),
      questionsForClinician: draftQuestionsText
        .split('\n')
        .map((q) => q.trim())
        .filter(Boolean),
      updatedAt: new Date().toISOString(),
    });
    setIsEditing(false);
  };

  const handleToggleStep = (itemId: string) => {
    if (!activePlan) return;
    onSavePlan({
      ...activePlan,
      checklist: activePlan.checklist.map((item) =>
        item.id === itemId ? { ...item, completed: !item.completed } : item
      ),
      updatedAt: new Date().toISOString(),
    });
  };

  const handleAddChecklistStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePlan || !newStepLabel.trim()) return;
    onSavePlan({
      ...activePlan,
      checklist: [
        ...activePlan.checklist,
        { id: `step_${Date.now()}`, label: newStepLabel.trim(), completed: false },
      ],
      updatedAt: new Date().toISOString(),
    });
    setNewStepLabel('');
  };

  const handleExportPlanText = () => {
    if (!activePlan) return;
    const text = formatActionPlanAsText(activePlan);
    downloadTextFile(`healthreach-plan-${activePlan.id}.txt`, text);
  };

  const handleDownloadPDF = () => {
    if (!activePlan) return;
    downloadActionPlanPDF(activePlan);
    onPlanDownloaded?.(activePlan.title);
  };

  return (
    <div className="space-y-6">
      <header className="no-print flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-teal-800">Personal Action Plan · Printable &amp; Local</p>
          <h1 className="font-display text-2xl font-bold text-[#0F223D] sm:text-3xl">Your Action Plans</h1>
          <p className="max-w-2xl text-sm text-slate-600">
            Review, customize, check off steps, export as text, or print a clean copy for your appointment.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onGenerateFromWorkflow}
            className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800 whitespace-nowrap"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>New Plan From Current Session</span>
          </button>
        </div>
      </header>

      {plans.length === 0 ? (
        <section className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-4">
          <ClipboardCheck className="mx-auto h-10 w-10 text-slate-400" aria-hidden="true" />
          <div className="space-y-1">
            <h2 className="font-display text-lg font-semibold text-[#0F223D]">No Saved Action Plans Yet</h2>
            <p className="mx-auto max-w-md text-sm text-slate-600">
              Complete Concern Intake and Appointment Prep to build a custom plan, or load an illustrative sample plan
              to test editing, exporting, and printing.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('intake')}
              className="rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 whitespace-nowrap"
            >
              Start Concern Intake
            </button>
            <button
              type="button"
              onClick={onLoadSamplePlan}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F223D] hover:bg-slate-50 whitespace-nowrap"
            >
              Load Illustrative Sample Plan
            </button>
          </div>
        </section>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Saved Plans List Sidebar */}
          <aside className="no-print space-y-3 lg:col-span-4">
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-[#0F223D]">Saved Plans ({plans.length})</h2>
                <button
                  type="button"
                  onClick={onLoadSamplePlan}
                  className="text-xs font-medium text-teal-800 hover:underline whitespace-nowrap"
                >
                  + Sample Plan
                </button>
              </div>
              <ul className="space-y-2">
                {plans.map((p) => {
                  const selected = p.id === activePlan?.id;
                  return (
                    <li key={p.id}>
                      <button
                        type="button"
                        onClick={() => onSelectPlanId(p.id)}
                        className={`w-full rounded-lg border p-3 text-left transition-colors ${
                          selected
                            ? 'border-teal-700 bg-teal-50/70'
                            : 'border-slate-200 bg-white hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                          <span>{getUrgencyDisplay(p.urgencyTier).badgeText}</span>
                          <span className="tabular-nums">{new Date(p.updatedAt).toLocaleDateString()}</span>
                        </div>
                        <p className="mt-1 line-clamp-2 text-sm font-semibold text-[#0F223D]">{p.title}</p>
                        {p.isSampleDemo && (
                          <span className="mt-1 block text-xs font-medium text-amber-800">Illustrative Sample</span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>

          {/* Active Plan Detail / Editor */}
          <div className="space-y-4 lg:col-span-8">
            {activePlan && (
              <>
                {/* Action Toolbar */}
                <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => (isEditing ? setIsEditing(false) : handleStartEdit())}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F223D] hover:bg-slate-50 whitespace-nowrap"
                    >
                      <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{isEditing ? 'Cancel Editing' : 'Edit Plan'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadPDF}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-teal-800 whitespace-nowrap"
                    >
                      <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Download Plan</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F223D] hover:bg-slate-50 whitespace-nowrap"
                    >
                      <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Print Plan</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleExportPlanText}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F223D] hover:bg-slate-50 whitespace-nowrap"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Export Text</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setDeleteTargetId(activePlan.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 whitespace-nowrap"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Delete</span>
                  </button>
                </div>

                {isEditing ? (
                  <form
                    onSubmit={handleSaveEdits}
                    className="rounded-xl border border-slate-200 bg-white p-6 space-y-5"
                  >
                    <h2 className="font-display text-lg font-semibold text-[#0F223D]">Edit Action Plan</h2>
                    <div className="space-y-1.5">
                      <label htmlFor="edit-plan-title" className="block text-xs font-semibold text-[#0F223D]">
                        Plan Title
                      </label>
                      <input
                        id="edit-plan-title"
                        type="text"
                        value={draftTitle}
                        onChange={(e) => setDraftTitle(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-[#0F223D]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="edit-plan-summary" className="block text-xs font-semibold text-[#0F223D]">
                        Concern Summary
                      </label>
                      <textarea
                        id="edit-plan-summary"
                        rows={3}
                        value={draftSummary}
                        onChange={(e) => setDraftSummary(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-[#0F223D]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="edit-plan-questions" className="block text-xs font-semibold text-[#0F223D]">
                        Questions for Clinician (one per line)
                      </label>
                      <textarea
                        id="edit-plan-questions"
                        rows={4}
                        value={draftQuestionsText}
                        onChange={(e) => setDraftQuestionsText(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-[#0F223D]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="edit-plan-notes" className="block text-xs font-semibold text-[#0F223D]">
                        Personal Notes
                      </label>
                      <textarea
                        id="edit-plan-notes"
                        rows={3}
                        value={draftNotes}
                        onChange={(e) => setDraftNotes(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-[#0F223D]"
                      />
                    </div>

                    <div className="flex justify-end gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setIsEditing(false)}
                        className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800 whitespace-nowrap"
                      >
                        <Save className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Save Changes</span>
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <PrintablePlanView plan={activePlan} onToggleChecklistItem={handleToggleStep} />

                    {/* Quick Add Checklist Step */}
                    <form
                      onSubmit={handleAddChecklistStep}
                      className="no-print flex gap-2 rounded-xl border border-slate-200 bg-white p-4"
                    >
                      <label htmlFor="add-plan-step" className="sr-only">
                        Add a next step to this checklist
                      </label>
                      <input
                        id="add-plan-step"
                        type="text"
                        value={newStepLabel}
                        onChange={(e) => setNewStepLabel(e.target.value)}
                        placeholder="Add another next step to your checklist..."
                        className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-[#0F223D]"
                      />
                      <button
                        type="submit"
                        className="rounded-lg bg-[#0F223D] px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
                      >
                        Add Step
                      </button>
                    </form>
                  </>
                )}
              </>
            )}
          </div>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTargetId)}
        title="Delete this action plan?"
        description="This removes the selected action plan from your local browser storage. This cannot be undone."
        confirmLabel="Delete Plan"
        destructive
        onCancel={() => setDeleteTargetId(null)}
        onConfirm={() => {
          if (deleteTargetId) onDeletePlan(deleteTargetId);
          setDeleteTargetId(null);
        }}
      />
    </div>
  );
}
