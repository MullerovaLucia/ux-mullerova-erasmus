import { useNavigate } from "react-router-dom";
import { Card } from "konsta/react";
import { PrimaryButton } from "../components/PrimaryButton";
import { CityIllustration } from "../components/CityIllustration";
import { useLang } from "../state/Language";

export function EmptyApplicationPage() {
  const nav = useNavigate();
  const { t } = useLang();
  return (
    <div className="page content">
      <Card className="empty-state" contentWrap={false}>
        <CityIllustration small />
        <h1>{t("Zatiaľ nemáš žiadnu prihlášku", "You don’t have an application yet")}</h1>
        <div className="empty-deadlines">
          <b>{t("Najbližšie termíny:", "Next deadlines:")}</b>
          <ul>
            <li>
              BIP – {t("do", "by")} <strong>{t("13. 11. 2026", "13 Nov 2026")}</strong>
            </li>
            <li>
              {t("Študijný pobyt", "Study stay")} – {t("do", "by")}{" "}
              <strong>{t("10. 3. 2027", "10 Mar 2027")}</strong>
            </li>
          </ul>
        </div>
        <PrimaryButton onClick={() => nav("/vyzvy")}>{t("Pozrieť výzvy", "View calls")}</PrimaryButton>
      </Card>
    </div>
  );
}
