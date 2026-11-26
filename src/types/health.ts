export type PageId =
  | 'welcome'
  | 'dashboard'
  | 'intake'
  | 'safety'
  | 'guidance'
  | 'navigation'
  | 'prep'
  | 'plan'
  | 'profile'
  | 'accessibility'
  | 'insights'
  | 'privacy'
  | 'about';

export type ConcernCategoryId =
  | 'respiratory'
  | 'chest_circulation'
  | 'fever_general'
  | 'digestive'
  | 'skin_rash'
  | 'musculoskeletal'
  | 'mental_wellbeing'
  | 'preventive_medication'
  | 'other';

export type SeverityLevel = 'mild' | 'moderate' | 'severe';

export type DurationOption =
  | 'today'
  | '1_3_days'
  | '4_7_days'
  | 'over_week'
  | 'ongoing';

export type LanguageCode = 'en' | 'es' | 'fr' | 'ar' | 'hi';

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  nativeLabel: string;
  status: 'complete' | 'coming_soon';
  note: string;
}

export interface ConcernCategory {
  id: ConcernCategoryId;
  label: string;
  shortDescription: string;
  commonContext: string;
  suggestedQuestions: string[];
}

export interface ConcernIntake {
  id: string;
  category: ConcernCategoryId;
  description: string;
  duration: DurationOption;
  severity: SeverityLevel;
  language: LanguageCode;
  ephemeralMode: boolean;
  createdAt: string;
}

export interface RedFlagQuestion {
  id: string;
  label: string;
  detail: string;
  ruleGroup: 'emergency' | 'urgent';
}

export type UrgencyTier = 'emergency' | 'urgent_same_day' | 'routine_or_self_care';

export interface SafetyCheckResult {
  checkedEmergencyIds: string[];
  checkedUrgentIds: string[];
  urgencyTier: UrgencyTier;
  ruleSummary: string;
  triggeredRuleReasons: string[];
  evaluatedAt: string;
}

export interface GuidanceEntry {
  categoryId: ConcernCategoryId;
  title: string;
  sourceLabel: string;
  reviewedNote: string;
  overview: string;
  generalComfortNotes: string[];
  whenToSeekClinician: string[];
  whenToSeekEmergency: string[];
  limitationsAndUncertainty: string;
}

export type FacilityCategory =
  | 'community_clinic'
  | 'urgent_care'
  | 'telehealth_hub'
  | 'pharmacy_walkin'
  | 'behavioral_support'
  | 'emergency_dept';

export interface IllustrativeFacility {
  id: string;
  name: string;
  category: FacilityCategory;
  categoryLabel: string;
  district: string;
  postalCode: string;
  illustrativeAddress: string;
  illustrativePhone: string;
  illustrativeHours: string;
  services: string[];
  accessibilityFeatures: string[];
  languageNotes: string;
  costNote: string;
  intakeInstructions: string;
}

export interface PrepItem {
  id: string;
  text: string;
  checked: boolean;
}

export interface AppointmentPrepData {
  questions: PrepItem[];
  symptomNotes: string;
  documents: PrepItem[];
  updatedAt: string;
}

export interface ActionPlanChecklistItem {
  id: string;
  label: string;
  completed: boolean;
}

export interface ActionPlan {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  isSampleDemo?: boolean;
  concernSummary: string;
  category: ConcernCategoryId;
  urgencyTier: UrgencyTier;
  urgencyGuidance: string;
  selectedFacilityName?: string;
  selectedFacilityCategory?: string;
  selectedFacilityNote?: string;
  questionsForClinician: string[];
  checklist: ActionPlanChecklistItem[];
  personalNotes: string;
  healthProfileSnapshot?: {
    allergies: string[];
    medications: string[];
    procedures: string[];
  };
}

export interface HealthProfileItem {
  id: string;
  name: string;
  detail: string;
}

export interface HealthProfileData {
  allergies: HealthProfileItem[];
  medications: HealthProfileItem[];
  procedures: HealthProfileItem[];
  updatedAt: string;
}

export interface AccessibilitySettings {
  language: LanguageCode;
  fontSize: 'normal' | 'large' | 'xlarge';
  reducedMotion: 'system' | 'reduce';
  enhancedContrast: boolean;
}

export interface PrivacyPreferences {
  allowLocalStorage: boolean;
  logLocalActivity: boolean;
  consentUpdatedAt: string;
}

export interface UserProfilePrefs {
  preferredName: string;
}

export interface LocalActivityItem {
  id: string;
  timestamp: string;
  action: string;
  page: PageId;
  detail: string;
}
