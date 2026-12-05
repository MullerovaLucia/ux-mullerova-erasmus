import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "konsta/react";
import { PrimaryButton } from "../components/PrimaryButton";
import { TextButton } from "../components/SecondaryButton";
import { PageHero } from "../components/PageHero";
import { Icon } from "../components/Icon";
import { useLang } from "../state/Language";
import { useAppState } from "../state/AppState";

// Stránka po odoslaní prihlášky – v rovnakom štýle ako zvyšok portálu:
// potvrdenie v olivovej karte, časová os ako v Postupe a koordinátor ako na Prehľade.
export function StatusPage() {
  const nav = useNavigate();
  const state = useAppState();
  const { email } = state;
  const [busy, setBusy] = useState(false);
  // Vytvorí PDF prihlášky spolu so všetkými nahratými prílohami a stiahne ho.
  const download = async () => {
    setBusy(true);
    try {
      // knižnica sa načíta až pri kliknutí, aby nespomaľovala zvyšok portálu
      const { downloadApplication } = await import("../utils/applicationPdf");
      await downloadApplication(state);
    } finally {
      setBusy(false);
    }
  };
  // Simulovaný čas: 1 = výberové konanie, 2 = nominácia, 3+ = nominovaná.
  const stage = Math.max(state.simStage, 1);
  const school = state.schools[0]?.name ?? "";
  const { t } = useLang();
  const date = new Intl.DateTimeFormat(t("sk-SK", "en-GB"), {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
  const steps = [
    {
      state: "done",
      title: t("Prihláška odoslaná", "Application submitted"),
      text: date,
    },
    {
      state: stage >= 2 ? "done" : "current",
      title: t("Výberové konanie", "Selection"),
      text: t(
        "Fakulta posúdi prihlášky. Výsledok dostaneš v portáli aj e-mailom.",
        "The faculty assesses applications. You will get the result in the portal and by e-mail.",
      ),
    },
    {
      state: stage >= 3 ? "done" : stage === 2 ? "current" : "todo",
      title: t("Nominácia na univerzitu", "Nomination to the university"),
      text:
        stage >= 2
          ? t(`Fakulta ťa nominuje na ${school}.`, `The faculty nominates you to ${school}.`)
          : t("Ak ťa vyberú, fakulta ťa nominuje na partnerskú školu.", "If selected, the faculty nominates you to the partner school."),
    },
  ];
  return (
    <>
      <PageHero
        back={{ to: "/prehlad", label: t("Prehľad", "Overview") }}
        title={stage <= 1 ? t("Prihláška odoslaná", "Application submitted") : t("Stav prihlášky", "Application status")}
        subtitle={t(
          "Erasmus+ študijný pobyt 2027/28 · číslo prihlášky ER-2027-0458",
          "Erasmus+ study stay 2027/28 · application no. ER-2027-0458",
        )}
      />
      <div className="page content status-layout">
        <div className="status-main">
          {/* Potvrdenie odoslania */}
          <div className="status-success" role="status">
            <span className="status-success-icon" aria-hidden="true">
              <Icon name="check" size={22} />
            </span>
            <div>
              {stage <= 1 ? (
                <>
                  <b>{t("Hotovo, prihláška je odoslaná.", "Done, your application has been submitted.")}</b>
                  <p>
                    {t("Potvrdenie sme poslali na", "We sent a confirmation to")} <b>{email}</b>.
                  </p>
                </>
              ) : (
                <>
                  <b>{t("Gratulujeme! Fakulta ťa vybrala.", "Congratulations! The faculty has selected you.")}</b>
                  <p>{t(`Partnerská škola: ${school}.`, `Partner school: ${school}.`)}</p>
                </>
              )}
            </div>
          </div>

          {/* Čo bude ďalej – časová os ako na stránke Postup */}
          <h2 className="status-title">{t("Čo bude ďalej", "What’s next")}</h2>
          <ol className="guide status-guide">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className={`guide-step status-${step.state}`}
                aria-current={step.state === "current" ? "step" : undefined}
              >
                <span className="guide-num" aria-hidden="true">
                  {step.state === "done" ? <Icon name="check" size={20} /> : i + 1}
                </span>
                <div className="guide-card">
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <aside className="status-aside">
          {/* Koordinátor – rovnaká karta ako na Prehľade */}
          <Card className="status-side-card" contentWrap={false}>
            <span className="icon-tile soft" aria-hidden="true">
              <Icon name="mail" />
            </span>
            <h2>{t("Koordinátor Erasmus+ na FEI", "Erasmus+ coordinator at FEI")}</h2>
            <p>{t("Máš otázku k prihláške? Napíš mu.", "Questions about your application? Write to them.")}</p>
            <a href="mailto:erasmus.fei@tuke.sk">erasmus.fei@tuke.sk</a>
          </Card>
          <Card className="status-side-card" contentWrap={false}>
            <h2>{t("Medzitým si pozri", "In the meantime, see")}</h2>
            <a href="/postup" onClick={(e) => { e.preventDefault(); nav("/postup"); }}>
              {t("Postup krok za krokom", "Step-by-step guide")} ›
            </a>
            <a href="/faq" onClick={(e) => { e.preventDefault(); nav("/faq"); }}>
              {t("Časté otázky", "FAQ")} ›
            </a>
          </Card>
          <div className="status-actions la-status-actions">
            <PrimaryButton onClick={() => nav("/prehlad")}>{t("Späť na prehľad", "Back to overview")}</PrimaryButton>
            <TextButton onClick={busy ? undefined : download}>
              {busy
                ? t("Pripravujem PDF…", "Preparing PDF…")
                : t("Stiahnuť prihlášku aj s prílohami (PDF)", "Download application with attachments (PDF)")}
            </TextButton>
          </div>
        </aside>
      </div>
    </>
  );
}
