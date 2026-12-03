import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppState } from "../state/AppState";
import { calls } from "../data/mockData";
import { PrimaryButton } from "../components/PrimaryButton";
import { PageHero } from "../components/PageHero";
import { Icon } from "../components/Icon";
import { Modal } from "../components/Modal";
import { CityIllustration } from "../components/CityIllustration";

export function CallsPage({ emptyScenario = false }: { emptyScenario?: boolean }) {
  const nav = useNavigate();
  const state = useAppState();
  const [type, setType] = useState(emptyScenario ? "Študijný pobyt" : "Všetky");
  const [status, setStatus] = useState(emptyScenario ? "Otvorené" : "Všetky");
  const [activeFilter, setActiveFilter] = useState<"type" | "status" | null>(null);
  const [notify, setNotify] = useState(false);
  const [savedAlert, setSavedAlert] = useState(false);
  const anonymous = !state.loggedIn;
  const filtered = emptyScenario
    ? []
    : calls.filter(
        (c) =>
          (type === "Všetky" || c.type === type) && (status === "Všetky" || c.status === status),
      );
  const announce = () => {
    state.setNotifications(1);
    state.setNewCall(true);
    setNotify(false);
    nav("/prehlad");
  };
  return (
    <>
      <PageHero
        title={anonymous || emptyScenario ? "Výzvy na študijný pobyt" : "Výzvy"}
        subtitle={
          anonymous || emptyScenario ? undefined : "Nájdi si študijný pobyt alebo krátkodobý BIP."
        }
      />
      <div className="page content enter">
        <div className="scenario-switch card" aria-label="Testovací scenár">
          <span>
            <b>Vyskúšať scenár</b>
            <small>Prepni dostupnosť študijného pobytu.</small>
          </span>
          <div>
            <button
              className={!emptyScenario ? "active" : ""}
              onClick={() => nav("/vyzvy")}
              aria-pressed={!emptyScenario}
            >
              Otvorená výzva
            </button>
            <button
              className={emptyScenario ? "active" : ""}
              onClick={() => nav("/vyzvy/bez-otvorenej")}
              aria-pressed={emptyScenario}
            >
              Žiadna otvorená výzva
            </button>
          </div>
        </div>
        {!anonymous && (
          <div className="filter-summary">
            <div className="filter-buttons" aria-label="Filtre výziev">
              <button onClick={() => setActiveFilter("type")}>
                <span>Typ</span>
                <b>{type}</b>
                <Icon name="chevron" size={16} />
              </button>
              <button onClick={() => setActiveFilter("status")}>
                <span>Stav</span>
                <b>{status}</b>
                <Icon name="chevron" size={16} />
              </button>
            </div>
            <strong>Zobrazené: {filtered.length} výziev</strong>
          </div>
        )}
        {filtered.length ? (
          <div className="call-list">
            {filtered.map((call) => (
              <button
                className="call-row card"
                key={call.id}
                onClick={() => call.id === 1 && nav("/vyzvy/erasmus-2027")}
              >
                <span className={`icon-tile ${call.status === "Otvorené" ? "green" : "gray"}`}>
                  <Icon name="calendar" />
                </span>
                <span className="call-copy">
                  <span>
                    <b>{call.title}</b>
                    <em className={call.status === "Otvorené" ? "tag open" : "tag"}>
                      {call.status.toLowerCase()}
                    </em>
                  </span>
                  <small>{call.description}</small>
                </span>
                <span className="deadline">
                  <b>do {call.deadline}</b>
                  {"days" in call && <em>zostáva {call.days} dní</em>}
                </span>
                <Icon name="chevron" />
              </button>
            ))}
          </div>
        ) : (
          <section className="empty-state card">
            <CityIllustration small />
            <h2>Výzva na študijný pobyt zatiaľ nie je vyhlásená</h2>
            <p>Minulý rok bola vyhlásená 25. 2. Upozorníme ťa, keď bude nová.</p>
            <div>
              <PrimaryButton
                onClick={() => (anonymous ? nav("/login?next=empty") : setNotify(true))}
              >
                Upozorniť ma na novú výzvu
              </PrimaryButton>
              <button
                className="secondary-button"
                onClick={() => {
                  setStatus("Zatvorené");
                  nav("/vyzvy");
                }}
              >
                Zobraziť zatvorené
              </button>
            </div>
            {savedAlert && (
              <button className="text-link" onClick={announce}>
                Simulovať vyhlásenie novej výzvy
              </button>
            )}
          </section>
        )}
      </div>
      {activeFilter && (
        <Modal
          title={activeFilter === "type" ? "Vybrať typ výzvy" : "Vybrať stav výzvy"}
          onClose={() => setActiveFilter(null)}
        >
          <div className="filter-options">
            {(activeFilter === "type"
              ? ["Všetky", "Študijný pobyt", "BIP"]
              : ["Všetky", "Otvorené", "Zatvorené"]
            ).map((value) => {
              const selected = activeFilter === "type" ? type === value : status === value;
              return (
                <button
                  className={selected ? "selected" : ""}
                  key={value}
                  onClick={() => {
                    if (activeFilter === "type") setType(value);
                    else setStatus(value);
                    setActiveFilter(null);
                  }}
                  aria-pressed={selected}
                >
                  <span>{value}</span>
                  {selected && <Icon name="check" size={20} />}
                </button>
              );
            })}
          </div>
        </Modal>
      )}
      {notify && (
        <Modal title="Upozorniť ma na novú výzvu" onClose={() => setNotify(false)}>
          <div className="modal-icon">
            <Icon name="bell" size={30} />
          </div>
          <p>Upozorníme ťa, keď bude vyhlásená nová výzva na študijný pobyt.</p>
          <b>Ako</b>
          <label className="choice">
            <input type="checkbox" defaultChecked /> Zvonček v portáli
          </label>
          <label className="choice">
            <input type="checkbox" defaultChecked /> E-mail
          </label>
          <label className="choice">
            <input type="checkbox" /> SMS
          </label>
          <PrimaryButton
            onClick={() => {
              setSavedAlert(true);
              setNotify(false);
            }}
          >
            Zapnúť
          </PrimaryButton>
        </Modal>
      )}
    </>
  );
}
