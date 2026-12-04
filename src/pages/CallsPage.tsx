import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppState } from "../state/AppState";
import { calls, dateEn, filterLabels } from "../data/mockData";
import { Badge, Button, Card, List, ListItem } from "konsta/react";
import { PrimaryButton } from "../components/PrimaryButton";
import { SecondaryButton, TextButton } from "../components/SecondaryButton";
import { ButtonListItem } from "../components/ButtonListItem";
import { PageHero } from "../components/PageHero";
import { Icon } from "../components/Icon";
import { Modal } from "../components/Modal";
import { CityIllustration } from "../components/CityIllustration";
import { useLang } from "../state/Language";

export function CallsPage({ emptyScenario = false }: { emptyScenario?: boolean }) {
  const nav = useNavigate();
  const state = useAppState();
  const { t } = useLang();
  // Hodnoty filtrov sú uložené po slovensky, zobrazujú sa v aktuálnom jazyku.
  const label = (value: string) => t(value, filterLabels[value] ?? value);
  const [status, setStatus] = useState(emptyScenario ? "Otvorené" : "Všetky");
  const [activeFilter, setActiveFilter] = useState<"status" | null>(null);
  const [notify, setNotify] = useState(false);
  // Kanály upozornenia na novú výzvu (dá sa vybrať viac).
  const [channels, setChannels] = useState<string[]>(["bell", "mail"]);
  const [savedAlert, setSavedAlert] = useState(false);
  const anonymous = !state.loggedIn;
  const filtered = emptyScenario
    ? []
    : calls.filter(
        (c) =>
          status === "Všetky" || c.status === status,
      );
  // Escape zatvorí výber filtra a fokus sa vráti na tlačidlo filtra.
  useEffect(() => {
    if (!activeFilter) return;
    const id = "filter-status";
    const first = setTimeout(
      () => (document.querySelector(".filter-popover button") as HTMLElement | null)?.focus(),
      50,
    );
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveFilter(null);
        document.getElementById(id)?.focus();
      }
    };
    window.addEventListener("keydown", key);
    return () => {
      clearTimeout(first);
      window.removeEventListener("keydown", key);
    };
  }, [activeFilter]);
  const announce = () => {
    state.setNotifications(1);
    state.setNewCall(true);
    setNotify(false);
    nav("/prehlad");
  };
  return (
    <>
      <PageHero
        title={
          anonymous || emptyScenario
            ? t("Výzvy na študijný pobyt", "Study stay calls")
            : t("Výzvy", "Calls")
        }
        subtitle={
          anonymous || emptyScenario
            ? undefined
            : t("Semestrálny alebo ročný pobyt na partnerskej univerzite.", "A semester or year-long stay at a partner university.")
        }
      />
      <div className="page content enter calls-page">
        {!anonymous && (
          <div className="filter-summary">
            {/* Filtre ako dve „pilulky“ vedľa seba (iOS štýl), počet výziev vpravo. */}
            <div className="filter-pills" role="group" aria-label={t("Filtre výziev", "Call filters")}>
              <Button
                tonal
                rounded
                inline
                className="filter-pill"
                id="filter-status"
                aria-haspopup="true"
                aria-expanded={activeFilter === "status"}
                onClick={() => setActiveFilter(activeFilter === "status" ? null : "status")}
              >
                <span className="filter-pill-label">{t("Stav", "Status")}:</span> {label(status)}
                <span aria-hidden="true" className="filter-pill-chev">
                  <Icon name="chevron" size={14} />
                </span>
              </Button>
              {/* Výber filtra sa otvorí priamo pod tlačidlom (rozbaľovacia ponuka). */}
              {activeFilter && (
                <>
                  <div className="filter-backdrop" onClick={() => setActiveFilter(null)} />
                  <div
                    className="filter-popover"
                    // Ponuka začína presne pod tlačidlom, ktoré ju otvorilo.
                    style={{
                      left:
                        (document.getElementById("filter-status")
                          ?.offsetLeft ?? 0) + "px",
                    }}
                    role="dialog"
                    aria-label={
                      activeFilter === "status"
                        ? t("Vybrať stav výzvy", "Choose call status")
                        : t("Vybrať typ výzvy", "Choose call type")
                    }
                  >
                    <List strong inset className="filter-options">
                      {["Všetky", "Otvorené", "Zatvorené"].map((value) => {
                        const selected = status === value;
                        return (
                          <ButtonListItem
                            key={value}
                            title={label(value)}
                            chevron={false}
                            pressed={selected}
                            after={selected ? <Icon name="check" size={20} /> : undefined}
                            onClick={() => {
                              setStatus(value);
                              setActiveFilter(null);
                            }}
                          />
                        );
                      })}
                    </List>
                  </div>
                </>
              )}
            </div>
            <strong className="filter-count" aria-live="polite">
              {t("Zobrazené", "Showing")}: {filtered.length}{" "}
              {t(
                filtered.length === 1 ? "výzva" : filtered.length > 1 && filtered.length < 5 ? "výzvy" : "výziev",
                filtered.length === 1 ? "call" : "calls",
              )}
            </strong>
          </div>
        )}
        {filtered.length ? (
          <List strong inset className="call-list">
            {filtered.map((call) => {
              const open = call.status === "Otvorené";
              const clickable = call.id === 1; // detail má zatiaľ len výzva 1
              // Celý obsah riadku ako mriežka: vľavo názov, typ a popis; vpravo stav, termín, zostávajúce dni.
              const row = (
                <span className="call-row">
                  <span className="call-main">
                    <b className="call-title">{t(call.title, call.en.title)}</b>
                    <span className="call-type">{label(call.type)}</span>
                    <span className="call-desc">{t(call.description, call.en.description)}</span>
                  </span>
                  <span className="call-side">
                    <Badge colors={{ bg: open ? "bg-[#5b7a3a]" : "bg-gray-500" }}>
                      {label(call.status).toLowerCase()}
                    </Badge>
                    <b>
                      {t("do", "by")} {t(call.deadline, dateEn(call.deadline))}
                    </b>
                    {"days" in call && (
                      // Menej ako 30 dní = blíži sa termín → oranžová (naliehavejšie ako žltá).
                      <em className={call.days <= 30 ? "soon" : ""}>
                        {t(`zostáva ${call.days} dní`, `${call.days} days left`)}
                      </em>
                    )}
                  </span>
                  <span className="call-chev" aria-hidden="true">
                    {clickable && <Icon name="chevron" size={18} />}
                  </span>
                </span>
              );
              const item = {
                title: row,
                titleWrapClassName: "call-title-wrap",
                chevron: false,
                media: (
                  // Ikona študijného pobytu (čiapka); zatvorené výzvy sú sivé.
                  <span className={`icon-tile ${open ? "soft" : "gray"}`} aria-hidden="true">
                    <Icon name="cap" />
                  </span>
                ),
              };
              return clickable ? (
                <ButtonListItem key={call.id} {...item} onClick={() => nav("/vyzvy/erasmus-2027")} />
              ) : (
                <ListItem key={call.id} {...item} />
              );
            })}
          </List>
        ) : (
          <Card className="empty-state" contentWrap={false}>
            {/* Obrázok vľavo, text a tlačidlá vpravo – celé je viditeľné naraz bez posúvania. */}
            <CityIllustration small />
            <div className="empty-body">
            <h2>{t("Výzva na študijný pobyt zatiaľ nie je vyhlásená", "No study stay call has been announced yet")}</h2>
            <p>
              {t(
                "Minulý rok bola vyhlásená 25. 2.",
                "Last year it was announced on 25 February.",
              )}
            </p>
            <div>
              <PrimaryButton
                onClick={() => (anonymous ? nav("/login?next=empty") : setNotify(true))}
              >
                {t("Upozorniť ma na novú výzvu", "Notify me about a new call")}
              </PrimaryButton>
              <SecondaryButton
                onClick={() => {
                  setStatus("Zatvorené");
                  nav("/vyzvy");
                }}
              >
                {t("Zobraziť zatvorené", "Show closed")}
              </SecondaryButton>
            </div>
            </div>
            {savedAlert && (
              <TextButton onClick={announce}>
                {t("Simulovať vyhlásenie novej výzvy", "Simulate a new call announcement")}
              </TextButton>
            )}
          </Card>
        )}
      </div>
      {notify && (
        <Modal
          title={t("Upozorniť ma na novú výzvu", "Notify me about a new call")}
          onClose={() => setNotify(false)}
        >
          {/* Rovnaký štýl ako pripomienka termínu: kanály ako pilulky, dá sa vybrať aj viac naraz. */}
          <div className="reminder-group" role="group" aria-labelledby="notify-how">
            <span className="reminder-label" id="notify-how">
              {t("Ako ťa máme upozorniť", "How should we notify you")}
            </span>
            <div className="reminder-options">
              {[
                ["bell", t("Zvonček v portáli", "Bell in the portal")],
                ["mail", "E-mail"],
                ["sms", "SMS"],
              ].map(([value, text]) => (
                <button
                  type="button"
                  key={value}
                  className="country-chip"
                  aria-pressed={channels.includes(value)}
                  onClick={() =>
                    setChannels((old) => (old.includes(value) ? old.filter((x) => x !== value) : [...old, value]))
                  }
                >
                  {text}
                </button>
              ))}
            </div>
          </div>
          <div className="modal-actions">
          <PrimaryButton
            disabled={channels.length === 0}
            onClick={() => {
              setSavedAlert(true);
              setNotify(false);
            }}
          >
            {t("Zapnúť upozornenie", "Turn on notification")}
          </PrimaryButton>
          </div>
        </Modal>
      )}
    </>
  );
}
