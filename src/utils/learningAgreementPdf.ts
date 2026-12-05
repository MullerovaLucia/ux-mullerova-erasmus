// PDF s Learning Agreementom (1 strana): študent, partnerská škola a tabuľka predmetov FEI → náhrada.
import { PDFDocument, rgb } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import { feiCourses, LA_TOTAL } from "../data/learningAgreement";
import type { LearningAgreement } from "../state/AppState";
import { downloadPdf } from "./applicationPdf";

const A4 = { w: 595.28, h: 841.89 };
const BROWN = rgb(0.545, 0.369, 0.204);
const DARK = rgb(0.18, 0.12, 0.08);
const GREY = rgb(0.42, 0.38, 0.35);
const LINE = rgb(0.9, 0.85, 0.8);

export async function downloadLearningAgreement(state: {
  userName: string;
  email: string;
  schools: { name: string; code: string }[];
  learningAgreement: LearningAgreement;
}) {
  const pdf = await PDFDocument.create();
  pdf.registerFontkit(fontkit);
  const [regBytes, boldBytes] = await Promise.all([
    fetch("/fonts/Inter-Regular.ttf").then((r) => r.arrayBuffer()),
    fetch("/fonts/Inter-Bold.ttf").then((r) => r.arrayBuffer()),
  ]);
  const font = await pdf.embedFont(regBytes);
  const bold = await pdf.embedFont(boldBytes);
  pdf.setTitle("Learning Agreement");
  pdf.setAuthor(state.userName);
  const page = pdf.addPage([A4.w, A4.h]);
  const m = 56;
  const school = state.schools[0];
  const date = new Intl.DateTimeFormat("sk-SK", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(state.learningAgreement.submittedAt ?? Date.now()),
  );

  page.drawRectangle({ x: 0, y: A4.h - 110, width: A4.w, height: 110, color: DARK });
  page.drawText("Erasmus+ TUKE · FEI", { x: m, y: A4.h - 45, size: 11, font, color: rgb(0.85, 0.8, 0.75) });
  page.drawText("Learning Agreement – zimný semester 2027/28", { x: m, y: A4.h - 72, size: 18, font: bold, color: rgb(1, 1, 1) });
  page.drawText(`Odoslaný na schválenie ${date}`, { x: m, y: A4.h - 94, size: 10, font, color: rgb(0.85, 0.8, 0.75) });

  let y = A4.h - 145;
  const row = (label: string, value: string) => {
    page.drawText(label, { x: m, y, size: 10, font, color: GREY });
    page.drawText(value, { x: m + 130, y, size: 11, font, color: DARK });
    y -= 18;
  };
  row("Študent", state.userName);
  row("E-mail", state.email);
  row("Študijný program", "Informatika, 3. ročník Bc. (FEI TUKE)");
  if (school) row("Partnerská škola", `${school.name} (${school.code})`.slice(0, 70));

  // tabuľka predmetov
  y -= 16;
  const colB = m + 245;
  page.drawText("Predmet FEI", { x: m, y, size: 10, font: bold, color: BROWN });
  page.drawText("Náhrada na partnerskej škole", { x: colB, y, size: 10, font: bold, color: BROWN });
  y -= 8;
  page.drawLine({ start: { x: m, y }, end: { x: A4.w - m, y }, thickness: 0.8, color: LINE });
  y -= 18;
  for (const c of feiCourses) {
    const p = state.learningAgreement.picks[c.id];
    page.drawText(c.name, { x: m, y, size: 11, font: bold, color: DARK });
    page.drawText(p?.name ?? "–", { x: colB, y, size: 11, font: bold, color: DARK });
    y -= 14;
    page.drawText(`${c.credits} kreditov`, { x: m, y, size: 9, font, color: GREY });
    if (p) {
      const extra = p.custom ? ` · vlastný predmet${p.code ? ` (${p.code})` : ""} – schvaľuje koordinátor` : ` · ${p.lang}`;
      page.drawText(`${String(p.ects).replace(".", ",")} ECTS${extra}`, { x: colB, y, size: 9, font, color: GREY });
    }
    y -= 10;
    page.drawLine({ start: { x: m, y }, end: { x: A4.w - m, y }, thickness: 0.5, color: LINE });
    y -= 18;
  }
  const ects = feiCourses.reduce((s, c) => s + (state.learningAgreement.picks[c.id]?.ects ?? 0), 0);
  page.drawText(`Spolu: ${LA_TOTAL} kreditov na FEI · ${String(ects).replace(".", ",")} ECTS na partnerskej škole`, {
    x: m,
    y,
    size: 10,
    font: bold,
    color: DARK,
  });
  y -= 40;
  page.drawText("Stav: čaká na schválenie na FEI, potom na podpis partnerskej školy.", { x: m, y, size: 10, font, color: GREY });
  page.drawText("Erasmus+ TUKE – prototyp (UX, FEI TUKE)", { x: m, y: 30, size: 8, font, color: GREY });
  downloadPdf(await pdf.save(), "learning-agreement.pdf");
}
