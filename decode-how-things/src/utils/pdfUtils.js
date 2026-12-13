const WINANSI_MAP = {
  '\u2018': '\\221',
  '\u2019': '\\222',
  '\u201c': '\\223',
  '\u201d': '\\224',
  '\u2022': '\\225',
  '\u2013': '\\226',
  '\u2014': '\\227',
  '\u00b7': '\\267',
  '\u2192': '->',
  '\u2794': '->',
  '\u2190': '<-',
  '\u2194': '<->',
  '\u2248': '~',
  '\u2265': '>=',
  '\u2264': '<=',
  '\u2260': '!=',
  '\u00d7': 'x',
  '\u00f7': '/',
  '\u2212': '-',
  '\u00b2': '^2',
  '\u00b3': '^3',
  '\u00a0': ' ',
};

export function sanitizePdfText(raw) {
  const cleaned = String(raw || '').replace(/==([^=]+)==/g, '$1');
  let out = '';
  for (const ch of cleaned) {
    if (WINANSI_MAP[ch]) {
      out += WINANSI_MAP[ch];
    } else if (ch === '\\') {
      out += '\\\\';
    } else if (ch === '(') {
      out += '\\(';
    } else if (ch === ')') {
      out += '\\)';
    } else {
      const code = ch.charCodeAt(0);
      if (code >= 32 && code <= 126) {
        out += ch;
      } else if (code >= 160 && code <= 255) {
        out += `\\${code.toString(8).padStart(3, '0')}`;
      } else if (ch === '\t') {
        out += '  ';
      } else if (ch === '\n' || ch === '\r') {
        out += ' ';
      }
    }
  }
  return out;
}

export function assemblePdfBytes(pages, pageWidth, pageHeight) {
  const objects = [];
  const pageObjIds = [];

  objects[1] = '<< /Type /Catalog /Pages 2 0 R >>';
  objects[3] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>';
  objects[4] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>';
  objects[5] = '<< /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding >>';

  let nextId = 6;
  for (const cmds of pages) {
    const contentId = nextId++;
    const pageId = nextId++;
    const stream = cmds.join('\n');
    objects[contentId] = `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`;
    objects[pageId] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> >> /Contents ${contentId} 0 R >>`;
    pageObjIds.push(pageId);
  }

  objects[2] = `<< /Type /Pages /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageObjIds.length} >>`;

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (let id = 1; id < objects.length; id += 1) {
    offsets[id] = pdf.length;
    pdf += `${id} 0 obj\n${objects[id]}\nendobj\n`;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length}\n`;
  pdf += '0000000000 65535 f \n';
  for (let id = 1; id < objects.length; id += 1) {
    pdf += `${String(offsets[id]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  const bytes = new Uint8Array(pdf.length);
  for (let i = 0; i < pdf.length; i += 1) {
    bytes[i] = pdf.charCodeAt(i) & 0xff;
  }
  return bytes;
}

export function downloadPdfBytes(bytes, filename) {
  const blob = new Blob([bytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
