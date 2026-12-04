import { useLang } from "../state/Language";

// Spoločné pre Prílohy aj Detail výzvy.
// Pomoc ku každému dokumentu: odkaz na vzor/šablónu alebo rada, kde dokument získať.
// Europass je skutočná stránka EÚ, vzor študijného plánu je oficiálny súbor TUKE;
// ukážka motivačného listu je len orientačná.
export function DocHelp({ id, onSample }: { id: string; onSample: (k: "motivation") => void }) {
  const { t } = useLang();
  if (id === "cv")
    return (
      <span className="doc-help">
        <a href="https://europass.europa.eu/en/create-europass-cv" target="_blank" rel="noopener noreferrer">
          {t("Vytvoriť životopis v Europass ↗", "Create a CV in Europass ↗")}
        </a>
      </span>
    );
  // Oficiálny vzor študijného plánu (dodaný z TUKE) sa stiahne ako súbor Word.
  if (id === "plan")
    return (
      <span className="doc-help">
        <a href="/vzory/VZOR_Predpokladany_studijny_plan.docx" download>
          {t("Stiahnuť vzor ↗", "Download template ↗")}
        </a>
      </span>
    );
  if (id === "motivation")
    return (
      <span className="doc-help">
        <button type="button" onClick={() => onSample(id)}>
          {t("Pozrieť ukážku", "See an example")}
        </button>
      </span>
    );
  if (id === "transcript")
    return (
      <span className="doc-help">
        {t(
          "Vydá ho študijné oddelenie – pre Erasmus+ bezplatne.",
          "Issued by the study department – free of charge for Erasmus+.",
        )}
      </span>
    );
  // Pri jazykovom osvedčení len info, aké certifikáty to môžu byť (tabuľka na sebahodnotenie je v časti Údaje).
  if (id === "language")
    return (
      <span className="doc-help">
        {t(
          "Napr. Cambridge (FCE, CAE), IELTS, TOEFL alebo štátna jazyková skúška. Maturitné vysvedčenie sa nepočíta.",
          "E.g. Cambridge (FCE, CAE), IELTS, TOEFL or a state language exam. A school-leaving certificate does not count.",
        )}
      </span>
    );
  return null;
}

// Orientačná ukážka obsahu motivačného listu (nie oficiálny formulár).
export function SampleContent() {
  const { t } = useLang();
  return (
    <div className="sample">
      <p className="sample-note">
        {t(
          "Orientačná štruktúra, nie oficiálny vzor. Rozsah približne 1 strana, v angličtine.",
          "A suggested structure, not an official template. About 1 page, in English.",
        )}
      </p>
      <ol>
        <li>
          <b>{t("Úvod", "Introduction")}</b> –{" "}
          {t("kto si, čo študuješ a na akú školu sa hlásiš.", "who you are, what you study and which school you apply to.")}
        </li>
        <li>
          <b>{t("Prečo táto škola", "Why this school")}</b> –{" "}
          {t("predmety alebo zameranie, ktoré ťa zaujali.", "courses or focus areas that interest you.")}
        </li>
        <li>
          <b>{t("Čo prinesieš a čo získaš", "What you bring and gain")}</b> –{" "}
          {t("skúsenosti, jazyk, ciele do budúcnosti.", "experience, language skills, future goals.")}
        </li>
        <li>
          <b>{t("Záver", "Closing")}</b> – {t("krátke zhrnutie a poďakovanie.", "a short summary and thanks.")}
        </li>
      </ol>
    </div>
  );
}
