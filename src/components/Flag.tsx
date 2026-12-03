import { useLang } from "../state/Language";
import { countryEn } from "../data/mockData";
export function Flag({ country }: { country: string }) {
  const { t } = useLang();
  const colors =
    country === "Portugalsko" ? ["#15803d", "#ef4444"] : ["#ef4444", "#facc15", "#ef4444"];
  return (
    <span className="flag" aria-label={`${t("Vlajka", "Flag")}: ${t(country, countryEn[country] ?? country)}`}>
      {colors.map((c, i) => (
        <i key={i} style={{ background: c }} />
      ))}
    </span>
  );
}
