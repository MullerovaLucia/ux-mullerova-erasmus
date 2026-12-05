import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { Card } from "konsta/react";
import { PageHero } from "../components/PageHero";
import { PrimaryButton } from "../components/PrimaryButton";
import { SecondaryButton, TextButton } from "../components/SecondaryButton";
import { Icon } from "../components/Icon";
import { feiCourses } from "../data/learningAgreement";
import { useAppState } from "../state/AppState";
import { useLang } from "../state/Language";
import { ectsText } from "./LearningAgreementPage";

// Figma K15: Learning Agreement odoslaný – stav schvaľovania (rovnaký štýl ako Stav prihlášky).
export function LearningAgreementStatusPage() {
  const nav = useNavigate();
  const state = useAppState();
  const { t, lang } = useLang();
  const { learningAgreement: la, email, schools } = state;
  const [busy, setBusy] = useState(false);
  if (!la.submittedAt) return <Navigate to="/learning-agreement" replace />;
  const school = schools[0]?.name ?? t("partnerská škola", "partner school");
  const date = new Intl.DateTimeFormat(t("sk-SK", "en-GB"), { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(la.submittedAt),
  );
  const download = async () => {
    setBusy(true);
    try {
      const { downloadLearningAgreement } = await import("../utils/learningAgreementPdf");
      await downloadLearningAgreement(state);
    } finally {
      setBusy(false);
    }
  };
  // Od mobility (simulovaný čas Október 2027 a neskôr) je Learning Agreement už schválený aj podpísaný.
  const approved = state.simStage >= 4;
  // PS3: počas mobility odoslaná zmena predmetov, ktorá čaká na súhlas (Figma K15.1).
  const pendingChange = state.simStage === 4 && la.change;
  const changeDate = la.change
    ? new Intl.DateTimeFormat(t("sk-SK", "en-GB"), { day: "numeric", month: "long", year: "numeric" }).format(new Date(la.change.at))
    : "";
  const changeSteps = [
    { state: "done", title: t("Zmena odoslaná", "Change sent"), text: changeDate },
    {
      state: "current",
      title: t("Súhlas TUKE", "TUKE approval"),
      text: t("Zmenu odsúhlasí koordinátor na TUKE. Ak treba niečo upraviť, napíše ti.", "The coordinator at TUKE approves the change. If something needs adjusting, they will write to you."),
    },
    {
      state: "todo",
      title: t("Potvrdenie partnerskej školy", "Partner school confirmation"),
      text: t(`Potom ju potvrdí ${school}.`, `Then ${school} confirms it.`),
    },
  ];
  const baseSteps = [
    { state: "done", title: t("Odoslaný na schválenie", "Sent for approval"), text: date },
    {
      state: approved ? "done" : "current",
      title: t("Schválenie na FEI", "Approval at FEI"),
      text: approved
        ? t("Schválil ho koordinátor FEI.", "Approved by the FEI coordinator.")
        : t(
            "Skontroluje ho koordinátor FEI po konzultácii s prodekanom. Ak treba niečo zmeniť, napíše ti.",
            "The FEI coordinator checks it after consulting the vice-dean. If something needs changing, they will write to you.",
          ),
    },
    {
      state: approved ? "done" : "todo",
      title: t("Podpis partnerskej školy", "Partner school signature"),
      text: approved
        ? t(`Schválila a podpísala ho ${school}.`, `Approved and signed by ${school}.`)
        : t(`Potom ho schváli a podpíše ${school}.`, `Then ${school} approves and signs it.`),
    },
  ];
  const steps = pendingChange ? changeSteps : baseSteps;
  return (
    <>
      <PageHero
        back={{ to: "/prehlad", label: t("Prehľad", "Overview") }}
        eyebrow={state.simStage >= 5 ? t("Po mobilite", "After mobility") : state.simStage === 4 ? t("Počas mobility", "During mobility") : t("Pred mobilitou", "Before mobility")}
        title={
          pendingChange
            ? t("Zmena Learning Agreementu odoslaná", "Learning Agreement change sent")
            : approved
              ? t("Learning Agreement schválený", "Learning Agreement approved")
              : t("Learning Agreement odoslaný", "Learning Agreement sent")
        }
        subtitle={
          <>
            {school} – {t("zimný semester 2027/28", "winter semester 2027/28")}
            {pendingChange && la.change && (
              <span className="la-change-line">
                {t("Zmena", "Change")}: {la.change.items.join(", ")}
              </span>
            )}
          </>
        }
      />
      <div className="page content status-layout">
        <div className="status-main">
          <div className="status-success" role="status">
            <span className="status-success-icon" aria-hidden="true">
              <Icon name="check" size={22} />
            </span>
            <div>
              <b>
                {feiCourses.length} {t("predmetov", "courses")} ·{" "}
                {ectsText(feiCourses.reduce((sum, c) => sum + (la.picks[c.id]?.ects ?? 0), 0), lang)} ECTS
              </b>
              <p>
                {pendingChange ? (
                  <>
                    {t("Potvrdenie zmeny sme poslali na", "We sent a confirmation of the change to")} <b>{email}</b>.
                  </>
                ) : approved ? (
                  t(`Schválila ho FEI aj ${school}.`, `Approved by FEI and ${school}.`)
                ) : (
                  <>
                    {t("Potvrdenie sme poslali na", "We sent a confirmation to")} <b>{email}</b>.
                  </>
                )}
              </p>
            </div>
          </div>

          <h2 className="status-title">{pendingChange ? t("Stav zmeny", "Change status") : t("Stav schvaľovania", "Approval status")}</h2>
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
          <Card className="status-side-card" contentWrap={false}>
            <span className="icon-tile soft" aria-hidden="true">
              <Icon name="mail" />
            </span>
            <h2>{t("Koordinátor Erasmus+ na FEI", "Erasmus+ coordinator at FEI")}</h2>
            <p>{t("Máš otázku k predmetom? Napíš mu.", "Questions about your courses? Write to them.")}</p>
            <a href="mailto:erasmus.fei@tuke.sk">erasmus.fei@tuke.sk</a>
          </Card>
          <div className="status-actions la-status-actions">
            {/* Počas mobility sa dajú predmety zmeniť (ak práve nečaká iná zmena na schválenie). */}
            {state.simStage === 4 && !pendingChange && (
              <SecondaryButton onClick={() => nav("/learning-agreement/zmena")}>{t("Upraviť predmety", "Change courses")}</SecondaryButton>
            )}
            <PrimaryButton onClick={() => nav("/prehlad")}>{t("Späť na prehľad", "Back to overview")}</PrimaryButton>
            <TextButton onClick={busy ? undefined : download}>
              {busy ? t("Pripravujem PDF…", "Preparing PDF…") : t("Stiahnuť Learning Agreement (PDF)", "Download Learning Agreement (PDF)")}
            </TextButton>
          </div>
        </aside>
      </div>
    </>
  );
}
