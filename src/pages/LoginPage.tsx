import { useState } from "react";
import { TukeLogo } from "../components/TukeLogo";
import { useNavigate, useSearchParams } from "react-router-dom";
import { emailFrom, nameFromLogin, randomAvatarColor, useAppState } from "../state/AppState";
import { List, ListInput } from "konsta/react";
import { PrimaryButton } from "../components/PrimaryButton";
import { TextButton } from "../components/SecondaryButton";
import { Icon } from "../components/Icon";
import { Slideshow } from "../components/Slideshow";
import { useLang } from "../state/Language";
import { LanguageSwitch } from "../components/LanguageSwitch";

export function LoginPage({ credentials = false }: { credentials?: boolean }) {
  const nav = useNavigate();
  const [search] = useSearchParams();
  const state = useAppState();
  const { t } = useLang();
  const [showCredentials, setShowCredentials] = useState(credentials);
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const submit = () => {
    // Meno podľa prvého písmena loginu (napr. „lm226av“ → Lucia Krajčírová); krúžok dostane náhodnú farbu.
    const name = nameFromLogin(login);
    state.setUserName(name);
    state.setEmail(emailFrom(name));
    state.setAvatarColor(randomAvatarColor());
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
            <TukeLogo size={34} />
            <span>Erasmus+ TUKE</span>
          </div>
          <h1>
            {t("Tvoj Erasmus", "Your Erasmus")}
            <br />
            {t("začína tu.", "starts here.")}
          </h1>
          <p>{t("Všetko k tvojej mobilite na jednom mieste.", "Everything about your mobility in one place.")}</p>
          <button
            className="open-call"
            onClick={() => nav("/vyzvy")}
            aria-label={t("Pozrieť otvorené výzvy bez prihlásenia", "View open calls without signing in")}
          >
            <Icon name="calendar" />
            <span>
              <b>{t("Výzva 2027/28 je otvorená", "The 2027/28 call is open")}</b>
              <small>{t("Podanie prihlášky do 10. 3. 2027.", "Apply by 10 March 2027.")}</small>
            </span>
            <em>{t("zostáva 136 dní", "136 days left")}</em>
            <Icon name="chevron" />
          </button>
        </div>
        <Slideshow />
      </section>
      <section className="login-panel">
        <LanguageSwitch className="login-language" />
        <div className="login-form">
          <h2>{t("Prihlásenie", "Sign in")}</h2>
          <p>
            {showCredentials
              ? t("Zadaj svoje TUKE prihlasovacie údaje.", "Enter your TUKE login details.")
              : t(
                  "Prihlás sa a uvidíš výzvy, termíny a stav svojej prihlášky.",
                  "Sign in to see calls, deadlines and the status of your application.",
                )}
          </p>
          {!showCredentials ? (
            <>
              {/* Prvý krok: veľké čierne tlačidlo prihlásenia cez TUKE (ako „Prihlásiť sa cez Apple“). */}
              <PrimaryButton onClick={() => setShowCredentials(true)} className="login-main">
                <TukeLogo size={24} />
                {t("Prihlásiť sa cez TUKE", "Sign in with TUKE")}
              </PrimaryButton>
              <TextButton onClick={() => nav("/vyzvy")}>{t("Pozrieť výzvy bez prihlásenia", "View calls without signing in")}</TextButton>
            </>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submit();
              }}
            >
              <List strong inset className="login-fields">
                <ListInput
                  label="TUKE login"
                  value={login}
                  onChange={(e) => setLogin(e.target.value)}
                  placeholder={t("napr. ab123cd", "e.g. ab123cd")}
                  autoComplete="username"
                />
                <ListInput
                  label={t("TUKE heslo", "TUKE password")}
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t("Zadaj heslo", "Enter password")}
                  autoComplete="current-password"
                />
              </List>
              <PrimaryButton type="submit" disabled={!login || !password}>
                {t("Potvrdiť", "Confirm")}
              </PrimaryButton>
            </form>
          )}
          <a className="text-link" href="mailto:helpdesk@tuke.sk">
            {t("Neviem sa prihlásiť", "I can’t sign in")}
          </a>
        </div>
      </section>
    </main>
  );
}
