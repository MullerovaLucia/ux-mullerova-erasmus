import { useNavigate } from "react-router-dom";

export const BackLink = ({ to, children }: { to: string; children: React.ReactNode }) => {
  const nav = useNavigate();
  return (
    <button className="back-link" onClick={() => nav(to)}>
      ‹ {children}
    </button>
  );
};
