import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppState } from "../state/AppState";
import { PrimaryButton } from "../components/PrimaryButton";
import { PageHero } from "../components/PageHero";
import { Icon } from "../components/Icon";

export function SummaryPage() {
  const nav = useNavigate();
  const s = useAppState();
  const [truth, setTruth] = useState(false);
  const [error, setError] = useState(false);
  const submit = () => {
    if (!truth) {
      setError(true);
      return;
    }
    s.setSubmitted(true);
    nav("/prihlaska/stav");
  };
  return (
    <>
      <PageHero
        back={{ to: "/prihlaska", label: "Späť na prihlášku" }}
        title="Skontroluj prihlášku pred odoslaním"
        subtitle={
          <>
            <span>Erasmus+ študijný pobyt 2027/28</span>
            <span className="progress-label">Hotové: 3 z 3 častí</span>
          </>
        }
      />
      <div className="page content summary-layout">
        {error && (
          <div className="form-error summary-error">
            <Icon name="info" /> Pred odoslaním musíš potvrdiť pravdivosť údajov.
          </div>
        )}
        <div className="summary-main">
          <section className="card grouped-list">
            {[
              [
                "Výber škôl",
                s.schools.length
                  ? s.schools.map((x, i) => `${i + 1}. ${x.name}, ${x.country}`).join(" · ")
                  : "1. Universitat Politècnica de València · 2. Universidad de Granada · 3. Universidade do Porto",
                "/prihlaska/skoly",
              ],
              [
                "Osobné údaje",
                "Ema Nováková, FEI, Informatika 3. ročník Bc. · +421 912 345 678 · Angličtina B2",
                "/prihlaska/udaje",
              ],
              [
                "Prílohy",
                `5 z 5 nahraté: životopis, motivačný list, výpis známok, študijný plán, jazykový certifikát`,
                "/prihlaska/prilohy",
              ],
            ].map((row) => (
              <div className="summary-row" key={row[0]}>
                <span className="icon-tile green">
                  <Icon name="check" />
                </span>
                <div>
                  <h2>{row[0]}</h2>
                  <p>{row[1]}</p>
                </div>
                <button onClick={() => nav(row[2])}>Upraviť</button>
              </div>
            ))}
          </section>
          <aside className="info-card">
            <Icon name="info" />
            <p>
              Zelené cestovanie a špeciálne potreby riešiš neskôr, v časti <b>Pred mobilitou</b>.
            </p>
          </aside>
        </div>
        <aside className="summary-side">
          <section className="card grant-card">
            <h2>Odhad grantu</h2>
            <b>Španielsko (UPV Valencia) – 606 € mesačne</b>
            <p>Napríklad 5 mesiacov = 3 030 €</p>
            <p>Podľa sadzieb TUKE na rok 2026/27. Konečná suma závisí od dĺžky pobytu.</p>
            <a href="#granty">Granty pre študentov</a>
          </section>
          <section className="card submit-card">
            <p>Prihlášku dostane fakultný koordinátor FEI.</p>
            <label className={`truth-check ${error ? "invalid-check" : ""}`}>
              <input
                type="checkbox"
                checked={truth}
                onChange={(e) => {
                  setTruth(e.target.checked);
                  setError(false);
                }}
              />
              <span>
                <b>Potvrdzujem, že údaje sú pravdivé.</b>
              </span>
            </label>
            <PrimaryButton onClick={submit}>Odoslať prihlášku</PrimaryButton>
          </section>
        </aside>
      </div>
    </>
  );
}
