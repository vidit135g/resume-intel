/* ═══════════════════════════════════════════════════════════════
   Report Generator
   Generates PDF and DOCX reports from analysis results.
   ═══════════════════════════════════════════════════════════════ */

import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType, AlignmentType, BorderStyle } from 'docx';
import { saveAs } from 'file-saver';
import { getScoreLevel } from '../utils/constants';

/* ─── PDF Report ─── */

export async function generatePDFReport(analysisData) {
  const { scores, jdAnalysis, jdQuality, matchResults, recruiterResults, atsResults, enhancementResults, resumeData } = analysisData;

  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  let y = 20;

  function addPage() {
    doc.addPage();
    y = 20;
  }

  function checkPageBreak(needed = 40) {
    if (y + needed > doc.internal.pageSize.getHeight() - 20) {
      addPage();
    }
  }

  // ─── Cover Page ───
  doc.setFillColor(10, 14, 26);
  doc.rect(0, 0, pageWidth, doc.internal.pageSize.getHeight(), 'F');

  doc.setTextColor(241, 245, 249);
  doc.setFontSize(28);
  doc.setFont('helvetica', 'bold');
  doc.text('Resume Intelligence', pageWidth / 2, 60, { align: 'center' });
  doc.setFontSize(16);
  doc.text('Analysis Report', pageWidth / 2, 75, { align: 'center' });

  doc.setFontSize(11);
  doc.setTextColor(148, 163, 184);
  doc.text(`Candidate: ${resumeData?.personal?.name || 'N/A'}`, pageWidth / 2, 100, { align: 'center' });
  doc.text(`Position: ${jdAnalysis?.title || 'N/A'}`, pageWidth / 2, 112, { align: 'center' });
  doc.text(`Date: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`, pageWidth / 2, 124, { align: 'center' });

  // Score summary
  y = 160;
  doc.setFontSize(14);
  doc.setTextColor(241, 245, 249);
  doc.text('Score Summary', pageWidth / 2, y, { align: 'center' });
  y += 15;

  const scoreItems = [
    ['Overall Match', scores?.overallScore],
    ['ATS Score', scores?.atsScore],
    ['Resume Match', scores?.resumeMatchScore],
    ['Recruiter Score', scores?.recruiterScore],
  ];

  doc.setFontSize(12);
  scoreItems.forEach(([label, score]) => {
    doc.setTextColor(148, 163, 184);
    doc.text(label, pageWidth / 2 - 40, y);
    doc.setTextColor(241, 245, 249);
    doc.setFont('helvetica', 'bold');
    doc.text(`${score || 0}/100`, pageWidth / 2 + 40, y, { align: 'right' });
    doc.setFont('helvetica', 'normal');
    y += 12;
  });

  y += 10;
  doc.setFontSize(14);
  doc.setTextColor(6, 182, 212);
  doc.text(`Verdict: ${scores?.verdict || 'N/A'}`, pageWidth / 2, y, { align: 'center' });

  // ─── Detailed Analysis Pages ───
  addPage();
  doc.setFillColor(255, 255, 255);
  doc.rect(0, 0, pageWidth, doc.internal.pageSize.getHeight(), 'F');
  doc.setTextColor(15, 23, 42);

  // JD Quality
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text('Job Description Quality', margin, y);
  y += 12;

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(71, 85, 105);
  doc.text(`JD Quality Score: ${jdQuality?.jdScore || 0}/100`, margin, y);
  y += 8;
  if (jdQuality?.reason) {
    const lines = doc.splitTextToSize(jdQuality.reason, pageWidth - margin * 2);
    doc.text(lines, margin, y);
    y += lines.length * 5 + 8;
  }

  // Skills Match
  checkPageBreak(60);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text('Skills Match Analysis', margin, y);
  y += 12;

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(71, 85, 105);
  doc.text(`Skills Match Score: ${matchResults?.skillMatch?.score || 0}/100`, margin, y);
  y += 8;

  if (matchResults?.skillMatch?.matched?.length > 0) {
    checkPageBreak(30);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(16, 185, 129);
    doc.text('Matched Skills:', margin, y);
    y += 6;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(71, 85, 105);
    matchResults.skillMatch.matched.forEach((m) => {
      checkPageBreak(8);
      doc.text(`• ${m.required} → ${m.found}`, margin + 4, y);
      y += 6;
    });
    y += 4;
  }

  if (matchResults?.skillMatch?.missing?.length > 0) {
    checkPageBreak(30);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(239, 68, 68);
    doc.text('Missing Skills:', margin, y);
    y += 6;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(71, 85, 105);
    matchResults.skillMatch.missing.forEach((m) => {
      checkPageBreak(8);
      doc.text(`• ${m.skill} (${m.importance})`, margin + 4, y);
      y += 6;
    });
    y += 4;
  }

  // Recruiter Assessment
  checkPageBreak(60);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text('Recruiter Assessment', margin, y);
  y += 12;

  if (recruiterResults?.strengths?.length > 0) {
    checkPageBreak(20);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(16, 185, 129);
    doc.setFontSize(12);
    doc.text('Strengths', margin, y);
    y += 8;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(71, 85, 105);
    doc.setFontSize(10);
    recruiterResults.strengths.forEach((s) => {
      checkPageBreak(8);
      const desc = typeof s === 'string' ? s : s.description;
      doc.text(`• ${desc}`, margin + 4, y);
      y += 6;
    });
    y += 4;
  }

  if (recruiterResults?.weaknesses?.length > 0) {
    checkPageBreak(20);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(239, 68, 68);
    doc.setFontSize(12);
    doc.text('Weaknesses', margin, y);
    y += 8;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(71, 85, 105);
    doc.setFontSize(10);
    recruiterResults.weaknesses.forEach((w) => {
      checkPageBreak(8);
      const desc = typeof w === 'string' ? w : w.description;
      doc.text(`• ${desc}`, margin + 4, y);
      y += 6;
    });
    y += 4;
  }

  // ATS Findings
  if (atsResults?.issues?.length > 0) {
    checkPageBreak(60);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);
    doc.text('ATS Findings', margin, y);
    y += 12;

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(71, 85, 105);
    atsResults.issues.forEach((issue) => {
      checkPageBreak(14);
      doc.setFont('helvetica', 'bold');
      doc.text(`[${issue.severity?.toUpperCase()}] ${issue.description}`, margin, y);
      y += 6;
      doc.setFont('helvetica', 'normal');
      if (issue.recommendation) {
        const lines = doc.splitTextToSize(`→ ${issue.recommendation}`, pageWidth - margin * 2 - 8);
        doc.text(lines, margin + 4, y);
        y += lines.length * 5 + 4;
      }
    });
  }

  // Improvement Suggestions
  if (enhancementResults?.bulletRewrites?.length > 0) {
    addPage();
    doc.setFillColor(255, 255, 255);
    doc.rect(0, 0, pageWidth, doc.internal.pageSize.getHeight(), 'F');

    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);
    doc.text('Improvement Suggestions', margin, y);
    y += 15;

    enhancementResults.bulletRewrites.slice(0, 8).forEach((rewrite) => {
      checkPageBreak(30);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(239, 68, 68);
      const origLines = doc.splitTextToSize(`Before: ${rewrite.original}`, pageWidth - margin * 2);
      doc.text(origLines, margin, y);
      y += origLines.length * 5 + 3;

      doc.setTextColor(16, 185, 129);
      const impLines = doc.splitTextToSize(`After: ${rewrite.improved}`, pageWidth - margin * 2);
      doc.text(impLines, margin, y);
      y += impLines.length * 5 + 10;
    });
  }

  // Footer
  const totalPages = doc.internal.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(
      `Resume Intelligence Platform — Page ${i} of ${totalPages}`,
      pageWidth / 2,
      doc.internal.pageSize.getHeight() - 10,
      { align: 'center' }
    );
  }

  doc.save(`resume-analysis-${(resumeData?.personal?.name || 'report').replace(/\s+/g, '-').toLowerCase()}.pdf`);
}

