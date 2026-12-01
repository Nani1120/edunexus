import { jsPDF } from 'jspdf';
import { StudyMaterial } from '../types';

function sanitizeText(text: string): string {
  // Replace common unicode symbols not supported by standard PDF Helvetica font with clean ASCII equivalents
  return text
    .replace(/→/g, '->')
    .replace(/←/g, '<-')
    .replace(/≤/g, '<=')
    .replace(/≥/g, '>=')
    .replace(/≠/g, '!=')
    .replace(/×/g, 'x')
    .replace(/÷/g, '/')
    .replace(/±/g, '+/-')
    .replace(/√/g, 'sqrt')
    .replace(/∈/g, 'in')
    .replace(/∞/g, 'infinity')
    .replace(/∠/g, 'angle ')
    .replace(/•/g, '*')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/—/g, '-')
    .replace(/–/g, '-')
    .replace(/\$\$/g, '')
    .replace(/\$/g, '')
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '($1)/($2)')
    .replace(/\\sqrt\{([^}]*)\}/g, 'sqrt($1)')
    .replace(/\\implies/g, '=>')
    .replace(/\\in/g, 'in')
    .replace(/\\ge/g, '>=')
    .replace(/\\le/g, '<=')
    .replace(/\\neq/g, '!=')
    .replace(/\\times/g, 'x')
    .replace(/\\sin/g, 'sin')
    .replace(/\\cos/g, 'cos')
    .replace(/\\tan/g, 'tan')
    .replace(/\\theta/g, 'theta')
    .replace(/\\alpha/g, 'alpha')
    .replace(/\\beta/g, 'beta')
    .replace(/\\mu/g, 'mu')
    .replace(/\\eta/g, 'eta')
    .replace(/\\epsilon_0/g, 'eps_0')
    .replace(/\\pi/g, 'pi')
    .replace(/\\left|\\right/g, '')
    .replace(/\\xrightarrow\{([^}]*)\}/g, '-[$1]->')
    .replace(/[^\x20-\x7E\n\r\t]/g, '');
}

