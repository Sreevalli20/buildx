import { MotionConfig } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import { LayoutShell } from './components/LayoutShell';
import { ToastBanner, ToastMessage } from './components/ToastBanner';
import {
  CONCERN_CATEGORIES,
  DEFAULT_PREP_DOCUMENTS,
  SAMPLE_DEMO_ACTION_PLAN,
} from './data/healthContent';
import { AboutLimitationsPage } from './pages/AboutLimitationsPage';
import { AccessibilityPage } from './pages/AccessibilityPage';
import { ActionPlanPage } from './pages/ActionPlanPage';
import { AppointmentPrepPage } from './pages/AppointmentPrepPage';
import { CareNavigationPage } from './pages/CareNavigationPage';
import { DashboardPage } from './pages/DashboardPage';
import { GuidancePage } from './pages/GuidancePage';
import { HealthProfilePage } from './pages/HealthProfilePage';
import { InsightsPage } from './pages/InsightsPage';
import { IntakePage } from './pages/IntakePage';
import { PrivacyCenterPage } from './pages/PrivacyCenterPage';
import { SafetyCheckPage } from './pages/SafetyCheckPage';
import { WelcomePage } from './pages/WelcomePage';
import {
  AccessibilitySettings,
  ActionPlan,
  AppointmentPrepData,
  ConcernIntake,
  HealthProfileData,
  IllustrativeFacility,
  LocalActivityItem,
  PageId,
  PrivacyPreferences,
  SafetyCheckResult,
  UserProfilePrefs,
} from './types/health';
import { getUrgencyDisplay } from './utils/safetyEngine';
import {
  clearAllHealthReachStorage,
  DEFAULT_ACCESSIBILITY,
  DEFAULT_APPOINTMENT_PREP,
  DEFAULT_HEALTH_PROFILE,
  DEFAULT_PRIVACY,
  DEFAULT_PROFILE,
  downloadTextFile,
  formatActionPlanAsText,
  formatProfileEntryText,
  LocalExportBundle,
  mergeHealthProfileIntoPrepDocuments,
  safeReadJSON,
  safeWriteJSON,
  STORAGE_KEYS,
} from './utils/storage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('welcome');
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const [privacy, setPrivacy] = useState<PrivacyPreferences>(() =>
    safeReadJSON(STORAGE_KEYS.privacy, DEFAULT_PRIVACY)
  );
  const [accessibility, setAccessibility] = useState<AccessibilitySettings>(() =>
    safeReadJSON(STORAGE_KEYS.accessibility, DEFAULT_ACCESSIBILITY)
  );
  const [profile, setProfile] = useState<UserProfilePrefs>(() =>
    safeReadJSON(STORAGE_KEYS.profile, DEFAULT_PROFILE)
  );
  const [healthProfile, setHealthProfile] = useState<HealthProfileData>(() =>
    safeReadJSON(STORAGE_KEYS.healthProfile, DEFAULT_HEALTH_PROFILE)
  );
  const [currentIntake, setCurrentIntake] = useState<ConcernIntake | null>(() =>
    safeReadJSON<ConcernIntake | null>(STORAGE_KEYS.intake, null)
  );
  const [currentSafety, setCurrentSafety] = useState<SafetyCheckResult | null>(() =>
    safeReadJSON<SafetyCheckResult | null>(STORAGE_KEYS.safety, null)
  );
  const [prepData, setPrepData] = useState<AppointmentPrepData>(() => {
    const storedPrep = safeReadJSON(STORAGE_KEYS.prep, DEFAULT_APPOINTMENT_PREP);
    const storedHealthProfile = safeReadJSON(STORAGE_KEYS.healthProfile, DEFAULT_HEALTH_PROFILE);
    return {
      ...storedPrep,
      documents: mergeHealthProfileIntoPrepDocuments(storedPrep.documents, storedHealthProfile),
    };
  });
  const [savedPlans, setSavedPlans] = useState<ActionPlan[]>(() =>
    safeReadJSON<ActionPlan[]>(STORAGE_KEYS.plans, [])
  );
  const [activityLog, setActivityLog] = useState<LocalActivityItem[]>(() =>
    safeReadJSON<LocalActivityItem[]>(STORAGE_KEYS.activity, [])
  );

  const [selectedFacility, setSelectedFacility] = useState<IllustrativeFacility | null>(null);
  const [activePlanId, setActivePlanId] = useState<string | null>(null);

  const isEphemeral = Boolean(currentIntake?.ephemeralMode);
  const canPersist = privacy.allowLocalStorage && !isEphemeral;

  const showToast = useCallback((message: string, tone: 'success' | 'info' = 'success') => {
    const id = `toast_${Date.now()}`;
    setToast({ id, message, tone });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Apply root accessibility classes to <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('font-scale-normal', 'font-scale-large', 'font-scale-xlarge');
    root.classList.add(`font-scale-${accessibility.fontSize}`);

    if (accessibility.reducedMotion === 'reduce') {
      root.classList.add('reduced-motion');
    } else {
      root.classList.remove('reduced-motion');
    }

    if (accessibility.enhancedContrast) {
      root.classList.add('enhanced-contrast');
    } else {
      root.classList.remove('enhanced-contrast');
    }
  }, [accessibility]);

  const recordActivity = useCallback(
    (action: string, page: PageId, detail: string) => {
      if (!privacy.logLocalActivity || isEphemeral) return;
      const entry: LocalActivityItem = {
        id: `act_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        timestamp: new Date().toISOString(),
        action,
        page,
        detail,
      };
      setActivityLog((prev) => {
        const next = [entry, ...prev].slice(0, 30);
        if (privacy.allowLocalStorage) {
          safeWriteJSON(STORAGE_KEYS.activity, next, true);
        }
        return next;
      });
    },
    [privacy.logLocalActivity, privacy.allowLocalStorage, isEphemeral]
  );

  const navigate = useCallback((page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleUpdateAccessibility = (next: AccessibilitySettings) => {
    setAccessibility(next);
    safeWriteJSON(STORAGE_KEYS.accessibility, next, privacy.allowLocalStorage);
    showToast('Accessibility preferences updated.');
  };

  const handleUpdatePrivacy = (next: PrivacyPreferences) => {
    setPrivacy(next);
    // Always write privacy preference itself unless user clears all data
    safeWriteJSON(STORAGE_KEYS.privacy, next, true);
    showToast(next.allowLocalStorage ? 'Local browser saving enabled.' : 'Local browser saving paused.', 'info');
  };

  const handleUpdateProfile = (preferredName: string) => {
    const next = { preferredName };
    setProfile(next);
    safeWriteJSON(STORAGE_KEYS.profile, next, privacy.allowLocalStorage);
    showToast('Greeting preference updated locally.');
  };

  const handleSubmitIntake = (intake: ConcernIntake) => {
    setCurrentIntake(intake);
    setCurrentSafety(null);
    if (privacy.allowLocalStorage && !intake.ephemeralMode) {
      safeWriteJSON(STORAGE_KEYS.intake, intake, true);
    }
    recordActivity('Completed Concern Intake', 'intake', `${intake.category} · ${intake.severity}`);
    showToast(
      intake.ephemeralMode
        ? 'Concern recorded in temporary session only (not saved).'
        : 'Concern intake saved locally.'
    );
    navigate('safety');
  };

  const handleCompleteSafetyCheck = (result: SafetyCheckResult) => {
    setCurrentSafety(result);
    if (canPersist) {
      safeWriteJSON(STORAGE_KEYS.safety, result, true);
    }
    recordActivity('Completed Safety Check', 'safety', getUrgencyDisplay(result.urgencyTier).badgeText);
  };

  const handleUpdatePrep = (next: AppointmentPrepData) => {
    setPrepData(next);
    if (canPersist) {
      safeWriteJSON(STORAGE_KEYS.prep, next, true);
    }
  };

  const syncHealthProfileIntoPrep = useCallback(
    (profileData: HealthProfileData, notify = false) => {
      setPrepData((prev) => {
        const mergedDocs = mergeHealthProfileIntoPrepDocuments(prev.documents, profileData);
        const next: AppointmentPrepData = {
          ...prev,
          documents: mergedDocs,
          updatedAt: new Date().toISOString(),
        };
        if (canPersist) {
          safeWriteJSON(STORAGE_KEYS.prep, next, true);
        }
        return next;
      });
      if (notify) {
        showToast('Appointment Preparation checklist synced from your Health Profile.');
      }
    },
    [canPersist, showToast]
  );

  const handleUpdateHealthProfile = (next: HealthProfileData) => {
    setHealthProfile(next);
    if (privacy.allowLocalStorage) {
      safeWriteJSON(STORAGE_KEYS.healthProfile, next, true);
    }
    syncHealthProfileIntoPrep(next, false);
    recordActivity(
      'Updated Health Profile',
      'profile',
      `${next.allergies.length} allergies, ${next.medications.length} meds, ${next.procedures.length} procedures`
    );
    showToast('Health Profile saved locally and synced to Appointment Prep.');
  };

  const handleAddSuggestedQuestions = (questions: string[]) => {
    const existingTexts = new Set(prepData.questions.map((q) => q.text));
    const additions = questions
      .filter((q) => !existingTexts.has(q))
      .map((text, idx) => ({
        id: `q_${Date.now()}_${idx}`,
        text,
        checked: true,
      }));
    if (additions.length === 0) {
      showToast('All suggested questions are already in your Appointment Prep list.', 'info');
      navigate('prep');
      return;
    }
    const next: AppointmentPrepData = {
      ...prepData,
      questions: [...prepData.questions, ...additions],
      updatedAt: new Date().toISOString(),
    };
    handleUpdatePrep(next);
    showToast(`Added ${additions.length} question(s) to Appointment Prep.`);
    navigate('prep');
  };

  const handleSelectFacility = (facility: IllustrativeFacility) => {
    setSelectedFacility(facility);
    recordActivity('Selected Sample Facility', 'navigation', facility.name);
    showToast(`Attached "${facility.categoryLabel}" sample listing to your workflow.`);
  };

  const handleSavePlan = (plan: ActionPlan) => {
    setSavedPlans((prev) => {
      const exists = prev.some((p) => p.id === plan.id);
      const next = exists ? prev.map((p) => (p.id === plan.id ? plan : p)) : [plan, ...prev];
      if (canPersist) {
        safeWriteJSON(STORAGE_KEYS.plans, next, true);
      }
      return next;
    });
    setActivePlanId(plan.id);
    showToast('Action plan saved locally.');
  };

  const handleDeletePlan = (id: string) => {
    setSavedPlans((prev) => {
      const next = prev.filter((p) => p.id !== id);
      if (canPersist) {
        safeWriteJSON(STORAGE_KEYS.plans, next, true);
      }
      if (activePlanId === id) {
        setActivePlanId(next[0]?.id ?? null);
      }
      return next;
    });
    recordActivity('Deleted Action Plan', 'plan', `Plan removed locally`);
    showToast('Action plan deleted.', 'info');
  };

  const handleGenerateActionPlan = () => {
    const categoryId = currentIntake?.category ?? 'respiratory';
    const categoryLabel = CONCERN_CATEGORIES.find((c) => c.id === categoryId)?.label ?? 'General Health Concern';
    const urgencyTier = currentSafety?.urgencyTier ?? 'routine_or_self_care';
    const urgencyMeta = getUrgencyDisplay(urgencyTier);

    // Automatically populate Appointment Preparation checklist with Health Profile data when creating a new plan
    const syncedDocs = mergeHealthProfileIntoPrepDocuments(prepData.documents, healthProfile);
    const updatedPrep: AppointmentPrepData = {
      ...prepData,
      documents: syncedDocs,
      updatedAt: new Date().toISOString(),
    };
    setPrepData(updatedPrep);
    if (canPersist) {
      safeWriteJSON(STORAGE_KEYS.prep, updatedPrep, true);
    }

    const activeQuestions = updatedPrep.questions.filter((q) => q.checked).map((q) => q.text);
    const defaultQuestions =
      activeQuestions.length > 0
        ? activeQuestions
        : CONCERN_CATEGORIES.find((c) => c.id === categoryId)?.suggestedQuestions ?? [];

    const checkedDocs = syncedDocs.filter((d) => d.checked).map((d) => d.text);
    const hasProfileEntries =
      healthProfile.allergies.length +
        healthProfile.medications.length +
        healthProfile.procedures.length >
      0;

    const checklist = [
      {
        id: `step_1_${Date.now()}`,
        label: urgencyMeta.shortAction,
        completed: false,
      },
      {
        id: `step_2_${Date.now()}`,
        label: 'Keep a brief log of symptom changes, temperature readings, or triggers',
        completed: false,
      },
      {
        id: `step_3_${Date.now()}`,
        label:
          checkedDocs.length > 0
            ? `Bring gathered items (${checkedDocs.length} checked off in Appointment Prep${
                hasProfileEntries ? ', including Health Profile items' : ''
              })`
            : 'Gather photo ID, medication list, and allergy list before your visit',
        completed: false,
      },
      {
        id: `step_4_${Date.now()}`,
        label: 'Seek immediate emergency services if severe breathing trouble, chest pain, or stroke signs appear',
        completed: false,
      },
    ];

    const newPlan: ActionPlan = {
      id: `plan_${Date.now()}`,
      title: `${categoryLabel} — Visit Action Plan`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      concernSummary:
        updatedPrep.symptomNotes.trim() ||
        currentIntake?.description ||
        'Prepared from HealthReach AI workflow without a written concern summary.',
      category: categoryId,
      urgencyTier,
      urgencyGuidance: currentSafety?.ruleSummary ?? urgencyMeta.shortAction,
      selectedFacilityName: selectedFacility?.name,
      selectedFacilityCategory: selectedFacility?.categoryLabel,
      selectedFacilityNote: selectedFacility
        ? `${selectedFacility.illustrativeAddress} · ${selectedFacility.illustrativeHours} (Illustrative Sample Only)`
        : undefined,
      questionsForClinician: defaultQuestions,
      checklist,
      personalNotes: '',
      healthProfileSnapshot: hasProfileEntries
        ? {
            allergies: healthProfile.allergies.map((a) => formatProfileEntryText(a.name, a.detail)),
            medications: healthProfile.medications.map((m) => formatProfileEntryText(m.name, m.detail)),
            procedures: healthProfile.procedures.map((p) => formatProfileEntryText(p.name, p.detail)),
          }
        : undefined,
    };

    handleSavePlan(newPlan);
    recordActivity('Generated Action Plan', 'plan', newPlan.title);
    navigate('plan');
  };

  const handleLoadSamplePlan = () => {
    const alreadyLoaded = savedPlans.some((p) => p.id === SAMPLE_DEMO_ACTION_PLAN.id);
    if (alreadyLoaded) {
      setActivePlanId(SAMPLE_DEMO_ACTION_PLAN.id);
      navigate('plan');
      showToast('Opened illustrative sample plan.', 'info');
      return;
    }
    const sampleCopy: ActionPlan = {
      ...SAMPLE_DEMO_ACTION_PLAN,
      updatedAt: new Date().toISOString(),
    };
    setSavedPlans((prev) => {
      const next = [sampleCopy, ...prev];
      if (canPersist) {
        safeWriteJSON(STORAGE_KEYS.plans, next, true);
      }
      return next;
    });
    setActivePlanId(sampleCopy.id);
    recordActivity('Loaded Illustrative Sample Plan', 'plan', sampleCopy.title);
    navigate('plan');
    showToast('Loaded illustrative sample action plan.');
  };

  const handleExportAllJSON = () => {
    const bundle: LocalExportBundle = {
      exportedAt: new Date().toISOString(),
      application: 'HealthReach AI (Frontend-Only Prototype)',
      disclaimer:
        'Non-diagnostic personal preparation export. Does not constitute medical advice or clinical records.',
      profile,
      healthProfile,
      accessibility,
      privacy,
      currentIntake,
      currentSafety,
      appointmentPrep: prepData,
      actionPlans: savedPlans,
      activityLog,
    };
    downloadTextFile(
      `healthreach-local-export-${new Date().toISOString().slice(0, 10)}.json`,
      JSON.stringify(bundle, null, 2),
      'application/json;charset=utf-8'
    );
    showToast('Exported all local data as JSON.');
  };

  const handleExportPlansText = () => {
    if (savedPlans.length === 0) return;
    const text = savedPlans.map((p) => formatActionPlanAsText(p)).join('\n\n');
    downloadTextFile(`healthreach-action-plans-${new Date().toISOString().slice(0, 10)}.txt`, text);
    showToast('Exported saved action plans as text.');
  };

  const handleDeleteAllData = () => {
    clearAllHealthReachStorage();
    setProfile(DEFAULT_PROFILE);
    setHealthProfile(DEFAULT_HEALTH_PROFILE);
    setAccessibility(DEFAULT_ACCESSIBILITY);
    setPrivacy({ ...DEFAULT_PRIVACY, consentUpdatedAt: new Date().toISOString() });
    setCurrentIntake(null);
    setCurrentSafety(null);
    setPrepData({ ...DEFAULT_APPOINTMENT_PREP, documents: DEFAULT_PREP_DOCUMENTS });
    setSavedPlans([]);
    setActivityLog([]);
    setSelectedFacility(null);
    setActivePlanId(null);
    showToast('All local HealthReach AI data deleted from this browser.', 'info');
  };

  const renderWorkspacePage = () => {
    const healthProfileCount =
      healthProfile.allergies.length +
      healthProfile.medications.length +
      healthProfile.procedures.length;

    switch (currentPage) {
      case 'dashboard':
        return (
          <DashboardPage
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            currentIntake={currentIntake}
            currentSafety={currentSafety}
            savedPlans={savedPlans}
            activityLog={activityLog}
            healthProfileCount={healthProfileCount}
            onNavigate={navigate}
            onSelectPlan={(planId) => {
              setActivePlanId(planId);
              navigate('plan');
            }}
            onLoadSamplePlan={handleLoadSamplePlan}
          />
        );
      case 'intake':
        return (
          <IntakePage
            initialIntake={currentIntake}
            defaultLanguage={accessibility.language}
            allowLocalStorage={privacy.allowLocalStorage}
            onSubmitIntake={handleSubmitIntake}
            onNavigatePrivacy={() => navigate('privacy')}
          />
        );
      case 'safety':
        return (
          <SafetyCheckPage
            intake={currentIntake}
            safetyResult={currentSafety}
            onCompleteSafetyCheck={handleCompleteSafetyCheck}
            onNavigate={navigate}
          />
        );
      case 'guidance':
        return (
          <GuidancePage
            intake={currentIntake}
            safetyResult={currentSafety}
            onNavigate={navigate}
            onAddSuggestedQuestions={handleAddSuggestedQuestions}
          />
        );
      case 'navigation':
        return (
          <CareNavigationPage
            selectedFacility={selectedFacility}
            onSelectFacility={handleSelectFacility}
            onNavigate={navigate}
          />
        );
      case 'prep':
        return (
          <AppointmentPrepPage
            prepData={prepData}
            intake={currentIntake}
            healthProfile={healthProfile}
            onUpdatePrep={handleUpdatePrep}
            onSyncHealthProfile={() => syncHealthProfileIntoPrep(healthProfile, true)}
            onGenerateActionPlan={handleGenerateActionPlan}
            onNavigate={navigate}
          />
        );
      case 'plan':
        return (
          <ActionPlanPage
            plans={savedPlans}
            activePlanId={activePlanId}
            onSelectPlanId={setActivePlanId}
            onSavePlan={handleSavePlan}
            onDeletePlan={handleDeletePlan}
            onGenerateFromWorkflow={handleGenerateActionPlan}
            onLoadSamplePlan={handleLoadSamplePlan}
            onPlanDownloaded={(title) => {
              recordActivity('Downloaded Action Plan PDF', 'plan', title);
              showToast('Downloaded printer-friendly PDF action plan.');
            }}
            onNavigate={navigate}
          />
        );
      case 'profile':
        return (
          <HealthProfilePage
            healthProfile={healthProfile}
            allowLocalStorage={privacy.allowLocalStorage}
            onUpdateHealthProfile={handleUpdateHealthProfile}
            onSyncToPrep={() => syncHealthProfileIntoPrep(healthProfile, true)}
            onNavigate={navigate}
          />
        );
      case 'accessibility':
        return <AccessibilityPage settings={accessibility} onUpdateSettings={handleUpdateAccessibility} />;
      case 'insights':
        return (
          <InsightsPage
            savedPlans={savedPlans}
            prepData={prepData}
            safetyResult={currentSafety}
            activityLog={activityLog}
            onNavigate={navigate}
          />
        );
      case 'privacy':
        return (
          <PrivacyCenterPage
            privacy={privacy}
            onUpdatePrivacy={handleUpdatePrivacy}
            onExportAllJSON={handleExportAllJSON}
            onExportPlansText={handleExportPlansText}
            onDeleteAllData={handleDeleteAllData}
            plansCount={savedPlans.length}
          />
        );
      case 'about':
        return <AboutLimitationsPage onNavigate={navigate} />;
      default:
        return null;
    }
  };

  return (
    <MotionConfig reducedMotion={accessibility.reducedMotion === 'reduce' ? 'always' : 'user'}>
      {currentPage === 'welcome' ? (
        <WelcomePage
          onNavigate={navigate}
          hasSavedActivity={savedPlans.length > 0 || Boolean(currentIntake)}
        />
      ) : (
        <LayoutShell
          currentPage={currentPage}
          onNavigate={navigate}
          ephemeralMode={isEphemeral}
          allowLocalStorage={privacy.allowLocalStorage}
        >
          {renderWorkspacePage()}
        </LayoutShell>
      )}
      <ToastBanner toast={toast} onDismiss={() => setToast(null)} />
    </MotionConfig>
  );
}