/* ─── DOCX Report ─── */

export async function generateDOCXReport(analysisData) {
  const { scores, jdAnalysis, jdQuality, matchResults, recruiterResults, atsResults, enhancementResults, resumeData } = analysisData;

  const children = [];

  // Title
  children.push(
    new Paragraph({
      children: [new TextRun({ text: 'Resume Intelligence Report', bold: true, size: 48, color: '0F172A' })],
      heading: HeadingLevel.TITLE,
      alignment: AlignmentType.CENTER,
      spacing: { after: 400 },
    })
  );

  // Subtitle
  children.push(
    new Paragraph({
      children: [
        new TextRun({ text: `Candidate: ${resumeData?.personal?.name || 'N/A'}  |  `, color: '64748B', size: 22 }),
        new TextRun({ text: `Position: ${jdAnalysis?.title || 'N/A'}  |  `, color: '64748B', size: 22 }),
        new TextRun({ text: `Date: ${new Date().toLocaleDateString()}`, color: '64748B', size: 22 }),
      ],
      alignment: AlignmentType.CENTER,
      spacing: { after: 600 },
    })
  );

  // Score Summary Table
  children.push(sectionHeading('Score Summary'));

  const scoreRows = [
    ['Overall Match Score', `${scores?.overallScore || 0}/100`],
    ['ATS Score', `${scores?.atsScore || 0}/100`],
    ['Resume Match Score', `${scores?.resumeMatchScore || 0}/100`],
    ['Recruiter Score', `${scores?.recruiterScore || 0}/100`],
    ['Verdict', scores?.verdict || 'N/A'],
  ];

  children.push(createSimpleTable(scoreRows));
  children.push(spacer());

  // JD Quality
  children.push(sectionHeading('Job Description Quality'));
  children.push(bodyText(`Quality Score: ${jdQuality?.jdScore || 0}/100`));
  if (jdQuality?.reason) children.push(bodyText(jdQuality.reason));
  children.push(spacer());

  // Skills Match
  children.push(sectionHeading('Skills Match Analysis'));
  children.push(bodyText(`Score: ${matchResults?.skillMatch?.score || 0}/100`));
  if (matchResults?.skillMatch?.reason) children.push(bodyText(matchResults.skillMatch.reason));

  if (matchResults?.skillMatch?.matched?.length > 0) {
    children.push(subHeading('Matched Skills'));
    matchResults.skillMatch.matched.forEach((m) => {
      children.push(bulletItem(`${m.required} → ${m.found}`));
    });
  }

  if (matchResults?.skillMatch?.missing?.length > 0) {
    children.push(subHeading('Missing Skills'));
    matchResults.skillMatch.missing.forEach((m) => {
      children.push(bulletItem(`${m.skill} (${m.importance})`));
    });
  }
  children.push(spacer());

  // Recruiter Assessment
  children.push(sectionHeading('Recruiter Assessment'));
  children.push(bodyText(`Score: ${recruiterResults?.recruiterScore || 0}/100 — ${recruiterResults?.verdict || 'N/A'}`));

  if (recruiterResults?.strengths?.length > 0) {
    children.push(subHeading('Strengths'));
    recruiterResults.strengths.forEach((s) => {
      children.push(bulletItem(typeof s === 'string' ? s : s.description));
    });
  }

  if (recruiterResults?.weaknesses?.length > 0) {
    children.push(subHeading('Areas for Improvement'));
    recruiterResults.weaknesses.forEach((w) => {
      children.push(bulletItem(typeof w === 'string' ? w : w.description));
    });
  }
  children.push(spacer());

  // ATS Findings
  if (atsResults?.issues?.length > 0) {
    children.push(sectionHeading('ATS Findings'));
    atsResults.issues.forEach((issue) => {
      children.push(bulletItem(`[${issue.severity?.toUpperCase()}] ${issue.description}`));
      if (issue.recommendation) {
        children.push(bodyText(`  → ${issue.recommendation}`));
      }
    });
    children.push(spacer());
  }

  // Improvements
  if (enhancementResults?.bulletRewrites?.length > 0) {
    children.push(sectionHeading('Suggested Improvements'));
    enhancementResults.bulletRewrites.slice(0, 10).forEach((rewrite) => {
      children.push(
        new Paragraph({
          children: [
            new TextRun({ text: 'Before: ', bold: true, color: 'EF4444', size: 20 }),
            new TextRun({ text: rewrite.original, color: '64748B', size: 20 }),
          ],
          spacing: { before: 200, after: 100 },
        })
      );
      children.push(
        new Paragraph({
          children: [
            new TextRun({ text: 'After: ', bold: true, color: '10B981', size: 20 }),
            new TextRun({ text: rewrite.improved, color: '0F172A', size: 20 }),
          ],
          spacing: { after: 200 },
        })
      );
    });
  }

  const doc = new Document({
    sections: [{ properties: {}, children }],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, `resume-analysis-${(resumeData?.personal?.name || 'report').replace(/\s+/g, '-').toLowerCase()}.docx`);
}

/* ─── DOCX Helpers ─── */

function sectionHeading(text) {
  return new Paragraph({
    children: [new TextRun({ text, bold: true, size: 32, color: '0F172A' })],
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 400, after: 200 },
    border: { bottom: { color: '06B6D4', space: 4, size: 6, style: BorderStyle.SINGLE } },
  });
}

