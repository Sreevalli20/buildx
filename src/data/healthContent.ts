import {
  ActionPlan,
  ConcernCategory,
  ConcernCategoryId,
  GuidanceEntry,
  IllustrativeFacility,
  LanguageOption,
  PrepItem,
  RedFlagQuestion,
} from '../types/health';

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    code: 'en',
    label: 'English',
    nativeLabel: 'English',
    status: 'complete',
    note: 'Complete interface, safety rules, and guidance content available.',
  },
  {
    code: 'es',
    label: 'Spanish',
    nativeLabel: 'Español',
    status: 'coming_soon',
    note: 'Full clinical-review translation coming soon. Interface currently displays in English.',
  },
  {
    code: 'fr',
    label: 'French',
    nativeLabel: 'Français',
    status: 'coming_soon',
    note: 'Full clinical-review translation coming soon. Interface currently displays in English.',
  },
  {
    code: 'ar',
    label: 'Arabic',
    nativeLabel: 'العربية',
    status: 'coming_soon',
    note: 'RTL layout & reviewed translation coming soon. Interface currently displays in English.',
  },
  {
    code: 'hi',
    label: 'Hindi',
    nativeLabel: 'हिन्दी',
    status: 'coming_soon',
    note: 'Reviewed translation coming soon. Interface currently displays in English.',
  },
];

export const CONCERN_CATEGORIES: ConcernCategory[] = [
  {
    id: 'respiratory',
    label: 'Breathing, Cough & Throat',
    shortDescription: 'Cough, nasal congestion, sore throat, wheezing, or shortness of breath.',
    commonContext: 'Includes viral upper respiratory symptoms, seasonal irritation, or breathing discomfort.',
    suggestedQuestions: [
      'Could my breathing or cough symptoms benefit from an in-person lung or oxygen check?',
      'Which warning signs mean I should return or seek urgent care sooner?',
      'Are there non-prescription comfort measures appropriate alongside my current health history?',
    ],
  },
  {
    id: 'chest_circulation',
    label: 'Chest Discomfort & Dizziness',
    shortDescription: 'Chest tightness, palpitations, lightheadedness, or sudden fatigue.',
    commonContext: 'Requires careful attention to emergency red flags before routine scheduling.',
    suggestedQuestions: [
      'What initial evaluation or baseline tests are appropriate for these chest or dizziness episodes?',
      'What activity limits should I follow until I am evaluated in person?',
      'What exact symptoms warrant calling emergency services immediately?',
    ],
  },
  {
    id: 'fever_general',
    label: 'Fever, Fatigue & Body Aches',
    shortDescription: 'Elevated temperature, chills, generalized weakness, or headaches.',
    commonContext: 'Common across infections, dehydration, or recovery periods.',
    suggestedQuestions: [
      'How many days of fever or fatigue should prompt a follow-up visit?',
      'What hydration or monitoring targets should I track at home?',
      'Do my existing conditions or medications change how I should monitor a fever?',
    ],
  },
  {
    id: 'digestive',
    label: 'Stomach & Digestive Concerns',
    shortDescription: 'Nausea, abdominal discomfort, appetite changes, or digestive upset.',
    commonContext: 'Ranges from brief stomach upset to persistent abdominal pain requiring assessment.',
    suggestedQuestions: [
      'What signs of dehydration or worsening abdominal pain require same-day evaluation?',
      'Should I adjust meals or fluids while waiting for my appointment?',
      'Are any of my current medications contributing to stomach irritation?',
    ],
  },
  {
    id: 'skin_rash',
    label: 'Skin, Rash & Minor Wounds',
    shortDescription: 'New rash, itching, redness, swelling, or minor cuts and irritation.',
    commonContext: 'Visual inspection by a clinician or pharmacist is often helpful for skin changes.',
    suggestedQuestions: [
      'What changes in size, warmth, or spreading should prompt urgent re-evaluation?',
      'Should I avoid applying over-the-counter creams before a clinician inspects the area?',
      'Could this reaction be linked to a new product, food, or medication?',
    ],
  },
  {
    id: 'musculoskeletal',
    label: 'Joint, Back & Muscle Pain',
    shortDescription: 'Sprains, back stiffness, joint swelling, or movement discomfort.',
    commonContext: 'Includes strain after activity, posture pain, or sudden injury.',
    suggestedQuestions: [
      'Is gentle movement or temporary rest safer for this specific pain?',
      'Are there nerve or numbness signs I should watch out for?',
      'Would physical therapy or targeted imaging ever be appropriate if this persists?',
    ],
  },
  {
    id: 'mental_wellbeing',
    label: 'Stress, Sleep & Mental Wellbeing',
    shortDescription: 'Overwhelming stress, persistent low mood, anxiety, or disrupted sleep.',
    commonContext: 'Supportive care ranges from primary care counseling to crisis support lines.',
    suggestedQuestions: [
      'What counseling, community support, or primary-care options are accessible to me?',
      'How can I prepare a brief sleep and stress log before a follow-up visit?',
      'Who can I contact if distress feels acute between scheduled appointments?',
    ],
  },
  {
    id: 'preventive_medication',
    label: 'Preventive Care & Medication Questions',
    shortDescription: 'Routine checkups, vaccination questions, prescription refills, or lab prep.',
    commonContext: 'Planning preventive visits and clarifying medication instructions.',
    suggestedQuestions: [
      'Are any preventive screenings or routine vaccinations due for my age group?',
      'Can we review my full medication and supplement list for possible interactions?',
      'How will I receive lab results and what is the expected follow-up timeline?',
    ],
  },
  {
    id: 'other',
    label: 'Other or Unsure Where to Start',
    shortDescription: 'General health concern that spans multiple areas or feels unclear.',
    commonContext: 'Start with a safety check and build an organized summary for a clinician.',
    suggestedQuestions: [
      'Based on my timeline and symptoms, which type of clinic or specialist is the best starting point?',
      'What information would help narrow down what is happening during a visit?',
      'What warning signs should prompt me to seek care earlier than scheduled?',
    ],
  },
];

