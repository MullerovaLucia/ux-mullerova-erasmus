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
import { BlockTitle, Card, Checkbox, Chip, List, ListInput, ListItem, Toggle } from "konsta/react";
import { PrimaryButton } from "../components/PrimaryButton";
import { TextButton } from "../components/SecondaryButton";
import { InfoTip } from "../components/InfoTip";
import { PageHero } from "../components/PageHero";
import { Icon } from "../components/Icon";
import { Modal } from "../components/Modal";
import { useLang } from "../state/Language";

export function CallDetailPage() {
  const nav = useNavigate();
  const state = useAppState();
  const { t } = useLang();
  const [country, setCountry] = useState<string | null>(null);
  const [reminder, setReminder] = useState(false);
  const [reminderOn, setReminderOn] = useState(false);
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
        subtitle={
          <>
            <span>{t("Prihlášku podaj do 10. 3. 2027.", "Apply by 10 March 2027.")}</span>{" "}
            <em className="days">{t("zostáva 136 dní", "136 days left")}</em>
          </>
        }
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
            <p>
              {t(
                "Semestrálny alebo ročný študijný pobyt na partnerskej univerzite v zahraničí. Vyberieš si školy, vyplníš údaje a priložíš dokumenty.",
                "A semester or year-long study stay at a partner university abroad. You choose schools, fill in your details and attach documents.",
              )}
            </p>
            {/* Kľúčové údaje – len to, čo už v aplikácii je (počty škôl, termín, grant zo Zhrnutia). */}
            <dl className="call-facts">
              <div>
                <dt>{t("Pre koho", "Who")}</dt>
                <dd>{t("Študenti FEI (Bc., Ing., PhD.)", "FEI students (Bachelor’s, Master’s, PhD)")}</dd>
              </div>
              <div>
                <dt>{t("Kam", "Where")}</dt>
                <dd>
                  {t(
                    `${SCHOOL_COUNT} partnerských škôl v ${COUNTRY_COUNT} krajinách`,
                    `${SCHOOL_COUNT} partner schools in ${COUNTRY_COUNT} countries`,
                  )}{" "}
                  · <a href="/destinacie" onClick={(e) => { e.preventDefault(); nav("/destinacie"); }}>{t("Pozrieť destinácie", "View destinations")}</a>
                </dd>
              </div>
              <div>
                <dt>{t("Dĺžka", "Length")}</dt>
                <dd>{t("Jeden semester alebo celý akademický rok", "One semester or a full academic year")}</dd>
              </div>
              <div>
                <dt>{t("Termín prihlášky", "Deadline")}</dt>
                <dd>{t("do 10. 3. 2027", "by 10 March 2027")}</dd>
              </div>
              <div>
                <dt>{t("Grant", "Grant")}</dt>
                <dd>
                  {t(
                    "Mesačný príspevok podľa krajiny, napr. Španielsko 606 € mesačne (sadzby TUKE 2026/27)",
                    "Monthly allowance by country, e.g. Spain €606 per month (TUKE rates 2026/27)",
                  )}{" "}
                  · <a href="#granty">{t("Granty pre študentov", "Grants for students")}</a>
                </dd>
              </div>
            </dl>
          </Card>
          <Card className="ready" contentWrap={false}>
            {/* Len hlavná akcia: veľké tlačidlo a pod ním pripomienka termínu. */}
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
                  "Bilaterálna zmluva je dohoda medzi TUKE a partnerskou školou, ktorá umožňuje výmenu študentov.",
                  "A bilateral agreement is a contract between TUKE and a partner school that allows student exchange.",
                )}
              </InfoTip>
            </span>
          </BlockTitle>
          {/* Obsah v karte, zarovnaný s nadpisom a ostatnými kartami. */}
          <Card className="dest-chips-card" contentWrap={false}>
            <p className="dest-chips-intro">
              {t(
                `${SCHOOL_COUNT} partnerských škôl v ${COUNTRY_COUNT} krajinách. Klikni na krajinu a uvidíš jej školy.`,
                `${SCHOOL_COUNT} partner schools in ${COUNTRY_COUNT} countries. Click a country to see its schools.`,
              )}
            </p>
            <p className="dest-chips-note">
              <Icon name="info" size={16} />
              {t(
                "Školy si zatiaľ nevyberáš – vyberieš ich až v 1. časti prihlášky.",
                "You don’t choose schools yet – you will choose them in part 1 of the application.",
              )}
            </p>
            <div className="chips">
              {partnerCountries.map((c) => (
                <Chip
                  component="button"
                  {...{ type: "button" }}
                  onClick={() => setCountry(c.name)}
                  key={c.name}
                >
                  {t(c.name, countryEn[c.name] ?? c.name)} {c.count}
                </Chip>
              ))}
            </div>
            <div className="dest-chips-links">
              <TextButton onClick={() => nav("/destinacie")}>
                {t("Pozrieť destinácie na mape", "View destinations on the map")} ›
              </TextButton>
              <a className="dest-link" href="#zmluvy">
                {t("Zoznam bilaterálnych zmlúv FEI (PDF)", "List of FEI bilateral agreements (PDF)")} ›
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
                text={t(d.note, d.en.note)}
                media={
                  <Checkbox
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
        </section>
      </div>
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
          <List strong inset>
            <ListItem
              label
              title={t("Pripomienka", "Reminder")}
              text={t("Upozorníme ťa pred uzávierkou.", "We will remind you before the deadline.")}
              after={
                <Toggle checked={reminderOn} onChange={(e) => setReminderOn(e.target.checked)} />
              }
            />
            <ListInput label={t("Kedy", "When")} type="select" dropdown defaultValue="7">
              <option value="7">{t("7 dní pred termínom", "7 days before the deadline")}</option>
              <option value="3">{t("3 dni pred termínom", "3 days before the deadline")}</option>
              <option value="1">{t("1 deň pred termínom", "1 day before the deadline")}</option>
            </ListInput>
            <ListInput label={t("Ako", "How")} type="select" dropdown>
              <option>{t("Zvonček a e-mail", "Bell and e-mail")}</option>
              <option>{t("Len e-mail", "E-mail only")}</option>
              <option>SMS</option>
            </ListInput>
          </List>
          <PrimaryButton
            onClick={() => {
              setReminderOn(true);
              setReminder(false);
            }}
          >
            {t("Uložiť", "Save")}
          </PrimaryButton>
          {reminderOn && (
            <TextButton
              danger
              onClick={() => {
                setReminderOn(false);
                setReminder(false);
              }}
            >
              {t("Vypnúť pripomienku", "Turn off reminder")}
            </TextButton>
          )}
        </Modal>
      )}
    </>
  );
}
