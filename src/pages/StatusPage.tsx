import { useNavigate } from "react-router-dom";
import { Card, List, ListItem } from "konsta/react";
import { SecondaryButton, TextButton } from "../components/SecondaryButton";
import { PageHero } from "../components/PageHero";
import { Icon } from "../components/Icon";
import { useLang } from "../state/Language";
import { useAppState } from "../state/AppState";

export function StatusPage() {
  const nav = useNavigate();
  const { email } = useAppState();
  const { t } = useLang();
  const date = new Intl.DateTimeFormat(t("sk-SK", "en-GB"), {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
  return (
    <>
      <PageHero
        back={{ to: "/prehlad", label: t("Prehľad", "Overview") }}
        title={t("Prihláška odoslaná", "Application submitted")}
        subtitle={
          <>
            <span>{t("Erasmus+ študijný pobyt 2027/28", "Erasmus+ study stay 2027/28")}</span>
            <span className="application-number">
              {t("Číslo prihlášky", "Application number")}: ER-2027-0458
            </span>
            <span className="email-pill">
              <Icon name="info" size={17} />{" "}
              {t("Potvrdenie prišlo na", "A confirmation was sent to")} {email}
            </span>
          </>
        }
      />
      <div className="page content status-layout enter">
        <Card className="status-main" contentWrap={false}>
          <h2>{t("Stav prihlášky a čo bude ďalej", "Application status and what’s next")}</h2>
          <List strong inset className="status-steps">
            <ListItem
              className="status-step done"
              media={
                <span className="step-dot" aria-hidden="true">
                  <Icon name="check" />
                </span>
              }
              title={t("Prihláška odoslaná", "Application submitted")}
              subtitle={date}
            />
            <ListItem
              className="status-step current"
              aria-current="step"
              media={<span className="step-dot" aria-hidden="true">2</span>}
              title={t("Výberové konanie", "Selection")}
              text={t(
                "Fakulta posúdi prihlášky. Výsledok dostaneš v systéme aj e-mailom.",
                "The faculty will assess applications. You will get the result in the system and by e-mail.",
              )}
            />
            <ListItem
              className="status-step"
              media={<span className="step-dot" aria-hidden="true">3</span>}
              title={t("Nominácia na univerzitu", "Nomination to the university")}
            />
          </List>
          <div className="status-actions">
            <TextButton>{t("Stiahnuť odoslanú prihlášku", "Download submitted application")}</TextButton>
            <SecondaryButton onClick={() => nav("/prehlad")}>
              {t("Späť na prehľad", "Back to overview")}
            </SecondaryButton>
          </div>
        </Card>
        <aside className="status-aside">
          <List strong inset>
            <ListItem groupTitle title={t("Tvoj koordinátor", "Your coordinator")} />
            <ListItem
              link
              href="mailto:erasmus.fei@tuke.sk"
              title={t("Fakultný koordinátor FEI", "FEI faculty coordinator")}
              subtitle="erasmus.fei@tuke.sk"
              text={t("Kancelária: Letná 9, Košice", "Office: Letná 9, Košice")}
            />
          </List>
          <List strong inset>
            <ListItem groupTitle title={t("Medzitým si pozri", "In the meantime, see")} />
            <ListItem link href="#pred-mobilitou" title={t("Čo ťa čaká pred mobilitou", "What awaits you before mobility")} />
            <ListItem link href="#ola" title={t("Ako funguje Online Learning Agreement", "How the Online Learning Agreement works")} />
          </List>
        </aside>
      </div>
    </>
  );
}