export const EMERGENCY_RED_FLAGS: RedFlagQuestion[] = [
  {
    id: 'rf_breathing',
    label: 'Severe difficulty breathing or shortness of breath',
    detail: 'Gasping for air, struggling to speak in full sentences, bluish lips or face, or severe wheezing.',
    ruleGroup: 'emergency',
  },
  {
    id: 'rf_chest',
    label: 'Severe chest pain, pressure, or tightness',
    detail: 'Crushing or squeezing chest discomfort, or pain spreading to the arm, shoulder, neck, jaw, or back.',
    ruleGroup: 'emergency',
  },
  {
    id: 'rf_stroke',
    label: 'Stroke warning signs',
    detail: 'Sudden face drooping, arm or leg weakness/numbness on one side, slurred speech, or sudden confusion.',
    ruleGroup: 'emergency',
  },
  {
    id: 'rf_unconscious',
    label: 'Unconsciousness, fainting, or unresponsiveness',
    detail: 'Person cannot be woken up, collapsed, is having a seizure, or is severely disoriented.',
    ruleGroup: 'emergency',
  },
  {
    id: 'rf_bleeding',
    label: 'Severe or uncontrollable bleeding',
    detail: 'Heavy bleeding that does not slow down after firm direct pressure, or coughing/vomiting blood.',
    ruleGroup: 'emergency',
  },
  {
    id: 'rf_anaphylaxis_crisis',
    label: 'Severe allergic reaction or immediate safety crisis',
    detail: 'Swelling of lips, tongue, or throat, or immediate thoughts of harming yourself or someone else.',
    ruleGroup: 'emergency',
  },
];

