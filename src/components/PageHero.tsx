import { BackLink } from "./BackLink";

export const PageHero = ({
  eyebrow,
  title,
  subtitle,
  back,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: React.ReactNode;
  back?: { to: string; label: string };
}) => (
  <section className="page-hero">
    <div className="content">
      {back && <BackLink to={back.to}>{back.label}</BackLink>}
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      {subtitle && <div className="hero-subtitle">{subtitle}</div>}
    </div>
  </section>
);
