import { useLang } from "../state/Language";

// Prepínač jazyka SK | EN. Aktívny jazyk je zvýraznený a má aria-pressed.
export function LanguageSwitch({ className = "language" }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div className={`${className} language-switch`} role="group" aria-label="Jazyk / Language">
      <button
        type="button"
        lang="sk"
        aria-pressed={lang === "sk"}
        aria-label="Slovenčina"
        onClick={() => setLang("sk")}
      >
        SK
      </button>
      <span aria-hidden="true">|</span>
      <button
        type="button"
        lang="en"
        aria-pressed={lang === "en"}
        aria-label="English"
        onClick={() => setLang("en")}
      >
        EN
      </button>
    </div>
  );
}
