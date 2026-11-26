import { DEFAULT_PREP_DOCUMENTS } from '../data/healthContent';
import {
  AccessibilitySettings,
  ActionPlan,
  AppointmentPrepData,
  ConcernIntake,
  HealthProfileData,
  LocalActivityItem,
  PrivacyPreferences,
  PrepItem,
  SafetyCheckResult,
  UserProfilePrefs,
} from '../types/health';

export const STORAGE_KEYS = {
  accessibility: 'healthreach_accessibility_v1',
  privacy: 'healthreach_privacy_v1',
  profile: 'healthreach_profile_v1',
  healthProfile: 'healthreach_health_profile_v1',
  plans: 'healthreach_action_plans_v1',
  prep: 'healthreach_appointment_prep_v1',
  intake: 'healthreach_current_intake_v1',
  safety: 'healthreach_current_safety_v1',
  activity: 'healthreach_activity_log_v1',
} as const;

export const DEFAULT_ACCESSIBILITY: AccessibilitySettings = {
  language: 'en',
  fontSize: 'normal',
  reducedMotion: 'system',
  enhancedContrast: false,
};

export const DEFAULT_PRIVACY: PrivacyPreferences = {
  allowLocalStorage: true,
  logLocalActivity: true,
  consentUpdatedAt: new Date().toISOString(),
};

export const DEFAULT_PROFILE: UserProfilePrefs = {
  preferredName: '',
};

export const DEFAULT_HEALTH_PROFILE: HealthProfileData = {
  allergies: [],
  medications: [],
  procedures: [],
  updatedAt: new Date().toISOString(),
};

export const DEFAULT_APPOINTMENT_PREP: AppointmentPrepData = {
  questions: [],
  symptomNotes: '',
  documents: DEFAULT_PREP_DOCUMENTS,
  updatedAt: new Date().toISOString(),
};

export function safeReadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function safeWriteJSON(key: string, value: unknown, allowed = true): boolean {
  if (!allowed) return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function safeRemoveKey(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage restriction errors
  }
}

export function clearAllHealthReachStorage(): void {
  Object.values(STORAGE_KEYS).forEach((key) => safeRemoveKey(key));
}

export interface StorageAuditItem {
  key: string;
  label: string;
  bytes: number;
  hasData: boolean;
  preview: string;
}

export function auditLocalStorage(): StorageAuditItem[] {
  const definitions: Array<{ key: string; label: string }> = [
    { key: STORAGE_KEYS.profile, label: 'Local Profile Preferences (Optional Name)' },
    { key: STORAGE_KEYS.healthProfile, label: 'Health Profile (Allergies, Meds, Procedures)' },
    { key: STORAGE_KEYS.accessibility, label: 'Language & Accessibility Preferences' },
    { key: STORAGE_KEYS.privacy, label: 'Privacy & Consent Controls' },
    { key: STORAGE_KEYS.intake, label: 'Latest Saved Concern Intake' },
    { key: STORAGE_KEYS.safety, label: 'Latest Safety Check Result' },
    { key: STORAGE_KEYS.prep, label: 'Appointment Preparation Checklist' },
    { key: STORAGE_KEYS.plans, label: 'Saved Personal Action Plans' },
    { key: STORAGE_KEYS.activity, label: 'Local Navigation Activity Log' },
  ];

  return definitions.map((item) => {
    try {
      const raw = window.localStorage.getItem(item.key);
      if (!raw) {
        return {
          key: item.key,
          label: item.label,
          bytes: 0,
          hasData: false,
          preview: 'Not stored locally',
        };
      }
      return {
        key: item.key,
        label: item.label,
        bytes: new Blob([raw]).size,
        hasData: true,
        preview: raw.length > 140 ? `${raw.slice(0, 140)}…` : raw,
      };
    } catch {
      return {
        key: item.key,
        label: item.label,
        bytes: 0,
        hasData: false,
        preview: 'Unavailable',
      };
    }
  });
}

