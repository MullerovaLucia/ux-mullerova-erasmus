import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppState } from "../state/AppState";
import { partnerSchools } from "../data/mockData";
import { PrimaryButton } from "../components/PrimaryButton";
import { InfoTip } from "../components/InfoTip";
import { PageHero } from "../components/PageHero";
import { Icon } from "../components/Icon";
import { Flag } from "../components/Flag";

export function SchoolsPage() {
  const nav = useNavigate();
  const s = useAppState();
  const [country, setCountry] = useState("Všetky krajiny");
  const list = partnerSchools.filter(
    (school) => country === "Všetky krajiny" || school.country === country,
  );
  const move = (from: number, to: number) =>
    s.setSchools((old) => {
      const copy = [...old];
      const [x] = copy.splice(from, 1);
      copy.splice(to, 0, x);
      return copy;
    });
  return (
    <>
      <PageHero
        back={{ to: "/prihlaska", label: "Späť na prihlášku" }}
        eyebrow="Časť 1 z 3"
        title="Výber škôl"
        subtitle={
          <>
            Vyber 3 partnerské školy.{" "}
            <InfoTip>
              Tri školy zvyšujú šancu na pridelenie miesta. Poradie vyjadruje tvoju prioritu.
            </InfoTip>
          </>
        }
      />
      <div className="page content two-column">
        <section className="card school-browser">
          <div className="section-head">
            <h2>Partnerské školy FEI</h2>
            <select value={country} onChange={(e) => setCountry(e.target.value)}>
              <option>Všetky krajiny</option>
              {[...new Set(partnerSchools.map((x) => x.country))].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </div>
          {s.schools.length === 3 && (
            <div className="inline-warning">
              <Icon name="info" size={17} /> Máš vybrané 3 školy. Ak chceš inú, najprv nejakú
              odstráň.
            </div>
          )}
          <div className="grouped-list">
            {list.map((school) => {
              const chosen = s.schools.some((x) => x.id === school.id);
              return (
                <div className="school-row" key={school.id}>
                  <Flag country={school.country} />
                  <span>
                    <b>{school.name}</b>
                    <small>
                      {school.city}, {school.country}
                    </small>
                  </span>
                  <button
                    disabled={chosen || s.schools.length === 3}
                    onClick={() => s.setSchools([...s.schools, school])}
                  >
                    {chosen ? "Pridaná" : "+ Pridať"}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
        <aside className="card selection">
          <h2>Tvoj výber</h2>
          <p>1. = najväčšia priorita. Poradie zmeníš šípkami.</p>
          {s.schools.map((school, i) => (
            <div className="selected-school" key={school.id}>
              <span>{i + 1}</span>
              <div>
                <b>{school.name}</b>
                <small>{school.country}</small>
              </div>
              <div>
                <button
                  disabled={i === 0}
                  onClick={() => move(i, i - 1)}
                  aria-label="Posunúť vyššie"
                >
                  ↑
                </button>
                <button
                  disabled={i === s.schools.length - 1}
                  onClick={() => move(i, i + 1)}
                  aria-label="Posunúť nižšie"
                >
                  ↓
                </button>
                <button
                  onClick={() => s.setSchools(s.schools.filter((x) => x.id !== school.id))}
                  aria-label="Odstrániť"
                >
                  <Icon name="close" size={17} />
                </button>
              </div>
            </div>
          ))}
          {Array.from({ length: 3 - s.schools.length }).map((_, i) => (
            <div className="selection-placeholder" key={i}>
              {s.schools.length + i + 1} · Pridaj školu
            </div>
          ))}
          <PrimaryButton disabled={s.schools.length !== 3} onClick={() => nav("/prihlaska")}>
            Hotovo
          </PrimaryButton>
        </aside>
      </div>
    </>
  );
}
