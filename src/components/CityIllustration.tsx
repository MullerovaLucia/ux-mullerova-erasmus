import { useLang } from "../state/Language";
export function CityIllustration({ small = false }: { small?: boolean }) {
  const { t } = useLang();
  return (
    <svg
      className={small ? "city-art small" : "city-art"}
      viewBox="0 0 520 220"
      role="img"
      aria-label={small ? t("Ilustrácia partnerského mesta", "Illustration of a partner city") : t("Ilustrácia mesta s lietadlom", "Illustration of a city with a plane")}
    >
      <defs>
        <linearGradient id="sky" x1="0" x2="1">
          <stop stopColor="#fbf1e6" />
          <stop offset="1" stopColor="#f4e6d8" />
        </linearGradient>
      </defs>
      <rect width="520" height="220" rx="26" fill="url(#sky)" />
      <circle cx="430" cy="52" r="25" fill="#ffcc5c" />
      <path
        d="M0 170c82-55 132-18 200-60 68-42 111 42 190 2 58-30 95-12 130 6v102H0z"
        fill="#c3cfa5"
      />
      <path d="M0 184h520v36H0z" fill="#cfa77c" />
      <g fill="#fff">
        <path d="M72 116h70v68H72z" />
        <path d="M153 87h78v97h-78z" />
        <path d="M244 126h92v58h-92z" />
        <path d="M350 98h78v86h-78z" />
      </g>
      <g fill="#8b5e34">
        <path d="M82 132h15v18H82zM108 132h15v18h-15zM169 106h17v20h-17zM196 106h17v20h-17zM367 115h17v20h-17zM396 115h17v20h-17z" />
      </g>
      <g
        transform="translate(290 36) rotate(-10)"
        fill="none"
        stroke="#8b5e34"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m0 28 75-25-28 49-9-25z" />
        <path d="M38 27 75 3" />
      </g>
    </svg>
  );
}
