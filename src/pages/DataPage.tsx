import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppState } from "../state/AppState";
import { Block, BlockTitle, List, ListInput, ListItem, Radio } from "konsta/react";
import { PrimaryButton } from "../components/PrimaryButton";
import { PageHero } from "../components/PageHero";
import { ApplicationSteps } from "../components/ApplicationSteps";
import { Icon } from "../components/Icon";
import { useLang } from "../state/Language";
import { studyLanguages } from "../data/languages";

export function DataPage() {
  const nav = useNavigate();
  const { t } = useLang();
  const s = useAppState();
  // Ak sa študent vráti na Údaje, uvidí, čo už vyplnil.
  const saved = s.applicationData;
  const [phone, setPhone] = useState(saved.phone);
  const [activities, setActivities] = useState(saved.activities);
  const [attempted, setAttempted] = useState(false);
  // Ako študent doloží jazykovú úroveň: sebahodnotenie alebo certifikát.
  const [proof, setProof] = useState<"self" | "cert">(saved.proof);
  // Jazyk, v ktorom bude študent v zahraničí študovať, a jeho úroveň (stupnica A1–C2 ako v prihláške TUKE).
  const [language, setLanguage] = useState(saved.language);
  const [level, setLevel] = useState(saved.level);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setAttempted(true);
    if (phone.trim()) {
      s.setApplicationData({ phone: phone.trim(), language, level, proof, activities });
      s.setDataComplete(true);
      nav("/prihlaska");
    }
  };
  return (
    <>
      <PageHero
        back={{ to: "/prihlaska", label: t("Prihláška", "Application") }}
        aside={<ApplicationSteps current={1} />}
        title={t("Údaje", "Details")}
        subtitle={t(
          "Údaje sú vyplnené z TUKE. Skontroluj ich a doplň, čo chýba.",
          "Your details are filled in from TUKE. Check them and fill in what is missing.",
        )}
      />
      <div className="page content">
        <form className="data-form" onSubmit={submit} noValidate>
          {/* 1. Údaje z TUKE – len na kontrolu */}
          <BlockTitle>{t("Údaje z TUKE", "Details from TUKE")}</BlockTitle>
          <List strong inset>
            <ListItem header={t("Meno a priezvisko", "Full name")} title={s.userName} />
            <ListItem
              header={t("Fakulta", "Faculty")}
              title={t("Fakulta elektrotechniky a informatiky", "Faculty of Electrical Engineering and Informatics")}
            />
            <ListItem
              header={t("Študijný program", "Study programme")}
              title={t("Informatika, 3. ročník Bc.", "Computer Science, Bachelor’s, year 3")}
            />
            <ListItem header={t("Vážený študijný priemer", "Weighted grade average")} title="95,48" />
            <ListItem header="E-mail" title={s.email} />
          </List>
          <p className="data-note">
            {t("Nesedí niečo?", "Something wrong?")}{" "}
            <a href="mailto:studijne.fei@tuke.sk">
              {t("Napíš študijnému oddeleniu", "Write to the study department")}
            </a>
          </p>

          {/* 2. Čo treba doplniť – telefón a jazyk, všetko v jednej karte */}
          <BlockTitle>
            {t("Doplň", "Fill in")}
            <span className="data-required-note">
              <span className="required">*</span> {t("povinné", "required")}
            </span>
          </BlockTitle>
          <List strong inset>
            <ListInput
              label={
                <>
                  {t("Telefónne číslo", "Phone number")} <span className="required">*</span>
                </>
              }
              type="tel"
              placeholder={t("Zadaj telefónne číslo", "Enter your phone number")}
              info={t("Napr. +421 912 345 678", "E.g. +421 912 345 678")}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              // Chýbajúce pole len zafarbíme načerveno – text chyby je pri tlačidle Hotovo.
              inputClassName={attempted && !phone ? "input-missing" : undefined}
              inputId="phone"
            />
            {/* Jazyk a úroveň ako pilulky (bez systémového rozbaľovacieho zoznamu), všetky možnosti vidno naraz. */}
            <li className="pill-field">
              <span className="pill-field-label" id="lang-label">
                {t("Jazyk, v ktorom budeš študovať", "Language you will study in")} <span className="required">*</span>
              </span>
              <div className="reminder-options" role="radiogroup" aria-labelledby="lang-label">
                {studyLanguages.map(([value, sk, en]) => (
                  <button
                    type="button"
                    role="radio"
                    aria-checked={language === value}
                    key={value}
                    className="country-chip"
                    onClick={() => setLanguage(value)}
                  >
                    {t(sk, en)}
                  </button>
                ))}
              </div>
            </li>
            <li className="pill-field">
              <span className="pill-field-label" id="level-label">
                {t("Tvoja úroveň", "Your level")} <span className="required">*</span>
              </span>
              <div className="reminder-options" role="radiogroup" aria-labelledby="level-label">
                {["A1", "A2", "B1", "B2", "C1", "C2"].map((value) => (
                  <button
                    type="button"
                    role="radio"
                    aria-checked={level === value}
                    key={value}
                    className="country-chip level-chip"
                    onClick={() => setLevel(value)}
                  >
                    {value}
                  </button>
                ))}
              </div>
            </li>
          </List>

          {/* 3. Doloženie úrovne – rovnaký nadpis ako ostatné časti, nie odsadený text */}
          <fieldset className="radio-group">
            <legend className="sr-only">{t("Ako vieš úroveň doložiť?", "How can you prove your level?")}</legend>
            <BlockTitle aria-hidden="true">
              <span>
                {t("Ako vieš úroveň doložiť?", "How can you prove your level?")} <span className="required">*</span>
              </span>
            </BlockTitle>
            <List strong inset>
              <ListItem
                label
                title={t("Sebahodnotenie", "Self-assessment")}
                media={
                  <Radio component="span" name="language" checked={proof === "self"} onChange={() => setProof("self")} />
                }
              />
              <ListItem
                label
                title={t("Mám jazykový certifikát", "I have a language certificate")}
                media={<Radio component="span" name="language" checked={proof === "cert"} onChange={() => setProof("cert")} />}
              />
            </List>
            {/* Pri sebahodnotení odkaz na európsku tabuľku úrovní A1–C2 (Europass). */}
            {proof === "self" && (
              <p className="data-note cert-note">
                <Icon name="info" size={17} />
                <span>
                  {t("Svoju úroveň si urči podľa ", "Determine your level using the ")}
                  <a
                    href="https://europass.europa.eu/en/common-european-framework-reference-language-skills"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("tabuľky úrovní A1–C2 ↗", "A1–C2 self-assessment grid ↗")}
                  </a>
                  .
                </span>
              </p>
            )}
            {/* Pri certifikáte vysvetlíme, aký môže byť (erasmus.tuke.sk – Ako sa prihlásiť; „maturita sa nepočíta“
                je z Kritérií výberu FEI pre študijný pobyt). */}
            {proof === "cert" && (
              <p className="data-note cert-note">
                <Icon name="info" size={17} />
                <span>
                  {t(
                    "Certifikát musí dokladať znalosť jazyka, v ktorom budeš na mobilite študovať – napr. Cambridge (FCE, CAE), IELTS, TOEFL alebo štátna jazyková skúška. Maturitné vysvedčenie sa za certifikát nepovažuje. Nahráš ho v časti Prílohy.",
                    "The certificate must prove your knowledge of the language you will study in during the mobility – e.g. Cambridge (FCE, CAE), IELTS, TOEFL or a state language exam. A school-leaving certificate is not accepted as a certificate. You upload it in the Attachments part.",
                  )}
                </span>
              </p>
            )}
          </fieldset>

          {/* 4. Nepovinné */}
          <BlockTitle>{t("Aktivity (nepovinné)", "Activities (optional)")}</BlockTitle>
          <List strong inset>
            <ListInput
              label={t("Čomu sa venuješ popri škole", "What you do besides your studies")}
              type="textarea"
              placeholder={t(
                "Napr. dobrovoľníctvo, súťaže, reprezentácia univerzity",
                "E.g. volunteering, competitions, representing the university",
              )}
              inputClassName="min-h-24"
              value={activities}
              onChange={(e) => setActivities(e.target.value)}
            />
          </List>
          {/* Chyba sa ukáže pri tlačidle Hotovo – tam, kde študent práve je. Odkaz ho presunie k poľu. */}
          {attempted && !phone && (
            <Block strong inset className="form-error" role="alert">
              <Icon name="info" />
              <span>
                {t("Ešte treba vyplniť telefónne číslo.", "Your phone number still needs to be filled in.")}{" "}
                <button
                  type="button"
                  className="error-link"
                  onClick={() => document.getElementById("phone")?.focus()}
                >
                  {t("Prejsť na pole", "Go to the field")}
                </button>
              </span>
            </Block>
          )}
          <div className="form-actions">
            <PrimaryButton type="submit">{t("Hotovo", "Done")}</PrimaryButton>
          </div>
        </form>
      </div>
    </>
  );
}
