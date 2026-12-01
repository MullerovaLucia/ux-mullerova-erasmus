export const calls = [
  {
    id: 1,
    title: "Erasmus+ študijný pobyt 2027/28",
    type: "Študijný pobyt",
    status: "Otvorené",
    deadline: "10. 3. 2027",
    days: 136,
    description: "Semestrálny alebo ročný študijný pobyt na partnerskej univerzite v zahraničí.",
  },
  {
    id: 2,
    title: "BIP Janov, Taliansko – Ethical Robotics 2027",
    type: "BIP",
    status: "Otvorené",
    deadline: "13. 11. 2026",
    days: 20,
    description: "Krátkodobý pobyt: 5 dní na partnerskej univerzite a online časť.",
  },
  {
    id: 3,
    title: "Erasmus+ študijný pobyt 2026/27",
    type: "Študijný pobyt",
    status: "Zatvorené",
    deadline: "10. 3. 2026",
    description: "Semestrálny alebo ročný študijný pobyt na partnerskej univerzite v zahraničí.",
  },
  {
    id: 4,
    title: "BIP Janov, Taliansko – Ethical Robotics",
    type: "BIP",
    status: "Zatvorené",
    deadline: "9. 3. 2026",
    description: "Krátkodobý pobyt: 5 dní na partnerskej univerzite a online časť.",
  },
  {
    id: 5,
    title: "BIP Sevilla, Španielsko – Accessible Tourism",
    type: "BIP",
    status: "Zatvorené",
    deadline: "9. 3. 2026",
    description: "Krátkodobý pobyt: 5 dní na partnerskej univerzite a online časť.",
  },
] as const;

export const partnerSchools = [
  { id: 1, name: "Universitat Politècnica de València", city: "Valencia", country: "Španielsko" },
  { id: 2, name: "Universidad de Granada", city: "Granada", country: "Španielsko" },
  { id: 3, name: "Universidade do Porto", city: "Porto", country: "Portugalsko" },
  { id: 4, name: "Politecnico di Milano", city: "Miláno", country: "Taliansko" },
  { id: 5, name: "Vysoké učení technické v Brně", city: "Brno", country: "Česko" },
];

export const requiredDocuments = [
  { id: "cv", title: "Životopis v angličtine", note: "Stručný životopis v anglickom jazyku." },
  {
    id: "motivation",
    title: "Motivačný list v angličtine",
    note: "Napíš, prečo chceš ísť na pobyt a čo ti prinesie.",
  },
  {
    id: "transcript",
    title: "Výpis známok potvrdený fakultou",
    note: "Výpis s váženým študijným priemerom.",
  },
  {
    id: "plan",
    title: "Predpokladaný študijný plán",
    note: "Predmety, ktoré chceš študovať na partnerskej škole.",
  },
  {
    id: "language",
    title: "Osvedčenie o jazykových znalostiach",
    note: "Jazykový certifikát alebo sebahodnotenie.",
  },
];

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
