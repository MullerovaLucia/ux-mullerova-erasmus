import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppState } from "../state/AppState";
import {
  COUNTRY_COUNT,
  SCHOOL_COUNT,
  countryEn,
  partnerCountries,
  partnerSchools,
  requiredDocuments,
} from "../data/mockData";
import { BlockTitle, Card, Checkbox, Chip, List, ListItem } from "konsta/react";
import { PrimaryButton } from "../components/PrimaryButton";
import { SecondaryButton, TextButton } from "../components/SecondaryButton";
import { InfoTip } from "../components/InfoTip";
import { PageHero } from "../components/PageHero";
import { Icon } from "../components/Icon";
import { Modal } from "../components/Modal";
import { Flag } from "../components/Flag";
import { DocHelp, SampleContent } from "../components/DocHelp";
import { useLang } from "../state/Language";

export function CallDetailPage() {
  const nav = useNavigate();
  const state = useAppState();
  const { t } = useLang();
  // Otvorená ukážka motivačného listu
  const [sample, setSample] = useState(false);
  const [country, setCountry] = useState<string | null>(null);
  const [reminder, setReminder] = useState(false);
  const [reminderOn, setReminderOn] = useState(false);
  const [reminderWhen, setReminderWhen] = useState("7");
  const [reminderHow, setReminderHow] = useState("bell-mail");
  const start = () => {
    if (state.loggedIn) {
      state.setApplicationStarted(true);
      nav("/prihlaska");
    } else {
      nav("/login?start=application");
    }
  };
  return (
    <>
      <PageHero
        compact
        back={{ to: "/vyzvy", label: t("Späť na výzvy", "Back to calls") }}
        title={t("Erasmus+ študijný pobyt 2027/28", "Erasmus+ study stay 2027/28")}
        subtitle={t("Prihlášku podaj do 10. 3. 2027.", "Apply by 10 March 2027.")}
        // Žltý štítok so zostávajúcimi dňami vpravo v páse (nie hneď pri texte).
        aside={<em className="days hero-days">{t("zostáva 136 dní", "136 days left")}</em>}
      />
      <div className="page content enter">
        <div className="detail-intro">
          <Card className="image-card" contentWrap={false}>
            {/* Vlastná fotka autorky (západ slnka s lietadlom). */}
            <img
              className="call-photo"
              src="/mesta/vyzva.jpg"
              alt={t("Západ slnka nad mestom a lietadlo na oblohe", "Sunset over a city with a plane in the sky")}
            />
            <h2>
              {t("O výzve", "About the call")}{" "}
              <InfoTip>
                {t(
                  "Výzva je časovo ohraničená možnosť podať si prihlášku.",
                  "A call is a limited period in which you can submit an application.",
                )}
              </InfoTip>
            </h2>
            {/* Text podľa výzvy na erasmus.tuke.sk (vlastnými slovami), bez opisu postupu prihlásenia. */}
            <p>
              {t(
                "Úsek zahraničných vzťahov a mobility TUKE vyhlasuje výzvu na semestrálny alebo ročný študijný pobyt na partnerskej univerzite v zahraničí v akademickom roku 2027/28. Výhodné pobyty ponúkajú aj univerzity aliancie Ulysseus, ktorej je TUKE súčasťou.",
                "The TUKE Office of International Relations and Mobility announces a call for a semester or year-long study stay at a partner university abroad in the academic year 2027/28. Universities of the Ulysseus alliance, which TUKE is part of, also offer attractive stays.",
              )}
            </p>
          </Card>
          <Card className="ready" contentWrap={false}>
            {/* Kľúčové údaje pri tlačidle – všetko na rozhodnutie (termín, dĺžka, grant) je na jednom mieste. */}
            <dl className="call-facts">
              <div>
                <dt>{t("Termín prihlášky", "Deadline")}</dt>
                <dd>{t("do 10. 3. 2027", "by 10 March 2027")}</dd>
              </div>
              <div>
                <dt>{t("Dĺžka", "Length")}</dt>
                <dd>{t("Jeden semester alebo celý akademický rok", "One semester or a full academic year")}</dd>
              </div>
              <div>
                <dt>{t("Pre koho", "Who")}</dt>
                <dd>{t("Študenti FEI (Bc., Ing., PhD.)", "FEI students (Bachelor’s, Master’s, PhD)")}</dd>
              </div>
              <div>
                <dt>{t("Kam", "Where")}</dt>
                <dd>
                  <a href="/destinacie" onClick={(e) => { e.preventDefault(); nav("/destinacie"); }}>{t("Pozrieť destinácie", "View destinations")}</a>
                </dd>
              </div>
              <div>
                <dt>{t("Grant", "Grant")}</dt>
                <dd>
                  {t("Mesačný príspevok podľa krajiny", "Monthly allowance by country")}
                </dd>
              </div>
            </dl>

            <PrimaryButton onClick={start} className="ready-start">
              {state.loggedIn
                ? t("Začať prihlášku", "Start application")
                : t("Prihlásiť sa a začať prihlášku", "Sign in and start application")}
            </PrimaryButton>
            {state.loggedIn && (
              <TextButton onClick={() => setReminder(true)}>
                {reminderOn
                  ? t("Upraviť pripomienku", "Edit reminder")
                  : t("Pripomenúť termín", "Remind me of the deadline")}
              </TextButton>
            )}
          </Card>
        </div>
        <section>
          <BlockTitle large>
            <span>
              {t("Kam môžeš ísť z FEI", "Where you can go from FEI")}{" "}
              <InfoTip>
                {t(
                  `${SCHOOL_COUNT} partnerských škôl v ${COUNTRY_COUNT} krajinách. Klikni na krajinu a uvidíš jej školy – vyberať si ich budeš až v prihláške.`,
                  `${SCHOOL_COUNT} partner schools in ${COUNTRY_COUNT} countries. Click a country to see its schools – you will choose them later in the application.`,
                )}
              </InfoTip>
            </span>
          </BlockTitle>
          {/* Obsah v karte, zarovnaný s nadpisom a ostatnými kartami. */}
          <Card className="dest-chips-card" contentWrap={false}>
            <div className="chips">
              {partnerCountries.map((c) => (
                <Chip
                  component="button"
                  {...{ type: "button" }}
                  onClick={() => setCountry(c.name)}
                  key={c.name}
                >
                  <Flag country={c.name} size={18} />
                  {t(c.name, countryEn[c.name] ?? c.name)} <span className="chip-count">{c.count}</span>
                </Chip>
              ))}
            </div>
            <div className="dest-chips-links">
              <TextButton onClick={() => nav("/destinacie")}>
                {t("Pozrieť destinácie na mape", "View destinations on the map")} ›
              </TextButton>
              {/* Skutočný zoznam zmlúv FEI na stránke TUKE (z neho sú aj dáta škôl v portáli). */}
              <a
                className="dest-link"
                href="https://info.erasmus.tuke.sk/agreements/fei/student"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("Zoznam bilaterálnych zmlúv FEI ↗", "List of FEI bilateral agreements ↗")}
              </a>
            </div>
          </Card>
        </section>
        <section>
          <BlockTitle large>{t("Príprava dokumentov", "Preparing documents")}</BlockTitle>
          <List strong inset>
            {requiredDocuments.map((d) => (
              <ListItem
                key={d.id}
                label
                title={t(d.title, d.en.title)}
                text={
                  <>
                    {t(d.note, d.en.note)}
                    <span className="doc-help-inline">
                      <DocHelp id={d.id} onSample={() => setSample(true)} />
                    </span>
                  </>
                }
                // Vzor / rada k dokumentu vpravo – rovnako ako v Prílohách
                after={<DocHelp id={d.id} onSample={() => setSample(true)} />}
                media={
                  <Checkbox component="span"
                    checked={state.preparedDocs.includes(d.id)}
                    onChange={() => state.togglePreparedDoc(d.id)}
                  />
                }
              />
            ))}
          </List>
        </section>
        <section>
          <BlockTitle large>{t("Ako fakulta vyberá študentov", "How the faculty selects students")}</BlockTitle>
          <List strong inset className="criteria">
            {[
              ["Študijné výsledky", "Study results", 25],
              ["Jazyková spôsobilosť", "Language skills", 25],
              ["Motivačný list v angličtine", "Motivation letter in English", 10],
              ["Angažovanosť pre fakultu", "Involvement in faculty life", 15],
            ].map((c) => (
              <ListItem
                key={c[0]}
                title={t(String(c[0]), String(c[1]))}
                after={t(`max. ${c[2]} b`, `max. ${c[2]} pts`)}
              />
            ))}
          </List>
          {/* Celé kritériá výberu FEI pre študijný pobyt (PDF) – otvoria sa v novej karte. */}
          <p className="criteria-link">
            <a href="/vzory/kriteria_vyberu_studium.pdf" target="_blank" rel="noopener noreferrer">
              {t("Podrobné kritériá ↗", "Detailed criteria ↗")}
            </a>
          </p>
        </section>
      </div>
      {sample && (
        <Modal title={t("Ukážka: motivačný list", "Example: motivation letter")} onClose={() => setSample(false)}>
          <SampleContent />
          <div className="modal-actions">
            <PrimaryButton onClick={() => setSample(false)}>{t("Zavrieť", "Close")}</PrimaryButton>
          </div>
        </Modal>
      )}
      {country && (
        <Modal
          title={`${t("Partnerské školy", "Partner schools")} – ${t(country, countryEn[country] ?? country)}`}
          onClose={() => setCountry(null)}
        >
          <List strong inset>
            {partnerSchools
              .filter((s) => s.country === country)
              .map((s) => (
                <ListItem
                  key={s.id}
                  title={s.name}
                  subtitle={`${s.code} · ${s.levels.join(", ")}`}
                  after={
                    <a
                      href={`https://www.google.com/search?q=${encodeURIComponent(s.name)}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {t("Web školy", "School website")}
                    </a>
                  }
                />
              ))}
          </List>
        </Modal>
      )}
      {reminder && (
        <Modal title={t("Pripomienka termínu", "Deadline reminder")} onClose={() => setReminder(false)}>
          {/* Bez prepínača a bez rozbaľovacích zoznamov: voľby ako „pilulky“, pod nimi tlačidlo Zapnúť / Vypnúť. */}
          {[
            {
              label: t("Kedy", "When"),
              value: reminderWhen,
              set: setReminderWhen,
              options: [
                ["7", t("7 dní pred", "7 days before")],
                ["3", t("3 dni pred", "3 days before")],
                ["1", t("1 deň pred", "1 day before")],
              ],
            },
            {
              label: t("Ako", "How"),
              value: reminderHow,
              set: setReminderHow,
              options: [
                ["bell-mail", t("Zvonček a e-mail", "Bell and e-mail")],
                ["mail", t("Len e-mail", "E-mail only")],
                ["sms", "SMS"],
              ],
            },
          ].map((group) => (
            <div className="reminder-group" role="radiogroup" aria-label={group.label} key={group.label}>
              <span className="reminder-label">{group.label}</span>
              <div className="reminder-options">
                {group.options.map(([value, text]) => (
                  <button
                    type="button"
                    role="radio"
                    aria-checked={group.value === value}
                    key={value}
                    className="country-chip"
                    onClick={() => group.set(value)}
                  >
                    {text}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <div className="modal-actions">
            {reminderOn ? (
              <SecondaryButton
                onClick={() => {
                  setReminderOn(false);
                  setReminder(false);
                }}
              >
                {t("Vypnúť pripomienku", "Turn off reminder")}
              </SecondaryButton>
            ) : (
              <PrimaryButton
                onClick={() => {
                  setReminderOn(true);
                  setReminder(false);
                }}
              >
                {t("Zapnúť pripomienku", "Turn on reminder")}
              </PrimaryButton>
            )}
          </div>
        </Modal>
      )}
    </>
  );
}
