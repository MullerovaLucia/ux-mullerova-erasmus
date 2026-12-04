import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppState } from "../state/AppState";
import { Block, BlockTitle, List, ListInput, ListItem, Radio } from "konsta/react";
import { PrimaryButton } from "../components/PrimaryButton";
import { PageHero } from "../components/PageHero";
import { ApplicationSteps } from "../components/ApplicationSteps";
import { Icon } from "../components/Icon";
import { useLang } from "../state/Language";

export function DataPage() {
  const nav = useNavigate();
  const { t } = useLang();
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
        back={{ to: "/prihlaska", label: t("Prihláška", "Application") }}
        aside={<ApplicationSteps current={1} />}
        title={t("Údaje", "Details")}
        subtitle={t(
          "Údaje sú vyplnené z TUKE. Skontroluj ich a doplň, čo chýba.",
          "Your details are filled in from TUKE. Check them and fill in what is missing.",
        )}
      />
      <div className="page content">
        <form className="data-form" onSubmit={submit} noValidate>
          {attempted && !phone && (
            <Block strong inset className="form-error" role="alert">
              <Icon name="info" />{" "}
              {t("Ešte treba vyplniť 1 povinné pole.", "1 required field still needs to be filled in.")}
            </Block>
          )}
          <BlockTitle>{t("Tvoje údaje", "Your details")}</BlockTitle>
          <List strong inset>
            <ListItem header={t("Meno a priezvisko", "Full name")} title={s.userName} />
            <ListItem
              header={t("Fakulta", "Faculty")}
              title={t("Fakulta elektrotechniky a informatiky", "Faculty of Electrical Engineering and Informatics")}
            />
            <ListItem
              header={t("Študijný program", "Study programme")}
              title={t("Informatika, 3. ročník Bc.", "Computer Science, Bachelor’s, year 3")}
            />
            <ListItem header={t("Vážený študijný priemer", "Weighted grade average")} title="95,48" />
            <ListItem header="E-mail" title={s.email} />
          </List>
          <Block className="help">
            <p>
              {t("Nesedí niečo?", "Something wrong?")}{" "}
              <a href="mailto:studijne.fei@tuke.sk">
                {t("Napíš študijnému oddeleniu", "Write to the study department")}
              </a>
            </p>
            <p>
              {t("Polia s", "Fields marked with")} <span className="required">*</span>{" "}
              {t("sú povinné.", "are required.")}
            </p>
          </Block>
          <List strong inset>
            <ListInput
              label={
                <>
                  {t("Telefónne číslo", "Phone number")} <span className="required">*</span>
                </>
              }
              type="tel"
              placeholder={t("Zadaj telefónne číslo", "Enter your phone number")}
              info={t("Napr. +421 912 345 678", "E.g. +421 912 345 678")}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              error={attempted && !phone ? t("Vyplň telefónne číslo.", "Fill in your phone number.") : undefined}
              inputId="phone"
            />
            <ListInput
              label={
                <>
                  {t("Jazyk výučby", "Language of instruction")} <span className="required">*</span>
                </>
              }
              type="select"
              dropdown
            >
              <option value="en">{t("Angličtina", "English")}</option>
              <option value="es">{t("Španielčina", "Spanish")}</option>
            </ListInput>
            <ListInput
              label={
                <>
                  {t("Úroveň", "Level")} <span className="required">*</span>
                </>
              }
              type="select"
              dropdown
            >
              <option>B2</option>
              <option>C1</option>
            </ListInput>
          </List>
          <fieldset className="radio-group">
            <legend>
              {t("Ako vieš úroveň doložiť?", "How can you prove your level?")}{" "}
              <span className="required">*</span>
            </legend>
            <List strong inset>
              <ListItem
                label
                title={t("Sebahodnotenie", "Self-assessment")}
                media={<Radio name="language" defaultChecked />}
              />
              <ListItem
                label
                title={t("Mám jazykový certifikát", "I have a language certificate")}
                media={<Radio name="language" />}
              />
            </List>
          </fieldset>
          <List strong inset>
            <ListInput
              label={t("Aktivity (nepovinné)", "Activities (optional)")}
              type="textarea"
              placeholder={t(
                "Napr. dobrovoľníctvo, súťaže, reprezentácia univerzity",
                "E.g. volunteering, competitions, representing the university",
              )}
              inputClassName="min-h-24"
            />
          </List>
          <div className="form-actions">
            <PrimaryButton type="submit">{t("Hotovo", "Done")}</PrimaryButton>
          </div>
        </form>
      </div>
    </>
  );
}
