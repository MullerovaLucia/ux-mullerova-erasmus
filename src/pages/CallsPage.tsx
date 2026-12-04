import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppState } from "../state/AppState";
import { calls, dateEn, filterLabels } from "../data/mockData";
import { Badge, Button, Card, Checkbox, List, ListItem } from "konsta/react";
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
  // Escape zatvorí výber filtra a fokus sa vráti na tlačidlo filtra.
  useEffect(() => {
    if (!activeFilter) return;
    const id = activeFilter === "type" ? "filter-type" : "filter-status";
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
            : t("Nájdi si študijný pobyt alebo krátkodobý BIP.", "Find a study stay or a short-term BIP.")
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
                id="filter-type"
                aria-haspopup="true"
                aria-expanded={activeFilter === "type"}
                onClick={() => setActiveFilter(activeFilter === "type" ? null : "type")}
              >
                <span className="filter-pill-label">{t("Typ", "Type")}:</span> {label(type)}
                <span aria-hidden="true" className="filter-pill-chev">
                  <Icon name="chevron" size={14} />
                </span>
              </Button>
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
                        (document.getElementById(activeFilter === "type" ? "filter-type" : "filter-status")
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
                      {(activeFilter === "type"
                        ? ["Všetky", "Študijný pobyt", "BIP"]
                        : ["Všetky", "Otvorené", "Zatvorené"]
                      ).map((value) => {
                        const selected = activeFilter === "type" ? type === value : status === value;
                        return (
                          <ButtonListItem
                            key={value}
                            title={label(value)}
                            chevron={false}
                            pressed={selected}
                            after={selected ? <Icon name="check" size={20} /> : undefined}
                            onClick={() => {
                              if (activeFilter === "type") setType(value);
                              else setStatus(value);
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
                  // Ikona podľa typu výzvy (stav už ukazuje štítok vpravo):
                  // študijný pobyt = čiapka, BIP = lietadlo. Zatvorené výzvy sú sivé.
                  <span className={`icon-tile ${open ? "soft" : "gray"}`} aria-hidden="true">
                    <Icon name={call.type === "BIP" ? "plane" : "cap"} />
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
            <CityIllustration small />
            <h2>{t("Výzva na študijný pobyt zatiaľ nie je vyhlásená", "No study stay call has been announced yet")}</h2>
            <p>
              {t(
                "Minulý rok bola vyhlásená 25. 2. Upozorníme ťa, keď bude nová.",
                "Last year it was announced on 25 February. We will let you know when a new one is out.",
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
          <div className="modal-icon">
            <Icon name="bell" size={30} />
          </div>
          <p>
            {t(
              "Upozorníme ťa, keď bude vyhlásená nová výzva na študijný pobyt.",
              "We will let you know when a new study stay call is announced.",
            )}
          </p>
          <List strong inset>
            <ListItem groupTitle title={t("Ako", "How")} />
            <ListItem
              label
              title={t("Zvonček v portáli", "Bell in the portal")}
              media={<Checkbox defaultChecked />}
            />
            <ListItem label title="E-mail" media={<Checkbox defaultChecked />} />
            <ListItem label title="SMS" media={<Checkbox />} />
          </List>
          <PrimaryButton
            onClick={() => {
              setSavedAlert(true);
              setNotify(false);
            }}
          >
            {t("Zapnúť", "Turn on")}
          </PrimaryButton>
        </Modal>
      )}
    </>
  );
}
