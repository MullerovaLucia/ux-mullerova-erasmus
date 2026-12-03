import { Button } from "konsta/react";

export const PrimaryButton = ({
  children,
  onClick,
  disabled,
  type = "button",
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
  className?: string;
}) => (
  <Button
    type={type}
    onClick={onClick}
    disabled={disabled}
    className={`primary-button ${className}`}
  >
    {children}
  </Button>
);
