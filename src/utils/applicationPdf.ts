// Vytvorí jedno PDF: 1. strana = prihláška (údaje, školy, zoznam príloh), za ňou všetky nahraté prílohy.
// Všetko beží v prehliadači (knižnica pdf-lib), nič sa neposiela na server.
import { PDFDocument, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import type { ApplicationData, UploadedDocument } from "../state/AppState";
import { requiredDocuments } from "../data/mockData";
import { languageName } from "../data/languages";

type Input = {
  userName: string;
  email: string;
  schools: { name: string; country: string; code: string }[];
  data: ApplicationData;
  documents: Record<string, UploadedDocument>;
  number: string;
  date: string;
};

const A4 = { w: 595.28, h: 841.89 };
const BROWN = rgb(0.545, 0.369, 0.204); // #8b5e34
const DARK = rgb(0.18, 0.12, 0.08);
const GREY = rgb(0.42, 0.38, 0.35);

export async function buildApplicationPdf(input: Input): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  pdf.registerFontkit(fontkit);
  // Písmo Inter (licencia OFL) – štandardné písma PDF nevedia slovenskú diakritiku.
  const [regBytes, boldBytes] = await Promise.all([
    fetch("/fonts/Inter-Regular.ttf").then((r) => r.arrayBuffer()),
    fetch("/fonts/Inter-Bold.ttf").then((r) => r.arrayBuffer()),
  ]);
  const font = await pdf.embedFont(regBytes);
  const bold = await pdf.embedFont(boldBytes);
  pdf.setTitle(`Prihláška Erasmus+ ${input.number}`);
  pdf.setAuthor(input.userName);

  // ---------- 1. strana: prihláška ----------
  const page = pdf.addPage([A4.w, A4.h]);
  const margin = 56;
  let y = A4.h - margin;
  const text = (t: string, opts: { size?: number; f?: PDFFont; color?: ReturnType<typeof rgb>; x?: number } = {}) => {
    const size = opts.size ?? 11;
    const f = opts.f ?? font;
    // jednoduché zalamovanie riadkov podľa šírky strany
    const maxW = A4.w - margin * 2 - ((opts.x ?? margin) - margin);
    const words = t.split(" ");
    let line = "";
    for (const w of words) {
      const test = line ? `${line} ${w}` : w;
      if (f.widthOfTextAtSize(test, size) > maxW && line) {
        page.drawText(line, { x: opts.x ?? margin, y, size, font: f, color: opts.color ?? DARK });
        y -= size * 1.45;
        line = w;
      } else line = test;
    }
    page.drawText(line, { x: opts.x ?? margin, y, size, font: f, color: opts.color ?? DARK });
    y -= size * 1.45;
  };
  const heading = (t: string) => {
    y -= 10;
    text(t, { size: 13, f: bold, color: BROWN });
    page.drawLine({ start: { x: margin, y: y + 8 }, end: { x: A4.w - margin, y: y + 8 }, thickness: 0.6, color: rgb(0.9, 0.85, 0.8) });
    y -= 4;
  };
  const row = (label: string, value: string) => {
    page.drawText(label, { x: margin, y, size: 10, font, color: GREY });
    const yBefore = y;
    text(value, { x: margin + 150 });
    if (y === yBefore) y -= 15;
  };

  // hlavička (hnedý pás)
  page.drawRectangle({ x: 0, y: A4.h - 110, width: A4.w, height: 110, color: rgb(0.18, 0.12, 0.08) });
  page.drawText("Erasmus+ TUKE · FEI", { x: margin, y: A4.h - 45, size: 11, font, color: rgb(0.85, 0.8, 0.75) });
  page.drawText("Prihláška na študijný pobyt 2027/28", { x: margin, y: A4.h - 72, size: 20, font: bold, color: rgb(1, 1, 1) });
  page.drawText(`Číslo prihlášky ${input.number} · odoslaná ${input.date}`, {
    x: margin,
    y: A4.h - 94,
    size: 10,
    font,
    color: rgb(0.85, 0.8, 0.75),
  });
  y = A4.h - 140;

  heading("Študent");
  row("Meno a priezvisko", input.userName);
  row("E-mail", input.email);
  row("Telefón", input.data.phone || "–");
  row("Fakulta", "Fakulta elektrotechniky a informatiky");
  row("Študijný program", "Informatika, 3. ročník Bc.");

  heading("Jazyk");
  row("Jazyk štúdia", `${languageName(input.data.language)} – úroveň ${input.data.level}`);
  row("Doklad o úrovni", input.data.proof === "cert" ? "Jazykový certifikát" : "Sebahodnotenie");

  heading("Vybrané školy (podľa priority)");
  if (input.schools.length === 0) text("–");
  input.schools.forEach((s, i) => text(`${i + 1}. ${s.name} – ${s.country} (${s.code})`));

  if (input.data.activities.trim()) {
    heading("Aktivity");
    text(input.data.activities.trim());
  }

  heading("Prílohy");
  requiredDocuments.forEach((d) => {
    const up = input.documents[d.id];
    text(`• ${d.title}${up ? ` – ${up.name}` : " – chýba"}`);
  });

  y -= 18;
  text("Študent potvrdil, že uvedené údaje sú pravdivé.", { size: 10, color: GREY });
  drawFooter(page, font, 1);

  // ---------- ďalšie strany: prílohy ----------
  for (const d of requiredDocuments) {
    const up = input.documents[d.id];
    if (!up?.url) continue;
    try {
      const bytes = await fetch(up.url).then((r) => r.arrayBuffer());
      if (up.type === "application/pdf") {
        const src = await PDFDocument.load(bytes, { ignoreEncryption: true });
        const pages = await pdf.copyPages(src, src.getPageIndices());
        pages.forEach((p) => pdf.addPage(p));
      } else if (up.type?.startsWith("image/")) {
        const img = up.type === "image/png" ? await pdf.embedPng(bytes) : await pdf.embedJpg(bytes);
        const p = pdf.addPage([A4.w, A4.h]);
        p.drawText(d.title, { x: margin, y: A4.h - 40, size: 10, font: bold, color: BROWN });
        // obrázok prispôsobený strane so zachovaním pomeru strán
        const maxW = A4.w - margin * 2;
        const maxH = A4.h - 100;
        const scale = Math.min(maxW / img.width, maxH / img.height, 1);
        const w = img.width * scale;
        const h = img.height * scale;
        p.drawImage(img, { x: (A4.w - w) / 2, y: A4.h - 60 - h, width: w, height: h });
      }
    } catch {
      // Poškodený alebo chránený súbor – v PDF ostane aspoň v zozname príloh na 1. strane.
    }
  }
  return pdf.save();
}

function drawFooter(page: PDFPage, font: PDFFont, n: number) {
  page.drawText(`Erasmus+ TUKE – prototyp portálu · strana ${n}`, {
    x: 56,
    y: 30,
    size: 8,
    font,
    color: rgb(0.6, 0.55, 0.5),
  });
}

// Stiahne hotové PDF ako súbor.
export function downloadPdf(bytes: Uint8Array, fileName: string) {
  const blob = new Blob([bytes as BlobPart], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

// Spoločné pre stránku Stav aj Prehľad: z aktuálneho stavu aplikácie vytvorí a stiahne PDF prihlášky.
export async function downloadApplication(state: {
  userName: string;
  email: string;
  schools: { name: string; country: string; code: string }[];
  applicationData: ApplicationData;
  documents: Record<string, UploadedDocument>;
}) {
  const date = new Intl.DateTimeFormat("sk-SK", { day: "numeric", month: "long", year: "numeric" }).format(new Date());
  const bytes = await buildApplicationPdf({
    userName: state.userName,
    email: state.email,
    schools: state.schools,
    data: state.applicationData,
    documents: state.documents,
    number: "ER-2027-0458",
    date,
  });
  downloadPdf(bytes, "prihlaska-ER-2027-0458.pdf");
}
