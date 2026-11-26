import { EMERGENCY_RED_FLAGS, URGENT_REVIEW_FLAGS } from '../data/healthContent';
import { SafetyCheckResult, SeverityLevel, UrgencyTier } from '../types/health';

/**
 * Deterministic, transparent safety evaluation engine.
 * Never diagnoses conditions, calculates clinical risk scores, or claims 100% coverage.
 */
export function evaluateDeterministicSafety(params: {
  checkedEmergencyIds: string[];
  checkedUrgentIds: string[];
  severity?: SeverityLevel;
}): SafetyCheckResult {
  const { checkedEmergencyIds, checkedUrgentIds, severity } = params;
  const triggeredRuleReasons: string[] = [];

  let urgencyTier: UrgencyTier = 'routine_or_self_care';
  let ruleSummary =
    'No emergency warning signs or urgent review indicators were selected. General health guidance and routine clinician scheduling apply, while continuing to monitor for new or worsening symptoms.';

  if (checkedEmergencyIds.length > 0) {
    urgencyTier = 'emergency';
    for (const id of checkedEmergencyIds) {
      const match = EMERGENCY_RED_FLAGS.find((f) => f.id === id);
      if (match) {
        triggeredRuleReasons.push(`Emergency Red Flag: ${match.label}`);
      }
    }
    ruleSummary =
      'One or more emergency warning signs were selected. Deterministic safety rule triggers immediate emergency escalation: contact local emergency services or go to the nearest emergency department without delay.';
  } else if (checkedUrgentIds.length > 0 || severity === 'severe') {
    urgencyTier = 'urgent_same_day';
    for (const id of checkedUrgentIds) {
      const match = URGENT_REVIEW_FLAGS.find((f) => f.id === id);
      if (match) {
        triggeredRuleReasons.push(`Urgent Indicator: ${match.label}`);
      }
    }
    if (severity === 'severe') {
      triggeredRuleReasons.push('Self-reported severity level: Severe');
    }
    ruleSummary =
      'Urgent review indicators or severe discomfort were noted without immediate life-threatening red flags selected. Prompt same-day clinician or urgent care evaluation is recommended.';
  } else {
    triggeredRuleReasons.push('Zero emergency or urgent flags selected under deterministic ruleset.');
  }

  return {
    checkedEmergencyIds,
    checkedUrgentIds,
    urgencyTier,
    ruleSummary,
    triggeredRuleReasons,
    evaluatedAt: new Date().toISOString(),
  };
}

export function getUrgencyDisplay(tier: UrgencyTier): {
  label: string;
  shortAction: string;
  toneClass: string;
  badgeText: string;
} {
  switch (tier) {
    case 'emergency':
      return {
        label: 'Immediate Emergency Care Recommended',
        shortAction: 'Call local emergency services (e.g., 911) or go to the nearest emergency department now.',
        toneClass: 'border-red-300 bg-red-50 text-red-950',
        badgeText: 'Emergency Escalation',
      };
    case 'urgent_same_day':
      return {
        label: 'Prompt Same-Day Clinician Review Recommended',
        shortAction: 'Contact your primary care clinic today or visit an urgent care center for timely assessment.',
        toneClass: 'border-amber-300 bg-amber-50 text-amber-950',
        badgeText: 'Same-Day Review',
      };
    case 'routine_or_self_care':
      return {
        label: 'Routine Care & Monitoring Path',
        shortAction: 'Review general information, prepare questions, and schedule a primary or community clinic visit as needed.',
        toneClass: 'border-teal-300 bg-teal-50 text-teal-950',
        badgeText: 'Routine Navigation',
      };
  }
}
