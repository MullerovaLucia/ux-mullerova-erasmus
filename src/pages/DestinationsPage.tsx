import { useRef, useState } from "react";
import { Button, Card, List, ListItem } from "konsta/react";
import { PageHero } from "../components/PageHero";
import { ButtonListItem } from "../components/ButtonListItem";
import { Icon } from "../components/Icon";
import {
  COUNTRY_COUNT,
  SCHOOL_COUNT,
  countryEn,
  partnerCountries,
  partnerSchools,
} from "../data/mockData";
import { europeMap, MAP_HEIGHT, MAP_WIDTH } from "../data/europeMap";
import { useLang } from "../state/Language";

// Bublina nad mapou: krajina, nad ktorou je myš (alebo fokus z klávesnice), a jej poloha v %.
type Hover = { name: string; count: number; x: number; y: number };

// Stránka Destinácie v troch stĺpcoch: vľavo zoznam štátov, v strede mapa, vpravo školy vybraného štátu.
// Prejdenie myšou ukáže bublinu s názvom a počtom škôl, klik štát vyberie (mapa aj zoznam).
// Mapa je vlastná (SVG), zoznamy a karty sú z Konsta UI.
export function DestinationsPage() {
  const { t, lang } = useLang();
  const [selected, setSelected] = useState<string | null>(null);
  const [hover, setHover] = useState<Hover | null>(null);
  const schoolsRef = useRef<HTMLElement>(null);
  const countryName = (sk: string) => t(sk, countryEn[sk] ?? sk);
  // Skloňovanie: 1 škola, 2–4 školy, 5 a viac škôl.
  const schoolsLabel = (n: number) =>
    lang === "en"
      ? `${n} ${n === 1 ? "school" : "schools"}`
      : `${n} ${n === 1 ? "škola" : n < 5 ? "školy" : "škôl"}`;
  const toggle = (sk: string) => setSelected(selected === sk ? null : sk);
  const selectedInfo = partnerCountries.find((c) => c.name === selected);
  const schools = partnerSchools.filter((s) => s.country === selected);
  const selectedPin = europeMap.find((c) => c.sk === selected)?.c;
  const home = europeMap.find((c) => c.sk === "Slovensko")?.c;

  // Poloha bubliny v percentách mapy (aby sedela pri akejkoľvek veľkosti mapy).
  const hoverAt = (info: { name: string; count: number }, x: number, y: number) =>
    setHover({ ...info, x: (x / MAP_WIDTH) * 100, y: (y / MAP_HEIGHT) * 100 });

  return (
    <>
      <PageHero
        compact
        title={t("Destinácie", "Destinations")}
        subtitle={t(
          `${SCHOOL_COUNT} partnerských škôl v ${COUNTRY_COUNT} krajinách. Vyber krajinu na mape alebo v zozname.`,
          `${SCHOOL_COUNT} partner schools in ${COUNTRY_COUNT} countries. Choose a country on the map or in the list.`,
        )}
      />
      <div className="page content destinations enter">
        {/* Vľavo: zoznam štátov */}
        <section className="dest-countries" aria-label={t("Partnerské krajiny", "Partner countries")}>
          <Card className="dest-panel" contentWrap={false}>
            <h2>{t("Partnerské krajiny", "Partner countries")}</h2>
            <List strong inset dividers className="country-list">
            {partnerCountries.map((c) => (
              <ButtonListItem
                key={c.name}
                title={countryName(c.name)}
                after={String(c.count)}
                chevron={false}
                pressed={selected === c.name}
                className={selected === c.name ? "selected" : ""}
                ariaLabel={`${countryName(c.name)}, ${schoolsLabel(c.count)}`}
                onClick={() => {
                  toggle(c.name);
                  // Na mobile sú školy nad zoznamom – posunieme k nim, aby ich bolo vidno.
                  if (window.innerWidth <= 700 && selected !== c.name)
                    setTimeout(() => schoolsRef.current?.scrollIntoView({ behavior: "smooth" }), 0);
                }}
              />
            ))}
            </List>
          </Card>
        </section>

        {/* V strede: mapa */}
        <Card className="map-card" contentWrap={false}>
          <div className="map-wrap" onMouseLeave={() => setHover(null)}>
            <svg
              className="europe-map"
              viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
              role="group"
              aria-label={t("Mapa partnerských krajín", "Map of partner countries")}
              onMouseMove={(e) => {
                // Bublina ide za myšou (len ak je nad nejakou partnerskou krajinou).
                const box = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientX - box.left) / box.width) * 100;
                const y = ((e.clientY - box.top) / box.height) * 100;
                setHover((h) => (h ? { ...h, x, y } : h));
              }}
            >
              {[...europeMap]
                .sort((a, b) => Number(a.sk === selected) - Number(b.sk === selected))
                .map((c) => {
                  const info = partnerCountries.find((p) => p.name === c.sk);
                  if (!info) {
                    // Ostatné krajiny (a Slovensko) – len pozadie, nedá sa na ne kliknúť.
                    return (
                      <path
                        key={c.en}
                        d={c.d}
                        className={c.sk === "Slovensko" ? "country home" : "country"}
                        aria-hidden="true"
                      />
                    );
                  }
                  const isSelected = selected === info.name;
                  const [cx, cy] = c.c ?? [0, 0];
                  return (
                    <path
                      key={c.en}
                      d={c.d}
                      className={`country partner ${isSelected ? "selected" : ""}`}
                      role="button"
                      tabIndex={0}
                      aria-pressed={isSelected}
                      aria-label={`${countryName(info.name)}, ${schoolsLabel(info.count)}`}
                      onClick={() => toggle(info.name)}
                      onMouseEnter={() => hoverAt(info, cx, cy)}
                      onMouseLeave={() => setHover(null)}
                      onFocus={() => hoverAt(info, cx, cy)}
                      onBlur={() => setHover(null)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          toggle(info.name);
                        }
                      }}
                    />
                  );
                })}
              {home && (
                <g className="home-pin" aria-hidden="true">
                  <circle cx={home[0]} cy={home[1]} r="5" />
                  <text x={home[0] + 9} y={home[1] + 4}>
                    TUKE
                  </text>
                </g>
              )}
              {selectedPin && selectedInfo && (
                // Značka vybranej krajiny: bod a nad ním tmavá menovka s názvom a počtom škôl.
                <g className="selected-pin" aria-hidden="true">
                  <circle cx={selectedPin[0]} cy={selectedPin[1]} r="7" />
                  {(() => {
                    const label = `${countryName(selectedInfo.name)} · ${selectedInfo.count}`;
                    const w = label.length * 11 + 28;
                    const x = Math.min(Math.max(selectedPin[0] - w / 2, 4), MAP_WIDTH - w - 4);
                    const y = Math.max(selectedPin[1] - 54, 4);
                    return (
                      <>
                        <rect x={x} y={y} width={w} height={38} rx={19} />
                        <text x={x + w / 2} y={y + 25} textAnchor="middle">
                          {label}
                        </text>
                      </>
                    );
                  })()}
                </g>
              )}
            </svg>
            {hover && (
              <div
                className="map-tooltip"
                style={{ left: `${hover.x}%`, top: `${hover.y}%` }}
                aria-hidden="true"
              >
                <b>{countryName(hover.name)}</b> · {schoolsLabel(hover.count)}
              </div>
            )}
          </div>
          <p className="map-legend">
            <span className="legend partner" /> {t("Partnerská krajina", "Partner country")}
            <span className="legend selected" /> {t("Vybraná", "Selected")}
            <span className="legend home" /> {t("Slovensko (TUKE)", "Slovakia (TUKE)")}
          </p>
        </Card>

        {/* Vpravo: školy vybraného štátu */}
        <section className="dest-schools" aria-live="polite" ref={schoolsRef}>
          {selectedInfo ? (
            <Card className="destination-detail dest-panel" contentWrap={false}>
              <h2>{countryName(selectedInfo.name)}</h2>
              <List strong inset dividers className="school-list">
                {schools.map((s) => (
                  <ListItem
                    key={s.id}
                    title={s.name}
                    subtitle={`${s.code} · ${s.levels.join(", ")}`}
                    footer={
                      // Výrazné tlačidlo (Konsta Button ako odkaz), otvorí sa v novom okne.
                      <Button
                        small
                        tonal
                        rounded
                        inline
                        className="school-web"
                        href={`https://www.google.com/search?q=${encodeURIComponent(s.name)}`}
                        {...{ target: "_blank", rel: "noreferrer" }}
                        aria-label={`${t("Web školy", "School website")}: ${s.name} (${t("otvorí sa v novom okne", "opens in a new window")})`}
                      >
                        {t("Web školy", "School website")} ↗
                      </Button>
                    }
                  />
                ))}
              </List>
            </Card>
          ) : (
            <Card className="destination-empty dest-panel" contentWrap={false}>
              <Icon name="globe" size={34} />
              <p>
                {t(
                  "Vyber krajinu na mape alebo v zozname a uvidíš jej partnerské školy.",
                  "Choose a country on the map or in the list to see its partner schools.",
                )}
              </p>
            </Card>
          )}
        </section>
      </div>
    </>
  );
}
