import { useNavigate } from "react-router-dom";
import { PageHero } from "../components/PageHero";
import { Icon } from "../components/Icon";

export function StatusPage() {
  const nav = useNavigate();
  const date = new Intl.DateTimeFormat("sk-SK", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
  return (
    <>
      <PageHero
        back={{ to: "/prehlad", label: "Prehľad" }}
        title="Prihláška odoslaná"
        subtitle={
          <>
            <span>Erasmus+ študijný pobyt 2027/28</span>
            <span className="application-number">Číslo prihlášky: ER-2027-0458</span>
            <span className="email-pill">
              <Icon name="info" size={17} /> Potvrdenie prišlo na ema.novakova@student.tuke.sk
            </span>
          </>
        }
      />
      <div className="page content status-layout enter">
        <section className="card status-main">
          <h2>Stav prihlášky a čo bude ďalej</h2>
          <div className="status-step done">
            <span>
              <Icon name="check" />
            </span>
            <div>
              <b>Prihláška odoslaná</b>
              <small>{date}</small>
            </div>
          </div>
          <div className="status-step current">
            <span>2</span>
            <div>
              <b>Výberové konanie</b>
              <small>Fakulta posúdi prihlášky. Výsledok dostaneš v systéme aj e-mailom.</small>
            </div>
          </div>
          <div className="status-step">
            <span>3</span>
            <div>
              <b>Nominácia na univerzitu</b>
            </div>
          </div>
          <div className="status-actions">
            <button className="text-link">Stiahnuť odoslanú prihlášku</button>
            <button className="secondary-button" onClick={() => nav("/prehlad")}>
              Späť na prehľad
            </button>
          </div>
        </section>
        <aside className="status-aside">
          <section className="card">
            <h2>Tvoj koordinátor</h2>
            <b>Fakultný koordinátor FEI</b>
            <a href="mailto:erasmus.fei@tuke.sk">erasmus.fei@tuke.sk</a>
            <small>Kancelária: Letná 9, Košice</small>
          </section>
          <section className="card">
            <h2>Medzitým si pozri</h2>
            <a href="#pred-mobilitou">Čo ťa čaká pred mobilitou</a>
            <a href="#ola">Ako funguje Online Learning Agreement</a>
          </section>
        </aside>
      </div>
    </>
  );
}
