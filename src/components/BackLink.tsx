import { useNavigate } from "react-router-dom";
import { Button } from "konsta/react";

// Tlačidlo „Späť“ v štýle iOS (šípka ‹ a modrý text).
export const BackLink = ({ to, children }: { to: string; children: React.ReactNode }) => {
  const nav = useNavigate();
  return (
    <Button clear inline small className="back-link" onClick={() => nav(to)}>
      ‹ {children}
    </Button>
  );
};
