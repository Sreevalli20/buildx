import { jsPDF } from 'jspdf';
import { CONCERN_CATEGORIES } from '../data/healthContent';
import { ActionPlan } from '../types/health';
import { getUrgencyDisplay } from './safetyEngine';

/**
 * Generates a clean, printer-friendly PDF entirely client-side using jsPDF.
 * Includes concern summary, deterministic urgency & emergency reminders,
 * care navigation summary, saved clinician questions, health profile snapshot,
 * and action checklist.
 */
export function downloadActionPlanPDF(plan: ActionPlan): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'letter',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 48;
  const contentWidth = pageWidth - marginX * 2;
  const bottomLimit = pageHeight - 64;

  let y = 52;

  const ensureSpace = (neededHeight: number) => {
    if (y + neededHeight > bottomLimit) {
      doc.addPage();
      y = 52;
    }
  };

  const drawSectionHeading = (title: string) => {
    ensureSpace(34);
    y += 10;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 34, 61);
    doc.text(title, marginX, y);
    y += 6;
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.75);
    doc.line(marginX, y, marginX + contentWidth, y);
    y += 14;
  };

  const drawWrappedText = (
    text: string,
    options?: {
      fontSize?: number;
      bold?: boolean;
      color?: [number, number, number];
      indent?: number;
      lineHeight?: number;
    }
  ) => {
    const fontSize = options?.fontSize ?? 10;
    const indent = options?.indent ?? 0;
    const lineHeight = options?.lineHeight ?? fontSize * 1.45;
    const color = options?.color ?? [51, 65, 85];

    doc.setFont('helvetica', options?.bold ? 'bold' : 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);

    const lines = doc.splitTextToSize(text, contentWidth - indent) as string[];
    for (const line of lines) {
      ensureSpace(lineHeight + 4);
      doc.text(line, marginX + indent, y);
      y += lineHeight;
    }
  };

  const categoryLabel =
    CONCERN_CATEGORIES.find((c) => c.id === plan.category)?.label ?? 'General Health Concern';
  const urgency = getUrgencyDisplay(plan.urgencyTier);

  // Header metadata
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(13, 148, 136);
  doc.text('HEALTHREACH AI · PERSONAL ACTION PLAN (NON-DIAGNOSTIC)', marginX, y);
  y += 18;

  // Plan Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(15, 34, 61);
  const titleLines = doc.splitTextToSize(plan.title, contentWidth) as string[];
  for (const line of titleLines) {
    doc.text(line, marginX, y);
    y += 22;
  }

  // Sub-metadata line
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  const metaParts = [
    `Category: ${categoryLabel}`,
    `Updated: ${new Date(plan.updatedAt).toLocaleDateString()}`,
    plan.isSampleDemo ? 'ILLUSTRATIVE SAMPLE PLAN (DEMO)' : 'Local Browser Copy',
  ];
  doc.text(metaParts.join('  ·  '), marginX, y);
  y += 18;

  // Urgency & Emergency Reminders Box
  const boxPadding = 12;
  const urgencyTextLines = doc.splitTextToSize(
    `${urgency.label}: ${plan.urgencyGuidance}`,
    contentWidth - boxPadding * 2
  ) as string[];
  const emergencyNoteLines = doc.splitTextToSize(
    'Emergency Warning Signs Reminder: Seek immediate emergency care (911 / 112 / 999 or nearest ER) for severe breathing difficulty, chest pain or pressure, stroke signs (face drooping, arm weakness, slurred speech), fainting/unresponsiveness, severe bleeding, or crisis distress (988 US/CA).',
    contentWidth - boxPadding * 2
  ) as string[];

  const boxHeight =
    boxPadding * 2 + urgencyTextLines.length * 14 + emergencyNoteLines.length * 13 + 12;
  ensureSpace(boxHeight + 8);

  if (plan.urgencyTier === 'emergency') {
    doc.setFillColor(254, 242, 242);
    doc.setDrawColor(220, 38, 38);
  } else if (plan.urgencyTier === 'urgent_same_day') {
    doc.setFillColor(255, 251, 235);
    doc.setDrawColor(217, 119, 6);
  } else {
    doc.setFillColor(240, 253, 250);
    doc.setDrawColor(13, 148, 136);
  }
  doc.setLineWidth(1);
  doc.roundedRect(marginX, y, contentWidth, boxHeight, 4, 4, 'FD');

  let boxY = y + boxPadding + 10;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(15, 34, 61);
  for (const line of urgencyTextLines) {
    doc.text(line, marginX + boxPadding, boxY);
    boxY += 14;
  }
  boxY += 4;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  for (const line of emergencyNoteLines) {
    doc.text(line, marginX + boxPadding, boxY);
    boxY += 13;
  }
  y += boxHeight + 10;

  // 1. Concern Summary
  drawSectionHeading('1. Concern Summary');
  drawWrappedText(plan.concernSummary || 'No concern summary recorded.');
  y += 6;

  // 2. Care Navigation Summary
  drawSectionHeading('2. Care Navigation Summary');
  if (plan.selectedFacilityName) {
    drawWrappedText(`${plan.selectedFacilityName} (${plan.selectedFacilityCategory || 'Care Setting'})`, {
      bold: true,
      color: [15, 34, 61],
    });
    if (plan.selectedFacilityNote) {
      drawWrappedText(plan.selectedFacilityNote, { fontSize: 9.5 });
    }
  } else {
    drawWrappedText(
      'No illustrative care facility attached yet. Recommended care pathway: ' + urgency.shortAction
    );
  }
  y += 6;

  // 3. Saved Questions for a Clinician
  drawSectionHeading('3. Questions to Ask Your Clinician');
  if (plan.questionsForClinician.length > 0) {
    plan.questionsForClinician.forEach((question, index) => {
      drawWrappedText(`${index + 1}. ${question}`, { indent: 6 });
      y += 3;
    });
  } else {
    drawWrappedText('No clinician questions added yet.');
  }
  y += 4;

  // 4. Health Profile Summary (if present)
  if (
    plan.healthProfileSnapshot &&
    (plan.healthProfileSnapshot.allergies.length > 0 ||
      plan.healthProfileSnapshot.medications.length > 0 ||
      plan.healthProfileSnapshot.procedures.length > 0)
  ) {
    drawSectionHeading('4. Health Profile Summary (For Visit Reference)');
    const { allergies, medications, procedures } = plan.healthProfileSnapshot;
    drawWrappedText(`Allergies: ${allergies.length > 0 ? allergies.join(', ') : 'None listed'}`, {
      indent: 6,
    });
    drawWrappedText(
      `Current Medications: ${medications.length > 0 ? medications.join(', ') : 'None listed'}`,
      { indent: 6 }
    );
    drawWrappedText(
      `Past Procedures: ${procedures.length > 0 ? procedures.join(', ') : 'None listed'}`,
      { indent: 6 }
    );
    y += 6;
  }

  // 5. Personal Next-Steps Checklist
  const checklistHeadingNum =
    plan.healthProfileSnapshot &&
    (plan.healthProfileSnapshot.allergies.length > 0 ||
      plan.healthProfileSnapshot.medications.length > 0 ||
      plan.healthProfileSnapshot.procedures.length > 0)
      ? '5'
      : '4';
  drawSectionHeading(`${checklistHeadingNum}. Next-Steps & Appointment Checklist`);
  if (plan.checklist.length > 0) {
    plan.checklist.forEach((item) => {
      const marker = item.completed ? '[x]' : '[ ]';
      drawWrappedText(`${marker}  ${item.label}`, { indent: 6 });
      y += 2;
    });
  } else {
    drawWrappedText('No checklist steps added.');
  }

  // Personal Notes
  if (plan.personalNotes.trim()) {
    const notesHeadingNum = Number(checklistHeadingNum) + 1;
    drawSectionHeading(`${notesHeadingNum}. Personal Notes`);
    drawWrappedText(plan.personalNotes);
  }

  // Add consistent page footers across all pages
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.5);
    doc.line(marginX, pageHeight - 44, marginX + contentWidth, pageHeight - 44);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text(
      'HealthReach AI Prototype · Informational & visit-prep aid only. Does not diagnose, prescribe, or replace a clinician.',
      marginX,
      pageHeight - 30
    );
    doc.text(`Page ${i} of ${totalPages}`, marginX + contentWidth - 52, pageHeight - 30);
  }

  const safeSlug = plan.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 40);
  doc.save(`healthreach-${safeSlug || 'action-plan'}.pdf`);
}
