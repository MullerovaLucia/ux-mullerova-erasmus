import { useMemo, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "konsta/react";
import { useAppState, type UploadedDocument } from "../App";
import { calls, countries, partnerSchools, requiredDocuments } from "../data/mockData";
import { CityIllustration, Flag, Icon, Modal } from "../components/UI";

const PrimaryButton = ({
  children,
  onClick,
  disabled,
  type = "button",
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
  className?: string;
}) => (
  <Button
    type={type}
    onClick={onClick}
    disabled={disabled}
    className={`primary-button ${className}`}
  >
    {children}
  </Button>
);
const Back = ({ to, children }: { to: string; children: React.ReactNode }) => {
  const nav = useNavigate();
  return (
    <button className="back-link" onClick={() => nav(to)}>
      ‹ {children}
    </button>
  );
};
const Info = ({ children }: { children: React.ReactNode }) => (
  <span className="info-tip" tabIndex={0}>
    <Icon name="info" size={17} />
    <span role="tooltip">{children}</span>
  </span>
);
const PageHero = ({
  eyebrow,
  title,
  subtitle,
  back,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: React.ReactNode;
  back?: { to: string; label: string };
}) => (
  <section className="page-hero">
    <div className="content">
      {back && <Back to={back.to}>{back.label}</Back>}
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      {subtitle && <div className="hero-subtitle">{subtitle}</div>}
    </div>
  </section>
);

export function LoginPage({ credentials = false }: { credentials?: boolean }) {
  const nav = useNavigate();
  const [search] = useSearchParams();
  const state = useAppState();
  const [showCredentials, setShowCredentials] = useState(credentials);
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const submit = () => {
    state.setLoggedIn(true);
    if (search.get("start") === "application") {
      state.setApplicationStarted(true);
      nav("/prihlaska");
    } else if (search.get("next") === "empty") {
      nav("/vyzvy/bez-otvorenej");
    } else {
      nav("/prehlad");
    }
  };
  return (
    <main className="login-screen">
      <section className="login-promo">
        <div>
          <div className="promo-brand">
            <span className="tuke-mark light">T</span>
            <span>Erasmus+ TUKE</span>
          </div>
          <h1>
            Objav svet.
            <br />
            Začni na TUKE.
          </h1>
          <p>Všetko k tvojej mobilite na jednom mieste.</p>
          <button
            className="open-call"
            onClick={() => nav("/vyzvy")}
            aria-label="Pozrieť otvorené výzvy bez prihlásenia"
          >
            <Icon name="calendar" />
            <span>
              <b>Výzva 2027/28 je otvorená</b>
              <small>Podanie prihlášky do 10. 3. 2027.</small>
            </span>
            <em>zostáva 136 dní</em>
            <Icon name="chevron" />
          </button>
        </div>
        <CityIllustration />
      </section>
      <section className="login-panel">
        <div className="login-language">
          SK <span>|</span> EN
        </div>
        <div className="login-form">
          <span className="tuke-mark">T</span>
          <p className="eyebrow">FEI TUKE</p>
          <h2>Prihlásenie</h2>
          <p>
            {showCredentials
              ? "Zadaj svoje TUKE prihlasovacie údaje."
              : "Prihlás sa a uvidíš výzvy, termíny a stav svojej prihlášky."}
          </p>
          {!showCredentials ? (
            <>
              <PrimaryButton onClick={() => setShowCredentials(true)} className="login-main">
                Prihlásiť sa cez TUKE
              </PrimaryButton>
              <button className="text-link" onClick={() => nav("/vyzvy")}>
                Pozrieť výzvy bez prihlásenia
              </button>
            </>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submit();
              }}
            >
              <label>
                TUKE login
                <input
                  value={login}
                  onChange={(e) => setLogin(e.target.value)}
                  placeholder="napr. ab123cd"
                  autoComplete="username"
                />
              </label>
              <label>
                TUKE heslo
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Zadaj heslo"
                  type="password"
                  autoComplete="current-password"
                />
              </label>
              <PrimaryButton type="submit" disabled={!login || !password}>
                Potvrdiť
              </PrimaryButton>
            </form>
          )}
          <a className="text-link" href="mailto:helpdesk@tuke.sk">
            Neviem sa prihlásiť
          </a>
        </div>
      </section>
    </main>
  );
}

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
                  {call.days && <em>zostáva {call.days} dní</em>}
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
              O výzve <Info>Výzva je časovo ohraničená možnosť podať si prihlášku.</Info>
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
            <Info>
              Bilaterálna zmluva je dohoda medzi TUKE a partnerskou školou, ktorá umožňuje výmenu
              študentov.
            </Info>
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

