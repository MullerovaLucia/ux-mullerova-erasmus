import { Fragment, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Badge, Block, BlockTitle, Card, List, ListItem } from "konsta/react";
import { ButtonListItem } from "../components/ButtonListItem";
import { TextButton } from "../components/SecondaryButton";
import { PrimaryButton } from "../components/PrimaryButton";
import { Icon } from "../components/Icon";
import { Slideshow } from "../components/Slideshow";
import { firstName, useAppState } from "../state/AppState";
import { useLang } from "../state/Language";

// Fázy mobility zobrazené v úvodnej karte (aktuálna je prvá).
// Každá položka: [názov SK, popis SK, názov EN, popis EN].
const phases = [
  ["Prihláška", "Vyplníš prihlášku a vyberieš si školy.", "Application", "Fill in the application and choose schools."],
  ["Pred mobilitou", "Dohodneš si predmety, poistenie a grant.", "Before mobility", "Agree on courses, insurance and the grant."],
  ["Počas mobility", "Potvrdíš príchod a riešiš zmeny predmetov.", "During mobility", "Confirm your arrival and handle course changes."],
  ["Po mobilite", "Odovzdáš potvrdenia a dáš si uznať predmety.", "After mobility", "Hand in confirmations and get courses recognised."],
];

// Kroky prihlášky (zoznam v štýle iOS). `needs` = počet dokumentov v „Čo budeš potrebovať“.
const applicationSteps = [
  {
    title: "Prihláška",
    text: "Vyplníš prihlášku a vyberieš si školy.",
    when: "Kedy: do 10. 3. 2027.",
    en: { title: "Application", text: "Fill in the application and choose schools.", when: "When: by 10 March 2027." },
    needs: 5,
  },
  {
    title: "Výberové konanie",
    text: "Fakulta posúdi prihlášky podľa kritérií výberu.",
    when: "Kedy: v marci 2027.",
    en: { title: "Selection", text: "The faculty assesses applications by the selection criteria.", when: "When: in March 2027." },
    needs: 3,
  },
  {
    title: "Nominácia na univerzitu",
    text: "Fakulta ťa nominuje na partnerskú univerzitu.",
    when: "Kedy: do konca apríla 2027.",
    en: { title: "Nomination to the university", text: "The faculty nominates you to the partner university.", when: "When: by the end of April 2027." },
    needs: 2,
  },
] as const;

// [názov SK, popis SK, počet dokumentov, názov EN, popis EN]
const nextPhases = [
  ["Pred mobilitou", "Dohodneš si predmety, vybavíš poistenie a podpíšeš zmluvu o grante.", 3, "Before mobility", "Agree on courses, arrange insurance and sign the grant agreement."],
  ["Počas mobility", "Po príchode si dáš potvrdiť príchod a riešiš prípadné zmeny predmetov.", 2, "During mobility", "After arriving, get your arrival confirmed and handle any course changes."],
  ["Po mobilite", "Odovzdáš potvrdenia, dáš si uznať predmety a vyplníš správu.", 4, "After mobility", "Hand in confirmations, get courses recognised and fill in the report."],
] as const;

