import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppState } from "../state/AppState";
import { countryEn, partnerSchools } from "../data/mockData";

// Ema študuje Bc., preto ponúkame len školy, ktoré majú zmluvu pre bakalársky stupeň.
const bcSchools = partnerSchools.filter((x) => x.levels.includes("Bc."));
// Krajiny, kde je aspoň jedna taká škola, s počtom škôl, podľa abecedy.
const bcCountries = [...new Set(bcSchools.map((x) => x.country))]
  .sort((a, b) => a.localeCompare(b, "sk"))
  .map((name) => ({ name, count: bcSchools.filter((x) => x.country === name).length }));
import { Button, Card, List, ListItem } from "konsta/react";
import { PrimaryButton } from "../components/PrimaryButton";
import { InfoTip } from "../components/InfoTip";
import { PageHero } from "../components/PageHero";
import { ApplicationSteps } from "../components/ApplicationSteps";
import { Icon } from "../components/Icon";
import { Flag } from "../components/Flag";
import { useLang } from "../state/Language";

export function SchoolsPage() {
  const nav = useNavigate();
  const { t } = useLang();
  const s = useAppState();
  // Vybrané krajiny (môže ich byť viac naraz). Prázdny zoznam = všetky krajiny.
  const [countries, setCountries] = useState<string[]>([]);
  const [countryOpen, setCountryOpen] = useState(false);
  // Id školy, pri ktorej sa má ukázať upozornenie „už máš 3 školy“.
  const [limitHit, setLimitHit] = useState<number | null>(null);
  const toggleCountry = (name: string) =>
    setCountries((old) => (old.includes(name) ? old.filter((x) => x !== name) : [...old, name]));
  const list = bcSchools.filter(
    (school) => countries.length === 0 || countries.includes(school.country),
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
        back={{ to: "/prihlaska", label: t("Prihláška", "Application") }}
        aside={<ApplicationSteps current={0} />}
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
            <h2>
              {t("Partnerské školy FEI", "FEI partner schools")}{" "}
              {/* Stupeň štúdia sa berie automaticky z údajov TUKE po prihlásení – študent ho nezadáva. */}
              <InfoTip>
                {t(
                  `Zobrazujú sa len školy so zmluvou pre bakalárske štúdium (${bcSchools.length}). Stupeň štúdia sa načíta automaticky z tvojich údajov v systéme TUKE.`,
                  `Only schools with an agreement for Bachelor’s studies are shown (${bcSchools.length}). Your level of study is loaded automatically from your TUKE records.`,
                )}
              </InfoTip>
            </h2>
          </div>
          {/* Filter krajín: tlačidlo rozbalí ponuku, v ktorej sa dá zaškrtnúť aj viac krajín naraz.
              Vybrané krajiny sú vedľa tlačidla ako štítky, krížikom sa dajú zrušiť. */}
          <div className="filter-pills country-filter-row">
            <Button
              tonal
              rounded
              inline
              className="filter-pill"
              aria-haspopup="true"
              aria-expanded={countryOpen}
              onClick={() => setCountryOpen(!countryOpen)}
            >
              <span className="filter-pill-label">{t("Krajina", "Country")}:</span>{" "}
              {countries.length === 0
                ? t("Všetky", "All")
                : countries.length === 1
                  ? t(countries[0], countryEn[countries[0]] ?? countries[0])
                  : t(`${countries.length} vybrané`, `${countries.length} selected`)}
              <span aria-hidden="true" className="filter-pill-chev">
                <Icon name="chevron" size={14} />
              </span>
            </Button>
            {countries.map((name) => (
              <button
                type="button"
                key={name}
                className="country-tag"
                onClick={() => toggleCountry(name)}
                aria-label={t(`Zrušiť filter: ${name}`, `Remove filter: ${countryEn[name] ?? name}`)}
              >
                <Flag country={name} size={16} />
                {t(name, countryEn[name] ?? name)}
                <Icon name="close" size={14} />
              </button>
            ))}
            {countryOpen && (
              <>
                <div className="filter-backdrop" onClick={() => setCountryOpen(false)} />
                <div
                  className="filter-popover country-popover"
                  role="dialog"
                  aria-label={t("Vybrať krajiny", "Choose countries")}
                  onKeyDown={(e) => e.key === "Escape" && setCountryOpen(false)}
                >
                  <div className="country-options">
                    {bcCountries.map((c) => {
                      const on = countries.includes(c.name);
                      return (
                        <button
                          type="button"
                          key={c.name}
                          className="country-option"
                          aria-pressed={on}
                          onClick={() => toggleCountry(c.name)}
                        >
                          <Flag country={c.name} size={20} />
                          <span>{t(c.name, countryEn[c.name] ?? c.name)}</span>
                          <span className="chip-count">{c.count}</span>
                          <span className="country-check" aria-hidden="true">
                            {on && <Icon name="check" size={16} />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="country-popover-actions">
                    <button type="button" className="text-link" onClick={() => setCountries([])}>
                      {t("Zrušiť výber", "Clear")}
                    </button>
                    <Button rounded inline small className="country-done" onClick={() => setCountryOpen(false)}>
                      {t("Hotovo", "Done")}
                    </Button>
                  </div>
                </div>
              </>
            )}
          </div>
          <p className="schools-count" aria-live="polite">
            {countries.length === 0
              ? t(`Všetky školy (${list.length})`, `All schools (${list.length})`)
              : t(`Zobrazené školy: ${list.length}`, `Schools shown: ${list.length}`)}
          </p>
          <List strong inset dividers>
            {list.map((school) => {
              const chosen = s.schools.some((x) => x.id === school.id);
              // Upozornenie sa ukáže len keď klikneš na školu a už máš 3 – priamo nad touto školou.
              const warning = limitHit === school.id && s.schools.length === 3 && (
                <li key={`warning-${school.id}`} className="limit-warning" role="status">
                  <Icon name="info" size={17} />
                  {t(
                    "Už máš vybrané 3 školy. Ak chceš túto, najprv nejakú vo výbere odstráň.",
                    "You have already chosen 3 schools. To pick this one, remove one from your choice first.",
                  )}
                </li>
              );
              return [
                warning,
                <ListItem
                  key={school.id}
                  media={<Flag country={school.country} size={28} />}
                  title={school.name}
                  subtitle={`${t(school.country, countryEn[school.country])} · ${school.code}`}
                  after={
                    <Button
                      small
                      rounded
                      tonal
                      inline
                      disabled={chosen}
                      onClick={() => {
                        if (s.schools.length === 3) setLimitHit(school.id);
                        else {
                          setLimitHit(null);
                          s.setSchools([...s.schools, school]);
                        }
                      }}
                    >
                      {chosen ? t("Pridaná", "Added") : t("+ Pridať", "+ Add")}
                    </Button>
                  }
                />,
              ];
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
                subtitle={
                  <span className="school-country">
                    <Flag country={school.country} size={16} />
                    {t(school.country, countryEn[school.country])}
                  </span>
                }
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
