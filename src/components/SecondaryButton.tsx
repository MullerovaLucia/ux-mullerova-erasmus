import { Button } from "konsta/react";

// Druhé (menej dôležité) tlačidlo: Konsta Button v tónovanom štýle iOS.
export const SecondaryButton = ({
  children,
  onClick,
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) => (
  <Button tonal rounded large inline onClick={onClick} className={className}>
    {children}
  </Button>
);

// Textové tlačidlo bez pozadia (napr. „Pozrieť výzvy bez prihlásenia“).
export const TextButton = ({
  children,
  onClick,
  danger = false,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  danger?: boolean;
}) => (
  <Button
    clear
    inline
    onClick={onClick}
    colors={danger ? { textIos: "text-red-500" } : undefined}
  >
    {children}
  </Button>
);
