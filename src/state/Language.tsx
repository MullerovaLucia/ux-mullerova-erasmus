import { createContext, useContext, useEffect, useState } from "react";

// Jazyk aplikácie: slovenčina (predvolená) alebo angličtina.
export type Lang = "sk" | "en";

type LanguageContext = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  // t("slovenský text", "English text") vráti text v aktuálnom jazyku.
  t: (sk: string, en: string) => string;
};

const Context = createContext<LanguageContext | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Zvolený jazyk si prehliadač zapamätá (localStorage), aby ostal aj po obnovení stránky.
  const [lang, setLang] = useState<Lang>(() => {
    try {
      return localStorage.getItem("lang") === "en" ? "en" : "sk";
    } catch {
      return "sk";
    }
  });
  // Atribút lang na <html> – čítačka obrazovky potom číta správnym jazykom.
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("lang", lang);
    } catch {
      /* úložisko nie je dostupné – jazyk sa len nezapamätá */
    }
  }, [lang]);
  const t = (sk: string, en: string) => (lang === "sk" ? sk : en);
  return <Context.Provider value={{ lang, setLang, t }}>{children}</Context.Provider>;
}

export function useLang() {
  const value = useContext(Context);
  if (!value) throw new Error("useLang musí byť vnútri LanguageProvider");
  return value;
}
