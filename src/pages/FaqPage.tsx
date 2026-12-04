import { useNavigate } from "react-router-dom";
import { Card } from "konsta/react";
import { PageHero } from "../components/PageHero";
import { Icon } from "../components/Icon";
import { useLang } from "../state/Language";

// Časté otázky – obsah podľa erasmus.tuke.sk/faq (stav 4. 12. 2026), odpovede vlastnými slovami a skrátené.
// Kde pôvodná stránka odkazuje len na prezentáciu, je tu krátka odpoveď podľa postupu v tomto portáli.
type Faq = { q: [string, string]; a: [string, string][] };

const faqs: Faq[] = [
  {
    q: ["Čo je Erasmus+?", "What is Erasmus+?"],
    a: [
      [
        "Program Európskej únie, vďaka ktorému môžeš časť štúdia stráviť na partnerskej univerzite v zahraničí a dostať na to grant.",
        "A European Union programme that lets you spend part of your studies at a partner university abroad, with a grant.",
      ],
    ],
  },
  {
    q: ["Ako sa prihlásim?", "How do I apply?"],
    a: [
      [
        "Otvor výzvu, prihlás sa cez TUKE a vyplň 3 časti prihlášky: výber škôl, údaje a prílohy. Poradie je na tebe, odoslať ju môžeš, keď sú hotové všetky tri.",
        "Open a call, sign in with TUKE and complete the 3 parts of the application: schools, details and attachments. The order is up to you; you can submit once all three are done.",
      ],
    ],
  },
  {
    q: ["Prečo ísť na Erasmus+?", "Why go on Erasmus+?"],
    a: [
      [
        "Osobný rast, lepší cudzí jazyk, nové kontakty z celého sveta a skúsenosť, ktorá zaujme zamestnávateľov. Grant ti pokryje časť nákladov na cestu, bývanie a jedlo.",
        "Personal growth, better language skills, international contacts and experience that employers value. The grant covers part of your travel, housing and food costs.",
      ],
    ],
  },
  {
    q: ["Čo je virtuálna mobilita?", "What is virtual mobility?"],
    a: [
      [
        "Štúdium predmetov zahraničnej školy na diaľku cez internet. Väčšinou dopĺňa fyzický pobyt, napríklad pri krátkodobých pobytoch.",
        "Taking courses of a foreign school remotely online. It usually complements a physical stay, for example in short-term stays.",
      ],
    ],
  },
  {
    q: ["Ako si vyberiem predmety?", "How do I choose courses?"],
    a: [
      [
        "Vyberaj z predmetov, ktoré partnerská škola ponúka v angličtine. Poraď sa s fakultným koordinátorom alebo vedúcim katedry. Ak škola zoznam nezverejnila, napíš jej oddeleniu medzinárodných vzťahov.",
        "Choose from the courses the partner school offers in English. Ask your faculty coordinator or head of department. If the school has no published list, write to its international relations office.",
      ],
    ],
  },
  {
    q: ["Koľko kreditov musím získať?", "How many credits do I need?"],
    a: [
      [
        "Aby bola mobilita platná, musíš zo zahraničia priniesť aspoň 16 kreditov.",
        "For the mobility to be valid, you need to bring back at least 16 credits.",
      ],
    ],
  },
  {
    q: ["Ako je to s ubytovaním?", "What about accommodation?"],
    a: [
      [
        "Keď ťa partnerská škola prijme, pošle ti e-mailom informácie: buď ako sa prihlásiť na jej internát, alebo – ak internát nemá – kde hľadať bývanie.",
        "Once the partner school accepts you, it emails you information: either how to apply for its dormitory or, if it has none, where to look for housing.",
      ],
    ],
  },
  {
    q: ["Čo odovzdám po návrate?", "What do I hand in after returning?"],
    a: [
      ["Originál potvrdenia o dátume príchodu a odchodu", "The original confirmation of arrival and departure dates"],
      ["Originál výpisu známok zo zahraničnej školy", "The original transcript from the foreign school"],
      ["Spiatočný lístok alebo iný doklad o ceste späť", "A return ticket or other proof of the journey back"],
      ["Dotazník EU Survey (príde e-mailom po skončení pobytu)", "The EU Survey (sent by e-mail after the stay)"],
      [
        "Learning Agreement po mobilite podpísaný fakultným koordinátorom",
        "The After Mobility Learning Agreement signed by your faculty coordinator",
      ],
      ["Jazykový test OLS, rovnako ako pred odchodom", "The OLS language test, same as before leaving"],
    ],
  },
  {
    q: ["Čo je Ulysseus a ako sa zapojím?", "What is Ulysseus and how do I join?"],
    a: [
      [
        "Ulysseus je aliancia európskych univerzít, ktorej súčasťou je aj TUKE. Zapojíš sa cez mobility v rámci aliancie – sleduj výzvy Ulysseus.",
        "Ulysseus is an alliance of European universities that TUKE is part of. You join through mobilities within the alliance – watch for Ulysseus calls.",
      ],
    ],
  },
  {
    q: ["Čo je ESN?", "What is ESN?"],
    a: [
      [
        "Erasmus Student Network – nezisková študentská organizácia, ktorá pomáha zahraničným študentom. V meste, kam ideš, ti miestna sekcia pomôže s bývaním, dopravou aj otázkami. V Košiciach funguje ESN Košice.",
        "Erasmus Student Network – a non-profit student organisation helping international students. In your host city, the local section helps with housing, transport and questions. In Košice there is ESN Košice.",
      ],
    ],
  },
];

export function FaqPage() {
  const nav = useNavigate();
  const { t } = useLang();
  return (
    <>
      <PageHero title={t("Časté otázky", "FAQ")} subtitle={t("Odpovede na to, čo sa študenti pýtajú najčastejšie.", "Answers to what students ask most often.")} />
      <div className="page content faq-page">
        {/* Rozbaľovacie otázky (details/summary) – fungujú aj klávesnicou bez JavaScriptu. */}
        <Card className="faq-list" contentWrap={false}>
          {faqs.map((f) => (
            <details key={f.q[0]} className="faq-item">
              <summary>
                <span>{t(f.q[0], f.q[1])}</span>
                <span className="faq-chev" aria-hidden="true">
                  <Icon name="chevron" size={16} />
                </span>
              </summary>
              {f.a.length === 1 ? (
                <p>{t(f.a[0][0], f.a[0][1])}</p>
              ) : (
                <ul>
                  {f.a.map((line) => (
                    <li key={line[0]}>{t(line[0], line[1])}</li>
                  ))}
                </ul>
              )}
            </details>
          ))}
        </Card>
        <p className="faq-more">
          {t("Nenašla si odpoveď?", "Didn’t find an answer?")}{" "}
          <a href="mailto:erasmus.fei@tuke.sk">{t("Napíš koordinátorovi FEI", "Write to the FEI coordinator")}</a>
          {" · "}
          <a href="/vyzvy" onClick={(e) => { e.preventDefault(); nav("/vyzvy"); }}>
            {t("Pozrieť výzvy", "View calls")}
          </a>
        </p>
      </div>
    </>
  );
}
