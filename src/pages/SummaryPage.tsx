import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppState } from "../state/AppState";
import { Block, Button, Card, Checkbox, List, ListItem } from "konsta/react";
import { PrimaryButton } from "../components/PrimaryButton";
import { PageHero } from "../components/PageHero";
import { Icon } from "../components/Icon";
import { useLang } from "../state/Language";
import { countryEn } from "../data/mockData";
import { languageName } from "../data/languages";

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
    // Po odoslaní sa Prehľad posunie na ďalší krok (Výberové konanie), ak tam ešte nie je.
    s.setSimStage(Math.max(s.simStage, 1));
    nav("/prihlaska/stav");
  };
  return (
    <>
      <PageHero
        back={{ to: "/prihlaska", label: t("Späť na prihlášku", "Back to application") }}
        title={t("Skontroluj prihlášku pred odoslaním", "Review your application before submitting")}
        subtitle={t("Erasmus+ študijný pobyt 2027/28", "Erasmus+ study stay 2027/28")}
      />
      <div className="page content summary-layout">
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
                // Skutočne vyplnené údaje z časti Údaje (telefón, jazyk, úroveň).
                t(
                  `${s.userName}, FEI, Informatika 3. ročník Bc. · ${s.applicationData.phone || "+421 912 345 678"} · ${languageName(s.applicationData.language, "sk")} ${s.applicationData.level}`,
                  `${s.userName}, FEI, Computer Science, Bachelor’s year 3 · ${s.applicationData.phone || "+421 912 345 678"} · ${languageName(s.applicationData.language, "en")} ${s.applicationData.level}`,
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
        {/* Vpravo jedna karta na odoslanie (bez nadpisu): kam prihláška ide, grant, potvrdenie a tlačidlo. */}
        <aside className="summary-side">
          <Card className="submit-card" contentWrap={false}>
            <p>
              {t(
                "Prihlášku dostane fakultný koordinátor FEI. Výšku grantu uvidíš po pridelení miesta.",
                "Your application goes to the FEI faculty coordinator. You will see the grant amount once you get a place.",
              )}
            </p>
            <List strong inset className={error ? "invalid-check" : ""}>
              <ListItem
                label
                title={<b>{t("Potvrdzujem, že údaje sú pravdivé.", "I confirm that my details are true.")}</b>}
                media={
                  <Checkbox component="span"
                    checked={truth}
                    onChange={(e) => {
                      setTruth(e.target.checked);
                      setError(false);
                    }}
                  />
                }
              />
            </List>
            {/* Chyba sa ukáže priamo pri tlačidle, kde študent práve je. */}
            {error && (
              <p className="submit-error" role="alert">
                <Icon name="info" size={17} />
                {t("Najprv potvrď, že údaje sú pravdivé.", "First confirm that your details are true.")}
              </p>
            )}
            <PrimaryButton onClick={submit}>{t("Odoslať prihlášku", "Submit application")}</PrimaryButton>
          </Card>
        </aside>
      </div>
    </>
  );
}