export function downloadTextFile(filename: string, content: string, mimeType = 'text/plain;charset=utf-8'): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function formatActionPlanAsText(plan: ActionPlan): string {
  const lines = [
    '============================================================',
    'HEALTHREACH AI — PERSONAL ACTION PLAN (NON-DIAGNOSTIC)',
    '============================================================',
    `Title: ${plan.title}`,
    `Created: ${new Date(plan.createdAt).toLocaleString()}`,
    `Last Updated: ${new Date(plan.updatedAt).toLocaleString()}`,
    plan.isSampleDemo ? 'Notice: ILLUSTRATIVE SAMPLE DATA FOR DEMONSTRATION ONLY' : '',
    '',
    '1. CONCERN SUMMARY',
    plan.concernSummary || 'No summary provided.',
    '',
    '2. DETERMINISTIC SAFETY & URGENCY GUIDANCE',
    `Pathway: ${plan.urgencyTier.replace(/_/g, ' ').toUpperCase()}`,
    plan.urgencyGuidance,
    '',
    '3. CARE NAVIGATION SELECTION',
    plan.selectedFacilityName
      ? `${plan.selectedFacilityName} (${plan.selectedFacilityCategory || 'Sample Listing'})`
      : 'No sample facility selected yet.',
    plan.selectedFacilityNote ? `Note: ${plan.selectedFacilityNote}` : '',
    '',
    '4. QUESTIONS FOR A CLINICIAN',
    ...(plan.questionsForClinician.length > 0
      ? plan.questionsForClinician.map((q, i) => `  ${i + 1}. ${q}`)
      : ['  - None listed']),
    '',
    '5. NEXT-STEPS CHECKLIST',
    ...(plan.checklist.length > 0
      ? plan.checklist.map((item) => `  [${item.completed ? 'x' : ' '}] ${item.label}`)
      : ['  - No checklist items']),
    '',
    '6. PERSONAL NOTES',
    plan.personalNotes || 'None.',
    '',
    '------------------------------------------------------------',
    'LIMITATIONS & SAFETY NOTICE:',
    'HealthReach AI is a prototype for healthcare information and navigation.',
    'It does not diagnose diseases, prescribe medications, or replace a clinician.',
    'If you experience a medical emergency, call local emergency services immediately.',
    '============================================================',
  ];

  return lines.filter((line) => line !== undefined).join('\n');
}

export interface LocalExportBundle {
  exportedAt: string;
  application: string;
  disclaimer: string;
  profile: UserProfilePrefs;
  healthProfile: HealthProfileData;
  accessibility: AccessibilitySettings;
  privacy: PrivacyPreferences;
  currentIntake: ConcernIntake | null;
  currentSafety: SafetyCheckResult | null;
  appointmentPrep: AppointmentPrepData;
  actionPlans: ActionPlan[];
  activityLog: LocalActivityItem[];
}

export function formatProfileEntryText(name: string, detail: string): string {
  return detail.trim() ? `${name.trim()} (${detail.trim()})` : name.trim();
}

/**
 * Automatically populates Appointment Preparation checklist items from the saved Health Profile
 * without duplicating entries or erasing custom items the user added manually.
 */
export function mergeHealthProfileIntoPrepDocuments(
  existingDocs: PrepItem[],
  healthProfile: HealthProfileData
): PrepItem[] {
  const nonAutoDocs = existingDocs.filter((doc) => !doc.id.startsWith('hp_'));
  const prevCheckedById = new Map(existingDocs.map((d) => [d.id, d.checked]));

  const autoItems: PrepItem[] = [];

  if (healthProfile.allergies.length > 0) {
    const summary = healthProfile.allergies
      .map((a) => formatProfileEntryText(a.name, a.detail))
      .join(', ');
    autoItems.push({
      id: 'hp_allergies',
      text: `Allergies list (from Health Profile): ${summary}`,
      checked: prevCheckedById.get('hp_allergies') ?? true,
    });
  }

  if (healthProfile.medications.length > 0) {
    const summary = healthProfile.medications
      .map((m) => formatProfileEntryText(m.name, m.detail))
      .join(', ');
    autoItems.push({
      id: 'hp_medications',
      text: `Current medications list (from Health Profile): ${summary}`,
      checked: prevCheckedById.get('hp_medications') ?? true,
    });
  }

  if (healthProfile.procedures.length > 0) {
    const summary = healthProfile.procedures
      .map((p) => formatProfileEntryText(p.name, p.detail))
      .join(', ');
    autoItems.push({
      id: 'hp_procedures',
      text: `Past procedures history (from Health Profile): ${summary}`,
      checked: prevCheckedById.get('hp_procedures') ?? true,
    });
  }

  return [...autoItems, ...nonAutoDocs];
}
