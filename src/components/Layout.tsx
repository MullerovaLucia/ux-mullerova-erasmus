import { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Icon } from "./Icon";
import { useAppState } from "../state/AppState";

export function Layout() {
  const state = useAppState();
  const navigate = useNavigate();
  const [popover, setPopover] = useState<"profile" | "notifications" | null>(null);
  const [editingEmail, setEditingEmail] = useState(false);
  const [email, setEmail] = useState("ema.novakova@student.tuke.sk");
  const [draftEmail, setDraftEmail] = useState(email);
  const applicationPath = state.submitted
    ? "/prihlaska/stav"
    : state.applicationStarted
      ? "/prihlaska"
      : "/prihlaska/prazdna";
  const nav = [
    { to: "/prehlad", label: "Prehľad", icon: "home" as const },
    { to: "/vyzvy", label: "Výzvy", icon: "list" as const },
    { to: applicationPath, label: "Moja prihláška", icon: "doc" as const },
  ];
  const anonymous = !state.loggedIn;
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPopover(null);
        setEditingEmail(false);
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  return (
    <div className="app-shell">
      <a className="skip-link" href="#obsah">
        Preskočiť na obsah
      </a>
      <header className={`topbar ${anonymous ? "anonymous" : ""}`}>
        <div className="topbar-inner">
          <button
            className="brand"
            onClick={() => navigate("/prehlad")}
            aria-label="Erasmus+ TUKE – prehľad"
          >
            <span className="tuke-mark">T</span>
            <span>Erasmus+ TUKE</span>
          </button>
          <nav className="desktop-nav" aria-label="Hlavná navigácia">
            {(anonymous ? nav.slice(1, 2) : nav).map((item) => (
              <NavLink key={item.label} to={item.to}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <button className="language" aria-label="Zmeniť jazyk">
              SK <span>|</span> EN
            </button>
            {anonymous ? (
              <button className="header-login" onClick={() => navigate("/login")}>
                Prihlásiť sa
              </button>
            ) : (
              <>
                <button
                  className="bell"
                  aria-label={`Upozornenia: ${state.notifications}`}
                  aria-expanded={popover === "notifications"}
                  onClick={() => {
                    setEditingEmail(false);
                    setPopover(popover === "notifications" ? null : "notifications");
                  }}
                >
                  <Icon name="bell" />
                  {state.notifications > 0 && <b>{state.notifications}</b>}
                </button>
                <button
                  className="avatar"
                  aria-label="Profil Emy Novákovej"
                  aria-expanded={popover === "profile"}
                  onClick={() => setPopover(popover === "profile" ? null : "profile")}
                >
                  E
                </button>
              </>
            )}
          </div>
          {popover === "notifications" && (
            <div
              className="header-popover notifications-popover"
              role="dialog"
              aria-label="Upozornenia"
            >
              <div className="popover-head">
                <strong>Upozornenia</strong>
                <button
                  className="icon-button"
                  onClick={() => setPopover(null)}
                  aria-label="Zavrieť"
                >
                  <Icon name="close" size={18} />
                </button>
              </div>
              {state.notifications > 0 ? (
                <div className="notification-card">
                  <span>Bola vyhlásená nová výzva na študijný pobyt 2027/28.</span>
                  <button
                    className="secondary-button"
                    onClick={() => {
                      setPopover(null);
                      navigate("/vyzvy");
                    }}
                  >
                    Pozrieť výzvu
                  </button>
                </div>
              ) : (
                <p className="popover-muted">Nemáš žiadne nové upozornenia.</p>
              )}
            </div>
          )}
          {popover === "profile" && (
            <div className="header-popover profile-popover" role="dialog" aria-label="Profil">
              <div className="popover-head">
                <strong>Ema Nováková</strong>
                <button
                  className="icon-button"
                  onClick={() => setPopover(null)}
                  aria-label="Zavrieť"
                >
                  <Icon name="close" size={18} />
                </button>
              </div>
              {editingEmail ? (
                <div className="email-editor">
                  <label>
                    E-mail
                    <input
                      value={draftEmail}
                      onChange={(event) => setDraftEmail(event.target.value)}
                    />
                  </label>
                  <div>
                    <button
                      className="secondary-button"
                      onClick={() => {
                        setEmail(draftEmail);
                        setEditingEmail(false);
                      }}
                    >
                      Uložiť
                    </button>
                    <button
                      className="text-link"
                      onClick={() => {
                        setDraftEmail(email);
                        setEditingEmail(false);
                      }}
                    >
                      Zrušiť
                    </button>
                  </div>
                </div>
              ) : (
                <button className="profile-email" onClick={() => setEditingEmail(true)}>
                  <span>{email}</span>
                  <Icon name="edit" size={17} />
                </button>
              )}
              <span className="profile-study">FEI – Informatika, 3. ročník Bc.</span>
              <div className="profile-menu">
                <button
                  onClick={() => {
                    setPopover(null);
                    navigate(applicationPath);
                  }}
                >
                  Moja prihláška
                </button>
                <button
                  onClick={() => {
                    state.setLoggedIn(false);
                    setPopover(null);
                    navigate("/");
                  }}
                >
                  Odhlásiť sa
                </button>
              </div>
            </div>
          )}
        </div>
      </header>
      {state.newCall && (
        <div className="notification-strip">
          <span>
            <Icon name="bell" size={18} /> Nová výzva na študijný pobyt je otvorená.
          </span>
          <button onClick={() => navigate("/vyzvy")}>Pozrieť výzvu</button>
          <button
            className="strip-close"
            onClick={() => state.setNewCall(false)}
            aria-label="Skryť upozornenie"
          >
            <Icon name="close" size={17} />
          </button>
        </div>
      )}
      <main id="obsah" tabIndex={-1}>
        <Outlet />
      </main>
      <footer>
        <div>
          <a href="mailto:erasmus.fei@tuke.sk">Koordinátor FEI</a>
          <a href="#faq">FAQ</a>
          <a href="#postup">Postup krok za krokom</a>
          <a href="#dokumenty">Dokumenty na stiahnutie</a>
        </div>
      </footer>
      {!anonymous && (
        <nav className="mobile-tabs" aria-label="Hlavná navigácia">
          {nav.map((item) => (
            <NavLink key={item.label} to={item.to}>
              <Icon name={item.icon} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      )}
    </div>
  );
}