export const URGENT_REVIEW_FLAGS: RedFlagQuestion[] = [
  {
    id: 'uf_high_fever',
    label: 'High persistent fever or shaking chills',
    detail: 'Fever that stays elevated over multiple days, returns after subsiding, or accompanies stiff neck/confusion.',
    ruleGroup: 'urgent',
  },
  {
    id: 'uf_fluids',
    label: 'Unable to keep fluids down or signs of dehydration',
    detail: 'Repeated vomiting, very little urination, or dizziness when standing up.',
    ruleGroup: 'urgent',
  },
  {
    id: 'uf_worsening',
    label: 'Rapidly worsening pain or spreading redness/swelling',
    detail: 'Discomfort escalating quickly over hours or a wound/rash spreading noticeably.',
    ruleGroup: 'urgent',
  },
  {
    id: 'uf_vulnerable',
    label: 'Higher-risk health context',
    detail: 'Symptoms in an infant, frail older adult, during pregnancy, or with significant immune/chronic conditions.',
    ruleGroup: 'urgent',
  },
];

export const GUIDANCE_BY_CATEGORY: Record<ConcernCategoryId, GuidanceEntry> = {
  respiratory: {
    categoryId: 'respiratory',
    title: 'General Information: Breathing, Cough & Throat Concerns',
    sourceLabel: 'General Patient Education Ruleset · Non-Diagnostic',
    reviewedNote: 'Prepared for navigation & visit readiness; does not diagnose respiratory illness.',
    overview:
      'Many brief coughs and sore throats stem from common viral irritation, dry air, or allergies, while persistent or worsening breathing discomfort warrants timely evaluation by a licensed clinician to listen to your lungs and check oxygen levels.',
    generalComfortNotes: [
      'Stay comfortably hydrated with water or warm caffeine-free fluids if swallowing is easy.',
      'Rest and avoid smoke, dust, or strong aerosol irritants while monitoring how symptoms change.',
      'Keep a brief timeline of when the cough started, whether a fever is present, and what worsens or eases breathing.',
    ],
    whenToSeekClinician: [
      'A cough lasting longer than 7 to 10 days or worsening after starting to improve.',
      'Ongoing fever, ear pain, sinus pressure, or noticeable wheezing.',
      'If you manage asthma, COPD, heart disease, or pregnancy alongside new respiratory symptoms.',
    ],
    whenToSeekEmergency: [
      'Struggling to catch your breath at rest or unable to speak full sentences.',
      'Chest pain with breathing, bluish/grayish lips, or sudden confusion.',
    ],
    limitationsAndUncertainty:
      'This summary cannot distinguish between viral colds, influenza, COVID-19, asthma flare-ups, pneumonia, or other conditions. Only an in-person or clinician-directed assessment can evaluate lung sounds or perform testing.',
  },
  chest_circulation: {
    categoryId: 'chest_circulation',
    title: 'General Information: Chest Discomfort & Dizziness',
    sourceLabel: 'General Patient Education Ruleset · Safety-First',
    reviewedNote: 'High-caution category; chest symptoms should never be self-diagnosed.',
    overview:
      'Chest sensations and lightheadedness can arise from benign muscle strain or dehydration, or from serious heart and circulation issues. Because these causes overlap, clinicians prioritize ruling out urgent heart or lung conditions early.',
    generalComfortNotes: [
      'Pause strenuous physical exertion and sit or lie down safely if you feel dizzy or lightheaded.',
      'Note exact triggers (exertion, deep breaths, eating, stress, or standing up quickly) for your clinician.',
      'Avoid driving yourself to care if you feel faint or unsteady.',
    ],
    whenToSeekClinician: [
      'Any new, unexplained chest discomfort or recurrent palpitations, even if mild.',
      'Repeated dizziness, near-fainting episodes, or sudden drop in exercise tolerance.',
    ],
    whenToSeekEmergency: [
      'Chest pressure, squeezing, fullness, or pain radiating to the arm, neck, jaw, or back.',
      'Chest discomfort paired with shortness of breath, cold sweats, nausea, or fainting.',
    ],
    limitationsAndUncertainty:
      'No questionnaire or online guide can rule out a heart attack, arrhythmia, or blood clot. Always err on the side of emergency services for acute or concerning chest symptoms.',
  },
  fever_general: {
    categoryId: 'fever_general',
    title: 'General Information: Fever, Fatigue & Body Aches',
    sourceLabel: 'General Patient Education Ruleset · Non-Diagnostic',
    reviewedNote: 'Informational overview only; does not recommend specific medications.',
    overview:
      'A fever is often a sign that the body is responding to an infection or inflammation. Tracking temperature readings, fluid intake, and other accompanying symptoms helps clinicians determine whether routine monitoring or same-day testing is needed.',
    generalComfortNotes: [
      'Monitor temperature at consistent intervals and record the time and reading rather than guessing.',
      'Prioritize steady fluid intake (water, broth, or oral rehydration solutions) and light clothing.',
      'Before taking any over-the-counter fever reducer, verify suitability with a pharmacist or clinician if you have liver, kidney, or stomach conditions or take other medicines.',
    ],
    whenToSeekClinician: [
      'Fever persisting beyond 48–72 hours or returning after a fever-free period.',
      'Fever paired with painful urination, severe sore throat, localized pain, or persistent headache.',
    ],
    whenToSeekEmergency: [
      'Fever with stiff neck, confusion, severe drowsiness, non-blanching rash, or difficulty breathing.',
      'Inability to keep liquids down or signs of severe dehydration.',
    ],
    limitationsAndUncertainty:
      'Fever height alone does not confirm whether an illness is mild or serious. Infants, pregnant people, older adults, and immunocompromised individuals require lower thresholds for prompt clinical contact.',
  },
  digestive: {
    categoryId: 'digestive',
    title: 'General Information: Stomach & Digestive Concerns',
    sourceLabel: 'General Patient Education Ruleset · Non-Diagnostic',
    reviewedNote: 'Supports visit preparation; does not evaluate abdominal emergencies.',
    overview:
      'Brief nausea or mild digestive upset frequently settles with hydration and bland meals, while localized, severe, or persistent abdominal pain requires hands-on medical evaluation.',
    generalComfortNotes: [
      'Take small, frequent sips of water or clear oral rehydration fluids rather than large amounts at once.',
      'Note the exact location of pain, relation to meals, bowel changes, and any new foods or medicines.',
      'Rest and avoid alcohol, heavy greasy meals, or irritating anti-inflammatory pills unless advised by a clinician.',
    ],
    whenToSeekClinician: [
      'Stomach pain lasting more than a few days or disrupting sleep and daily eating.',
      'Ongoing vomiting/diarrhea lasting more than 24–48 hours, or unexplained weight loss.',
    ],
    whenToSeekEmergency: [
      'Severe, sudden, or worsening lower-right or generalized abdominal rigidity/pain.',
      'Vomiting blood, black/tarry stools, high fever, or fainting from dehydration.',
    ],
    limitationsAndUncertainty:
      'Abdominal symptoms have wide-ranging causes—from mild viral gastroenteritis to appendicitis or gallbladder issues—that require physical exam or lab/imaging evaluation.',
  },
  skin_rash: {
    categoryId: 'skin_rash',
    title: 'General Information: Skin, Rash & Minor Wounds',
    sourceLabel: 'General Patient Education Ruleset · Non-Diagnostic',
    reviewedNote: 'General orientation; visual clinician exam is key for skin findings.',
    overview:
      'Skin reactions and minor cuts can change quickly. Documenting when a rash appeared, whether it itches or hurts, and any new soaps, detergents, plants, or medications gives a clinician valuable context.',
    generalComfortNotes: [
      'Keep minor scrapes clean with gentle soap and water and cover with a clean dressing.',
      'Avoid scratching broken skin and consider taking clear, well-lit photos over time to show progression at your visit.',
      'Ask a pharmacist or clinician before applying medicated creams so an underlying condition is not masked.',
    ],
    whenToSeekClinician: [
      'A rash that spreads rapidly, blisters, is painful, or lasts more than several days.',
      'Signs of local infection around a wound: increasing warmth, pus, swelling, or red streaks.',
    ],
    whenToSeekEmergency: [
      'Any rash accompanied by swelling of the lips, tongue, or throat, wheezing, or dizziness.',
      'Widespread blistering, peeling skin, or rash with high fever and severe malaise.',
    ],
    limitationsAndUncertainty:
      'Many unrelated skin conditions appear visually similar. This text cannot inspect skin lesions or rule out allergic reactions or skin infections.',
  },
  musculoskeletal: {
    categoryId: 'musculoskeletal',
    title: 'General Information: Joint, Back & Muscle Pain',
    sourceLabel: 'General Patient Education Ruleset · Non-Diagnostic',
    reviewedNote: 'For care navigation and appointment preparation only.',
    overview:
      'Everyday muscle strains and joint soreness often improve with cautious self-care, whereas sudden trauma, inability to bear weight, or nerve symptoms (numbness/tingling) call for prompt medical review.',
    generalComfortNotes: [
      'Track what triggered the pain (a fall, lifting, gradual onset) and which movements worsen or relieve it.',
      'Avoid forcing painful range of motion after an acute injury until a clinician evaluates stability.',
      'Prepare a list of prior injuries and what pain-relief steps you have already tried.',
    ],
    whenToSeekClinician: [
      'Pain or swelling that does not improve after several days, or prevents normal walking/daily tasks.',
      'A visibly swollen, warm, or stiff joint, especially if accompanied by fever.',
    ],
    whenToSeekEmergency: [
      'Inability to bear weight, visible bone/joint deformity after an injury, or severe trauma.',
      'Back pain paired with new leg weakness, numbness in the groin/saddle area, or loss of bladder/bowel control.',
    ],
    limitationsAndUncertainty:
      'Determining whether a bone is fractured or a nerve is compressed requires physical examination and sometimes X-ray or MRI imaging.',
  },
  mental_wellbeing: {
    categoryId: 'mental_wellbeing',
    title: 'General Information: Stress, Sleep & Mental Wellbeing',
    sourceLabel: 'General Patient Education Ruleset · Supportive Navigation',
    reviewedNote: 'Connects you to visit prep & crisis resources; not therapy or crisis counseling.',
    overview:
      'Ongoing stress, persistent sadness, anxiety, or disrupted sleep affect both emotional and physical health. Primary care clinicians, community counselors, and confidential support lines can help you build a safe, realistic care plan.',
    generalComfortNotes: [
      'Jot down how sleep, energy, appetite, and daily concentration have felt over the past two weeks.',
      'Identify one trusted friend, family member, or community contact you feel comfortable checking in with.',
      'Bring questions about counseling referrals, sliding-scale clinics, or primary care follow-up to your visit.',
    ],
    whenToSeekClinician: [
      'Persistent anxiety, low mood, or insomnia lasting two weeks or more and interfering with work, school, or relationships.',
      'Physical symptoms like racing heart, headaches, or appetite shifts tied to stress.',
    ],
    whenToSeekEmergency: [
      'Thoughts of suicide, self-harm, or feeling unable to stay safe right now: call or text 988 (US/Canada) or local emergency services immediately.',
    ],
    limitationsAndUncertainty:
      'This tool stores notes only on your own device if you choose, and cannot provide counseling, crisis intervention, or psychiatric evaluation.',
  },
  preventive_medication: {
    categoryId: 'preventive_medication',
    title: 'General Information: Preventive Care & Medication Questions',
    sourceLabel: 'General Patient Education Ruleset · Care Coordination',
    reviewedNote: 'Designed for organizing medication lists and routine checkup goals.',
    overview:
      'Routine checkups, vaccinations, and medication reviews are most productive when you arrive with an up-to-date list of all prescriptions, over-the-counter pills, vitamins, and allergies.',
    generalComfortNotes: [
      'Do not stop or change prescribed doses on your own before speaking with your prescriber or pharmacist, unless told to stop due to a severe allergic reaction.',
      'Write down exact medication names, doses, and any side effects or refill timing concerns.',
      'Ask your clinic ahead of time whether fasting or lab work is needed before your appointment.',
    ],
    whenToSeekClinician: [
      'Running low on a daily maintenance medication, experiencing bothersome side effects, or overdue for annual checks.',
    ],
    whenToSeekEmergency: [
      'Signs of a severe medication reaction (throat/lip swelling, trouble breathing, severe rash) or accidental overdose.',
    ],
    limitationsAndUncertainty:
      'This application does not check drug interactions or verify prescriptions. Always review medication changes with a licensed pharmacist or clinician.',
  },
  other: {
    categoryId: 'other',
    title: 'General Information: Clarifying Next Steps',
    sourceLabel: 'General Patient Education Ruleset · Non-Diagnostic',
    reviewedNote: 'Use this guidance to organize your notes before speaking with a professional.',
    overview:
      'When a health concern feels hard to categorize, organizing what you feel, when it began, what makes it better or worse, and what you want answered helps any primary care or urgent care clinician guide you effectively.',
    generalComfortNotes: [
      'Summarize your top 1–2 concerns in plain sentences before adding secondary details.',
      'Note recent travel, new medications, stressful events, or similar illnesses in household contacts.',
      'Monitor closely for any emergency warning signs and seek immediate care if symptoms escalate.',
    ],
    whenToSeekClinician: [
      'Any persistent, unexplained, or worsening symptom interfering with daily routines.',
    ],
    whenToSeekEmergency: [
      'Sudden severe pain, breathing difficulty, chest pressure, confusion, fainting, or severe bleeding.',
    ],
    limitationsAndUncertainty:
      'General guidance cannot cover every symptom pattern. A licensed clinician is the right person to evaluate unclear or overlapping concerns.',
  },
};

