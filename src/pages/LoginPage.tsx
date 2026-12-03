import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAppState } from "../state/AppState";
import { PrimaryButton } from "../components/PrimaryButton";
import { Icon } from "../components/Icon";
import { CityIllustration } from "../components/CityIllustration";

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
