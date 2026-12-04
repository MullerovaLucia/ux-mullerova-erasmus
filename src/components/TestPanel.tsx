import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { List, ListItem, Radio } from "konsta/react";
import { Modal } from "./Modal";
import { ButtonListItem } from "./ButtonListItem";
import { useAppState } from "../state/AppState";
import { useLang } from "../state/Language";

// Simulované časové body (Testovací režim): [SK, EN].
const stages = [
  ["Dnes – prihlasovanie otvorené", "Today – applications open"],
  ["Marec 2027 – výberové konanie", "March 2027 – selection"],
  ["Apríl 2027 – nominácia", "April 2027 – nomination"],
  ["Máj 2027 – pred mobilitou", "May 2027 – before mobility"],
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
                  <Radio
                    name="sim-stage"
                    checked={s.simStage === i}
                    onChange={() => s.setSimStage(i)}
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
              title={t("PS1 – Neplatný súbor v prílohách", "PS1 – Invalid attachment file")}
              onClick={() => {
                s.setLoggedIn(true);
                s.setApplicationStarted(true);
                go("/prihlaska/prilohy");
              }}
            />
            <ButtonListItem
              title={t("PS2 – Žiadna otvorená výzva", "PS2 – No open call")}
              onClick={() => go("/vyzvy/bez-otvorenej")}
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
