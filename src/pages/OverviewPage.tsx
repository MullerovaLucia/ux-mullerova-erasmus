import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BlockTitle, Button, Card } from "konsta/react";
import { requiredDocuments } from "../data/mockData";
import { PrimaryButton } from "../components/PrimaryButton";
import { TextButton } from "../components/SecondaryButton";
import { Icon } from "../components/Icon";
import { InfoTip } from "../components/InfoTip";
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

// Kritériá výberu (rovnaké ako v Detaile výzvy): [SK, EN].
const criteria = [
  ["Študijné výsledky", "Study results"],
  ["Jazyková spôsobilosť", "Language skills"],
  ["Motivačný list v angličtine", "Motivation letter in English"],
  ["Angažovanosť pre fakultu", "Involvement in faculty life"],
];

// Čo bude treba v ďalších krokoch (len informácia, preto bodky). Vychádza z popisov fáz vyššie
// a zo štandardného postupu Erasmus+: [SK, EN].
const nominationNeeds = [
  ["Prihláška na partnerskú univerzitu", "Application to the partner university"],
  ["Akceptačný list od partnerskej univerzity", "Letter of acceptance from the partner university"],
];
const phaseNeeds = [
  [
    ["Learning Agreement (dohoda o predmetoch)", "Learning Agreement"],
    ["Cestovné a zdravotné poistenie", "Travel and health insurance"],
    ["Zmluva o grante", "Grant agreement"],
  ],
  [
    ["Potvrdenie o príchode", "Certificate of arrival"],
    ["Zmeny v Learning Agreement (ak treba)", "Changes to the Learning Agreement (if needed)"],
  ],
  [
    ["Potvrdenie o dĺžke pobytu", "Confirmation of the length of stay"],
    ["Výpis známok z partnerskej školy", "Transcript of records from the partner university"],
    ["Žiadosť o uznanie predmetov", "Request for course recognition"],
    ["Záverečná správa (EU Survey)", "Final report (EU Survey)"],
  ],
];

// Figma K1.3: Ako prebieha Learning Agreement (zobrazí sa vo fáze Pred mobilitou): [názov SK, popis SK, názov EN, popis EN].
const laSteps = [
  ["Vyber predmety", "Vyberieš predmety partnerskej školy a predmety FEI, ktoré sa ti uznajú.", "Choose courses", "Choose partner school courses and the FEI courses they replace."],
  ["Schválenie na FEI", "Skontroluje ho fakultný koordinátor po konzultácii s prodekanom.", "Approval at FEI", "The faculty coordinator checks it after consulting the vice-dean."],
  ["Podpis partnerskej školy", "Partnerská škola Learning Agreement schváli a podpíše.", "Partner school signature", "The partner school approves and signs the Learning Agreement."],
];

