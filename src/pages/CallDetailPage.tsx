import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppState } from "../state/AppState";
import { countries, partnerSchools, requiredDocuments } from "../data/mockData";
import { PrimaryButton } from "../components/PrimaryButton";
import { InfoTip } from "../components/InfoTip";
import { PageHero } from "../components/PageHero";
import { Icon } from "../components/Icon";
import { Modal } from "../components/Modal";
import { CityIllustration } from "../components/CityIllustration";
import { Flag } from "../components/Flag";

export function CallDetailPage() {
  const nav = useNavigate();
  const state = useAppState();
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
        back={{ to: "/vyzvy", label: "Späť na výzvy" }}
        title="Erasmus+ študijný pobyt 2027/28"
        subtitle={
          <>
            <span>Prihlášku podaj do 10. 3. 2027.</span> <em className="days">zostáva 136 dní</em>
          </>
        }
      />
      <div className="page content enter">
        <div className="detail-intro">
          <article className="card image-card">
            <CityIllustration small />
            <h2>
              O výzve <InfoTip>Výzva je časovo ohraničená možnosť podať si prihlášku.</InfoTip>
            </h2>
            <p>
              Semestrálny alebo ročný študijný pobyt na partnerskej univerzite v zahraničí. Vyberieš
              si školy, vyplníš údaje a priložíš dokumenty.
            </p>
            <a href="#granty">Granty pre študentov</a>
          </article>
          <article className="ready card">
            <span className="icon-tile blue">
              <Icon name="check" />
            </span>
            <h2>Máš všetko pripravené?</h2>
            <p>
              Krajinu a školy si vyberieš v 1. časti prihlášky. Prihláška sa ukladá automaticky.
            </p>
            <PrimaryButton onClick={start}>
              {state.loggedIn ? "Začať prihlášku" : "Prihlásiť sa a začať prihlášku"}
            </PrimaryButton>
            {state.loggedIn && (
              <button className="text-link" onClick={() => setReminder(true)}>
                {reminderOn ? "Upraviť pripomienku" : "Pripomenúť termín"}
              </button>
            )}
          </article>
        </div>
        <section>
          <h2 className="section-title">
            Kam môžeš ísť z FEI{" "}
            <InfoTip>
              Bilaterálna zmluva je dohoda medzi TUKE a partnerskou školou, ktorá umožňuje výmenu
              študentov.
            </InfoTip>
          </h2>
          <p>35 partnerských škôl v 17 krajinách.</p>
          <div className="chips">
            {countries.map((c) => {
              const active = c.startsWith("Španielsko") || c.startsWith("Portugalsko");
              return (
                <button
                  disabled={!active}
                  onClick={() => active && setCountry(c.split(" ")[0])}
                  key={c}
                >
                  {c}
                </button>
              );
            })}
          </div>
          <a className="text-link" href="#zmluvy">
            Zoznam bilaterálnych zmlúv FEI (PDF)
          </a>
        </section>
        <section>
          <h2 className="section-title">Príprava dokumentov</h2>
          <div className="grouped-list">
            {requiredDocuments.map((d) => (
              <label className="document-check" key={d.id}>
                <input type="checkbox" />
                <span>
                  <b>{d.title}</b>
                  <small>{d.note}</small>
                </span>
              </label>
            ))}
          </div>
        </section>
        <section>
          <h2 className="section-title">Ako fakulta vyberá študentov</h2>
          <div className="criteria">
            {[
              ["Študijné výsledky", "max. 25 b"],
              ["Jazyková spôsobilosť", "max. 25 b"],
              ["Motivačný list v angličtine", "max. 10 b"],
              ["Angažovanosť pre fakultu", "max. 15 b"],
            ].map((c) => (
              <article className="card" key={c[0]}>
                <span>{c[1]}</span>
                <h3>{c[0]}</h3>
              </article>
            ))}
          </div>
        </section>
      </div>
      {country && (
        <Modal title={`Partnerské školy – ${country}`} onClose={() => setCountry(null)}>
          {partnerSchools
            .filter((s) => s.country === country)
            .map((s) => (
              <div className="school-modal-row" key={s.id}>
                <Flag country={s.country} />
                <div>
                  <b>{s.name}</b>
                  <span>{s.city}</span>
                </div>
                <a
                  href={`https://www.google.com/search?q=${encodeURIComponent(s.name)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Web školy
                </a>
              </div>
            ))}
        </Modal>
      )}
      {reminder && (
        <Modal title="Pripomienka termínu" onClose={() => setReminder(false)}>
          <label className="toggle-row">
            <span>
              <b>Pripomienka</b>
              <small>Upozorníme ťa pred uzávierkou.</small>
            </span>
            <input
              type="checkbox"
              checked={reminderOn}
              onChange={(e) => setReminderOn(e.target.checked)}
            />
          </label>
          <label>
            Kedy
            <select defaultValue="7">
              <option value="7">7 dní pred termínom</option>
              <option value="3">3 dni pred termínom</option>
              <option value="1">1 deň pred termínom</option>
            </select>
          </label>
          <label>
            Ako
            <select>
              <option>Zvonček a e-mail</option>
              <option>Len e-mail</option>
              <option>SMS</option>
            </select>
          </label>
          <PrimaryButton
            onClick={() => {
              setReminderOn(true);
              setReminder(false);
            }}
          >
            Uložiť
          </PrimaryButton>
          {reminderOn && (
            <button
              className="danger-link"
              onClick={() => {
                setReminderOn(false);
                setReminder(false);
              }}
            >
              Vypnúť pripomienku
            </button>
          )}
        </Modal>
      )}
    </>
  );
}
