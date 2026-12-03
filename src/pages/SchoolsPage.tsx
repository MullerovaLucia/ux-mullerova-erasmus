import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppState } from "../state/AppState";
import { countryEn, partnerSchools } from "../data/mockData";

// Ema študuje Bc., preto ponúkame len školy, ktoré majú zmluvu pre bakalársky stupeň.
const bcSchools = partnerSchools.filter((x) => x.levels.includes("Bc."));
import { Block, Button, Card, List, ListInput, ListItem } from "konsta/react";
import { PrimaryButton } from "../components/PrimaryButton";
import { InfoTip } from "../components/InfoTip";
import { PageHero } from "../components/PageHero";
import { Icon } from "../components/Icon";
import { useLang } from "../state/Language";

export function SchoolsPage() {
  const nav = useNavigate();
  const { t } = useLang();
  const s = useAppState();
  const [country, setCountry] = useState("Všetky krajiny");
  const list = bcSchools.filter(
    (school) => country === "Všetky krajiny" || school.country === country,
  );
  const move = (from: number, to: number) =>
    s.setSchools((old) => {
      const copy = [...old];
      const [x] = copy.splice(from, 1);
      copy.splice(to, 0, x);
      return copy;
    });
  return (
    <>
      <PageHero
        back={{ to: "/prihlaska", label: t("Späť na prihlášku", "Back to application") }}
        eyebrow={t("Časť 1 z 3", "Part 1 of 3")}
        title={t("Výber škôl", "Choosing schools")}
        subtitle={
          <span>
            {t("Vyber 3 partnerské školy.", "Choose 3 partner schools.")}{" "}
            <InfoTip>
              {t(
                "Tri školy zvyšujú šancu na pridelenie miesta. Poradie vyjadruje tvoju prioritu.",
                "Three schools increase your chance of getting a place. The order shows your priority.",
              )}
            </InfoTip>
          </span>
        }
      />
      <div className="page content two-column">
        <Card className="school-browser" contentWrap={false}>
          <div className="section-head">
            <h2>{t("Partnerské školy FEI", "FEI partner schools")}</h2>
          </div>
          <p className="schools-note">
            {t(
              `Zobrazené sú školy pre bakalárske štúdium (${bcSchools.length}).`,
              `Showing schools for Bachelor’s studies (${bcSchools.length}).`,
            )}
          </p>
          <List strong inset>
            <ListInput
              label={t("Krajina", "Country")}
              type="select"
              dropdown
              value={country}
              onChange={(e) => setCountry(e.target.value)}
            >
              <option value="Všetky krajiny">{t("Všetky krajiny", "All countries")}</option>
              {[...new Set(bcSchools.map((x) => x.country))]
                .sort((a, b) => a.localeCompare(b, "sk"))
                .map((x) => (
                <option key={x} value={x}>
                  {t(x, countryEn[x] ?? x)}
                </option>
              ))}
            </ListInput>
          </List>
          {s.schools.length === 3 && (
            <Block strong inset className="inline-warning">
              <Icon name="info" size={17} />{" "}
              {t(
                "Máš vybrané 3 školy. Ak chceš inú, najprv nejakú odstráň.",
                "You have chosen 3 schools. To pick another one, remove one first.",
              )}
            </Block>
          )}
          <List strong inset dividers>
            {list.map((school) => {
              const chosen = s.schools.some((x) => x.id === school.id);
              return (
                <ListItem
                  key={school.id}
                  title={school.name}
                  subtitle={`${t(school.country, countryEn[school.country])} · ${school.code}`}
                  after={
                    <Button
                      small
                      rounded
                      tonal
                      inline
                      disabled={chosen || s.schools.length === 3}
                      onClick={() => s.setSchools([...s.schools, school])}
                    >
                      {chosen ? t("Pridaná", "Added") : t("+ Pridať", "+ Add")}
                    </Button>
                  }
                />
              );
            })}
          </List>
        </Card>
        <Card className="selection" contentWrap={false}>
          <h2>{t("Tvoj výber", "Your choice")}</h2>
          <p>
            {t(
              "1. = najväčšia priorita. Poradie zmeníš šípkami.",
              "1 = highest priority. Change the order with the arrows.",
            )}
          </p>
          <List strong inset dividers>
            {s.schools.map((school, i) => (
              <ListItem
                key={school.id}
                className="selected-school"
                media={<span className="step-number">{i + 1}</span>}
                title={school.name}
                subtitle={t(school.country, countryEn[school.country])}
                after={
                  <span className="reorder">
                    <Button
                      clear
                      small
                      inline
                      disabled={i === 0}
                      onClick={() => move(i, i - 1)}
                      aria-label={t("Posunúť vyššie", "Move up")}
                    >
                      ↑
                    </Button>
                    <Button
                      clear
                      small
                      inline
                      disabled={i === s.schools.length - 1}
                      onClick={() => move(i, i + 1)}
                      aria-label={t("Posunúť nižšie", "Move down")}
                    >
                      ↓
                    </Button>
                    <Button
                      clear
                      small
                      inline
                      onClick={() => s.setSchools(s.schools.filter((x) => x.id !== school.id))}
                      aria-label={t("Odstrániť", "Remove")}
                    >
                      <Icon name="close" size={17} />
                    </Button>
                  </span>
                }
              />
            ))}
            {Array.from({ length: 3 - s.schools.length }).map((_, i) => (
              <ListItem
                key={`empty-${i}`}
                className="selection-placeholder"
                title={`${s.schools.length + i + 1} · ${t("Pridaj školu", "Add a school")}`}
              />
            ))}
          </List>
          <PrimaryButton disabled={s.schools.length !== 3} onClick={() => nav("/prihlaska")}>
            {t("Hotovo", "Done")}
          </PrimaryButton>
        </Card>
      </div>
    </>
  );
}