export function OverviewPage() {
  const nav = useNavigate();
  // Bez prihlásenia nevieme, kto je používateľ – zobrazí sa všeobecná verzia bez mena a bez aktuálneho kroku.
  const appState = useAppState();
  const { loggedIn, userName, simStage, submitted, schools, learningAgreement } = appState;
  const laSent = !!learningAgreement.submittedAt;
  // PS3: náhrada sa neotvorila a zmena ešte nebola odoslaná
  const laClosedPending = !!learningAgreement.closed && !learningAgreement.change;
  const closedName = learningAgreement.closed ? learningAgreement.picks[learningAgreement.closed]?.name : "";
  // Simulovaný čas (Testovací režim): ktorá fáza (0–3) a ktorý krok fázy 1 (0–2) je aktuálny.
  // Po odoslaní prihlášky je študent aspoň v kroku 1b (Výberové konanie), aj keď simulovaný čas nikto neposunul.
  const stage = submitted ? Math.max(simStage, 1) : simStage;
  const activePhase = stage <= 2 ? 0 : stage - 2;
  const activeStep = stage <= 2 ? stage : -1;
  const stageText = [
    ["Zatiaľ nemáš žiadnu mobilitu. Začnime prihláškou.", "You have no mobility yet. Let’s start with the application."],
    ["Prihlášku si odoslal/a. Fakulta ju teraz posudzuje.", "You have submitted your application. The faculty is assessing it."],
    ["Fakulta ťa vybrala. Teraz ťa nominuje na partnerskú univerzitu.", "The faculty has selected you and is nominating you to the partner university."],
    laSent
      ? ["Si nominovaný/á. Learning Agreement čaká na schválenie.", "You are nominated. Your Learning Agreement is waiting for approval."]
      : ["Si nominovaný/á. Teraz si dohodni predmety v Learning Agreement.", "You are nominated. Now agree on your courses in the Learning Agreement."],
    ["Si na mobilite. Užívaj si ju!", "You are on your mobility. Enjoy it!"],
    ["Mobilita skončila. Ešte odovzdaj potvrdenia.", "Your mobility is over. Hand in the confirmations."],
  ][stage];
  const { t } = useLang();
  // Ktoré karty majú rozbalený zoznam (každá sa rozbaľuje samostatne).
  const [openKeys, setOpenKeys] = useState<string[]>([]);
  const isOpen = (key: string) => openKeys.includes(key);
  const toggle = (key: string) =>
    setOpenKeys((old) => (old.includes(key) ? old.filter((k) => k !== key) : [...old, key]));

  return (
    <div className="page content enter">
      {/* Úvodná karta so sklom a ilustráciou – vlastný prvok, iOS nemá hotový ekvivalent. */}
      <section className="welcome glass">
        <div>
          <p className="eyebrow">{t("Prehľad mobility", "Mobility overview")}</p>
          <h1>{loggedIn ? `${t("Ahoj", "Hi")}, ${firstName(userName)}!` : t("Vitaj!", "Welcome!")}</h1>
          <p>
            {loggedIn
              ? t(stageText[0], stageText[1])
              : t(
                  "Takto prebieha mobilita Erasmus+. Prihlás sa a uvidíš, kde sa nachádzaš ty.",
                  "This is how an Erasmus+ mobility works. Sign in to see where you are.",
                )}
          </p>
          <ol className="phase-track" aria-label={t("Fázy mobility", "Mobility phases")}>
            {phases.map((p, i) => (
              <li
                className={loggedIn && i === activePhase ? "active" : ""}
                key={p[0]}
                aria-current={loggedIn && i === activePhase ? "step" : undefined}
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

      {/* Po odoslaní prihlášky už nevoláme „prihlás sa“, ale ukážeme stav prihlášky. */}
      {submitted && stage === 3 ? (
        // Fáza Pred mobilitou: ďalší krok je Learning Agreement (Figma K1.3 a K1.5).
        <Card outline className="call-cta" contentWrap={false}>
          <div>
            <span className={`icon-tile ${laSent ? "green" : "primary"}`} aria-hidden="true">
              <Icon name={laSent ? "check" : "doc"} />
            </span>
            <div>
              <p className="eyebrow">{t("Pred mobilitou", "Before mobility")}</p>
              <h2>
                {laSent
                  ? t("Learning Agreement je odoslaný", "Learning Agreement is sent")
                  : t("Si nominovaný/á na mobilitu", "You are nominated for mobility")}
              </h2>
              <p>
                {laSent
                  ? t("Čaká na schválenie na FEI. Výsledok ti príde aj e-mailom.", "Waiting for approval at FEI. You will also get the result by e-mail.")
                  : t("Ďalší krok: dohodni si predmety v Learning Agreement.", "Next step: agree on your courses in the Learning Agreement.")}
              </p>
            </div>
          </div>
          <PrimaryButton onClick={() => nav(laSent ? "/learning-agreement/stav" : "/learning-agreement")}>
            {laSent ? t("Pozrieť stav schvaľovania", "View approval status") : t("Vyplniť Learning Agreement", "Fill in Learning Agreement")}
          </PrimaryButton>
        </Card>
      ) : submitted && stage === 4 && (learningAgreement.closed || learningAgreement.change) ? (
        // PS3 (Figma K1.4 a K1.6): predmet sa neotvoril → treba zmeniť Learning Agreement; potom čaká zmena na súhlas.
        <Card outline className={`call-cta ${laClosedPending ? "alert" : ""}`} contentWrap={false}>
          <div>
            <span className={`icon-tile ${laClosedPending ? "red" : "green"}`} aria-hidden="true">
              <Icon name={laClosedPending ? "info" : "check"} />
            </span>
            <div>
              <p className="eyebrow">{t("Počas mobility", "During mobility")}</p>
              <h2>
                {laClosedPending
                  ? t("Jeden predmet sa neotvára", "One course is not running")
                  : t("Zmena Learning Agreementu je odoslaná", "Learning Agreement change sent")}
              </h2>
              <p>
                {laClosedPending
                  ? t(
                      `${closedName} sa tento semester na partnerskej škole neotvára. Vyber náhradu v Learning Agreement.`,
                      `${closedName} is not running at the partner school this semester. Choose a replacement in the Learning Agreement.`,
                    )
                  : t("Čaká na súhlas TUKE, potom ju potvrdí partnerská škola.", "Waiting for TUKE approval, then the partner school confirms it.")}
              </p>
            </div>
          </div>
          <PrimaryButton onClick={() => nav(laClosedPending ? "/learning-agreement/zmena" : "/learning-agreement/stav")}>
            {laClosedPending ? t("Upraviť Learning Agreement", "Edit Learning Agreement") : t("Pozrieť stav zmeny", "View change status")}
          </PrimaryButton>
        </Card>
      ) : submitted && stage >= 4 ? (
        // Počas mobility a po nej: karta podľa fázy (nie „Si nominovaný/á“).
        <Card outline className="call-cta" contentWrap={false}>
          <div>
            <span className={`icon-tile ${stage === 4 ? "primary" : "green"}`} aria-hidden="true">
              <Icon name={stage === 4 ? "plane" : "check"} />
            </span>
            <div>
              <p className="eyebrow">{stage === 4 ? t("Počas mobility", "During mobility") : t("Po mobilite", "After mobility")}</p>
              <h2>
                {stage === 4
                  ? t(`Si na mobilite – ${schools[0]?.name ?? ""}`, `You are on mobility – ${schools[0]?.name ?? ""}`)
                  : t("Mobilita skončila", "Your mobility has ended")}
              </h2>
              <p>
                {stage === 4
                  ? t(
                      "Po príchode si daj potvrdiť príchod. Ak sa zmenia predmety, uprav Learning Agreement.",
                      "After arriving, get your arrival confirmed. If your courses change, update the Learning Agreement.",
                    )
                  : t(
                      "Odovzdaj potvrdenie o dĺžke pobytu a výpis známok a požiadaj o uznanie predmetov.",
                      "Hand in the confirmation of your stay and the transcript of records and request course recognition.",
                    )}
              </p>
            </div>
          </div>
          {/* Počas mobility je hlavné tlačidlo Learning Agreement (zmeny predmetov), po mobilite Postup (čo odovzdať). */}
          <div className="cta-actions">
            {stage === 4 ? (
              <>
                <PrimaryButton onClick={() => nav(learningAgreement.submittedAt ? "/learning-agreement/stav" : "/learning-agreement")}>
                  {t("Môj Learning Agreement", "My Learning Agreement")}
                </PrimaryButton>
                <TextButton onClick={() => nav("/postup")}>{t("Postup krok za krokom", "Step-by-step guide")}</TextButton>
              </>
            ) : (
              <>
                <PrimaryButton onClick={() => nav("/postup")}>{t("Postup krok za krokom", "Step-by-step guide")}</PrimaryButton>
                <TextButton onClick={() => nav(learningAgreement.submittedAt ? "/learning-agreement/stav" : "/learning-agreement")}>
                  {t("Môj Learning Agreement", "My Learning Agreement")}
                </TextButton>
              </>
            )}
          </div>
        </Card>
      ) : submitted ? (
        <Card outline className="call-cta" contentWrap={false}>
          <div>
            <span className="icon-tile green" aria-hidden="true">
              <Icon name="check" />
            </span>
            <div>
              <p className="eyebrow">Erasmus+ 2027/28</p>
              {/* Text podľa simulovaného času: posudzuje sa → vybraná → nominovaná. */}
              <h2>
                {stage <= 1
                  ? t("Prihláška je odoslaná", "Your application is submitted")
                  : stage === 2
                    ? t("Gratulujeme, fakulta ťa vybrala!", "Congratulations, the faculty has selected you!")
                    : t("Si nominovaný/á", "You are nominated")}
              </h2>
              <p>
                {stage <= 1
                  ? t("Fakulta ju teraz posudzuje. Výsledok dostaneš aj e-mailom.", "The faculty is assessing it. You will also get the result by e-mail.")
                  : t(
                      `${stage === 2 ? "Nominuje ťa na" : "Partnerská škola:"} ${schools[0]?.name ?? ""}.`,
                      `${stage === 2 ? "You are being nominated to" : "Partner school:"} ${schools[0]?.name ?? ""}.`,
                    )}
              </p>
            </div>
          </div>
          <div className="cta-actions">
            <PrimaryButton onClick={() => nav("/prihlaska/stav")}>{t("Pozrieť stav prihlášky", "View application status")}</PrimaryButton>
            <TextButton
              onClick={async () => {
                const { downloadApplication } = await import("../utils/applicationPdf");
                await downloadApplication(appState);
              }}
            >
              {t("Stiahnuť prihlášku (PDF)", "Download application (PDF)")}
            </TextButton>
          </div>
        </Card>
      ) : (
      <Card outline className="call-cta" contentWrap={false}>
          <div>
            <span className="icon-tile primary" aria-hidden="true">
              <Icon name="plane" />
            </span>
            <div>
              <p className="eyebrow">Erasmus+ 2027/28</p>
              <h2>{t("Prihlasovanie je otvorené", "Applications are open")}</h2>
              <p>
                {t("Študijný pobyt – do 10. 3. 2027", "Study stay – by 10 March 2027")}{" "}
                <InfoTip>
                  {t(
                    "Semestrálny alebo ročný študijný pobyt na partnerskej univerzite v zahraničí.",
                    "A semester or year-long study stay at a partner university abroad.",
                  )}
                </InfoTip>

              </p>
            </div>
          </div>
          <PrimaryButton onClick={() => nav("/vyzvy")}>{t("Vybrať výzvu a prihlásiť sa", "Choose a call and apply")}</PrimaryButton>
        </Card>
      )}

      {loggedIn && submitted && stage === 3 && (
        <>
          <BlockTitle large>{t("Ako prebieha Learning Agreement", "How the Learning Agreement works")}</BlockTitle>
          <div className="step-cards la-steps">
            {laSteps.map((s, i) => {
              const current = i === (laSent ? 1 : 0);
              const done = laSent && i === 0;
              return (
                <Card key={s[0]} className={`step-card ${current ? "current" : ""}`} contentWrap={false}>
                  <div className="step-card-head">
                    <span className={`step-number big ${done ? "done" : ""}`}>
                      {done ? <Icon name="check" size={20} /> : i + 1}
                    </span>
                    {done && <span className="sr-only">{t("Hotové", "Done")}</span>}
                  </div>
                  <h3>
                    {t(s[0], s[2])}
                    {current && <span className="sr-only"> ({t("aktuálny krok", "current step")})</span>}
                  </h3>
                  <p>{t(s[1], s[3])}</p>
                </Card>
              );
            })}
          </div>
        </>
      )}

      {loggedIn && submitted && stage === 4 && (learningAgreement.closed || learningAgreement.change) && (
        <>
          <BlockTitle large>{t("Ako prebieha zmena Learning Agreementu", "How a Learning Agreement change works")}</BlockTitle>
          <div className="step-cards la-steps">
            {[
              ["Vyber náhradu", "Zmenu zapíšeš do časti During mobility v Learning Agreement.", "Choose a replacement", "You record the change in the During mobility part of the Learning Agreement."],
              ["Súhlas TUKE", "Zmenu odsúhlasí zástupca koordinátora Erasmus+ na TUKE.", "TUKE approval", "A deputy of the Erasmus+ coordinator at TUKE approves the change."],
              ["Potvrdenie partnerskej školy", `Potom ju potvrdí ${schools[0]?.name ?? "partnerská škola"}.`, "Partner school confirmation", `Then ${schools[0]?.name ?? "the partner school"} confirms it.`],
            ].map((s, i) => {
              const current = i === (learningAgreement.change ? 1 : 0);
              const done = !!learningAgreement.change && i === 0;
              return (
                <Card key={s[0]} className={`step-card ${current ? "current" : ""}`} contentWrap={false}>
                  <div className="step-card-head">
                    <span className={`step-number big ${done ? "done" : ""}`}>{done ? <Icon name="check" size={20} /> : i + 1}</span>
                    {done && <span className="sr-only">{t("Hotové", "Done")}</span>}
                  </div>
                  <h3>
                    {t(s[0], s[2])}
                    {current && <span className="sr-only"> ({t("aktuálny krok", "current step")})</span>}
                  </h3>
                  <p>{t(s[1], s[3])}</p>
                </Card>
              );
            })}
          </div>
        </>
      )}

      <BlockTitle large>{t("Fáza 1: Prihláška a výber", "Phase 1: Application and selection")}</BlockTitle>
      <div className="step-cards">
        {applicationSteps.map((s, i) => {
          const key = `step-${i}`;
          const current = loggedIn && i === activeStep;
          // Hotový krok (pred aktuálnym) má namiesto čísla olivovú fajku.
          const done = loggedIn && (activeStep === -1 || i < activeStep);
          // Obsah máme len tam, kde ho aplikácia pozná: pri Prihláške dokumenty (dajú sa odškrtnúť),
          // pri Výberovom konaní kritériá výberu (len informácia, preto bodky).
          const docs = i === 0 ? requiredDocuments : null;
          const info =
            i === 1
              ? criteria.map((c) => t(c[0], c[1]))
              : i === 2
                ? nominationNeeds.map((c) => t(c[0], c[1]))
                : null;
          const count = docs?.length ?? info?.length ?? 0;
          const needsLabel =
            i === 1 ? t("Podľa čoho ťa vyberú", "How you are selected") : t("Čo budeš potrebovať", "What you will need");
          return (
            <Card key={key} className={`step-card ${current ? "current" : ""}`} contentWrap={false}>
              <div className="step-card-head">
                {/* Kroky 1. fázy: 1a, 1b, 1c (aby sa nebili s číslami ďalších fáz 2–4). */}
                <span className={`step-number big ${done ? "done" : ""}`}>
                  {done ? <Icon name="check" size={20} /> : `1${"abc"[i]}`}
                </span>
                {done && <span className="sr-only">{t("Hotové", "Done")}</span>}
              </div>
              <h3>
                {t(s.title, s.en.title)}
                {/* Aktuálny krok je zvýraznený rámom; čítačke obrazovky to povieme textom. */}
                {current && <span className="sr-only"> ({t("aktuálny krok", "current step")})</span>}
              </h3>
              <b className="step-when">{t(s.when, s.en.when)}</b>
              <p>{t(s.text, s.en.text)}</p>
              {count > 0 ? (
                <>
                  <button
                    type="button"
                    className="needs-toggle"
                    aria-expanded={isOpen(key)}
                    onClick={() => toggle(key)}
                  >
                    <span>
                      {needsLabel} ({count})
                    </span>
                    <span className={isOpen(key) ? "chev open" : "chev"} aria-hidden="true">
                      ›
                    </span>
                  </button>
                  <div className="needs-body">
                  {isOpen(key) && docs && (
                    <>
                      {/* Len informácia (bez odškrtávania) – odškrtávanie je v Detaile výzvy. */}
                      <ul className="needs-list bullets docs">
                        {docs.map((d) => (
                          <li key={d.id}>
                            <span>
                              <b>{t(d.title, d.en.title)}</b>
                              <small>{t(d.note, d.en.note)}</small>
                            </span>
                          </li>
                        ))}
                      </ul>
                      <button type="button" className="needs-more" onClick={() => nav("/vyzvy/erasmus-2027")}>
                        {t("Viac o dokumentoch", "More about the documents")} ›
                      </button>
                    </>
                  )}
                  {isOpen(key) && info && (
                    <ul className="needs-list bullets">
                      {info.map((n) => (
                        <li key={n}>{n}</li>
                      ))}
                    </ul>
                  )}
                  </div>
                </>
              ) : (
                <>
                  <span />
                  <span />
                </>
              )}
            </Card>
          );
        })}
      </div>

      <BlockTitle large>{t("Ďalšie fázy", "Next phases")}</BlockTitle>
      <div className="step-cards">
        {nextPhases.map(([titleSk, textSk, , titleEn, textEn], i) => {
          const key = `phase-${i}`;
          const current = loggedIn && activePhase === i + 1;
          const items = phaseNeeds[i].map((c) => t(c[0], c[1]));
          return (
            <Card key={titleSk} className={`step-card ${current ? "current" : ""}`} contentWrap={false}>
              <div className="step-card-head">
                {/* Fáza, ktorá už prebehla, má olivovú fajku (ako hotové kroky Fázy 1). */}
                <span className={`step-number big ${loggedIn && activePhase > i + 1 ? "done" : ""}`}>
                  {loggedIn && activePhase > i + 1 ? <Icon name="check" size={20} /> : i + 2}
                </span>
                {loggedIn && activePhase > i + 1 && <span className="sr-only">{t("Hotové", "Done")}</span>}
              </div>
              <h3>
                {t(titleSk, titleEn)}
                {current && <span className="sr-only"> ({t("aktuálna fáza", "current phase")})</span>}
              </h3>
              <span />
              <p>{t(textSk, textEn)}</p>
              <button
                type="button"
                className="needs-toggle"
                aria-expanded={isOpen(key)}
                onClick={() => toggle(key)}
              >
                <span>
                  {t("Čo budeš potrebovať", "What you will need")} ({items.length})
                </span>
                <span className={isOpen(key) ? "chev open" : "chev"} aria-hidden="true">
                  ›
                </span>
              </button>
              <div className="needs-body">
                {isOpen(key) && (
                  <ul className="needs-list bullets">
                    {items.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Koordinátor: karta ako ostatné, so zreteľným tlačidlom na napísanie e-mailu. */}
      <Card className="coordinator-card" contentWrap={false}>
        <span className="icon-tile soft" aria-hidden="true">
          <Icon name="mail" />
        </span>
        <div>
          <h2>{t("Koordinátor Erasmus+ na FEI", "Erasmus+ coordinator at FEI")}</h2>
          <p>
            {t(
              "Máš otázku k mobilite? Napíš alebo príď na konzultácie.",
              "Have a question about mobility? Write or come to office hours.",
            )}
          </p>
          <a className="coordinator-mail" href="mailto:erasmus.fei@tuke.sk">
            erasmus.fei@tuke.sk
          </a>
        </div>
        <Button tonal rounded large inline className="coordinator-btn" href="mailto:erasmus.fei@tuke.sk">
          {t("Napísať e-mail", "Write an e-mail")}
        </Button>
      </Card>
    </div>
  );
}