export function buildMaterialPDF(material: StudyMaterial): jsPDF {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;
  const usableWidth = pageWidth - margin * 2;
  let y = 16;

  // Top Branded Header Banner on Page 1
  doc.setFillColor(79, 70, 229); // Brand Indigo
  doc.rect(0, 0, pageWidth, 28, 'F');
  doc.setFillColor(124, 58, 237); // Violet accent stripe
  doc.rect(0, 26, pageWidth, 2, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('EduNexus — Academic PDF Notes', margin, 12);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text('Everything you need to learn. All in one place.  |  Developed by K.Nani', margin, 20);

  y = 38;

  // Category & Verification Pill
  doc.setFillColor(238, 242, 255);
  doc.roundedRect(margin, y - 5, usableWidth, 24, 3, 3, 'F');

  doc.setTextColor(67, 56, 202);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  const metaHeader = sanitizeText(
    `${material.category.toUpperCase()}  |  ${material.course}  |  ${material.subjectName}  |  ${material.materialType.replace('_', ' ').toUpperCase()}`
  );
  doc.text(metaHeader, margin + 4, y + 1);

  doc.setTextColor(51, 65, 85);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text(
    sanitizeText(`Board/Univ: ${material.boardOrUniversity}   •   Source: ${material.authorOrSource}`),
    margin + 4,
    y + 8
  );
  doc.text(
    sanitizeText(`Chapter/Unit: ${material.chapterTitle || 'Complete Syllabus Module'}   •   Status: ${material.verificationStatus.toUpperCase()}`),
    margin + 4,
    y + 14
  );

  y += 28;

  // Document Title
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  const titleLines = doc.splitTextToSize(sanitizeText(material.title), usableWidth);
  doc.text(titleLines, margin, y);
  y += titleLines.length * 7 + 2;

  // Description
  doc.setTextColor(71, 85, 105);
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(10);
  const descLines = doc.splitTextToSize(sanitizeText(material.description), usableWidth);
  doc.text(descLines, margin, y);
  y += descLines.length * 5 + 4;

  // Divider
  doc.setDrawColor(203, 213, 225);
  doc.line(margin, y, pageWidth - margin, y);
  y += 7;

  const ensureSpace = (neededHeight: number) => {
    if (y + neededHeight > pageHeight - 18) {
      doc.addPage();
      y = 18;
    }
  };

  // Parse and render contentBody cleanly
  const rawBody = material.contentBody || material.description;
  const lines = rawBody.split('\n');
  let inCodeBlock = false;

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();

    if (trimmed.startsWith('```')) {
      inCodeBlock = !inCodeBlock;
      y += 2;
      continue;
    }

    if (inCodeBlock) {
      ensureSpace(6);
      doc.setFillColor(241, 245, 249);
      const codeLines = doc.splitTextToSize(sanitizeText(rawLine), usableWidth - 6);
      doc.rect(margin, y - 3.5, usableWidth, codeLines.length * 4.8 + 2, 'F');
      doc.setFont('courier', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(30, 41, 59);
      doc.text(codeLines, margin + 3, y);
      y += codeLines.length * 4.8 + 2;
      continue;
    }

    if (!trimmed) {
      y += 3;
      continue;
    }

    if (trimmed.startsWith('# ')) {
      ensureSpace(12);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13.5);
      doc.setTextColor(49, 46, 129);
      const h1 = doc.splitTextToSize(sanitizeText(trimmed.replace(/^#\s+/, '')), usableWidth);
      doc.text(h1, margin, y);
      y += h1.length * 6 + 3;
    } else if (trimmed.startsWith('## ')) {
      ensureSpace(10);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11.5);
      doc.setTextColor(67, 56, 202);
      const h2 = doc.splitTextToSize(sanitizeText(trimmed.replace(/^##\s+/, '')), usableWidth);
      doc.text(h2, margin, y);
      y += h2.length * 5.5 + 2;
    } else if (trimmed.startsWith('### ') || trimmed.startsWith('#### ')) {
      ensureSpace(8);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(30, 41, 59);
      const h3 = doc.splitTextToSize(sanitizeText(trimmed.replace(/^#{3,4}\s+/, '')), usableWidth);
      doc.text(h3, margin, y);
      y += h3.length * 5 + 1.5;
    } else {
      const cleaned = sanitizeText(trimmed.replace(/\*\*/g, '').replace(/\*/g, ''));
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.8);
      doc.setTextColor(30, 41, 59);
      const bodyLines = doc.splitTextToSize(cleaned, usableWidth);
      ensureSpace(bodyLines.length * 5 + 2);
      doc.text(bodyLines, margin, y);
      y += bodyLines.length * 4.9 + 1.5;
    }
  }

  // Nursing educational disclaimer inside PDF
  if (material.category === 'nursing') {
    ensureSpace(24);
    y += 4;
    doc.setFillColor(255, 241, 242);
    doc.roundedRect(margin, y, usableWidth, 20, 2, 2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(190, 18, 60);
    doc.text('EDUCATIONAL & CLINICAL DISCLAIMER:', margin + 3, y + 5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    const disc = doc.splitTextToSize(
      'This PDF is strictly for nursing academic preparation. Follow clinical supervisors, physician directives, and institutional protocols in practice.',
      usableWidth - 6
    );
    doc.text(disc, margin + 3, y + 10);
  }

  // Page Footer on Every Page
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, pageHeight - 12, pageWidth - margin, pageHeight - 12);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text('EduNexus All-in-One Education App  •  Developed by K.Nani', margin, pageHeight - 7);
    doc.text(`Page ${i} of ${totalPages}`, pageWidth - margin - 20, pageHeight - 7);
  }

  return doc;
}

export function downloadMaterialPDF(material: StudyMaterial): void {
  const doc = buildMaterialPDF(material);
  const safeName = material.title
    .replace(/[^a-zA-Z0-9\s-_]/g, '')
    .trim()
    .replace(/\s+/g, '_')
    .slice(0, 60);
  doc.save(`EduNexus_${safeName || 'Study_Notes'}.pdf`);
}

export function getMaterialPDFBlobUrl(material: StudyMaterial): string {
  const doc = buildMaterialPDF(material);
  const blob = doc.output('blob');
  return URL.createObjectURL(blob);
}

export function downloadCompiledCoursePDF(programTitle: string, materials: StudyMaterial[]): void {
  if (materials.length === 0) return;
  const combined: StudyMaterial = {
    ...materials[0],
    title: `${programTitle} — Complete Full-Syllabus Master PDF`,
    description: `Compiled full-syllabus study bundle containing ${materials.length} verified modules across all units.`,
    course: programTitle,
    subjectName: `${programTitle} Full Syllabus`,
    chapterTitle: `Master Compilation (${materials.length} Modules)`,
    contentBody: materials
      .map((m, idx) => `# MODULE ${idx + 1}: ${m.title}\n\n${m.contentBody || m.description}\n\n---\n`)
      .join('\n')
  };
  downloadMaterialPDF(combined);
}