function subHeading(text) {
  return new Paragraph({
    children: [new TextRun({ text, bold: true, size: 24, color: '334155' })],
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 200, after: 100 },
  });
}

function bodyText(text) {
  return new Paragraph({
    children: [new TextRun({ text, size: 20, color: '475569' })],
    spacing: { after: 100 },
  });
}

function bulletItem(text) {
  return new Paragraph({
    children: [new TextRun({ text, size: 20, color: '334155' })],
    bullet: { level: 0 },
    spacing: { after: 60 },
  });
}

function spacer() {
  return new Paragraph({ spacing: { after: 200 } });
}

function createSimpleTable(rows) {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: rows.map(
      ([label, value]) =>
        new TableRow({
          children: [
            new TableCell({
              children: [new Paragraph({ children: [new TextRun({ text: label, bold: true, size: 20 })] })],
              width: { size: 60, type: WidthType.PERCENTAGE },
            }),
            new TableCell({
              children: [new Paragraph({ children: [new TextRun({ text: value, size: 20 })] })],
              width: { size: 40, type: WidthType.PERCENTAGE },
            }),
          ],
        })
    ),
  });
}

/* ─── Refined Resume Exporters (Phase 4 ATS Compliant) ─── */

export async function generateRefinedResumeDOCX(refinedData) {
  const { personal, summary, skills, experience, education, certifications } = refinedData;
  const children = [];

  // Candidate Name
  children.push(
    new Paragraph({
      children: [new TextRun({ text: personal?.name || 'Candidate Name', bold: true, size: 36, font: 'Arial', color: '1E293B' })],
      alignment: AlignmentType.CENTER,
      spacing: { before: 200, after: 100 },
    })
  );

  // Tagline
  if (personal?.tagline) {
    children.push(
      new Paragraph({
        children: [new TextRun({ text: personal.tagline, size: 20, font: 'Arial', color: '475569', italic: true })],
        alignment: AlignmentType.CENTER,
        spacing: { after: 100 },
      })
    );
  }

  // Contact Info
  const contactParts = [
    personal?.email,
    personal?.phone,
    personal?.location,
    ...(personal?.links || [])
  ].filter(Boolean);

  if (contactParts.length > 0) {
    children.push(
      new Paragraph({
        children: [new TextRun({ text: contactParts.join('  |  '), size: 18, font: 'Arial', color: '64748B' })],
        alignment: AlignmentType.CENTER,
        spacing: { after: 300 },
      })
    );
  }

  // Spacer
  children.push(new Paragraph({ spacing: { after: 200 } }));

  // Helper for Section Headers (Phase 4.2 recognized headers)
  const addSectionHeader = (title) => {
    children.push(
      new Paragraph({
        children: [new TextRun({ text: title.toUpperCase(), bold: true, size: 22, font: 'Arial', color: '1E293B' })],
        heading: HeadingLevel.HEADING_1,
        spacing: { before: 240, after: 120 },
        border: { bottom: { color: 'E2E8F0', space: 4, size: 6, style: BorderStyle.SINGLE } }
      })
    );
  };

  // 1. Professional Summary
  if (summary) {
    addSectionHeader('Professional Summary');
    children.push(
      new Paragraph({
        children: [new TextRun({ text: summary, size: 20, font: 'Arial', color: '334155' })],
        spacing: { after: 200 },
      })
    );
  }

  // 2. Core Skills
  if (skills && skills.length > 0) {
    addSectionHeader('Skills');
    skills.forEach(skillCat => {
      children.push(
        new Paragraph({
          children: [
            new TextRun({ text: `${skillCat.category}: `, bold: true, size: 20, font: 'Arial', color: '334155' }),
            new TextRun({ text: (skillCat.items || []).join(', '), size: 20, font: 'Arial', color: '475569' }),
          ],
          spacing: { after: 100 },
        })
      );
    });
  }

  // 3. Professional Experience
  if (experience && experience.length > 0) {
    addSectionHeader('Professional Experience');
    experience.forEach(job => {
      // Company name (bold, own line)
      children.push(
        new Paragraph({
          children: [new TextRun({ text: job.company, bold: true, size: 20, font: 'Arial', color: '1E293B' })],
          spacing: { before: 120, after: 40 },
        })
      );

      // Title | Location | Dates (second line)
      const details = [job.title, job.location, job.dates].filter(Boolean).join('  |  ');
      children.push(
        new Paragraph({
          children: [new TextRun({ text: details, italic: true, size: 18, font: 'Arial', color: '64748B' })],
          spacing: { after: 100 },
        })
      );

      // Bullets
      if (job.bullets && job.bullets.length > 0) {
        job.bullets.forEach(bullet => {
          children.push(
            new Paragraph({
              children: [new TextRun({ text: bullet, size: 19, font: 'Arial', color: '334155' })],
              bullet: { level: 0 },
              spacing: { before: 40, after: 40 },
            })
          );
        });
      }
    });
  }

  // 4. Education
  if (education && education.length > 0) {
    addSectionHeader('Education');
    education.forEach(edu => {
      children.push(
        new Paragraph({
          children: [new TextRun({ text: edu.institution, bold: true, size: 20, font: 'Arial', color: '1E293B' })],
          spacing: { before: 120, after: 40 },
        })
      );
      const eduDetails = [edu.degree, edu.location, edu.dates].filter(Boolean).join('  |  ');
      children.push(
        new Paragraph({
          children: [new TextRun({ text: eduDetails, italic: true, size: 18, font: 'Arial', color: '64748B' })],
          spacing: { after: 100 },
        })
      );
    });
  }

  // 5. Certifications
  if (certifications && certifications.length > 0) {
    addSectionHeader('Certifications');
    certifications.forEach(cert => {
      const certDetails = [cert.name, cert.issuer, cert.date].filter(Boolean).join(' — ');
      children.push(
        new Paragraph({
          children: [new TextRun({ text: certDetails, size: 20, font: 'Arial', color: '334155' })],
          bullet: { level: 0 },
          spacing: { after: 80 },
        })
      );
    });
  }

  const doc = new Document({
    sections: [{
      properties: {
        page: {
          margin: {
            top: 1000,
            bottom: 1000,
            left: 1000,
            right: 1000,
          }
        }
      },
      children
    }],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, `refined-resume-${(personal?.name || 'candidate').replace(/\s+/g, '-').toLowerCase()}.docx`);
}

export async function generateRefinedResumePDF(refinedData) {
  const { personal, summary, skills, experience, education, certifications } = refinedData;

  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;
  let y = 20;

  function addPage() {
    doc.addPage();
    y = 20;
  }

  function checkPageBreak(needed = 12) {
    if (y + needed > doc.internal.pageSize.getHeight() - 20) {
      addPage();
    }
  }

  // Name
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(30, 41, 59);
  doc.text(personal?.name || 'Candidate Name', pageWidth / 2, y, { align: 'center' });
  y += 8;

  // Tagline
  if (personal?.tagline) {
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(10);
    doc.setTextColor(71, 85, 105);
    const taglineLines = doc.splitTextToSize(personal.tagline, contentWidth);
    doc.text(taglineLines, pageWidth / 2, y, { align: 'center' });
    y += taglineLines.length * 5 + 3;
  }

  // Contact info
  const contactParts = [
    personal?.email,
    personal?.phone,
    personal?.location,
    ...(personal?.links || [])
  ].filter(Boolean);

  if (contactParts.length > 0) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(100, 116, 139);
    doc.text(contactParts.join('  |  '), pageWidth / 2, y, { align: 'center' });
    y += 10;
  }

  // Divider line
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.5);
  doc.line(margin, y, pageWidth - margin, y);
  y += 8;

  const addHeader = (text) => {
    checkPageBreak(18);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(30, 41, 59);
    doc.text(text.toUpperCase(), margin, y);
    y += 4;
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, y, pageWidth - margin, y);
    y += 6;
  };

  // 1. Summary
  if (summary) {
    addHeader('Professional Summary');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(51, 65, 85);
    const lines = doc.splitTextToSize(summary, contentWidth);
    doc.text(lines, margin, y);
    y += lines.length * 5 + 6;
  }

  // 2. Skills
  if (skills && skills.length > 0) {
    addHeader('Skills');
    skills.forEach(skillCat => {
      checkPageBreak(10);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(51, 65, 85);
      const categoryLabel = `${skillCat.category}: `;
      const categoryWidth = doc.getTextWidth(categoryLabel);
      doc.text(categoryLabel, margin, y);

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(71, 85, 105);
      const skillsList = (skillCat.items || []).join(', ');
      
      const skillsLines = doc.splitTextToSize(skillsList, contentWidth - Math.min(categoryWidth, 60));
      
      skillsLines.forEach((line, index) => {
        if (index === 0) {
          doc.text(line, margin + categoryWidth, y);
        } else {
          y += 5;
          checkPageBreak(8);
          doc.text(line, margin + 5, y);
        }
      });
      y += 6;
    });
    y += 2;
  }

  // 3. Experience
  if (experience && experience.length > 0) {
    addHeader('Professional Experience');
    experience.forEach(job => {
      checkPageBreak(25);
      
      // Company name
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(30, 41, 59);
      doc.text(job.company, margin, y);
      y += 5;

      // Title | Location | Dates
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(9);
      doc.setTextColor(100, 116, 139);
      const details = [job.title, job.location, job.dates].filter(Boolean).join('  |  ');
      doc.text(details, margin, y);
      y += 6;

      // Bullets
      if (job.bullets && job.bullets.length > 0) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(51, 65, 85);
        job.bullets.forEach(bullet => {
          checkPageBreak(12);
          const bulletSymbol = '•  ';
          const bulletSymbolWidth = doc.getTextWidth(bulletSymbol);
          doc.setFont('helvetica', 'bold');
          doc.text(bulletSymbol, margin + 2, y);
          doc.setFont('helvetica', 'normal');

          const bulletLines = doc.splitTextToSize(bullet, contentWidth - 8);
          bulletLines.forEach((line, index) => {
            if (index === 0) {
              doc.text(line, margin + 2 + bulletSymbolWidth, y);
            } else {
              y += 5;
              checkPageBreak(8);
              doc.text(line, margin + 2 + bulletSymbolWidth, y);
            }
          });
          y += 5.5;
        });
      }
      y += 3;
    });
  }

  // 4. Education
  if (education && education.length > 0) {
    addHeader('Education');
    education.forEach(edu => {
      checkPageBreak(18);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(30, 41, 59);
      doc.text(edu.institution, margin, y);
      y += 5;

      doc.setFont('helvetica', 'italic');
      doc.setFontSize(9);
      doc.setTextColor(100, 116, 139);
      const eduDetails = [edu.degree, edu.location, edu.dates].filter(Boolean).join('  |  ');
      doc.text(eduDetails, margin, y);
      y += 7;
    });
  }

  // 5. Certifications
  if (certifications && certifications.length > 0) {
    addHeader('Certifications');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(51, 65, 85);
    certifications.forEach(cert => {
      checkPageBreak(8);
      const bulletSymbol = '•  ';
      const bulletSymbolWidth = doc.getTextWidth(bulletSymbol);
      doc.setFont('helvetica', 'bold');
      doc.text(bulletSymbol, margin + 2, y);
      doc.setFont('helvetica', 'normal');

      const certDetails = [cert.name, cert.issuer, cert.date].filter(Boolean).join(' — ');
      const certLines = doc.splitTextToSize(certDetails, contentWidth - 8);
      certLines.forEach((line, index) => {
        if (index === 0) {
          doc.text(line, margin + 2 + bulletSymbolWidth, y);
        } else {
          y += 5;
          checkPageBreak(8);
          doc.text(line, margin + 2 + bulletSymbolWidth, y);
        }
      });
      y += 6.5;
    });
  }

  doc.save(`refined-resume-${(personal?.name || 'candidate').replace(/\s+/g, '-').toLowerCase()}.pdf`);
}

