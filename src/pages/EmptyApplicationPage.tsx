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
        <p>{t("Prihlášku vytvoríš z otvorenej výzvy.", "You create an application from an open call.")}</p>
        <div className="empty-deadlines">
          <b>{t("Najbližšie termíny:", "Next deadlines:")}</b>
          <ul>
            <li>{t("BIP – do 13. 11. 2026", "BIP – by 13 Nov 2026")}</li>
            <li>{t("Študijný pobyt – do 10. 3. 2027", "Study stay – by 10 Mar 2027")}</li>
          </ul>
        </div>
        <PrimaryButton onClick={() => nav("/vyzvy")}>{t("Pozrieť výzvy", "View calls")}</PrimaryButton>
      </Card>
    </div>
  );
}
