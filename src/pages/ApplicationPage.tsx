import { useNavigate } from "react-router-dom";
import { useAppState } from "../state/AppState";
import { PrimaryButton } from "../components/PrimaryButton";
import { PageHero } from "../components/PageHero";
import { Icon } from "../components/Icon";

export function ApplicationPage() {
  const nav = useNavigate();
  const s = useAppState();
  const complete = [s.schools.length === 3, s.dataComplete, Object.keys(s.documents).length === 5];
  const done = complete.filter(Boolean).length;
  const routes = ["/prihlaska/skoly", "/prihlaska/udaje", "/prihlaska/prilohy"];
  const available = [true, complete[0], complete[0] && complete[1]];
  return (
    <>
      <PageHero
        back={{ to: "/vyzvy/erasmus-2027", label: "Späť na výzvu" }}
        title="Prihláška"
        subtitle={
          <>
            <span>Erasmus+ študijný pobyt 2027/28</span>
            <span className="progress-label">{done} z 3 hotové</span>
          </>
        }
      />
      <div className="page content application-sections">
        {[
          ["Výber škôl", "Vyber 3 partnerské školy a zoraď ich podľa priority."],
          ["Údaje", "Skontroluj údaje z TUKE a doplň, čo chýba."],
          ["Prílohy", "Nahraj 5 povinných dokumentov."],
        ].map((item, i) => (
          <article
            className={`application-card card ${!available[i] ? "locked" : ""}`}
            key={item[0]}
          >
            <span className={`icon-tile ${complete[i] ? "green" : "blue"}`}>
              {complete[i] ? <Icon name="check" /> : <b>{i + 1}</b>}
            </span>
            <div>
              <h2>{item[0]}</h2>
              <p>{item[1]}</p>
              {complete[i] && <small>Hotové</small>}
            </div>
            <PrimaryButton disabled={!available[i]} onClick={() => nav(routes[i])}>
              {complete[i] ? "Upraviť" : i === 0 ? "Začať" : "Pokračovať"}
            </PrimaryButton>
          </article>
        ))}
        <div className="application-submit">
          <span>{done < 3 ? "Najprv dokonči všetky 3 časti." : "Všetky časti sú hotové."}</span>
          <PrimaryButton disabled={done < 3} onClick={() => nav("/prihlaska/zhrnutie")}>
            Skontrolovať a odoslať
          </PrimaryButton>
        </div>
      </div>
    </>
  );
}