/* ─── Cover Letter PDF ─── */
export function generateCoverLetterPDF(coverLetter, candidateName) {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 25;
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  // Header bar
  doc.setFillColor(74, 96, 209);
  doc.rect(0, 0, pageWidth, 12, 'F');

  y = 30;
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(30, 41, 59);
  doc.text('Cover Letter', margin, y);

  y += 6;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text(new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }), margin, y);

  // Subject Line
  if (coverLetter.subjectLine) {
    y += 14;
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(74, 96, 209);
    doc.text('SUBJECT:', margin, y);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(30, 41, 59);
    doc.setFontSize(10);
    y += 6;
    const subjectLines = doc.splitTextToSize(coverLetter.subjectLine, contentWidth);
    subjectLines.forEach(line => {
      doc.text(line, margin, y);
      y += 5.5;
    });
  }

  // Separator
  y += 6;
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.3);
  doc.line(margin, y, pageWidth - margin, y);
  y += 10;

  // Salutation
  if (coverLetter.salutation) {
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(30, 41, 59);
    doc.text(coverLetter.salutation, margin, y);
    y += 10;
  }

  // Body paragraphs
  (coverLetter.paragraphs || []).forEach(para => {
    const lines = doc.splitTextToSize(para.content, contentWidth);
    doc.setFontSize(10.5);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(51, 65, 85);
    lines.forEach(line => {
      if (y > doc.internal.pageSize.getHeight() - 30) {
        doc.addPage();
        y = 25;
      }
      doc.text(line, margin, y);
      y += 5.5;
    });
    y += 6;
  });

  // Sign-off
  if (coverLetter.signOff) {
    y += 4;
    doc.setFontSize(10.5);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(30, 41, 59);
    doc.text(coverLetter.signOff, margin, y);
    y += 20;
    doc.setFont('helvetica', 'bold');
    doc.text(coverLetter.candidateName || candidateName || '', margin, y);
  }

  // Footer line
  const footerY = doc.internal.pageSize.getHeight() - 12;
  doc.setFillColor(74, 96, 209);
  doc.rect(0, footerY, pageWidth, 12, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text('Generated by Resume Intelligence Platform', pageWidth / 2, footerY + 7.5, { align: 'center' });

  doc.save(`cover-letter-${(candidateName || 'candidate').replace(/\s+/g, '-').toLowerCase()}.pdf`);
}

