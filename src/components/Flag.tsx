import { flagCode } from "../data/flags";

// Malá vlajka štátu. Je len ozdobná (alt=""), lebo názov krajiny je vždy napísaný vedľa nej.
export function Flag({ country, size = 20 }: { country: string; size?: number }) {
  const code = flagCode[country];
  if (!code) return null;
  return (
    <img
      className="flag"
      src={`/flags/${code}.svg`}
      alt=""
      width={size}
      height={Math.round((size * 3) / 4)}
      loading="lazy"
    />
  );
}
