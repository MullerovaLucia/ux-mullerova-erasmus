import { useEffect, useRef, useState } from "react";
import { TukeLogo } from "./TukeLogo";
import { CroppedPhoto, PhotoEditor, type Crop } from "./PhotoEditor";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { Button, List, ListInput, Tabbar, TabbarLink } from "konsta/react";
import { ButtonListItem } from "./ButtonListItem";
import { SecondaryButton, TextButton } from "./SecondaryButton";
import { PrimaryButton } from "./PrimaryButton";
import { Icon } from "./Icon";
import { initial, useAppState } from "../state/AppState";
import { useLang } from "../state/Language";
import { LanguageSwitch } from "./LanguageSwitch";
import { TestPanel } from "./TestPanel";

export function Layout() {
  const { t } = useLang();
  const state = useAppState();
  const navigate = useNavigate();
  const location = useLocation();
  // Pri prechode na inú stránku (napr. odkazom z päty) začni hore, nie tam, kde bola predchádzajúca stránka posunutá.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  const [popover, setPopover] = useState<"profile" | "notifications" | null>(null);
  const [editingEmail, setEditingEmail] = useState(false);
  const { email, setEmail, userName, avatarColor } = state;
  const [draftEmail, setDraftEmail] = useState(email);
  // Profilová fotka: adresa vybraného obrázka (null = zobrazí sa písmeno E).
  const [photo, setPhoto] = useState<string | null>(null);
  const photoInput = useRef<HTMLInputElement>(null);
  const [crop, setCrop] = useState<Crop>({ x: 50, y: 50, zoom: 1 });
  // Nová fotka čaká na úpravu výrezu (ešte nie je uložená).
  const [pendingPhoto, setPendingPhoto] = useState<string | null>(null);
  const [editingPhoto, setEditingPhoto] = useState(false);
  const choosePhoto = (file?: File) => {
    if (!file || !file.type.startsWith("image/")) return;
    setPendingPhoto(URL.createObjectURL(file));
    setEditingPhoto(true);
  };
  const applicationPath = state.submitted
    ? "/prihlaska/stav"
    : state.applicationStarted
      ? "/prihlaska"
      : "/prihlaska/prazdna";
  const nav = [
    { to: "/prehlad", label: t("Prehľad", "Overview"), icon: "home" as const },
    { to: "/vyzvy", label: t("Výzvy", "Calls"), icon: "list" as const },
    { to: "/destinacie", label: t("Destinácie", "Destinations"), icon: "globe" as const },
    {
      to: applicationPath,
      label: t("Moja prihláška", "My application"),
      // Kratší názov pre spodnú lištu na mobile (4 položky sa musia zmestiť).
      short: t("Prihláška", "Application"),
      icon: "doc" as const,
    },
    // Od nominácie (fáza Pred mobilitou) pribudne Learning Agreement.
    ...(state.submitted && state.simStage >= 3
      ? [
          {
            to: state.learningAgreement.submittedAt ? "/learning-agreement/stav" : "/learning-agreement",
            // Krátko „Môj LA“ (Learning Agreement); celý názov prečíta čítačka obrazovky.
            label: t("Môj LA", "My LA"),
            full: t("Môj Learning Agreement", "My Learning Agreement"),
            icon: "cap" as const,
          },
        ]
      : []),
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
        {t("Preskočiť na obsah", "Skip to content")}
      </a>
      <header className={`topbar ${anonymous ? "anonymous" : ""}`}>
        <div className="topbar-inner">
          <button
            className="brand"
            onClick={() => navigate("/prehlad")}
            aria-label={t("Erasmus+ TUKE – prehľad", "Erasmus+ TUKE – overview")}
          >
            <TukeLogo />
            <span>Erasmus+ TUKE</span>
          </button>
          <nav
            className="desktop-nav"
            aria-label={t("Hlavná navigácia", "Main navigation")}
          >
            {(anonymous ? nav.slice(1, 3) : nav).map((item) => (
              <NavLink key={item.label} to={item.to} aria-label={"full" in item ? item.full : undefined} title={"full" in item ? item.full : undefined}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <LanguageSwitch />
            {anonymous ? (
              <Button small rounded inline className="header-login" onClick={() => navigate("/login")}>
                {t("Prihlásiť sa", "Sign in")}
              </Button>
            ) : (
              <>
                <button
                  className="bell"
                  aria-label={`${t("Upozornenia", "Notifications")}: ${state.notifications}`}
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
                  aria-label={`${t("Profil", "Profile")}: ${userName}`}
                  style={photo ? undefined : { background: avatarColor }}
                  aria-expanded={popover === "profile"}
                  onClick={() => setPopover(popover === "profile" ? null : "profile")}
                >
                  {photo ? <CroppedPhoto src={photo} crop={crop} /> : initial(userName)}
                </button>
              </>
            )}
          </div>
          {popover === "notifications" && (
            <div
              className="header-popover notifications-popover"
              role="dialog"
              aria-label={t("Upozornenia", "Notifications")}
            >
              <div className="popover-head">
                <strong>Upozornenia</strong>
                <button
                  className="icon-button"
                  onClick={() => setPopover(null)}
                  aria-label={t("Zavrieť", "Close")}
                >
                  <Icon name="close" size={18} />
                </button>
              </div>
              {state.notifications > 0 ? (
                <div className="notification-card">
                  <span>{t("Bola vyhlásená nová výzva na študijný pobyt 2027/28.", "A new call for the 2027/28 study stay has been announced.")}</span>
                  <SecondaryButton
                    onClick={() => {
                      setPopover(null);
                      navigate("/vyzvy");
                    }}
                  >
                    {t("Pozrieť výzvu", "View call")}
                  </SecondaryButton>
                </div>
              ) : (
                <p className="popover-muted">{t("Nemáš žiadne nové upozornenia.", "You have no new notifications.")}</p>
              )}
            </div>
          )}
          {popover === "profile" && (
            <div className="header-popover profile-popover" role="dialog" aria-label={t("Profil", "Profile")}>
              <div className="popover-head">
                <span className="profile-photo" style={photo ? undefined : { background: avatarColor }}>
                  {photo ? (
                    <CroppedPhoto src={photo} crop={crop} alt={t("Profilová fotka", "Profile photo")} />
                  ) : (
                    <span aria-hidden="true">{initial(userName)}</span>
                  )}
                </span>
                <span className="profile-name">
                  <strong>{userName}</strong>
                  <input
                    ref={photoInput}
                    className="sr-only"
                    type="file"
                    accept="image/*"
                    aria-label={t("Vybrať profilovú fotku", "Choose a profile photo")}
                    onChange={(e) => {
                      choosePhoto(e.target.files?.[0]);
                      e.target.value = "";
                    }}
                  />
                  <span className="photo-actions">
                    <TextButton onClick={() => photoInput.current?.click()}>
                      {photo ? t("Zmeniť fotku", "Change photo") : t("Pridať fotku", "Add photo")}
                    </TextButton>
                    {photo && (
                      <TextButton onClick={() => setEditingPhoto(true)}>{t("Upraviť výrez", "Adjust crop")}</TextButton>
                    )}
                    {photo && (
                      <TextButton
                        danger
                        onClick={() => {
                          URL.revokeObjectURL(photo);
                          setPhoto(null);
                          setCrop({ x: 50, y: 50, zoom: 1 });
                        }}
                      >
                        {t("Odstrániť", "Remove")}
                      </TextButton>
                    )}
                  </span>
                </span>
                <button
                  className="icon-button"
                  onClick={() => setPopover(null)}
                  aria-label={t("Zavrieť", "Close")}
                >
                  <Icon name="close" size={18} />
                </button>
              </div>
              {editingPhoto && (pendingPhoto ?? photo) && (
                <PhotoEditor
                  src={(pendingPhoto ?? photo)!}
                  initial={pendingPhoto ? { x: 50, y: 50, zoom: 1 } : crop}
                  onSave={(c) => {
                    if (pendingPhoto) {
                      if (photo) URL.revokeObjectURL(photo);
                      setPhoto(pendingPhoto);
                      setPendingPhoto(null);
                    }
                    setCrop(c);
                    setEditingPhoto(false);
                  }}
                  onCancel={() => {
                    if (pendingPhoto) URL.revokeObjectURL(pendingPhoto);
                    setPendingPhoto(null);
                    setEditingPhoto(false);
                  }}
                />
              )}
              {editingEmail ? (
                <div className="email-editor">
                  <List strong inset>
                    <ListInput
                      label="E-mail"
                      type="email"
                      value={draftEmail}
                      onChange={(event) => setDraftEmail(event.target.value)}
                    />
                  </List>
                  {/* Rovnaké tlačidlá ako v oknách (Zrušiť vľavo, Uložiť vpravo), cez celú šírku. */}
                  <div className="modal-actions email-actions">
                    <SecondaryButton
                      onClick={() => {
                        setDraftEmail(email);
                        setEditingEmail(false);
                      }}
                    >
                      {t("Zrušiť", "Cancel")}
                    </SecondaryButton>
                    <PrimaryButton
                      disabled={!/^\S+@\S+\.\S+$/.test(draftEmail)}
                      onClick={() => {
                        setEmail(draftEmail.trim());
                        setEditingEmail(false);
                      }}
                    >
                      {t("Uložiť", "Save")}
                    </PrimaryButton>
                  </div>
                </div>
              ) : (
                <button
                  className="profile-email"
                  onClick={() => {
                    setDraftEmail(email);
                    setEditingEmail(true);
                  }}
                >
                  <span>{email}</span>
                  <Icon name="edit" size={17} />
                </button>
              )}
              <span className="profile-study">{t("FEI – Informatika, 3. ročník Bc.", "FEI – Computer Science, Bachelor’s, year 3")}</span>
              <List strong inset className="profile-menu">
                <ButtonListItem
                  title={t("Moja prihláška", "My application")}
                  onClick={() => {
                    setPopover(null);
                    navigate(applicationPath);
                  }}
                />
                <ButtonListItem
                  title={t("Odhlásiť sa", "Sign out")}
                  chevron={false}
                  onClick={() => {
                    state.setLoggedIn(false);
                    setPopover(null);
                    navigate("/");
                  }}
                />
              </List>
            </div>
          )}
        </div>
      </header>
      {state.newCall && (
        <div className="notification-strip">
          <span>
            <Icon name="bell" size={18} /> {t("Nová výzva na študijný pobyt je otvorená.", "A new study stay call is open.")}
          </span>
          <button onClick={() => navigate("/vyzvy")}>{t("Pozrieť výzvu", "View call")}</button>
          <button
            className="strip-close"
            onClick={() => state.setNewCall(false)}
            aria-label={t("Skryť upozornenie", "Hide notification")}
          >
            <Icon name="close" size={17} />
          </button>
        </div>
      )}
      <main id="obsah" tabIndex={-1}>
        <Outlet />
      </main>
      <TestPanel />
      {/* Päta: vľavo erb a názov, v strede odkazy (len funkčné), vpravo kontakt. */}
      <footer className="site-footer">
        <div className="site-footer-inner">
          <div className="footer-brand">
            {/* Ako ikona je len vlajka EÚ z loga Erasmus+ (text „Erasmus+“ je hneď vedľa). */}
            <img className="footer-flag" src="/eu-flag.png" alt="" />
            <span>
              <b>Erasmus+ TUKE</b>
              <small>{t("Fakulta elektrotechniky a informatiky", "Faculty of Electrical Engineering and Informatics")}</small>
            </span>
          </div>
          <nav className="footer-links" aria-label={t("Odkazy v päte", "Footer links")}>
            {/* Hlavička je prilepená hore, preto sa tu hlavné menu neopakuje. Tieto stránky ešte pribudnú. */}
            <NavLink to="/faq">FAQ</NavLink>
            <a href="/vzory/kriteria_vyberu_studium.pdf" target="_blank" rel="noopener noreferrer">
              {t("Kritériá výberu", "Selection criteria")}
            </a>
            <NavLink to="/postup">{t("Postup krok za krokom", "Step-by-step guide")}</NavLink>
          </nav>
          <div className="footer-contact">
            <small>{t("Koordinátor Erasmus+ na FEI", "Erasmus+ coordinator at FEI")}</small>
            <a href="mailto:erasmus.fei@tuke.sk">erasmus.fei@tuke.sk</a>
          </div>
        </div>
      </footer>
      {/* Spodná lišta na mobile – aj bez prihlásenia (vtedy len Výzvy a Destinácie, ako v hlavičke). */}
      {(
        <nav className="mobile-tabs" aria-label={t("Hlavná navigácia", "Main navigation")}>
          <Tabbar labels icons className={nav.length > 4 && !anonymous ? "tabs-many" : ""}>
            {(anonymous ? nav.slice(1, 3) : nav).map((item) => {
              const active = location.pathname.startsWith(item.to.split("/").slice(0, 2).join("/"));
              return (
                <TabbarLink
                  key={item.label}
                  active={active}
                  linkProps={{ href: item.to }}
                  aria-current={active ? "page" : undefined}
                  aria-label={"full" in item ? item.full : undefined}
                  onClick={(e: React.MouseEvent) => {
                    e.preventDefault();
                    navigate(item.to);
                  }}
                  icon={<Icon name={item.icon} />}
                  label={"short" in item ? item.short : item.label}
                />
              );
            })}
          </Tabbar>
        </nav>
      )}
    </div>
  );
}
