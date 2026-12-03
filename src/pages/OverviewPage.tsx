import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PrimaryButton } from "../components/PrimaryButton";
import { Icon } from "../components/Icon";
import { CityIllustration } from "../components/CityIllustration";

export function OverviewPage() {
  const nav = useNavigate();
  const [open, setOpen] = useState<number | null>(null);
  const phases = [
    ["Prihláška", "Vyplníš prihlášku a vyberieš si školy."],
    ["Pred mobilitou", "Dohodneš si predmety, poistenie a grant."],
    ["Počas mobility", "Potvrdíš príchod a riešiš zmeny predmetov."],
    ["Po mobilite", "Odovzdáš potvrdenia a dáš si uznať predmety."],
  ];
  return (
    <div className="page content enter">
      <section className="welcome glass">
        <div>
          <p className="eyebrow">Prehľad mobility</p>
          <h1>Ahoj, Ema!</h1>
          <p>Zatiaľ nemáš žiadnu mobilitu. Začnime prihláškou.</p>
          <div className="phase-track">
            {phases.map((p, i) => (
              <div className={i === 0 ? "active" : ""} key={p[0]}>
                <span>{i + 1}</span>
                <b>{p[0]}</b>
                <small>{p[1]}</small>
              </div>
            ))}
          </div>
        </div>
        <CityIllustration />
      </section>
      <section className="call-cta card">
        <div>
          <span className="icon-tile blue">
            <Icon name="plane" />
          </span>
          <div>
            <p className="eyebrow">Aktuálna výzva</p>
            <h2>Vyber si výzvu</h2>
            <p>
              Študijný pobyt – do 10. 3. 2027
              <br />
              BIP (krátkodobý pobyt) – do 13. 11. 2026
            </p>
          </div>
        </div>
        <PrimaryButton onClick={() => nav("/vyzvy")}>Vybrať výzvu a prihlásiť sa</PrimaryButton>
      </section>
      <h2 className="section-title">Ako prebieha prihláška na študijný pobyt</h2>
      <div className="steps-grid">
        {[
          ["Prihláška", "Kedy: do 10. 3. 2027.", 5],
          ["Výberové konanie", "Kedy: v marci 2027.", 3],
          ["Nominácia na univerzitu", "Kedy: do konca apríla 2027.", 2],
        ].map((s, i) => (
          <article className="card step-card" key={s[0]}>
            <span className="step-number">{i + 1}</span>
            <h3>{s[0]}</h3>
            <p>
              {i === 0
                ? "Vyplníš prihlášku a vyberieš si školy."
                : i === 1
                  ? "Fakulta posúdi prihlášky podľa kritérií výberu."
                  : "Fakulta ťa nominuje na partnerskú univerzitu."}
            </p>
            <b>{s[1]}</b>
            <button
              className="accordion"
              aria-expanded={open === i}
              onClick={() => setOpen(open === i ? null : i)}
            >
              Čo budeš potrebovať ({s[2]}) <span>⌄</span>
            </button>
            {open === i && (
              <div className="accordion-content">
                Doklady, potvrdenia a údaje uvedené v príslušnom kroku.
              </div>
            )}
          </article>
        ))}
      </div>
      <h2 className="section-title">Ako prebiehajú ďalšie fázy</h2>
      <div className="steps-grid next-phases">
        {[
          [
            "Pred mobilitou",
            "Dohodneš si predmety, vybavíš poistenie a podpíšeš zmluvu o grante.",
            3,
          ],
          [
            "Počas mobility",
            "Po príchode si dáš potvrdiť príchod a riešiš prípadné zmeny predmetov.",
            2,
          ],
          ["Po mobilite", "Odovzdáš potvrdenia, dáš si uznať predmety a vyplníš správu.", 4],
        ].map((phase, i) => {
          const accordionIndex = i + 3;
          return (
            <article className="card step-card" key={phase[0]}>
              <span className="step-number">{i + 2}</span>
              <h3>{phase[0]}</h3>
              <p>{phase[1]}</p>
              <button
                className="accordion"
                aria-expanded={open === accordionIndex}
                onClick={() => setOpen(open === accordionIndex ? null : accordionIndex)}
              >
                Čo budeš potrebovať ({phase[2]}) <span>⌄</span>
              </button>
              {open === accordionIndex && (
                <div className="accordion-content">
                  Dokumenty a potvrdenia potrebné pre fázu {String(phase[0]).toLowerCase()}.
                </div>
              )}
            </article>
          );
        })}
      </div>
      <div className="bip-note">
        <Icon name="info" size={18} />
        <span>Ideš na krátkodobý BIP? Postup je kratší – podmienky nájdeš priamo vo výzve.</span>
        <button className="text-link" onClick={() => nav("/vyzvy")}>
          Pozrieť výzvy
        </button>
      </div>
      <section className="coordinator card">
        <span className="icon-tile orange">
          <Icon name="mail" />
        </span>
        <div>
          <h2>Koordinátor Erasmus+ na FEI</h2>
          <p>Máš otázku k mobilite? Napíš na erasmus.fei@tuke.sk alebo príď na konzultácie.</p>
        </div>
        <a className="secondary-button" href="mailto:erasmus.fei@tuke.sk">
          Napísať koordinátorovi
        </a>
      </section>
    </div>
  );
}
