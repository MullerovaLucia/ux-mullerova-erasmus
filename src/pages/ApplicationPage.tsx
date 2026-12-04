import { useNavigate } from "react-router-dom";
import { useAppState } from "../state/AppState";
import { Card } from "konsta/react";
import { PrimaryButton } from "../components/PrimaryButton";
import { SecondaryButton } from "../components/SecondaryButton";
import { PageHero } from "../components/PageHero";
import { Icon } from "../components/Icon";
import { useLang } from "../state/Language";

export function ApplicationPage() {
  const nav = useNavigate();
  const { t } = useLang();
  const s = useAppState();
  const complete = [s.schools.length === 3, s.dataComplete, Object.keys(s.documents).length === 5];
  const done = complete.filter(Boolean).length;
  const routes = ["/prihlaska/skoly", "/prihlaska/udaje", "/prihlaska/prilohy"];
  // Časti sa dajú vyplniť v ľubovoľnom poradí. Výrazné tlačidlo má len prvá nehotová časť
  // (odporúčaný ďalší krok), ostatné nehotové majú jemnejšie tlačidlo.
  const next = complete.findIndex((c) => !c);
  return (
    <>
      <PageHero
        back={{ to: "/vyzvy/erasmus-2027", label: t("Späť na výzvu", "Back to call") }}
        title={t("Prihláška", "Application")}
        subtitle={
          <>
            <span>{t("Erasmus+ študijný pobyt 2027/28", "Erasmus+ study stay 2027/28")}</span>
            <span className="progress-label">
              {done} {t("z 3 hotové", "of 3 done")}
            </span>
          </>
        }
      />
      <div className="page content application-sections">
        {[
          [
            t("Výber škôl", "Choosing schools"),
            t("Vyber 3 partnerské školy a zoraď ich podľa priority.", "Choose 3 partner schools and order them by priority."),
          ],
          [
            t("Údaje", "Details"),
            t("Skontroluj údaje z TUKE a doplň, čo chýba.", "Check your details from TUKE and fill in what is missing."),
          ],
          [t("Prílohy", "Attachments"), t("Nahraj 5 povinných dokumentov.", "Upload 5 required documents.")],
        ].map((item, i) => (
          <Card
            className="application-card"
            contentWrap={false}
            key={i}
          >
            <span className={`icon-tile ${complete[i] ? "green" : "primary"}`} aria-hidden="true">
              {complete[i] ? <Icon name="check" /> : <b>{i + 1}</b>}
            </span>
            {/* „Hotové“ sa nepíše (vidno to podľa zelenej fajky); čítačke to povieme skrytým textom. */}
            {complete[i] && <span className="sr-only">{t("Hotové", "Done")}</span>}
            <div>
              <h2>{item[0]}</h2>
              <p>{item[1]}</p>
            </div>
            {/* Hotová časť: „Upraviť“. Odporúčaný ďalší krok: výrazné „Začať“. Ostatné: jemné „Začať“. */}
            {complete[i] ? (
              <SecondaryButton className="application-edit" onClick={() => nav(routes[i])}>
                {t("Upraviť", "Edit")}
              </SecondaryButton>
            ) : i === next ? (
              <PrimaryButton onClick={() => nav(routes[i])}>{t("Začať", "Start")}</PrimaryButton>
            ) : (
              <SecondaryButton className="application-edit" onClick={() => nav(routes[i])}>
                {t("Začať", "Start")}
              </SecondaryButton>
            )}
          </Card>
        ))}
        <div className="application-submit">
          <span>
            {done < 3
              ? t("Najprv dokonči všetky 3 časti.", "Finish all 3 parts first.")
              : t("Všetky časti sú hotové.", "All parts are done.")}
          </span>
          <PrimaryButton disabled={done < 3} onClick={() => nav("/prihlaska/zhrnutie")}>
            {t("Skontrolovať a odoslať", "Review and submit")}
          </PrimaryButton>
        </div>
      </div>
    </>
  );
}