/* ─── Cover Letter DOCX ─── */
export async function generateCoverLetterDOCX(coverLetter, candidateName) {
  const paragraphs = [];

  // Date
  paragraphs.push(
    new Paragraph({
      children: [new TextRun({
        text: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
        size: 20,
        color: '64748b',
      })],
      spacing: { after: 200 },
    })
  );

  // Subject Line
  if (coverLetter.subjectLine) {
    paragraphs.push(
      new Paragraph({
        children: [
          new TextRun({ text: 'Subject: ', bold: true, size: 22, color: '4A60D1' }),
          new TextRun({ text: coverLetter.subjectLine, size: 22 }),
        ],
        spacing: { after: 300 },
      })
    );
  }

  // Salutation
  if (coverLetter.salutation) {
    paragraphs.push(
      new Paragraph({
        children: [new TextRun({ text: coverLetter.salutation, size: 22 })],
        spacing: { after: 200 },
      })
    );
  }

  // Body paragraphs
  (coverLetter.paragraphs || []).forEach(para => {
    paragraphs.push(
      new Paragraph({
        children: [new TextRun({ text: para.content, size: 22 })],
        spacing: { after: 240 },
      })
    );
  });

  // Sign-off
  if (coverLetter.signOff) {
    paragraphs.push(
      new Paragraph({
        children: [new TextRun({ text: coverLetter.signOff, size: 22 })],
        spacing: { after: 400 },
      })
    );
    paragraphs.push(
      new Paragraph({
        children: [new TextRun({ text: coverLetter.candidateName || candidateName || '', bold: true, size: 22 })],
        spacing: { after: 200 },
      })
    );
  }

  const doc = new Document({
    sections: [{
      properties: {
        page: { margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } },
      },
      children: paragraphs,
    }],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, `cover-letter-${(candidateName || 'candidate').replace(/\s+/g, '-').toLowerCase()}.docx`);
}
