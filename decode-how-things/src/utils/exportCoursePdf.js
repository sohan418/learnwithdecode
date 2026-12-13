import { assemblePdfBytes, downloadPdfBytes, sanitizePdfText } from './pdfUtils';

const PAGE_WIDTH = 595.28; // A4 width in pt
const PAGE_HEIGHT = 841.89; // A4 height in pt
const MARGIN_X = 46;
const MARGIN_TOP = 54;
const MARGIN_BOTTOM = 52;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2;

function wrapLines(text, maxWidthPt, fontSize, isMono = false) {
  const clean = String(text || '').replace(/==([^=]+)==/g, '$1').trim();
  if (!clean) return [];
  const avgCharWidth = fontSize * (isMono ? 0.6 : 0.51);
  const maxChars = Math.max(18, Math.floor(maxWidthPt / avgCharWidth));

  const paragraphs = clean.split(/\r?\n/);
  const lines = [];

  for (const para of paragraphs) {
    if (!para.trim()) {
      lines.push('');
      continue;
    }
    const words = para.split(/\s+/);
    let current = '';
    for (const word of words) {
      if (!current) {
        current = word;
      } else if (current.length + 1 + word.length <= maxChars) {
        current += ` ${word}`;
      } else {
        lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
  }
  return lines;
}

class PdfDocBuilder {
  constructor(trackTitle) {
    this.trackTitle = trackTitle;
    this.pages = [];
    this.current = [];
    this.y = PAGE_HEIGHT - MARGIN_TOP;
    this.newPage();
  }

  newPage() {
    if (this.current.length > 0 || this.pages.length === 0) {
      this.current = [];
      this.pages.push(this.current);
    }
    this.y = PAGE_HEIGHT - MARGIN_TOP;
  }

  ensureSpace(heightPt) {
    if (this.y - heightPt < MARGIN_BOTTOM) {
      this.newPage();
    }
  }

  drawRect(x, topY, w, h, rgbFill) {
    const bottomY = topY - h;
    const [r, g, b] = rgbFill;
    this.current.push(
      `q ${r} ${g} ${b} rg ${x.toFixed(2)} ${bottomY.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re f Q`
    );
  }

  drawLine(x1, y1, x2, y2, rgb = [0.82, 0.85, 0.9], width = 0.75) {
    const [r, g, b] = rgb;
    this.current.push(
      `q ${width} w ${r} ${g} ${b} RG ${x1.toFixed(2)} ${y1.toFixed(2)} m ${x2.toFixed(2)} ${y2.toFixed(2)} l S Q`
    );
  }

  drawTextLine(text, x, y, { font = 'F1', size = 10.5, rgb = [0.06, 0.09, 0.16] } = {}) {
    const [r, g, b] = rgb;
    const safe = sanitizePdfText(text);
    this.current.push(
      `BT /${font} ${size} Tf ${r} ${g} ${b} rg 1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm (${safe}) Tj ET`
    );
  }

  addParagraph(text, options = {}) {
    const {
      x = MARGIN_X,
      maxWidth = CONTENT_WIDTH,
      font = 'F1',
      size = 10.5,
      lineHeight = 14.5,
      rgb = [0.15, 0.2, 0.28],
      spaceAfter = 5,
      isMono = false,
    } = options;

    const lines = wrapLines(text, maxWidth, size, isMono);
    for (const line of lines) {
      this.ensureSpace(lineHeight);
      if (line) {
        this.drawTextLine(line, x, this.y, { font, size, rgb });
      }
      this.y -= lineHeight;
    }
    this.y -= spaceAfter;
  }

  addBox(label, text, { bg, accent, textRgb = [0.12, 0.16, 0.24], isCode = false } = {}) {
    const size = isCode ? 8.8 : 9.6;
    const lineHeight = isCode ? 12.2 : 13.5;
    const padX = 12;
    const padY = 8;
    const innerWidth = CONTENT_WIDTH - padX * 2 - 4;
    const bodyLines = isCode
      ? String(text || '').split(/\r?\n/).flatMap((l) => wrapLines(l || ' ', innerWidth, size, true))
      : wrapLines(text, innerWidth, size, false);

    const headerHeight = label ? lineHeight + 2 : 0;
    const totalHeight = padY * 2 + headerHeight + bodyLines.length * lineHeight;

    if (totalHeight > 320) {
      if (label) {
        this.addParagraph(label, { font: 'F2', size: 9.5, rgb: accent, spaceAfter: 2 });
      }
      for (const line of bodyLines) {
        this.ensureSpace(lineHeight + 4);
        this.drawRect(MARGIN_X, this.y + 9, CONTENT_WIDTH, lineHeight, bg);
        this.drawRect(MARGIN_X, this.y + 9, 3, lineHeight, accent);
        this.drawTextLine(line, MARGIN_X + padX, this.y, {
          font: isCode ? 'F3' : 'F1',
          size,
          rgb: textRgb,
        });
        this.y -= lineHeight;
      }
      this.y -= 6;
      return;
    }

    this.ensureSpace(totalHeight + 6);
    const boxTop = this.y + 8;
    this.drawRect(MARGIN_X, boxTop, CONTENT_WIDTH, totalHeight, bg);
    this.drawRect(MARGIN_X, boxTop, 3.5, totalHeight, accent);

    let cursorY = boxTop - padY - size + 1;
    if (label) {
      this.drawTextLine(label, MARGIN_X + padX, cursorY, { font: 'F2', size: 9.5, rgb: accent });
      cursorY -= lineHeight + 2;
    }
    for (const line of bodyLines) {
      this.drawTextLine(line, MARGIN_X + padX, cursorY, {
        font: isCode ? 'F3' : 'F1',
        size,
        rgb: textRgb,
      });
      cursorY -= lineHeight;
    }
    this.y = boxTop - totalHeight - 8;
  }

  buildBytes() {
    const totalPages = this.pages.length;
    this.pages.forEach((cmds, idx) => {
      const footerY = 26;
      cmds.push(
        `q 0.6 w 0.85 0.87 0.92 RG ${MARGIN_X} ${footerY + 12} m ${PAGE_WIDTH - MARGIN_X} ${footerY + 12} l S Q`
      );
      const leftLabel = sanitizePdfText(`Decode Study Guide · ${this.trackTitle}`);
      const rightLabel = sanitizePdfText(`Page ${idx + 1} of ${totalPages}`);
      cmds.push(
        `BT /F1 8.5 Tf 0.42 0.46 0.55 rg 1 0 0 1 ${MARGIN_X} ${footerY} Tm (${leftLabel}) Tj ET`
      );
      cmds.push(
        `BT /F1 8.5 Tf 0.42 0.46 0.55 rg 1 0 0 1 ${PAGE_WIDTH - MARGIN_X - 58} ${footerY} Tm (${rightLabel}) Tj ET`
      );
    });

    return assemblePdfBytes(this.pages, PAGE_WIDTH, PAGE_HEIGHT);
  }
}

export function exportCourseAsPdf(track, localizeFn, language = 'en') {
  if (!track) return false;

  const doc = new PdfDocBuilder(track.title);

  doc.drawRect(MARGIN_X, doc.y + 10, CONTENT_WIDTH, 4, [0.31, 0.27, 0.9]);
  doc.y -= 6;
  doc.addParagraph(track.title, {
    font: 'F2',
    size: 19,
    lineHeight: 23,
    rgb: [0.12, 0.11, 0.29],
    spaceAfter: 3,
  });
  doc.addParagraph(
    `Decode AI Learning Platform · ${track.difficulty} · ${track.lessons.length} Lessons (~${track.estimatedMinutes} min)`,
    { font: 'F2', size: 9.5, lineHeight: 13, rgb: [0.31, 0.27, 0.9], spaceAfter: 6 }
  );
  if (track.description) {
    doc.addParagraph(track.description, {
      font: 'F1',
      size: 10,
      lineHeight: 14,
      rgb: [0.28, 0.33, 0.41],
      spaceAfter: 8,
    });
  }

  if (track.outcomes?.length) {
    const outcomeText = track.outcomes.map((o) => `• ${o}`).join('\n');
    doc.addBox('What You Will Learn', outcomeText, {
      bg: [0.96, 0.97, 0.99],
      accent: [0.31, 0.27, 0.9],
    });
  }

  const modules =
    track.modules || [{ title: 'Course Lessons', lessonIds: track.lessons.map((l) => l.id) }];

  for (const mod of modules) {
    const lessons = mod.lessonIds
      .map((id) => track.lessons.find((l) => l.id === id))
      .filter(Boolean)
      .map((raw) => localizeFn(raw, language));

    doc.ensureSpace(42);
    doc.y -= 4;
    doc.addParagraph(mod.title, {
      font: 'F2',
      size: 14,
      lineHeight: 18,
      rgb: [0.31, 0.27, 0.9],
      spaceAfter: 2,
    });
    doc.drawLine(MARGIN_X, doc.y + 4, PAGE_WIDTH - MARGIN_X, doc.y + 4, [0.85, 0.87, 0.92], 0.9);
    doc.y -= 10;

    lessons.forEach((lesson, idx) => {
      doc.ensureSpace(44);
      doc.addParagraph(`${idx + 1}. ${lesson.title} (${lesson.duration})`, {
        font: 'F2',
        size: 12,
        lineHeight: 16,
        rgb: [0.06, 0.09, 0.16],
        spaceAfter: 2,
      });
      if (lesson.summary) {
        doc.addParagraph(lesson.summary, {
          font: 'F1',
          size: 9.8,
          lineHeight: 13.5,
          rgb: [0.35, 0.4, 0.48],
          spaceAfter: 6,
        });
      }

      lesson.steps.forEach((step, sIdx) => {
        doc.ensureSpace(32);
        doc.addParagraph(`Step ${sIdx + 1}: ${step.title}`, {
          x: MARGIN_X + 8,
          maxWidth: CONTENT_WIDTH - 8,
          font: 'F2',
          size: 10.5,
          lineHeight: 14,
          rgb: [0.12, 0.16, 0.24],
          spaceAfter: 2,
        });

        if (step.body) {
          doc.addParagraph(step.body, {
            x: MARGIN_X + 8,
            maxWidth: CONTENT_WIDTH - 8,
            font: 'F1',
            size: 10,
            lineHeight: 14,
            rgb: [0.18, 0.23, 0.3],
            spaceAfter: 4,
          });
        }

        if (step.highlights?.length) {
          doc.addBox('Remember', step.highlights.map((h) => `• ${h}`).join('\n'), {
            bg: [1.0, 0.98, 0.92],
            accent: [0.85, 0.47, 0.02],
          });
        }

        if (step.example) {
          doc.addBox('Real-World Example', step.example, {
            bg: [0.93, 0.99, 0.96],
            accent: [0.02, 0.59, 0.41],
          });
        }

        if (step.callout) {
          doc.addBox('Key Insight', step.callout, {
            bg: [0.93, 0.95, 1.0],
            accent: [0.31, 0.27, 0.9],
          });
        }

        if (step.code) {
          doc.addBox(step.codeTitle || 'Code Example', step.code, {
            bg: [0.07, 0.1, 0.16],
            accent: [0.38, 0.4, 0.95],
            textRgb: [0.89, 0.93, 0.98],
            isCode: true,
          });
        }
      });

      if (lesson.interviewQuestions?.length) {
        const qaLines = lesson.interviewQuestions
          .map((q) => `Q: ${q.question}\nShort Answer: ${q.shortAnswer}`)
          .join('\n\n');
        doc.addBox(`Interview Q&A (${lesson.interviewQuestions.length})`, qaLines, {
          bg: [0.95, 0.96, 0.98],
          accent: [0.28, 0.33, 0.41],
        });
      }
    });
  }

  const pdfBytes = doc.buildBytes();
  downloadPdfBytes(pdfBytes, `${track.id}-study-guide.pdf`);
  return true;
}
