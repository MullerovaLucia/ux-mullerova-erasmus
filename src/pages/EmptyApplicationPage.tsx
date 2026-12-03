import { useNavigate } from "react-router-dom";
import { PrimaryButton } from "../components/PrimaryButton";
import { CityIllustration } from "../components/CityIllustration";

export function EmptyApplicationPage() {
  const nav = useNavigate();
  return (
    <div className="page content">
      <section className="empty-state card">
        <CityIllustration small />
        <h1>Zatiaľ nemáš žiadnu prihlášku</h1>
        <p>
          Prihlášku vytvoríš z otvorenej výzvy. Najbližšie termíny: BIP do 13. 11. 2026, študijný
          pobyt do 10. 3. 2027.
        </p>
        <PrimaryButton onClick={() => nav("/vyzvy")}>Pozrieť výzvy</PrimaryButton>
      </section>
    </div>
  );
}
