# HealthReach AI

**Accessible, safety-first healthcare navigation and visit-preparation workspace.**

HealthReach AI is a frontend-only web application that helps people organize a health concern before and around a clinician visit — without pretending to be a doctor. It combines a deterministic emergency red-flag safety check, category-based guidance, sample care-navigation listings, an appointment preparation checklist, a persistent health profile, and printable/PDF action plans. All data stays in the user's browser.

> **Important:** HealthReach AI is a non-diagnostic personal preparation tool. It does not diagnose conditions, calculate clinical risk scores, provide medical advice, or replace professional care. In an emergency, contact local emergency services or go to the nearest emergency department.

## Features

- **Concern Intake** — guided intake capturing concern category, severity, duration, and description, with an ephemeral (no-persistence) mode.
- **Deterministic Safety Check** — a transparent rule engine evaluates selected emergency red flags and urgent-review indicators. It never uses a black-box model: every escalation is explained by the exact rules that triggered it.
- **Safety Tiers** — results map to three urgency tiers:
  - `emergency` → contact emergency services / nearest ER immediately
  - `urgent_same_day` → prompt same-day clinician or urgent-care evaluation
  - `routine_or_self_care` → routine scheduling with symptom monitoring
- **Guidance Pages** — category-specific educational content (never diagnosis) plus suggested questions to ask a clinician.
- **Care Navigation** — illustrative sample facility listings (clearly labeled as samples, not real providers) to practice comparing options like clinic type, hours, and access notes.
- **Health Profile** — allergies, medications, and procedures stored locally; automatically merged into appointment-prep documents and action plans.
- **Appointment Preparation** — checklist workspace for documents to bring, questions for the clinician, and symptom notes.
- **Action Plans** — saved visit plans with urgency guidance, questions, checklists, and a health-profile snapshot. Exportable as a printer-friendly PDF or plain text.
- **Privacy & Accessibility Center** — granular controls for local storage, activity logging, data export (JSON bundle), full data deletion, font scaling, reduced motion, and enhanced contrast.
- **Insights Dashboard** — local summary of workflow progress and activity log.

## Tech Stack

| Layer | Technology |
| --- | --- |
| UI framework | React 19 |
| Build tool | Vite 8 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 (`@tailwindcss/vite`) |
| Animations | Motion (`motion/react`) |
| Icons | Lucide React |
| PDF export | jsPDF + html2canvas |
| Routing | Client-side state machine (no router dependency) |
| Persistence | Browser `localStorage` via typed storage utilities |

## Project Architecture

```
healthreach-ai/
├── index.html                  # Vite entry HTML
├── vite.config.ts              # React + Tailwind plugins, asset copy plugin
├── src/
│   ├── main.tsx                # React root mount
│   ├── App.tsx                 # Central state machine + all page routing + handlers
│   ├── index.css               # Tailwind + custom accessibility/reduced-motion styles
│   ├── types/health.ts         # Shared TypeScript domain types
│   ├── data/healthContent.ts   # Static content: categories, red flags, guidance,
│   │                           #   illustrative facilities, sample plan
│   ├── utils/
│   │   ├── safetyEngine.ts     # Deterministic red-flag → urgency evaluation
│   │   ├── storage.ts          # Typed localStorage wrappers, merge helpers,
│   │   │                       #   text/PDF export helpers, storage keys
│   │   └── pdfExport.ts        # PDF generation utilities
│   ├── components/             # Shared UI: LayoutShell, EmergencyAlertPanel,
│   │                           #   PrintablePlanView, ToastBanner, ConfirmModal,
│   │                           #   SafetyDisclaimerBanner
│   └── pages/                  # One component per workspace screen:
│       ├── WelcomePage         # Landing / onboarding
│       ├── DashboardPage       # Progress overview + activity log
│       ├── IntakePage          # Concern intake form
│       ├── SafetyCheckPage     # Red-flag checklist → urgency tier
│       ├── GuidancePage        # Category guidance + clinician questions
│       ├── CareNavigationPage  # Sample facility comparison
│       ├── HealthProfilePage   # Allergies / medications / procedures
│       ├── AppointmentPrepPage # Visit-prep checklist workspace
│       ├── ActionPlanPage      # Saved plans, editing, PDF/text export
│       ├── InsightsPage        # Local insights summary
│       ├── PrivacyCenterPage   # Storage, export, deletion controls
│       ├── AccessibilityPage   # Font scale, contrast, reduced motion, language
│       └── AboutLimitationsPage# Scope, disclaimers, and limitations
└── dist/                       # Production build output
```

