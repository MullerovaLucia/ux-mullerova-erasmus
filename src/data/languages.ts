// Jazyky, v ktorých môže študent študovať (podľa krajín partnerských škôl FEI): [kód, SK, EN].
export const studyLanguages: [string, string, string][] = [
  ["en", "Angličtina", "English"],
  ["de", "Nemčina", "German"],
  ["fr", "Francúzština", "French"],
  ["es", "Španielčina", "Spanish"],
  ["it", "Taliančina", "Italian"],
  ["pt", "Portugalčina", "Portuguese"],
  ["pl", "Poľština", "Polish"],
  ["cs", "Čeština", "Czech"],
];

export const languageName = (code: string, lang: "sk" | "en" = "sk") => {
  const found = studyLanguages.find((l) => l[0] === code);
  return found ? (lang === "sk" ? found[1] : found[2]) : code;
};