export function EmptyApplicationPage() {
  const nav = useNavigate();
  return (
    <div className="page content">
      <section className="empty-state card">
        <CityIllustration small />
        <h1>Zatiaľ nemáš žiadnu prihlášku</h1>
        <p>
          Prihlášku vytvoríš z otvorenej výzvy. Najbližšie termíny: BIP do 13. 11. 2026, študijný
          pobyt do 10. 3. 2027.
        </p>
        <PrimaryButton onClick={() => nav("/vyzvy")}>Pozrieť výzvy</PrimaryButton>
      </section>
    </div>
  );
}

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
            <Info>
              Tri školy zvyšujú šancu na pridelenie miesta. Poradie vyjadruje tvoju prioritu.
            </Info>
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

export function DataPage() {
  const nav = useNavigate();
  const s = useAppState();
  const [phone, setPhone] = useState("");
  const [attempted, setAttempted] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setAttempted(true);
    if (phone.trim()) {
      s.setDataComplete(true);
      nav("/prihlaska");
    }
  };
  return (
    <>
      <PageHero
        back={{ to: "/prihlaska", label: "Späť na prihlášku" }}
        eyebrow="Časť 2 z 3"
        title="Údaje"
        subtitle="Údaje sú vyplnené z TUKE. Skontroluj ich a doplň, čo chýba."
      />
      <div className="page content">
        <form className="card data-form" onSubmit={submit}>
          {attempted && !phone && (
            <div className="form-error">
              <Icon name="info" /> Ešte treba vyplniť 1 povinné pole.
            </div>
          )}
          <h2>Tvoje údaje</h2>
          <dl>
            <dt>Meno a priezvisko</dt>
            <dd>Ema Nováková</dd>
            <dt>Fakulta</dt>
            <dd>Fakulta elektrotechniky a informatiky</dd>
            <dt>Študijný program</dt>
            <dd>Informatika, 3. ročník Bc.</dd>
            <dt>Vážený študijný priemer</dt>
            <dd>95,48</dd>
            <dt>E-mail</dt>
            <dd>ema.novakova@student.tuke.sk</dd>
          </dl>
          <p className="help">
            Nesedí niečo? <a href="mailto:studijne.fei@tuke.sk">Napíš študijnému oddeleniu</a>
          </p>
          <p>
            Polia s <span className="required">*</span> sú povinné.
          </p>
          <label>
            Telefónne číslo <span className="required">*</span>
            <small>Napr. +421 912 345 678</small>
            <input
              className={attempted && !phone ? "invalid" : ""}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={attempted && !phone}
              aria-describedby="phone-error"
            />
          </label>
          {attempted && !phone && (
            <p className="field-error" id="phone-error">
              Vyplň telefónne číslo.
            </p>
          )}
          <div className="form-grid">
            <label>
              Jazyk výučby <span className="required">*</span>
              <select>
                <option>Angličtina</option>
                <option>Španielčina</option>
              </select>
            </label>
            <label>
              Úroveň <span className="required">*</span>
              <select>
                <option>B2</option>
                <option>C1</option>
              </select>
            </label>
          </div>
          <fieldset className="radio-group">
            <legend>
              Ako vieš úroveň doložiť? <span className="required">*</span>
            </legend>
            <label>
              <input type="radio" name="language" defaultChecked /> Sebahodnotenie
            </label>
            <label>
              <input type="radio" name="language" /> Mám jazykový certifikát
            </label>
          </fieldset>
          <label>
            Aktivity (nepovinné)
            <textarea placeholder="Napr. dobrovoľníctvo, súťaže, reprezentácia univerzity" />
          </label>
          <div className="form-actions">
            <PrimaryButton type="submit">Hotovo</PrimaryButton>
          </div>
        </form>
      </div>
    </>
  );
}

