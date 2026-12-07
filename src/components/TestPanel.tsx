import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { List, ListItem, Radio } from "konsta/react";
import { Modal } from "./Modal";
import { ButtonListItem } from "./ButtonListItem";
import { useAppState } from "../state/AppState";
import { partnerSchools } from "../data/mockData";
import { feiCourses } from "../data/learningAgreement";
import { useLang } from "../state/Language";

// Simulované časové body (Testovací režim): [SK, EN].
const stages = [
  ["Dnes – prihlasovanie otvorené", "Today – applications open"],
  ["Marec 2027 – výberové konanie", "March 2027 – selection"],
  ["Apríl 2027 – nominácia", "April 2027 – nomination"],
  ["Máj 2027 – pred mobilitou (pred LA)", "May 2027 – before mobility (before LA)"],
  ["Jún 2027 – pred mobilitou (po odoslaní LA)", "June 2027 – before mobility (LA sent)"],
  ["Október 2027 – počas mobility", "October 2027 – during mobility"],
  ["Február 2028 – po mobilite", "February 2028 – after mobility"],
];

// Testovací režim: plávajúce tlačidlo vľavo dole, ktoré otvorí panel na simuláciu času a scenárov.
// Nie je súčasťou navrhovanej aplikácie – slúži na ukážku scenárov (PP01, PS1, PS2) pri teste a vo videu.
export function TestPanel() {
  const { t } = useLang();
  const nav = useNavigate();
  const s = useAppState();
  const [open, setOpen] = useState(false);
  const go = (to: string) => {
    setOpen(false);
    nav(to);
  };
  return (
    <>
      {/* Malý krúžok, aby neprekrýval obsah; text sa ukáže pri prejdení myšou alebo fokuse. */}
      <button
        type="button"
        className="test-panel-button"
        onClick={() => setOpen(true)}
        aria-label={t("Testovací režim", "Test mode")}
      >
        <span aria-hidden="true">🧪</span>
        <span className="test-panel-label">{t("Testovací režim", "Test mode")}</span>
      </button>
      {open && (
        <Modal title={t("Testovací režim", "Test mode")} onClose={() => setOpen(false)}>
          <p className="test-panel-note">
            {t(
              "Nie je súčasťou aplikácie. Slúži na ukážku scenárov a simuláciu času.",
              "Not part of the app. Used to demonstrate scenarios and simulate time.",
            )}
          </p>
          <List strong inset>
            <ListItem groupTitle title={t("Simulovaný čas (Prehľad)", "Simulated time (Overview)")} />
            {stages.map((st, i) => (
              <ListItem
                key={st[0]}
                label
                title={t(st[0], st[1])}
                media={
                  <Radio component="span"
                    name="sim-stage"
                    checked={
                      // položky 3 a 4 sú obe „pred mobilitou“ (simStage 3), líšia sa stavom Learning Agreementu
                      i <= 2
                        ? s.simStage === i
                        : i === 3
                          ? s.simStage === 3 && !s.learningAgreement.submittedAt
                          : i === 4
                            ? s.simStage === 3 && !!s.learningAgreement.submittedAt
                            : s.simStage === i - 1
                    }
                    onChange={() => {
                      const stage = i <= 3 ? i : i - 1;
                      s.setSimStage(stage);
                      if (i === 3) s.setLearningAgreement({ picks: {}, submittedAt: null });
                      // „po LA“ (a neskôr): ukážkový odoslaný Learning Agreement s prvým predmetom z ponuky
                      if (i >= 4 && !s.learningAgreement.submittedAt)
                        s.setLearningAgreement({
                          picks: Object.fromEntries(feiCourses.map((c) => [c.id, c.offers[0]])),
                          submittedAt: new Date().toISOString(),
                        });
                      // Neskorší čas ako „Dnes“ = prihláška už musela byť odoslaná. Ak ju študent nevyplnil,
                      // doplníme ukážkovú, aby sa dal ukázať celý priebeh (stav, PDF, nominácia).
                      if (stage >= 1 && !s.submitted) {
                        if (s.schools.length < 3)
                          s.setSchools(partnerSchools.filter((x) => x.levels.includes("Bc.")).slice(0, 3));
                        if (!s.dataComplete) {
                          s.setApplicationData({
                            phone: "+421 912 345 678",
                            language: "en",
                            level: "B2",
                            proof: "self",
                            activities: "",
                          });
                          s.setDataComplete(true);
                        }
                        if (Object.keys(s.documents).length < 5)
                          s.setDocuments({
                            cv: { name: "zivotopis.pdf", size: "240 kB" },
                            motivation: { name: "motivacny_list.pdf", size: "180 kB" },
                            transcript: { name: "vypis_znamok.pdf", size: "1,1 MB" },
                            plan: { name: "studijny_plan.pdf", size: "320 kB" },
                            language: { name: "sebahodnotenie.pdf", size: "90 kB" },
                            ...s.documents,
                          });
                        s.setApplicationStarted(true);
                        s.setSubmitted(true);
                      }
                    }}
                  />
                }
              />
            ))}
          </List>
          <List strong inset>
            <ListItem groupTitle title={t("Scenáre", "Scenarios")} />
            <ButtonListItem
              title={t("PP01 – Prihláška na študijný pobyt", "PP01 – Study stay application")}
              onClick={() => {
                s.setSimStage(0);
                go(s.loggedIn ? "/vyzvy/erasmus-2027" : "/login");
              }}
            />
            <ButtonListItem
              title={t("PP02 – Learning Agreement", "PP02 – Learning Agreement")}
              onClick={() => {
                s.setLoggedIn(true);
                // Learning Agreement sa robí po nominácii: posunieme čas na „Máj 2027 – pred mobilitou“
                // a doplníme ukážkovú odoslanú prihlášku (ako pri výbere času vyššie).
                if (s.schools.length < 3) s.setSchools(partnerSchools.filter((x) => x.levels.includes("Bc.")).slice(0, 3));
                s.setDataComplete(true);
                s.setApplicationStarted(true);
                s.setSubmitted(true);
                s.setSimStage(3);
                s.setLearningAgreement({ picks: {}, submittedAt: null });
                go("/prehlad");
              }}
            />
            <ButtonListItem
              title={t("PS1 – Neplatný súbor v prílohách", "PS1 – Invalid attachment file")}
              onClick={() => {
                // Čistý stav: rozpracovaná (neodoslaná) prihláška bez príloh, aby bolo vidno chybu pri nahrávaní.
                s.setLoggedIn(true);
                s.setSimStage(0);
                s.setSubmitted(false);
                s.setApplicationStarted(true);
                s.setDocuments({});
                setOpen(false);
                nav("/prihlaska/prilohy", { state: { ps1: true } });
              }}
            />
            <ButtonListItem
              title={t("PS2 – Žiadna otvorená výzva", "PS2 – No open call")}
              onClick={() => go("/vyzvy/bez-otvorenej")}
            />
            <ButtonListItem
              title={t("PS3 – Predmet sa neotvoril (zmena LA)", "PS3 – Course not running (LA change)")}
              onClick={() => {
                s.setLoggedIn(true);
                // Počas mobility: odoslaný a schválený Learning Agreement, ale náhrada za Databázové systémy sa neotvorila.
                if (s.schools.length < 3) s.setSchools(partnerSchools.filter((x) => x.levels.includes("Bc.")).slice(0, 3));
                s.setDataComplete(true);
                s.setApplicationStarted(true);
                s.setSubmitted(true);
                s.setSimStage(4);
                s.setLearningAgreement({
                  picks: Object.fromEntries(feiCourses.map((c) => [c.id, c.offers[0]])),
                  submittedAt: new Date().toISOString(),
                  closed: "db",
                });
                go("/prehlad");
              }}
            />
            <ButtonListItem
              title={t("Otvorená výzva (bežný stav)", "Open call (normal state)")}
              onClick={() => go("/vyzvy")}
            />
          </List>
          <List strong inset>
            <ListItem groupTitle title={t("Udalosti", "Events")} />
            <ButtonListItem
              title={t("Simulovať vyhlásenie novej výzvy", "Simulate a new call announcement")}
              chevron={false}
              onClick={() => {
                s.setNotifications(1);
                s.setNewCall(true);
                setOpen(false);
              }}
            />
          </List>
        </Modal>
      )}
    </>
  );
}