export const ILLUSTRATIVE_FACILITIES: IllustrativeFacility[] = [
  {
    id: 'fac_riverbend_chc',
    name: 'Riverbend Community Health Center (Illustrative Sample)',
    category: 'community_clinic',
    categoryLabel: 'Community Health Clinic',
    district: 'Northside · Sample District',
    postalCode: '10001',
    illustrativeAddress: '412 Sample Oak Avenue, Suite 200 (Fictional Demo Address)',
    illustrativePhone: '(555) 010-2410 (Sample Only)',
    illustrativeHours: 'Mon–Fri 8:00 AM – 6:00 PM · Sat 9:00 AM – 1:00 PM (Illustrative)',
    services: ['Primary Care Visits', 'Preventive Screenings', 'Chronic Care Follow-up', 'Pediatric Checkups'],
    accessibilityFeatures: ['Step-free entrance & elevator', 'Wheelchair-accessible exam rooms', 'Interpreter request note'],
    languageNotes: 'Sample listing notes multilingual staff availability by request.',
    costNote: 'Illustrative sliding-scale fee structure based on household size.',
    intakeInstructions: 'Sample workflow: bring photo ID, medication list, and any recent lab summaries.',
  },
  {
    id: 'fac_harbor_urgent',
    name: 'Harborview Walk-In Urgent Care (Illustrative Sample)',
    category: 'urgent_care',
    categoryLabel: 'Urgent Care Center',
    district: 'Midtown · Sample District',
    postalCode: '10004',
    illustrativeAddress: '88 Sample Harbor Blvd (Fictional Demo Address)',
    illustrativePhone: '(555) 010-3890 (Sample Only)',
    illustrativeHours: 'Daily 8:00 AM – 9:00 PM (Illustrative)',
    services: ['Same-Day Illness Evaluation', 'Minor Sprains & Cuts', 'Basic Rapid Testing', 'On-Site X-Ray (Sample)'],
    accessibilityFeatures: ['Ground-level entry', 'Accessible restrooms', 'Large-print intake forms'],
    languageNotes: 'Sample listing notes phone interpretation support.',
    costNote: 'Illustrative flat walk-in visit fee or standard insurance copay.',
    intakeInstructions: 'Not for life-threatening emergencies; call emergency services for chest pain or severe breathing trouble.',
  },
  {
    id: 'fac_meridian_telehealth',
    name: 'Meridian Virtual Care Access Desk (Illustrative Sample)',
    category: 'telehealth_hub',
    categoryLabel: 'Telehealth Hub',
    district: 'Downtown · Sample District',
    postalCode: '10002',
    illustrativeAddress: 'Online Video/Audio Portal & Local Kiosk Desk (Fictional Demo)',
    illustrativePhone: '(555) 010-4420 (Sample Only)',
    illustrativeHours: 'Mon–Sun 7:00 AM – 10:00 PM (Illustrative)',
    services: ['Virtual Nurse Triage', 'Follow-Up Consultations', 'Prescription Review', 'Care Navigation'],
    accessibilityFeatures: ['Live captions supported (illustrative)', 'Screen-reader compatible booking', 'Audio-only option'],
    languageNotes: 'Sample listing supports captioning and scheduled language interpreters.',
    costNote: 'Illustrative low-cost virtual visit tier for uninsured visitors.',
    intakeInstructions: 'Best suited for non-emergency questions when an in-person physical exam is not immediately required.',
  },
  {
    id: 'fac_elm_pharmacy',
    name: 'Elm Street Neighborhood Pharmacy Clinic (Illustrative Sample)',
    category: 'pharmacy_walkin',
    categoryLabel: 'Pharmacy Walk-In',
    district: 'Eastgate · Sample District',
    postalCode: '10007',
    illustrativeAddress: '215 Sample Elm Street (Fictional Demo Address)',
    illustrativePhone: '(555) 010-5190 (Sample Only)',
    illustrativeHours: 'Mon–Sat 9:00 AM – 7:00 PM (Illustrative)',
    services: ['Medication Interaction Questions', 'Routine Vaccinations', 'Blood Pressure Checks', 'OTC Guidance'],
    accessibilityFeatures: ['Street-level automatic doors', 'Private consultation booth'],
    languageNotes: 'Sample listing notes bilingual pharmacist hours on weekdays.',
    costNote: 'Pharmacist medication consultations typically free (illustrative).',
    intakeInstructions: 'Bring all pill bottles or a photo of labels when asking about side effects or interactions.',
  },
  {
    id: 'fac_crestline_behavioral',
    name: 'Crestline Wellbeing & Peer Support Center (Illustrative Sample)',
    category: 'behavioral_support',
    categoryLabel: 'Behavioral & Crisis Support',
    district: 'Midtown · Sample District',
    postalCode: '10004',
    illustrativeAddress: '640 Sample Crestline Way (Fictional Demo Address)',
    illustrativePhone: '(555) 010-6711 · Crisis Line: 988 (Real US/CA 988 note)',
    illustrativeHours: 'Mon–Fri 8:30 AM – 7:30 PM · 24/7 Crisis Line Reference',
    services: ['Counseling Intake', 'Stress & Sleep Support Groups', 'Care Case Management', 'Safety Planning'],
    accessibilityFeatures: ['Quiet waiting alcove', 'Step-free access', 'Support companion welcome'],
    languageNotes: 'Sample listing notes multilingual counseling referrals.',
    costNote: 'Illustrative grant-funded intake with zero-cost initial screening.',
    intakeInstructions: 'If experiencing immediate self-harm risk, contact 988 or local emergency services rather than waiting for clinic hours.',
  },
  {
    id: 'fac_metro_emergency',
    name: 'Metro General Emergency Department (Illustrative Sample)',
    category: 'emergency_dept',
    categoryLabel: 'Emergency Department',
    district: 'Central · Sample District',
    postalCode: '10001',
    illustrativeAddress: '100 Sample Medical Plaza (Fictional Demo Address)',
    illustrativePhone: 'Emergency: 911 / Local Equivalent · Info: (555) 010-9000 (Sample)',
    illustrativeHours: 'Open 24 Hours / 7 Days (Illustrative)',
    services: ['24/7 Emergency Stabilization', 'Trauma & Cardiac Response', 'Acute Stroke Care', 'Emergency Imaging'],
    accessibilityFeatures: ['Ambulance bay & 24/7 accessible entrance', '24/7 interpreter access (illustrative)'],
    languageNotes: 'Illustrative 24/7 medical interpretation services.',
    costNote: 'Emergency stabilization regardless of ability to pay (illustrative regional standard).',
    intakeInstructions: 'For life-threatening emergencies, call local emergency services immediately instead of driving yourself.',
  },
];