### Data flow

`App.tsx` is the single source of truth. It owns all state (profile, health profile, intake, safety result, prep data, saved plans, activity log) and passes it down to pages as props with handler callbacks. State is mirrored to `localStorage` only when the user has enabled local saving **and** the session is not in ephemeral mode.

Key flows:

1. **Intake → Safety → Guidance**: `IntakePage` submits a `ConcernIntake`; `SafetyCheckPage` runs `evaluateDeterministicSafety()` in `utils/safetyEngine.ts`, producing an explainable `SafetyCheckResult` with `urgencyTier`, `ruleSummary`, and `triggeredRuleReasons`.
2. **Profile → Prep → Plan**: `HealthProfilePage` updates allergies/medications/procedures; `mergeHealthProfileIntoPrepDocuments()` syncs them into prep documents; `handleGenerateActionPlan()` assembles an `ActionPlan` embedding a health-profile snapshot.
3. **Privacy gate**: every write goes through `safeWriteJSON()` with the `canPersist` flag (`privacy.allowLocalStorage && !isEphemeral`). `handleDeleteAllData()` wipes every storage key.

### Safety engine

`src/utils/safetyEngine.ts` is deliberately deterministic and auditable:

- Any selected **emergency red flag** (`EMERGENCY_RED_FLAGS` in `src/data/healthContent.ts`) → `emergency` tier.
- Otherwise, selected **urgent-review flags** or self-reported `severe` severity → `urgent_same_day`.
- Otherwise → `routine_or_self_care`.

It performs no diagnosis, no clinical scoring, and no network calls — the rule summary shown to the user names exactly which flags triggered the result.

### Content data

`src/data/healthContent.ts` holds all static, editable content: concern categories with suggested clinician questions, emergency red flags, urgent-review indicators, per-category guidance text, illustrative facilities, default prep documents, and a demo action plan. It is plain TypeScript — no CMS or backend required.

## Getting Started

**Prerequisites:** Node.js 20+ (developed on Node 24; npm is used — the repo ships a `bun.lock` but npm works fine).

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Create .env.local — only needed if you wire up Gemini later
cp .env.example .env.local
# Set GEMINI_API_KEY="..." — not required for the current frontend-only build

# 3. Run the dev server (http://localhost:3000)
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server on port 3000 |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | TypeScript check (`tsc --noEmit`) |
| `npm run clean` | Remove `dist/` and `server.js` |

## Deployment

The app is deployed on Vercel as a static SPA (`vercel.json` handles client-side rewrites):

- **Production:** https://healthreach-ai.vercel.app

To redeploy:

```bash
vercel deploy --prod --yes
```

## Environment Variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `GEMINI_API_KEY` | No* | Reserved for future Gemini-powered features (`@google/genai` is installed but unused). The app currently makes no API calls. |
| `APP_URL` | No | Reserved for deployment/runtime URL injection. |

\* The current build is fully functional without any API keys — everything runs locally in the browser.

## Privacy & Data Handling

- All user data (profile, health profile, intake, plans, activity log) is stored **only** in the browser's `localStorage` under namespaced `healthreach_*` keys.
- Ephemeral intake mode bypasses persistence entirely.
- The Privacy Center lets users export a complete JSON bundle of their data, pause local saving, or permanently delete everything.
- The app makes **no network requests** for user data — there is no backend and no telemetry.

## Limitations

See `AboutLimitationsPage` in the app. In short: illustrative facilities are samples, guidance is general education (not medical advice), the safety check covers only the listed red flags and is not exhaustive, and PDF export quality depends on the browser's print pipeline.

## License

Private / unlicensed — all rights reserved.
