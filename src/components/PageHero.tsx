import { BackLink } from "./BackLink";

export const PageHero = ({
  eyebrow,
  title,
  subtitle,
  back,
  aside,
  compact = true,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: React.ReactNode;
  back?: { to: string; label: string };
  // aside = obsah vpravo v páse (napr. ukazovateľ krokov prihlášky)
  aside?: React.ReactNode;
  // compact = nižší pás s nadpisom (napr. Destinácie, kde má byť celá mapa hneď viditeľná)
  compact?: boolean;
}) => (
  <section className={compact ? "page-hero compact" : "page-hero"}>
    <div className="content">
      {back && <BackLink to={back.to}>{back.label}</BackLink>}
      <div className={aside ? "hero-row" : undefined}>
        <div>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1>{title}</h1>
          {subtitle && <div className="hero-subtitle">{subtitle}</div>}
        </div>
        {aside}
      </div>
    </div>
  </section>
);