export function OverviewPage() {
  const nav = useNavigate();
  // Bez prihlásenia nevieme, kto je používateľ – zobrazí sa všeobecná verzia bez mena a bez aktuálneho kroku.
  const { loggedIn, userName } = useAppState();
  const { t } = useLang();
  // Ktorá položka má rozbalené „Čo budeš potrebovať“ (null = žiadna).
  const [open, setOpen] = useState<string | null>(null);
  const toggle = (key: string) => setOpen(open === key ? null : key);

  return (
    <div className="page content enter">
      {/* Úvodná karta so sklom a ilustráciou – vlastný prvok, iOS nemá hotový ekvivalent. */}
      <section className="welcome glass">
        <div>
          <p className="eyebrow">{t("Prehľad mobility", "Mobility overview")}</p>
          <h1>{loggedIn ? `${t("Ahoj", "Hi")}, ${firstName(userName)}!` : t("Vitaj!", "Welcome!")}</h1>
          <p>
            {loggedIn
              ? t(
                  "Zatiaľ nemáš žiadnu mobilitu. Začnime prihláškou.",
                  "You have no mobility yet. Let’s start with the application.",
                )
              : t(
                  "Takto prebieha mobilita Erasmus+. Prihlás sa a uvidíš, kde sa nachádzaš ty.",
                  "This is how an Erasmus+ mobility works. Sign in to see where you are.",
                )}
          </p>
          <ol className="phase-track" aria-label={t("Fázy mobility", "Mobility phases")}>
            {phases.map((p, i) => (
              <li
                className={loggedIn && i === 0 ? "active" : ""}
                key={p[0]}
                aria-current={loggedIn && i === 0 ? "step" : undefined}
              >
                <span>{i + 1}</span>
                <b>{t(p[0], p[2])}</b>
                <small>{t(p[1], p[3])}</small>
              </li>
            ))}
          </ol>
        </div>
        <Slideshow />
      </section>

      <Card outline className="call-cta" contentWrap={false}>
        <div>
          <span className="icon-tile primary" aria-hidden="true">
            <Icon name="plane" />
          </span>
          <div>
            <p className="eyebrow">Erasmus+ 2027/28</p>
            <h2>{t("Prihlasovanie je otvorené", "Applications are open")}</h2>
            <p>
              {t("Študijný pobyt – do 10. 3. 2027", "Study stay – by 10 March 2027")}
              <br />
              {t("BIP (krátkodobý pobyt) – do 13. 11. 2026", "BIP (short-term stay) – by 13 November 2026")}
            </p>
          </div>
        </div>
        <PrimaryButton onClick={() => nav("/vyzvy")}>{t("Vybrať výzvu a prihlásiť sa", "Choose a call and apply")}</PrimaryButton>
      </Card>

      <BlockTitle large>{t("Ako prebieha prihláška na študijný pobyt", "How the study stay application works")}</BlockTitle>
      <List strong inset dividers>
        {applicationSteps.map((s, i) => {
          const key = `step-${i}`;
          return (
            <Fragment key={key}>
              <ButtonListItem
                title={t(s.title, s.en.title)}
                subtitle={t(s.when, s.en.when)}
                text={t(s.text, s.en.text)}
                media={<span className="step-number">{i + 1}</span>}
                after={loggedIn && i === 0 ? <Badge colors={{ bg: "bg-primary" }}>{t("Teraz", "Now")}</Badge> : undefined}
                onClick={() => toggle(key)}
                expanded={open === key}
                footer={`${t("Čo budeš potrebovať", "What you will need")} (${s.needs})`}
              />
              {open === key && (
                <ListItem text={t("Doklady, potvrdenia a údaje uvedené v príslušnom kroku.", "Documents, confirmations and details listed in that step.")} />
              )}
            </Fragment>
          );
        })}
      </List>

      <BlockTitle large>{t("Ako prebiehajú ďalšie fázy", "How the next phases work")}</BlockTitle>
      <List strong inset dividers>
        {nextPhases.map(([titleSk, textSk, needs, titleEn, textEn], i) => {
          const title = t(titleSk, titleEn);
          const key = `phase-${i}`;
          return (
            <Fragment key={key}>
              <ButtonListItem
                title={title}
                media={<span className="step-number">{i + 2}</span>}
                text={t(textSk, textEn)}
                onClick={() => toggle(key)}
                expanded={open === key}
                footer={`${t("Čo budeš potrebovať", "What you will need")} (${needs})`}
              />
              {open === key && (
                <ListItem
                  text={t(
                    `Dokumenty a potvrdenia potrebné pre fázu ${title.toLowerCase()}.`,
                    `Documents and confirmations needed for the ${title.toLowerCase()} phase.`,
                  )}
                />
              )}
            </Fragment>
          );
        })}
      </List>

      <Block strong inset className="bip-note">
        <Icon name="info" size={18} />
        <span>{t("Ideš na krátkodobý BIP? Postup je kratší – podmienky nájdeš priamo vo výzve.", "Going on a short-term BIP? The process is shorter – you will find the conditions in the call.")}</span>
        <TextButton onClick={() => nav("/vyzvy")}>{t("Pozrieť výzvy", "View calls")}</TextButton>
      </Block>

      <List strong inset>
        <ListItem
          link
          href="mailto:erasmus.fei@tuke.sk"
          title={t("Koordinátor Erasmus+ na FEI", "Erasmus+ coordinator at FEI")}
          text={t("Máš otázku k mobilite? Napíš na erasmus.fei@tuke.sk alebo príď na konzultácie.", "Have a question about mobility? Write to erasmus.fei@tuke.sk or come to office hours.")}
          footer={t("Napísať koordinátorovi", "Write to the coordinator")}
          media={
            <span className="icon-tile orange" aria-hidden="true">
              <Icon name="mail" />
            </span>
          }
        />
      </List>
    </div>
  );
}
