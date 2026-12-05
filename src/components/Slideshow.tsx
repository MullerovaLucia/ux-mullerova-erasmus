import { useEffect, useState } from "react";
import { useLang } from "../state/Language";

// Fotky v slideshow (vlastné fotky autorky, priečinok public/mesta).
// alt = popis pre čítačku obrazovky, caption = popis pod fotkou (miesto).
// Prvá je svetlá fotka (more), aby na tmavej úvodnej karte nesplývala.
const slides = [
  { src: "/mesta/foto5.jpg", alt: "Skalnaté pobrežie s tyrkysovým morom a piesočnou plážou", altEn: "A rocky coast with turquoise sea and a sandy beach", caption: "" },
  { src: "/mesta/foto1.jpg", alt: "Skalné veže v horách pri západe slnka", altEn: "Rock towers in the mountains at sunset", caption: "" },
  { src: "/mesta/foto3.jpg", alt: "Rieka s vŕbami a mostíkom na jeseň", altEn: "A river with willows and a small bridge in autumn", caption: "" },
  { src: "/mesta/foto4.jpg", alt: "Nočný pohľad na svetlá mesta z kopca", altEn: "Night view of city lights from a hill", caption: "" },
  { src: "/mesta/foto6.jpg", alt: "Horské údolie so svetlom slnka medzi oblakmi", altEn: "A mountain valley with sunlight breaking through the clouds", caption: "" },
];

// Vlastný komponent – iOS/Konsta slideshow nemá.
// Prístupnosť: tlačidlo Pozastaviť, ovládanie klávesnicou, pri vypnutých animáciách sa sám neposúva.
export function Slideshow({ className = "" }: { className?: string }) {
  const { t } = useLang();
  const reducedMotion =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(!reducedMotion);
  const go = (i: number) => setIndex((i + slides.length) % slides.length);

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => go(index + 1), 5000);
    return () => window.clearTimeout(t);
  }, [index, playing]);

  return (
    <section
      className={`slideshow ${className}`}
      aria-roledescription="slideshow"
      aria-label={t("Fotky z ciest", "Travel photos")}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(index - 1);
        if (e.key === "ArrowRight") go(index + 1);
      }}
    >
      {slides.map((s, i) => (
        <figure
          key={s.src}
          className={i === index ? "slide active" : "slide"}
          aria-hidden={i !== index}
          aria-roledescription={t("snímka", "slide")}
          aria-label={`${i + 1} ${t("z", "of")} ${slides.length}`}
        >
          <img src={s.src} alt={t(s.alt, s.altEn)} loading={i === 0 ? "eager" : "lazy"} />
          {s.caption && <figcaption>{s.caption}</figcaption>}
        </figure>
      ))}
      <div className="slide-controls">
        <button onClick={() => go(index - 1)} aria-label={t("Predchádzajúca fotka", "Previous photo")}>
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M15 6l-6 6 6 6" /></svg>
        </button>
        <div className="slide-dots">
          {slides.map((s, i) => (
            <button
              key={s.src}
              className={i === index ? "active" : ""}
              aria-label={`${t("Fotka", "Photo")} ${i + 1}`}
              aria-current={i === index}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <button onClick={() => go(index + 1)} aria-label={t("Ďalšia fotka", "Next photo")}>
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
        </button>
        <button
          onClick={() => setPlaying(!playing)}
          aria-label={playing ? t("Pozastaviť slideshow", "Pause slideshow") : t("Spustiť slideshow", "Play slideshow")}
        >
          <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span>
        </button>
      </div>
    </section>
  );
}
