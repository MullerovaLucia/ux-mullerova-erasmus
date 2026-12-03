export function Flag({ country }: { country: string }) {
  const colors =
    country === "Portugalsko" ? ["#15803d", "#ef4444"] : ["#ef4444", "#facc15", "#ef4444"];
  return (
    <span className="flag" aria-label={`Vlajka: ${country}`}>
      {colors.map((c, i) => (
        <i key={i} style={{ background: c }} />
      ))}
    </span>
  );
}
