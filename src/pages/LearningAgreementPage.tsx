import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Card, List, ListInput } from "konsta/react";
import { PageHero } from "../components/PageHero";
import { Modal } from "../components/Modal";
import { PrimaryButton } from "../components/PrimaryButton";
import { SecondaryButton } from "../components/SecondaryButton";
import { Icon } from "../components/Icon";
import { feiCourses, LA_TOTAL, type FeiCourse, type LaCourse } from "../data/learningAgreement";
import { useAppState } from "../state/AppState";
import { useLang } from "../state/Language";

// Zápis ECTS po slovensky (4,5) / anglicky (4.5).
export const ectsText = (n: number, lang: "sk" | "en") => (lang === "sk" ? String(n).replace(".", ",") : String(n));

// PP02 – Learning Agreement (Figma K13): ku každému predmetu FEI študent vyberie náhradu na partnerskej škole.
// Výber v okne zdola (rovnaké okno ako pripomienka v Detaile výzvy); ak predmet v ponuke nie je, pridá vlastný.
// change = úprava počas mobility: vychádza z odoslaných predmetov, zmeny sa uložia až po odoslaní.
export function LearningAgreementPage({ change = false }: { change?: boolean }) {
  const nav = useNavigate();
  const { t, lang } = useLang();
  const { schools, learningAgreement, setLearningAgreement } = useAppState();
  const school = schools[0]?.name ?? t("partnerská škola", "partner school");
  // Pri zmene pracujeme s kópiou (draft); pôvodný Learning Agreement ostane, kým zmenu neodošle.
  const closed = change ? learningAgreement.closed : undefined;
  const closedCourse = feiCourses.find((c) => c.id === closed);
  const closedName = closed ? learningAgreement.picks[closed]?.name : undefined;
  const [draft, setDraft] = useState<Record<string, LaCourse>>(() => {
    const copy = { ...learningAgreement.picks };
    // predmet, ktorý sa neotvoril, treba vybrať znova
    if (closed) delete copy[closed];
    return copy;
  });
  const picks = change ? draft : learningAgreement.picks;
  const changed = change && feiCourses.some((c) => draft[c.id]?.name !== learningAgreement.picks[c.id]?.name);
  const [open, setOpen] = useState<FeiCourse | null>(null);
  const [custom, setCustom] = useState(false);
  const [form, setForm] = useState({ name: "", code: "", ects: "", syllabus: "" });
  const [tried, setTried] = useState(false);

  // Pokryté = súčet ECTS vybraných náhrad (nie kreditov FEI) – napr. 4 ECTS za 6-kreditový predmet pokryje len 4.
  const covered = feiCourses.reduce((sum, c) => sum + (picks[c.id]?.ects ?? 0), 0);
  const missing = feiCourses.filter((c) => !picks[c.id]).length;
  const short = Math.max(0, LA_TOTAL - covered);
  const canSubmit = missing === 0 && short === 0 && (!change || changed);
  const close = () => {
    setOpen(null);
    setCustom(false);
    setTried(false);
  };
  const pick = (course: LaCourse) => {
    if (!open) return;
    if (change) setDraft((old) => ({ ...old, [open.id]: course }));
    else setLearningAgreement((old) => ({ ...old, picks: { ...old.picks, [open.id]: course } }));
    close();
  };
  const ects = Number(form.ects.replace(",", "."));
  const formOk = form.name.trim() !== "" && ects > 0 && ects <= 30;
  const addCustom = () => {
    setTried(true);
    if (!formOk) return;
    pick({
      name: form.name.trim(),
      ects,
      lang: "",
      langEn: "",
      custom: true,
      code: form.code.trim(),
      syllabus: form.syllabus.trim(),
    });
    setForm({ name: "", code: "", ects: "", syllabus: "" });
  };
  const submit = () => {
    setLearningAgreement((old) =>
      change
        ? {
            picks: draft,
            submittedAt: old.submittedAt,
            change: {
              at: new Date().toISOString(),
              items: feiCourses
                .filter((c) => draft[c.id]?.name !== old.picks[c.id]?.name)
                .map((c) => `${old.picks[c.id]?.name ?? "–"} → ${draft[c.id]?.name}`),
            },
          }
        : { ...old, submittedAt: new Date().toISOString() },
    );
    nav("/learning-agreement/stav");
  };
  // ponuka: predmety, ktoré sa už v minulosti uznali, sú navrchu
  const offers = open
    ? [...open.offers]
        // predmet, ktorý sa neotvoril, už v ponuke nie je
        .filter((o) => !(open.id === closed && o.name === closedName))
        .sort((a, b) => Number(!!b.recognised) - Number(!!a.recognised))
    : [];

  return (
    <>
      <PageHero
        back={change ? { to: "/learning-agreement/stav", label: "Learning Agreement" } : { to: "/prehlad", label: t("Prehľad", "Overview") }}
        eyebrow={change ? t("Počas mobility", "During mobility") : t("Pred mobilitou", "Before mobility")}
        title={change ? t("Zmena Learning Agreementu", "Learning Agreement change") : "Learning Agreement"}
        subtitle={`${school} – ${t("zimný semester 2027/28", "winter semester 2027/28")}`}
      />
      <div className="page content">
        <Card className="la-card" contentWrap={false}>
          <h2>
            {change
              ? t("Zmena Learning Agreementu", "Learning Agreement change")
              : t("Tvoj plán na FEI a náhrada na partnerskej škole", "Your FEI plan and replacements at the partner school")}
          </h2>
          <p className="la-intro">
            {change && closedCourse ? t(
              `${closedName} sa tento semester neotvára. Vyber za ${closedCourse.name} inú náhradu, ostatné predmety ostávajú.`,
              `${closedName} is not running this semester. Choose another replacement for ${closedCourse.nameEn}; the other courses stay.`,
            ) : change ? t(
              "Ak sa predmet na partnerskej škole neotvára alebo sa ti mení rozvrh, vyber inú náhradu. Zmenu schváli TUKE aj partnerská škola.",
              "If a course at the partner school is not running or your timetable changes, choose another replacement. TUKE and the partner school approve the change.",
            ) : t(
              "Ku každému predmetu z FEI vyber predmet na partnerskej škole, za ktorý sa ti uzná.",
              "For each FEI course, choose a course at the partner school that will be recognised for it.",
            )}
          </p>
          <div className="la-table" role="table" aria-label="Learning Agreement">
            <div className="la-row la-head" role="row">
              <span role="columnheader">{t("Tvoj plán na FEI (zimný semester, 3. roč. Bc.)", "Your FEI plan (winter semester, year 3 Bc.)")}</span>
              <span role="columnheader">{t("Náhrada na partnerskej škole", "Replacement at the partner school")}</span>
            </div>
            {feiCourses.map((c) => {
              const p = picks[c.id];
              return (
                <div className="la-row" role="row" key={c.id}>
                  <span role="cell" className="la-fei">
                    <b>{t(c.name, c.nameEn)}</b>
                    <small>{c.credits} {t("kreditov", "credits")}</small>
                  </span>
                  <span role="cell">
                    {/* PS3: náhrada, ktorá sa neotvorila – pôvodný názov a červené upozornenie nad výberom */}
                    {c.id === closed && !p && (
                      <span className="la-closed">
                        <b>{closedName}</b>
                        <small role="alert">
                          ⚠ {t("Neotvára sa tento semester. Vyber novú náhradu.", "Not running this semester. Choose a new replacement.")}
                        </small>
                      </span>
                    )}
                    <button
                      type="button"
                      className={`la-select ${p ? "picked" : ""} ${c.id === closed && !p ? "la-select-error" : ""}`}
                      onClick={() => setOpen(c)}
                      aria-label={`${t("Náhrada za", "Replacement for")} ${t(c.name, c.nameEn)}: ${p ? p.name : t("nevybraná", "not chosen")}`}
                    >
                      {p ? (
                        <span>
                          <b>{p.name}</b>
                          <small>
                            {ectsText(p.ects, lang)} ECTS
                            {p.custom
                              ? ` · ${t("vlastný – schváli koordinátor", "own – approved by coordinator")}`
                              : ` · ${t(p.lang, p.langEn)}`}
                            {change && p.name !== learningAgreement.picks[c.id]?.name && ` · ${t("nová náhrada", "new replacement")}`}
                          </small>
                        </span>
                      ) : (
                        <span className="la-placeholder">
                          {c.id === closed ? t("Vybrať novú náhradu", "Choose a new replacement") : t("Vybrať predmet", "Choose a course")}
                        </span>
                      )}
                      <Icon name="chevron" size={18} />
                    </button>
                  </span>
                </div>
              );
            })}
          </div>
          <div className="la-footer">
            <b>
              {t("Pokryté", "Covered")}: {ectsText(covered, lang)} {t("z", "of")} {LA_TOTAL} {t("kreditov", "credits")}
            </b>
            {!canSubmit && (
              <span className={`la-hint ${missing === 0 && short > 0 ? "la-error" : ""}`} aria-live="polite">
                {missing > 0 && closedCourse && !picks[closedCourse.id]
                  ? t(`Vyber novú náhradu za ${closedCourse.name}.`, `Choose a new replacement for ${closedCourse.nameEn}.`)
                  : missing > 0
                  ? `${t("Vyber náhradu ku všetkým predmetom", "Choose a replacement for every course")} (${t("chýba", "missing")} ${missing}).`
                  : short === 0
                  ? t("Zmeň aspoň jeden predmet.", "Change at least one course.")
                  : t(
                      `${short >= 2 && short <= 4 && Number.isInteger(short) ? "Chýbajú" : "Chýba"} ešte ${ectsText(short, lang)} ${
                        short === 1 ? "kredit" : short >= 2 && short <= 4 && Number.isInteger(short) ? "kredity" : "kreditov"
                      }. Pri predmete s menej ECTS vyber iný alebo pridaj vlastný.`,
                      `${ectsText(short, lang)} credits are still missing. For a course with fewer ECTS, choose another or add your own.`,
                    )}
              </span>
            )}
            <PrimaryButton disabled={!canSubmit} onClick={submit}>
              {change ? t("Odoslať zmenu na schválenie", "Send change for approval") : t("Odoslať na schválenie", "Send for approval")}
            </PrimaryButton>
          </div>
        </Card>

        {/* Pomoc: rovnaká karta koordinátora ako na Prehľade. */}
        <Card className="coordinator-card la-help" contentWrap={false}>
          <span className="icon-tile soft" aria-hidden="true">
            <Icon name="mail" />
          </span>
          <div>
            <h2>{t("Máš problém s výberom predmetov?", "Having trouble choosing courses?")}</h2>
            <p>
              {t(
                "Ak predmet nevieš nájsť, nesedia kredity alebo si nevieš rady, napíš koordinátorovi Erasmus+ na FEI.",
                "If you can’t find a course, the credits don’t add up or you’re not sure what to do, write to the Erasmus+ coordinator at FEI.",
              )}
            </p>
            <a className="coordinator-mail" href="mailto:erasmus.fei@tuke.sk">
              erasmus.fei@tuke.sk
            </a>
          </div>
          <Button tonal rounded large inline className="coordinator-btn" href="mailto:erasmus.fei@tuke.sk?subject=Learning%20Agreement">
            {t("Napísať e-mail", "Write an e-mail")}
          </Button>
        </Card>
      </div>

      {open && !custom && (
        <Modal title={`${t("Náhrada za", "Replacement for")} ${t(open.name, open.nameEn)}`} onClose={close}>
          <p className="la-modal-intro">
            {t(`Predmety na ${school} v zimnom semestri 2027/28.`, `Courses at ${school} in the winter semester 2027/28.`)}
          </p>
          <div className="la-offers">
            {offers.map((o) => (
              <button
                type="button"
                key={o.name}
                className={`la-offer ${picks[open.id]?.name === o.name ? "selected" : ""}`}
                aria-pressed={picks[open.id]?.name === o.name}
                onClick={() => pick(o)}
              >
                <b>{o.name}</b>
                <small>
                  {ectsText(o.ects, lang)} ECTS · {t(o.lang, o.langEn)}
                </small>
                {o.desc && <span>{t(o.desc, o.descEn ?? o.desc)}</span>}
                {o.recognised && (
                  <em className="la-badge">
                    <Icon name="check" size={14} /> {t("uznaný v minulosti", "recognised before")}
                  </em>
                )}
              </button>
            ))}
            <button type="button" className="la-offer la-add" onClick={() => setCustom(true)}>
              + {t("Predmet nie je v ponuke – pridať vlastný", "Course not listed – add your own")}
            </button>
          </div>
          <div className="modal-actions">
            <SecondaryButton onClick={close}>{t("Zrušiť", "Cancel")}</SecondaryButton>
          </div>
        </Modal>
      )}

      {open && custom && (
        <Modal title={`${t("Vlastný predmet za", "Own course for")} ${t(open.name, open.nameEn)}`} onClose={close}>
          <p className="la-modal-intro">
            {t("Predmet, ktorý nie je v ponuke. Musí ho schváliť koordinátor FEI.", "A course that is not listed. It must be approved by the FEI coordinator.")}
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              addCustom();
            }}
          >
            <List strong inset className="la-form">
              <ListInput
                label={t("Názov predmetu", "Course name")}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder={t("napr. Cloud Computing", "e.g. Cloud Computing")}
                error={tried && !form.name.trim() ? t("Zadaj názov predmetu.", "Enter the course name.") : undefined}
              />
              <ListInput
                label={t("Kód predmetu (nepovinné)", "Course code (optional)")}
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value })}
                placeholder={t("napr. CS-305", "e.g. CS-305")}
              />
              <ListInput
                label={t("Počet ECTS", "ECTS credits")}
                value={form.ects}
                inputMode="decimal"
                onChange={(e) => setForm({ ...form, ects: e.target.value })}
                placeholder={t("napr. 6", "e.g. 6")}
                error={tried && !(ects > 0 && ects <= 30) ? t("Zadaj počet ECTS (číslo, napr. 6).", "Enter ECTS credits (a number, e.g. 6).") : undefined}
              />
              <ListInput
                label={t("Odkaz na sylabus (nepovinné)", "Link to syllabus (optional)")}
                type="url"
                value={form.syllabus}
                onChange={(e) => setForm({ ...form, syllabus: e.target.value })}
                placeholder="https://"
              />
            </List>
            <div className="modal-actions">
              <SecondaryButton onClick={() => { setCustom(false); setTried(false); }}>{t("Späť", "Back")}</SecondaryButton>
              <PrimaryButton type="submit">{t("Pridať predmet", "Add course")}</PrimaryButton>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}
