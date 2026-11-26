import { useState } from 'react';
import { Download, Lock, Trash2 } from 'lucide-react';
import { ConfirmModal } from '../components/ConfirmModal';
import { PrivacyPreferences } from '../types/health';
import { auditLocalStorage, StorageAuditItem } from '../utils/storage';

interface PrivacyCenterPageProps {
  privacy: PrivacyPreferences;
  onUpdatePrivacy: (next: PrivacyPreferences) => void;
  onExportAllJSON: () => void;
  onExportPlansText: () => void;
  onDeleteAllData: () => void;
  plansCount: number;
}

export function PrivacyCenterPage({
  privacy,
  onUpdatePrivacy,
  onExportAllJSON,
  onExportPlansText,
  onDeleteAllData,
  plansCount,
}: PrivacyCenterPageProps) {
  const [confirmWipeOpen, setConfirmWipeOpen] = useState(false);
  const auditItems: StorageAuditItem[] = auditLocalStorage();
  const totalBytes = auditItems.reduce((sum, item) => sum + item.bytes, 0);

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-xs font-medium text-teal-800">Privacy Center · Local-Only Data Transparency</p>
        <h1 className="font-display text-2xl font-bold text-[#0F223D] sm:text-3xl">
          Your Data Stays on This Device
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
          HealthReach AI runs entirely in your browser with no backend database, no account server, and no external API
          calls. Here is exactly how <code className="font-mono-tabular text-xs">localStorage</code> works and what is
          currently stored.
        </p>
      </header>

      {/* Consent Controls */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex items-start gap-3">
          <Lock className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" aria-hidden="true" />
          <div>
            <h2 className="font-display text-lg font-semibold text-[#0F223D]">Browser Storage Consent Controls</h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Last updated: <span className="tabular-nums">{new Date(privacy.consentUpdatedAt).toLocaleString()}</span>
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex items-start justify-between gap-4 rounded-lg border border-slate-200 p-4">
            <div>
              <p className="text-sm font-semibold text-[#0F223D]">Save Preferences &amp; Action Plans Locally</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                When enabled, your action plans, checklist items, and accessibility settings persist across refreshes in
                this browser.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={privacy.allowLocalStorage}
              onClick={() =>
                onUpdatePrivacy({
                  ...privacy,
                  allowLocalStorage: !privacy.allowLocalStorage,
                  consentUpdatedAt: new Date().toISOString(),
                })
              }
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                privacy.allowLocalStorage
                  ? 'bg-teal-700 text-white'
                  : 'border border-slate-300 bg-slate-50 text-[#0F223D]'
              }`}
            >
              {privacy.allowLocalStorage ? 'Enabled' : 'Paused'}
            </button>
          </div>

          <div className="flex items-start justify-between gap-4 rounded-lg border border-slate-200 p-4">
            <div>
              <p className="text-sm font-semibold text-[#0F223D]">Record Local Activity Log</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Keeps a simple timeline of pages/steps completed in this browser for your Dashboard and Insights view.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={privacy.logLocalActivity}
              onClick={() =>
                onUpdatePrivacy({
                  ...privacy,
                  logLocalActivity: !privacy.logLocalActivity,
                  consentUpdatedAt: new Date().toISOString(),
                })
              }
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                privacy.logLocalActivity
                  ? 'bg-teal-700 text-white'
                  : 'border border-slate-300 bg-slate-50 text-[#0F223D]'
              }`}
            >
              {privacy.logLocalActivity ? 'Logging On' : 'Logging Off'}
            </button>
          </div>
        </div>
      </section>

      {/* Export & Delete Controls */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <h2 className="font-display text-lg font-semibold text-[#0F223D]">Export or Delete Your Local Data</h2>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onExportPlansText}
            disabled={plansCount === 0}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#0F223D] hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Export Saved Plans (.txt)</span>
          </button>

          <button
            type="button"
            onClick={onExportAllJSON}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#0F223D] hover:bg-slate-50 whitespace-nowrap"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Export Full Local Bundle (.json)</span>
          </button>

          <button
            type="button"
            onClick={() => setConfirmWipeOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-red-700 whitespace-nowrap"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            <span>Delete All Local Application Data</span>
          </button>
        </div>
      </section>

      {/* Live localStorage Audit Table */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#0F223D]">What Is Stored in Your Browser</h2>
            <p className="text-xs text-slate-500">
              Live inspection of HealthReach AI keys inside <code className="font-mono-tabular">window.localStorage</code>.
            </p>
          </div>
          <span className="font-mono-tabular text-xs font-semibold text-[#0F223D]">
            Total: {totalBytes} bytes
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 text-slate-500">
              <tr>
                <th className="py-2.5 pr-4 font-semibold">Category</th>
                <th className="py-2.5 pr-4 font-semibold">Storage Key</th>
                <th className="py-2.5 pr-4 font-semibold text-right">Size</th>
                <th className="py-2.5 font-semibold">Current Preview</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {auditItems.map((item) => (
                <tr key={item.key}>
                  <td className="py-3 pr-4 font-medium text-[#0F223D]">{item.label}</td>
                  <td className="py-3 pr-4 font-mono-tabular text-slate-500">{item.key}</td>
                  <td className="py-3 pr-4 text-right font-mono-tabular text-slate-600">{item.bytes} B</td>
                  <td className="py-3 font-mono-tabular text-slate-500 max-w-xs truncate">{item.preview}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <ConfirmModal
        open={confirmWipeOpen}
        title="Delete all local HealthReach AI data?"
        description="This immediately clears all saved action plans, appointment prep notes, activity logs, and preferences from this browser's localStorage."
        confirmLabel="Yes, Delete Everything"
        destructive
        onCancel={() => setConfirmWipeOpen(false)}
        onConfirm={() => {
          setConfirmWipeOpen(false);
          onDeleteAllData();
        }}
      />
    </div>
  );
}
