import { useNavigate } from "react-router-dom";
import { PageHero } from "../components/PageHero";
import { useLang } from "../state/Language";

// Postup krok za krokom – zhrnutie podľa „Postup Erasmus študenti“ (FEI TUKE, 2024),
// FAQ na erasmus.tuke.sk a kritérií výberu FEI. Podanie prihlášky je upravené podľa tohto portálu.
type Step = { title: [string, string]; points: [string, string][]; link?: { to: string; label: [string, string] } };

const steps: Step[] = [
  {
    title: ["Over si, či sa môžeš prihlásiť", "Check that you can apply"],
    points: [
      [
        "Prihlásiť sa môže každý študent, ktorý ukončil 1. ročník bakalárskeho štúdia.",
        "Any student who has completed the 1st year of a Bachelor’s programme can apply.",
      ],
      [
        "Pobyt trvá 3 až 12 mesiacov a môžeš ho absolvovať v každom stupni štúdia (spolu najviac 12 mesiacov na stupeň).",
        "A stay lasts 3 to 12 months and is possible at every level of study (at most 12 months per level).",
      ],
    ],
  },
  {
    title: ["Vyber si školu", "Choose a school"],
    points: [
      [
        "Rozhoduj sa hlavne podľa študijného programu – na webe školy si over, či ponúka predmety, ktoré potrebuješ, a v akom jazyku sa učia.",
        "Decide mainly by study programme – check on the school’s website that it offers the courses you need and in which language.",
      ],
      [
        "Škola musí mať s FEI zmluvu pre tvoj odbor a stupeň štúdia.",
        "The school must have an agreement with FEI for your field and level of study.",
      ],
      ["Vyberáš 3 školy v poradí podľa priority.", "You choose 3 schools in order of priority."],
    ],
    link: { to: "/destinacie", label: ["Pozrieť destinácie", "View destinations"] },
  },
  {
    title: ["Priprav dokumenty", "Prepare your documents"],
    points: [
      ["Životopis a motivačný list v angličtine.", "A CV and a motivation letter in English."],
      [
        "Predpokladaný študijný plán – predmety v zahraničí a predmety na FEI, za ktoré sa uznajú.",
        "A planned study plan – courses abroad and the FEI courses they replace.",
      ],
      [
        "Výpis známok v angličtine – vydá ho študijné oddelenie, pre Erasmus+ bezplatne.",
        "A transcript in English – issued by the study department, free of charge for Erasmus+.",
      ],
      [
        "Doklad o jazyku – certifikát alebo sebahodnotenie (maturita sa nepočíta).",
        "Proof of language – a certificate or self-assessment (school-leaving exam does not count).",
      ],
    ],
  },
  {
    title: ["Podaj prihlášku", "Submit the application"],
    points: [
      [
        "Výzvy sa zvyčajne vyhlasujú dvakrát ročne, termín býva v marci a v októbri.",
        "Calls are usually announced twice a year, with deadlines in March and October.",
      ],
      [
        "V portáli vyplníš 3 časti – školy, údaje a prílohy – a prihlášku odošleš.",
        "In the portal you complete 3 parts – schools, details and attachments – and submit.",
      ],
    ],
    link: { to: "/vyzvy", label: ["Pozrieť výzvy", "View calls"] },
  },
  {
    title: ["Výberové konanie", "Selection"],
    points: [
      [
        "Fakulta hodnotí študijné výsledky, jazyk, motivačný list a angažovanosť (spolu max. 75 bodov).",
        "The faculty assesses grades, language, motivation letter and involvement (max. 75 points in total).",
      ],
    ],
  },
  {
    title: ["Pred odchodom", "Before you leave"],
    points: [
      [
        "Na študijnom oddelení požiadaj o individuálny študijný plán – tam sa rieši aj uznanie skúšok a kreditov.",
        "Apply for an individual study plan at the study department – exam and credit recognition is handled there.",
      ],
      [
        "Ubytovanie: partnerská škola ti po prijatí pošle pokyny k internátu alebo tipy na bývanie.",
        "Housing: after acceptance, the partner school sends dormitory instructions or housing tips.",
      ],
      [
        "Grant od EÚ pokrýva len časť nákladov – s vlastnými výdavkami počítaj.",
        "The EU grant only covers part of the costs – plan for your own expenses too.",
      ],
    ],
  },
  {
    title: ["Počas pobytu", "During the stay"],
    points: [
      [
        "Musíš získať aspoň 15 kreditov za semester.",
        "You need to earn at least 15 credits per semester.",
      ],
      [
        "S bývaním či dopravou ti pomôže miestna sekcia ESN.",
        "The local ESN section can help with housing or transport.",
      ],
    ],
  },
  {
    title: ["Po návrate", "After you return"],
    points: [
      [
        "Odovzdáš potvrdenie o pobyte, výpis známok zo zahraničia a doklad o ceste späť.",
        "Hand in the confirmation of stay, the foreign transcript and proof of the journey back.",
      ],
      [
        "Vyplníš EU Survey a jazykový test OLS a dáš si podpísať Learning Agreement po mobilite.",
        "Fill in the EU Survey and the OLS language test, and get the After Mobility Learning Agreement signed.",
      ],
    ],
    link: { to: "/faq", label: ["Viac v častých otázkach", "More in the FAQ"] },
  },
];

export function GuidePage() {
  const nav = useNavigate();
  const { t } = useLang();
  return (
    <>
      <PageHero
        title={t("Postup krok za krokom", "Step-by-step guide")}
        subtitle={t("Od výberu školy až po návrat domov.", "From choosing a school to coming back home.")}
      />
      <div className="page content guide-page">
        {/* Kroky ako časová os: číslo vľavo, spojené čiarou. */}
        <ol className="guide">
          {steps.map((step, i) => (
            <li key={step.title[0]} className="guide-step">
              <span className="guide-num" aria-hidden="true">
                {i + 1}
              </span>
              <div className="guide-card">
                <h2>{t(step.title[0], step.title[1])}</h2>
                <ul>
                  {step.points.map((p) => (
                    <li key={p[0]}>{t(p[0], p[1])}</li>
                  ))}
                </ul>
                {step.link && (
                  <a
                    href={step.link.to}
                    onClick={(e) => {
                      e.preventDefault();
                      nav(step.link!.to);
                    }}
                  >
                    {t(step.link.label[0], step.link.label[1])} ›
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
