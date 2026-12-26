import type { Brief } from "./brief";
import { planSheet } from "@/content/plan-v1";

/**
 * The one-page brief as a PDF, written in the browser with no library (about 4 KB of code).
 *
 * It uses the PDF standard fonts (Times for the headline, Helvetica for the rest), which every
 * reader has, so nothing is embedded and the file stays a few KB. The site's own faces (Newsreader
 * and IBM Plex Sans) would need a font-embedding library; see the note in the thread.
 */

// Helvetica advance widths (per 1000 em) for ASCII 32..126, from the standard AFM
const HELV = [
  278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556,
  556, 556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833,
  722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556,
  556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334,
  260, 334, 584,
];

/** Folds text to WinAnsi: smart quotes and dashes to their WinAnsi codes, anything else unknown to "?". */
function winAnsi(s: string) {
  const map: Record<string, number> = {
    "\u2018": 0x91,
    "\u2019": 0x92,
    "\u201c": 0x93,
    "\u201d": 0x94,
    "\u2013": 0x96,
    "\u2014": 0x97,
    "\u2022": 0x95,
    "\u20ac": 0x80,
  };
  let out = "";
  for (const ch of s) {
    const c = ch.codePointAt(0)!;
    if (map[ch]) out += String.fromCharCode(map[ch]);
    else if (c >= 32 && c <= 255 && c !== 127) out += ch;
    else if (c === 10) out += " ";
    else out += "?";
  }
  return out;
}
const esc = (s: string) =>
  [...s]
    .map((ch) => {
      const c = ch.charCodeAt(0);
      if (ch === "\\" || ch === "(" || ch === ")") return "\\" + ch;
      if (c > 126) return "\\" + c.toString(8).padStart(3, "0");
      return ch;
    })
    .join("");
const width = (s: string, size: number, bold = false) =>
  ([...s].reduce((w, ch) => {
    const c = ch.charCodeAt(0);
    return w + (c >= 32 && c <= 126 ? HELV[c - 32] : 556);
  }, 0) *
    size *
    (bold ? 1.06 : 1)) /
  1000;

function wrap(text: string, size: number, max: number, bold = false) {
  const lines: string[] = [];
  // \u0000 separates list items: each starts on its own line
  for (const para of text.split("\u0000")) {
    let line = "";
    for (const word of winAnsi(para).split(/\s+/).filter(Boolean)) {
      const next = line ? `${line} ${word}` : word;
      if (width(next, size, bold) <= max || !line) line = next;
      else {
        lines.push(line);
        line = word;
      }
    }
    if (line) lines.push(line);
  }
  return lines;
}

export function briefPdf(
  b: Brief,
  extra: { company?: string; note?: string; document?: string; stories?: string[]; date?: Date },
): Blob {
  const W = 595.28,
    H = 841.89,
    M = 56,
    COL = 168,
    TEXT = W - M - COL - M;
  const ops: string[] = [];
  const t = (x: number, y: number, s: string, font: "F1" | "F2" | "F3", size: number, rgb = "0.071 0.118 0.231") =>
    ops.push(`BT /${font} ${size} Tf ${rgb} rg ${x.toFixed(2)} ${y.toFixed(2)} Td (${esc(winAnsi(s))}) Tj ET`);

  // the navy band, the wordmark, the title and the date
  ops.push("0.051 0.129 0.286 rg 0 " + (H - 150).toFixed(2) + " " + W.toFixed(2) + " 150 re f");
  t(M, H - 56, "In2IT EBS", "F3", 11, "1 1 1");
  const date = (extra.date ?? new Date()).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  t(W - M - width(date, 10), H - 56, date, "F2", 10, "0.639 0.796 0.902");
  t(M, H - 112, planSheet.title, "F1", 34, "1 1 1");
  const co = extra.company?.trim() || planSheet.companyEmpty;
  t(M, H - 134, co, "F2", 12, "0.639 0.796 0.902");

  const rows: [string, string][] = [
    [planSheet.rows.change, b.change.join("\u0000")],
    [planSheet.rows.driver, b.driver],
    [planSheet.rows.start, b.start],
    [planSheet.rows.region, b.region],
    [planSheet.rows.industry, b.industry],
    [planSheet.rows.practices, b.practices.map((p) => p.label).join("\u0000")],
    [planSheet.rows.starts, b.starts.map((s) => s.label).join("\u0000")],
    [planSheet.rows.tracks, b.tracks.map((k) => `${k.label} (${k.term})`).join("\u0000")],
    [planSheet.rows.stories, (extra.stories ?? []).join("\u0000")],
    [planSheet.rows.document, extra.document ?? ""],
    [planSheet.rows.note, extra.note ?? ""],
  ];
  let y = H - 200;
  for (const [label, value] of rows) {
    if (!value.trim()) continue;
    const lines = wrap(value, 11, TEXT);
    const need = Math.max(1, lines.length) * 16 + 22;
    if (y - need < 90) break; // one page: a very long note is cut, the full text goes with the enquiry
    ops.push(`0.85 0.87 0.9 RG 0.6 w ${M} ${(y + 14).toFixed(2)} m ${(W - M).toFixed(2)} ${(y + 14).toFixed(2)} l S`);
    t(M, y - 2, label.toUpperCase(), "F3", 7.5, "0.353 0.392 0.471");
    lines.forEach((l, i) => t(M + COL, y - 2 - i * 16, l, "F2", 11));
    y -= need;
  }

  t(M, 48, planSheet.footer, "F2", 9, "0.353 0.392 0.471");

  const stream = ops.join("\n");
  const objs = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R /F3 7 0 R >> >> >>`,
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Times-Bold /Encoding /WinAnsiEncoding >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
    `<< /Title (${esc(winAnsi(`${planSheet.title}: ${co}`))}) /Producer (in2itebs.com) >>`,
  ];
  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [];
  objs.forEach((o, i) => {
    offsets.push(pdf.length);
    pdf += `${i + 1} 0 obj\n${o}\nendobj\n`;
  });
  const xref = pdf.length;
  pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
  for (const off of offsets) pdf += `${String(off).padStart(10, "0")} 00000 n \n`;
  pdf += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R /Info ${objs.length} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  // every character is below 256 (escaped above 126), so one char is one byte
  const bytes = new Uint8Array(pdf.length);
  for (let i = 0; i < pdf.length; i++) bytes[i] = pdf.charCodeAt(i) & 0xff;
  return new Blob([bytes], { type: "application/pdf" });
}
