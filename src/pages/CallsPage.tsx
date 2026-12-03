import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppState } from "../state/AppState";
import { calls, dateEn, filterLabels } from "../data/mockData";
import { Badge, Card, Checkbox, List, ListItem, Segmented, SegmentedButton } from "konsta/react";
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
      <div className="page content enter">
        <Card className="scenario-switch" contentWrap={false} aria-label={t("Testovací scenár", "Test scenario")}>
          <span>
            <b>{t("Vyskúšať scenár", "Try a scenario")}</b>
            <small>{t("Prepni dostupnosť študijného pobytu.", "Switch whether a study stay is available.")}</small>
          </span>
          <Segmented strong rounded>
            <SegmentedButton
              active={!emptyScenario}
              onClick={() => nav("/vyzvy")}
              aria-pressed={!emptyScenario}
            >
              {t("Otvorená výzva", "Open call")}
            </SegmentedButton>
            <SegmentedButton
              active={emptyScenario}
              onClick={() => nav("/vyzvy/bez-otvorenej")}
              aria-pressed={emptyScenario}
            >
              {t("Žiadna otvorená výzva", "No open call")}
            </SegmentedButton>
          </Segmented>
        </Card>
        {!anonymous && (
          <div className="filter-summary">
            <List strong inset className="filter-buttons" aria-label={t("Filtre výziev", "Call filters")}>
              <ButtonListItem
                title={t("Typ", "Type")}
                after={label(type)}
                onClick={() => setActiveFilter("type")}
              />
              <ButtonListItem
                title={t("Stav", "Status")}
                after={label(status)}
                onClick={() => setActiveFilter("status")}
              />
            </List>
            <strong>
              {t("Zobrazené", "Showing")}: {filtered.length} {t("výziev", "calls")}
            </strong>
          </div>
        )}
        {filtered.length ? (
          <List strong inset className="call-list">
            {filtered.map((call) => {
              const open = call.status === "Otvorené";
              const item = {
                title: t(call.title, call.en.title),
                subtitle: (
                  <span className="call-meta">
                    <Badge colors={{ bg: open ? "bg-green-600" : "bg-gray-400" }}>
                      {label(call.status).toLowerCase()}
                    </Badge>
                    <b>
                      {t("do", "by")} {t(call.deadline, dateEn(call.deadline))}
                    </b>
                    {"days" in call && (
                      <em>{t(`zostáva ${call.days} dní`, `${call.days} days left`)}</em>
                    )}
                  </span>
                ),
                text: t(call.description, call.en.description),
                media: (
                  <span className={`icon-tile ${open ? "green" : "gray"}`} aria-hidden="true">
                    <Icon name="calendar" />
                  </span>
                ),
              };
              // Detail má zatiaľ len výzva 1, ostatné sa nedajú otvoriť.
              return call.id === 1 ? (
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
      {activeFilter && (
        <Modal
          title={
            activeFilter === "type"
              ? t("Vybrať typ výzvy", "Choose call type")
              : t("Vybrať stav výzvy", "Choose call status")
          }
          onClose={() => setActiveFilter(null)}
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
        </Modal>
      )}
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