type PendingFile = UploadedDocument & { key: string; invalid?: boolean; message?: string };
export function AttachmentsPage() {
  const nav = useNavigate();
  const s = useAppState();
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const [pending, setPending] = useState<PendingFile | null>(null);
  const [fileError, setFileError] = useState<PendingFile | null>(null);
  const uploaded = Object.keys(s.documents).length;
  const choose = (key: string, file?: File) => {
    if (!file) return;
    const ext = file.name.split(".").pop()?.toLowerCase() || "";
    const invalid = !["pdf", "jpg", "jpeg", "png"].includes(ext) || file.size > 5 * 1024 * 1024;
    setPending({
      key,
      name: file.name,
      size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
      invalid,
      message: invalid
        ? `Formát .${ext} nie je povolený${file.size > 5 * 1024 * 1024 ? ` a súbor má ${(file.size / 1024 / 1024).toFixed(0)} MB` : ""}.`
        : undefined,
    });
  };
  const confirm = () => {
    if (!pending) return;
    if (pending.invalid) {
      setFileError(pending);
      setPending(null);
      return;
    }
    s.setDocuments({ ...s.documents, [pending.key]: { name: pending.name, size: pending.size } });
    setPending(null);
  };
  const missing = requiredDocuments.find((d) => !s.documents[d.id]);
  return (
    <>
      <PageHero
        back={{ to: "/prihlaska", label: "Späť na prihlášku" }}
        eyebrow="Časť 3 z 3"
        title="Prílohy"
        subtitle={
          <>
            Súbory PDF, JPG alebo PNG, najviac 5 MB.{" "}
            <span className="progress-label">Nahraté {uploaded} z 5 povinných</span>
          </>
        }
      />
      <div className="page content">
        <section className="card attachments">
          <div className="section-head">
            <div>
              <h2>
                Dokumenty <Info>Dokumenty musia byť celé, čitateľné a v podporovanom formáte.</Info>
              </h2>
            </div>
            <b>{uploaded} z 5 nahraté</b>
          </div>
          {missing && (
            <div className="form-error">
              <Icon name="info" /> Chýba dokument: {missing.title}.
            </div>
          )}
          <div className="grouped-list">
            {requiredDocuments.map((doc) => {
              const upload = s.documents[doc.id];
              const failed = fileError?.key === doc.id;
              return (
                <div className={`attachment-row ${failed ? "upload-error" : ""}`} key={doc.id}>
                  <span className={`icon-tile ${failed ? "red" : upload ? "green" : "orange"}`}>
                    {failed ? (
                      <Icon name="info" />
                    ) : upload ? (
                      <Icon name="check" />
                    ) : (
                      <Icon name="doc" />
                    )}
                  </span>
                  <span>
                    <b>{doc.title}</b>
                    {failed ? (
                      <>
                        <strong>Súbor {fileError!.name} sa nenahral</strong>
                        <small>
                          {fileError!.message} Ulož ho ako PDF, JPG alebo PNG (max. 5 MB) a nahraj
                          znova.
                        </small>
                      </>
                    ) : (
                      <small>{upload ? `${upload.name} · ${upload.size}` : doc.note}</small>
                    )}
                  </span>
                  <input
                    ref={(node) => {
                      inputRefs.current[doc.id] = node;
                    }}
                    className="sr-only"
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => {
                      setFileError(null);
                      choose(doc.id, e.target.files?.[0]);
                    }}
                  />
                  {upload && !failed && <button className="text-link">Stiahnuť</button>}
                  <button
                    className={upload && !failed ? "text-link" : "secondary-button"}
                    onClick={() => inputRefs.current[doc.id]?.click()}
                  >
                    {failed ? "Nahrať iný súbor" : upload ? "Zmeniť" : "Nahrať súbor"}
                  </button>
                </div>
              );
            })}
          </div>
          <button
            className="text-link test-link"
            onClick={() =>
              setPending({
                key: "language",
                name: "certifikat.h",
                size: "12 MB",
                invalid: true,
                message: "Formát .h nie je povolený a súbor má 12 MB.",
              })
            }
          >
            Vyskúšať problémový súbor certifikat.h
          </button>
          <div className="form-actions">
            <PrimaryButton
              disabled={uploaded < 5}
              onClick={() => {
                if (uploaded === 5) nav("/prihlaska");
              }}
            >
              Hotovo
            </PrimaryButton>
          </div>
        </section>
      </div>
      {pending && (
        <Modal title="Náhľad súboru" onClose={() => setPending(null)}>
          <div className="file-preview">
            <span className="icon-tile blue">
              <Icon name="doc" />
            </span>
            <div>
              <b>{pending.name}</b>
              <span>{pending.size}</span>
            </div>
          </div>
          <p className="preview-question">Je dokument celý a čitateľný?</p>
          <div className="modal-actions">
            <button
              className="secondary-button"
              onClick={() => {
                const key = pending.key;
                setPending(null);
                setTimeout(() => inputRefs.current[key]?.click(), 0);
              }}
            >
              Nahrať iný
            </button>
            <PrimaryButton onClick={confirm}>Potvrdiť</PrimaryButton>
          </div>
        </Modal>
      )}
    </>
  );
}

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