export const DEFAULT_PREP_DOCUMENTS: PrepItem[] = [
  { id: 'doc_id', text: 'Photo ID (if required by clinic)', checked: false },
  { id: 'doc_coverage', text: 'Health insurance card or sliding-scale income summary', checked: false },
  { id: 'doc_meds', text: 'Current list of prescriptions, OTC medicines, and supplements', checked: false },
  { id: 'doc_allergies', text: 'List of known medication, food, or latex allergies', checked: false },
  { id: 'doc_timeline', text: 'Brief symptom timeline and temperature/measurement notes', checked: false },
];

export const SAMPLE_DEMO_ACTION_PLAN: ActionPlan = {
  id: 'demo_sample_plan_1',
  title: 'Illustrative Sample Plan — Persistent Cough & Fatigue Follow-Up',
  createdAt: '2026-11-20T10:30:00.000Z',
  updatedAt: '2026-11-20T10:30:00.000Z',
  isSampleDemo: true,
  concernSummary:
    'Illustrative demo entry: 5-day dry cough and mild fatigue without fever or breathing difficulty.',
  category: 'respiratory',
  urgencyTier: 'routine_or_self_care',
  urgencyGuidance:
    'Illustrative outcome: No emergency red flags selected during sample check. Routine primary care or community clinic follow-up recommended if symptoms persist beyond 7–10 days or worsen.',
  selectedFacilityName: 'Riverbend Community Health Center (Illustrative Sample)',
  selectedFacilityCategory: 'Community Health Clinic',
  selectedFacilityNote: 'Fictional demo listing selected for demonstration only.',
  questionsForClinician: [
    'Could my cough benefit from an in-person lung exam?',
    'What warning signs mean I should seek same-day care?',
    'Are there non-prescription comfort options safe with my current medications?',
  ],
  checklist: [
    { id: 'c1', label: 'Write down exact day cough started and any temperature readings', completed: true },
    { id: 'c2', label: 'Gather list of current medications and allergies', completed: false },
    { id: 'c3', label: 'Contact primary care or community clinic to ask about routine slot', completed: false },
    { id: 'c4', label: 'Monitor for breathing difficulty or chest pain (emergency red flags)', completed: false },
  ],
  personalNotes:
    'This is an explicitly labeled illustrative sample plan so you can preview how saved action plans look and print.',
};

export const ILLUSTRATIVE_DEMO_INSIGHTS = {
  label: 'Illustrative Demo Benchmark Cohort (Fictional Example Data — Not Real Clinical Outcomes)',
  sampleWorkflowCount: 24,
  categoryBreakdown: [
    { category: 'Breathing & Cough', count: 7 },
    { category: 'Fever & General', count: 5 },
    { category: 'Preventive & Meds', count: 4 },
    { category: 'Stomach & Digestive', count: 3 },
    { category: 'Stress & Wellbeing', count: 3 },
    { category: 'Other Categories', count: 2 },
  ],
  urgencyDistribution: [
    { tier: 'Routine / Primary Care Path', count: 15 },
    { tier: 'Urgent Same-Day Review Path', count: 6 },
    { tier: 'Immediate Emergency Escalation', count: 3 },
  ],
  note: 'Numbers above represent fictional demo sessions created to illustrate how HealthReach AI summarizes navigation pathways without inventing medical success rates or clinical efficacy claims.',
};
