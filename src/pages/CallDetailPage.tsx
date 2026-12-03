import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppState } from "../state/AppState";
import { countries, countryEn, partnerSchools, requiredDocuments } from "../data/mockData";
import { BlockTitle, Card, Checkbox, Chip, List, ListInput, ListItem, Toggle } from "konsta/react";
import { PrimaryButton } from "../components/PrimaryButton";
import { TextButton } from "../components/SecondaryButton";
import { InfoTip } from "../components/InfoTip";
import { PageHero } from "../components/PageHero";
import { Icon } from "../components/Icon";
import { Modal } from "../components/Modal";
import { CityIllustration } from "../components/CityIllustration";
import { Flag } from "../components/Flag";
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
            <CityIllustration small />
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
            <a href="#granty">{t("Granty pre študentov", "Grants for students")}</a>
          </Card>
          <Card className="ready" contentWrap={false}>
            <span className="icon-tile primary">
              <Icon name="check" />
            </span>
            <h2>{t("Máš všetko pripravené?", "Do you have everything ready?")}</h2>
            <p>
              {t(
                "Krajinu a školy si vyberieš v 1. časti prihlášky. Prihláška sa ukladá automaticky.",
                "You choose the country and schools in part 1 of the application. The application saves automatically.",
              )}
            </p>
            <PrimaryButton onClick={start}>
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
          <p>{t("35 partnerských škôl v 17 krajinách.", "35 partner schools in 17 countries.")}</p>
          <div className="chips">
            {countries.map((c) => {
              const active = c.startsWith("Španielsko") || c.startsWith("Portugalsko");
              return (
                <Chip
                  component="button"
                  outline={!active}
                  {...{ type: "button", disabled: !active }}
                  onClick={() => active && setCountry(c.split(" ")[0])}
                  key={c}
                >
                  {t(c, `${countryEn[c.split(" ")[0]]} ${c.split(" ")[1]}`)}
                </Chip>
              );
            })}
          </div>
          <a className="text-link" href="#zmluvy">
            {t("Zoznam bilaterálnych zmlúv FEI (PDF)", "List of FEI bilateral agreements (PDF)")}
          </a>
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
                media={<Checkbox />}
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
                  media={<Flag country={s.country} />}
                  title={s.name}
                  subtitle={t(s.city, s.cityEn)}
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
