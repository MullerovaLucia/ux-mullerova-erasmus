// Testovacie dáta prototypu. Texty sú v dvoch jazykoch: hlavné polia po slovensky, `en` po anglicky.
// Hodnoty type/status sa používajú aj na filtrovanie, preto ostávajú slovenské a prekladajú sa len pri zobrazení.
export const calls = [
  {
    id: 1,
    title: "Erasmus+ študijný pobyt 2027/28",
    type: "Študijný pobyt",
    status: "Otvorené",
    deadline: "10. 3. 2027",
    days: 136,
    description: "Semestrálny alebo ročný študijný pobyt na partnerskej univerzite v zahraničí.",
    en: {
      title: "Erasmus+ study stay 2027/28",
      description: "A semester or year-long study stay at a partner university abroad.",
    },
  },
  {
    id: 2,
    title: "BIP Janov, Taliansko – Ethical Robotics 2027",
    type: "BIP",
    status: "Otvorené",
    deadline: "13. 11. 2026",
    days: 20,
    description: "Krátkodobý pobyt: 5 dní na partnerskej univerzite a online časť.",
    en: {
      title: "BIP Genoa, Italy – Ethical Robotics 2027",
      description: "Short-term stay: 5 days at a partner university plus an online part.",
    },
  },
  {
    id: 3,
    title: "Erasmus+ študijný pobyt 2026/27",
    type: "Študijný pobyt",
    status: "Zatvorené",
    deadline: "10. 3. 2026",
    description: "Semestrálny alebo ročný študijný pobyt na partnerskej univerzite v zahraničí.",
    en: {
      title: "Erasmus+ study stay 2026/27",
      description: "A semester or year-long study stay at a partner university abroad.",
    },
  },
  {
    id: 4,
    title: "BIP Janov, Taliansko – Ethical Robotics",
    type: "BIP",
    status: "Zatvorené",
    deadline: "9. 3. 2026",
    description: "Krátkodobý pobyt: 5 dní na partnerskej univerzite a online časť.",
    en: {
      title: "BIP Genoa, Italy – Ethical Robotics",
      description: "Short-term stay: 5 days at a partner university plus an online part.",
    },
  },
  {
    id: 5,
    title: "BIP Sevilla, Španielsko – Accessible Tourism",
    type: "BIP",
    status: "Zatvorené",
    deadline: "9. 3. 2026",
    description: "Krátkodobý pobyt: 5 dní na partnerskej univerzite a online časť.",
    en: {
      title: "BIP Seville, Spain – Accessible Tourism",
      description: "Short-term stay: 5 days at a partner university plus an online part.",
    },
  },
] as const;

// Preklady hodnôt filtrov (typ a stav výzvy).
export const filterLabels: Record<string, string> = {
  "Všetky": "All",
  "Študijný pobyt": "Study stay",
  BIP: "BIP",
  "Otvorené": "Open",
  "Zatvorené": "Closed",
};

// Názvy krajín v angličtine.
export const countryEn: Record<string, string> = {
  Bulharsko: "Bulgaria",
  Česko: "Czechia",
  Estónsko: "Estonia",
  Fínsko: "Finland",
  Francúzsko: "France",
  Grécko: "Greece",
  Chorvátsko: "Croatia",
  Lotyšsko: "Latvia",
  Maďarsko: "Hungary",
  Poľsko: "Poland",
  Portugalsko: "Portugal",
  Rakúsko: "Austria",
  Rumunsko: "Romania",
  Slovinsko: "Slovenia",
  Španielsko: "Spain",
  Taliansko: "Italy",
  Turecko: "Turkey",
};

export const partnerSchools = [
  { id: 1, name: "Universitat Politècnica de València", city: "Valencia", cityEn: "Valencia", country: "Španielsko" },
  { id: 2, name: "Universidad de Granada", city: "Granada", cityEn: "Granada", country: "Španielsko" },
  { id: 3, name: "Universidade do Porto", city: "Porto", cityEn: "Porto", country: "Portugalsko" },
  { id: 4, name: "Politecnico di Milano", city: "Miláno", cityEn: "Milan", country: "Taliansko" },
  { id: 5, name: "Vysoké učení technické v Brně", city: "Brno", cityEn: "Brno", country: "Česko" },
];

export const requiredDocuments = [
  {
    id: "cv",
    title: "Životopis v angličtine",
    note: "Stručný životopis v anglickom jazyku.",
    en: { title: "CV in English", note: "A short CV written in English." },
  },
  {
    id: "motivation",
    title: "Motivačný list v angličtine",
    note: "Napíš, prečo chceš ísť na pobyt a čo ti prinesie.",
    en: {
      title: "Motivation letter in English",
      note: "Explain why you want to go on the stay and what it will give you.",
    },
  },
  {
    id: "transcript",
    title: "Výpis známok potvrdený fakultou",
    note: "Výpis s váženým študijným priemerom.",
    en: {
      title: "Transcript of records confirmed by the faculty",
      note: "Transcript with your weighted grade average.",
    },
  },
  {
    id: "plan",
    title: "Predpokladaný študijný plán",
    note: "Predmety, ktoré chceš študovať na partnerskej škole.",
    en: {
      title: "Planned study plan",
      note: "Courses you want to take at the partner university.",
    },
  },
  {
    id: "language",
    title: "Osvedčenie o jazykových znalostiach",
    note: "Jazykový certifikát alebo sebahodnotenie.",
    en: {
      title: "Proof of language skills",
      note: "A language certificate or a self-assessment.",
    },
  },
];

// Krajina a počet partnerských škôl v nej.
export const countries = [
  "Bulharsko 3",
  "Česko 3",
  "Estónsko 1",
  "Fínsko 2",
  "Francúzsko 5",
  "Grécko 1",
  "Chorvátsko 2",
  "Lotyšsko 1",
  "Maďarsko 1",
  "Poľsko 3",
  "Portugalsko 2",
  "Rakúsko 2",
  "Rumunsko 1",
  "Slovinsko 2",
  "Španielsko 3",
  "Taliansko 1",
  "Turecko 2",
];

// Prevod slovenského dátumu „10. 3. 2027“ na anglický „10 Mar 2027“.
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const dateEn = (sk: string) => {
  const [d, m, y] = sk.split(".").map((x) => x.trim());
  return `${d} ${months[Number(m) - 1]} ${y}`;
};
