import { useNavigate } from "react-router-dom";
import { useAppState } from "../state/AppState";
import { useLang } from "../state/Language";
import { Icon } from "./Icon";

// Ukazovateľ krokov prihlášky v páse s nadpisom: 1 Výber škôl — 2 Údaje — 3 Prílohy.
// Aktuálny krok je zvýraznený, hotové majú fajku. Na dostupný krok sa dá kliknúť.
export function ApplicationSteps({ current }: { current: 0 | 1 | 2 }) {
  const nav = useNavigate();
  const { t } = useLang();
  const s = useAppState();
  const complete = [s.schools.length === 3, s.dataComplete, Object.keys(s.documents).length === 5];
  const available = [true, complete[0], complete[0] && complete[1]];
  const steps = [
    { label: t("Výber škôl", "Schools"), to: "/prihlaska/skoly" },
    { label: t("Údaje", "Details"), to: "/prihlaska/udaje" },
    { label: t("Prílohy", "Attachments"), to: "/prihlaska/prilohy" },
  ];
  return (
    <ol className="app-steps" aria-label={t("Časti prihlášky", "Application parts")}>
      {steps.map((step, i) => {
        const state = i === current ? "current" : complete[i] ? "done" : "todo";
        const inner = (
          <>
            <span className="app-step-dot" aria-hidden="true">
              {state === "done" ? <Icon name="check" size={14} /> : i + 1}
            </span>
            <span className="app-step-label">{step.label}</span>
            {state === "done" && <span className="sr-only">{t("(hotové)", "(done)")}</span>}
          </>
        );
        return (
          <li key={step.to} className={`app-step ${state}`} aria-current={i === current ? "step" : undefined}>
            {i !== current && available[i] ? (
              <button type="button" onClick={() => nav(step.to)}>
                {inner}
              </button>
            ) : (
              <span>{inner}</span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
