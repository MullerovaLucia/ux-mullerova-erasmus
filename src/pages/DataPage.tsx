import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppState } from "../state/AppState";
import { PrimaryButton } from "../components/PrimaryButton";
import { PageHero } from "../components/PageHero";
import { Icon } from "../components/Icon";

export function DataPage() {
  const nav = useNavigate();
  const s = useAppState();
  const [phone, setPhone] = useState("");
  const [attempted, setAttempted] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setAttempted(true);
    if (phone.trim()) {
      s.setDataComplete(true);
      nav("/prihlaska");
    }
  };
  return (
    <>
      <PageHero
        back={{ to: "/prihlaska", label: "Späť na prihlášku" }}
        eyebrow="Časť 2 z 3"
        title="Údaje"
        subtitle="Údaje sú vyplnené z TUKE. Skontroluj ich a doplň, čo chýba."
      />
      <div className="page content">
        <form className="card data-form" onSubmit={submit}>
          {attempted && !phone && (
            <div className="form-error">
              <Icon name="info" /> Ešte treba vyplniť 1 povinné pole.
            </div>
          )}
          <h2>Tvoje údaje</h2>
          <dl>
            <dt>Meno a priezvisko</dt>
            <dd>Ema Nováková</dd>
            <dt>Fakulta</dt>
            <dd>Fakulta elektrotechniky a informatiky</dd>
            <dt>Študijný program</dt>
            <dd>Informatika, 3. ročník Bc.</dd>
            <dt>Vážený študijný priemer</dt>
            <dd>95,48</dd>
            <dt>E-mail</dt>
            <dd>ema.novakova@student.tuke.sk</dd>
          </dl>
          <p className="help">
            Nesedí niečo? <a href="mailto:studijne.fei@tuke.sk">Napíš študijnému oddeleniu</a>
          </p>
          <p>
            Polia s <span className="required">*</span> sú povinné.
          </p>
          <label>
            Telefónne číslo <span className="required">*</span>
            <small>Napr. +421 912 345 678</small>
            <input
              className={attempted && !phone ? "invalid" : ""}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={attempted && !phone}
              aria-describedby="phone-error"
            />
          </label>
          {attempted && !phone && (
            <p className="field-error" id="phone-error">
              Vyplň telefónne číslo.
            </p>
          )}
          <div className="form-grid">
            <label>
              Jazyk výučby <span className="required">*</span>
              <select>
                <option>Angličtina</option>
                <option>Španielčina</option>
              </select>
            </label>
            <label>
              Úroveň <span className="required">*</span>
              <select>
                <option>B2</option>
                <option>C1</option>
              </select>
            </label>
          </div>
          <fieldset className="radio-group">
            <legend>
              Ako vieš úroveň doložiť? <span className="required">*</span>
            </legend>
            <label>
              <input type="radio" name="language" defaultChecked /> Sebahodnotenie
            </label>
            <label>
              <input type="radio" name="language" /> Mám jazykový certifikát
            </label>
          </fieldset>
          <label>
            Aktivity (nepovinné)
            <textarea placeholder="Napr. dobrovoľníctvo, súťaže, reprezentácia univerzity" />
          </label>
          <div className="form-actions">
            <PrimaryButton type="submit">Hotovo</PrimaryButton>
          </div>
        </form>
      </div>
    </>
  );
}
