import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppState } from "../state/AppState";
import { Block, Button, Card, Checkbox, List, ListItem } from "konsta/react";
import { PrimaryButton } from "../components/PrimaryButton";
import { PageHero } from "../components/PageHero";
import { Icon } from "../components/Icon";
import { useLang } from "../state/Language";
import { countryEn } from "../data/mockData";

export function SummaryPage() {
  const nav = useNavigate();
  const { t } = useLang();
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
        back={{ to: "/prihlaska", label: t("Späť na prihlášku", "Back to application") }}
        title={t("Skontroluj prihlášku pred odoslaním", "Review your application before submitting")}
        subtitle={
          <>
            <span>{t("Erasmus+ študijný pobyt 2027/28", "Erasmus+ study stay 2027/28")}</span>
            <span className="progress-label">{t("Hotové: 3 z 3 častí", "Done: 3 of 3 parts")}</span>
          </>
        }
      />
      <div className="page content summary-layout">
        {error && (
          <Block strong inset className="form-error summary-error" role="alert">
            <Icon name="info" />{" "}
            {t(
              "Pred odoslaním musíš potvrdiť pravdivosť údajov.",
              "Before submitting, you must confirm that your details are true.",
            )}
          </Block>
        )}
        <div className="summary-main">
          <List strong inset dividers className="summary-list">
            {[
              [
                t("Výber škôl", "Choosing schools"),
                s.schools.length
                  ? s.schools
                      .map((x, i) => `${i + 1}. ${x.name}, ${t(x.country, countryEn[x.country])}`)
                      .join(" · ")
                  : "1. Technical University of Valencia (Universitat Politècnica de València) · 2. University of Málaga (Universidad de Malaga) · 3. Universidade do Minho",
                "/prihlaska/skoly",
              ],
              [
                t("Osobné údaje", "Personal details"),
                t(
                  `${s.userName}, FEI, Informatika 3. ročník Bc. · +421 912 345 678 · Angličtina B2`,
                  `${s.userName}, FEI, Computer Science, Bachelor’s year 3 · +421 912 345 678 · English B2`,
                ),
                "/prihlaska/udaje",
              ],
              [
                t("Prílohy", "Attachments"),
                t(
                  "5 z 5 nahraté: životopis, motivačný list, výpis známok, študijný plán, jazykový certifikát",
                  "5 of 5 uploaded: CV, motivation letter, transcript, study plan, language certificate",
                ),
                "/prihlaska/prilohy",
              ],
            ].map((row) => (
              <ListItem
                key={row[0]}
                className="summary-row"
                media={
                  <span className="icon-tile green" aria-hidden="true">
                    <Icon name="check" />
                  </span>
                }
                title={<h2>{row[0]}</h2>}
                text={row[1]}
                after={
                  <Button clear small inline onClick={() => nav(row[2])} aria-label={`${t("Upraviť", "Edit")}: ${row[0]}`}>
                    {t("Upraviť", "Edit")}
                  </Button>
                }
              />
            ))}
          </List>
          <Block strong inset className="info-card">
            <Icon name="info" />
            <p>
              {t(
                "Zelené cestovanie a špeciálne potreby riešiš neskôr, v časti",
                "Green travel and special needs are handled later, in the",
              )}{" "}
              <b>{t("Pred mobilitou", "Before mobility")}</b>
              {t(".", " part.")}
            </p>
          </Block>
        </div>
        <aside className="summary-side">
          <Card className="grant-card" contentWrap={false}>
            <h2>{t("Odhad grantu", "Grant estimate")}</h2>
            <b>{t("Španielsko (UPV Valencia) – 606 € mesačne", "Spain (UPV Valencia) – €606 per month")}</b>
            <p>{t("Napríklad 5 mesiacov = 3 030 €", "For example, 5 months = €3,030")}</p>
            <p>
              {t(
                "Podľa sadzieb TUKE na rok 2026/27. Konečná suma závisí od dĺžky pobytu.",
                "Based on TUKE rates for 2026/27. The final amount depends on the length of the stay.",
              )}
            </p>
            <a href="#granty">{t("Granty pre študentov", "Grants for students")}</a>
          </Card>
          <Card className="submit-card" contentWrap={false}>
            <p>{t("Prihlášku dostane fakultný koordinátor FEI.", "Your application goes to the FEI faculty coordinator.")}</p>
            <List strong inset className={error ? "invalid-check" : ""}>
              <ListItem
                label
                title={<b>{t("Potvrdzujem, že údaje sú pravdivé.", "I confirm that my details are true.")}</b>}
                media={
                  <Checkbox
                    checked={truth}
                    onChange={(e) => {
                      setTruth(e.target.checked);
                      setError(false);
                    }}
                  />
                }
              />
            </List>
            <PrimaryButton onClick={submit}>{t("Odoslať prihlášku", "Submit application")}</PrimaryButton>
          </Card>
        </aside>
      </div>
    </>
  );
}
