import { useEffect, useRef } from "react";
import { Button, Sheet } from "konsta/react";
import { Icon } from "./Icon";
import { useLang } from "../state/Language";

// Okno vysúvané zdola (iOS „sheet“) – Konsta Sheet.
// Navyše: zameria sa naň klávesnica, zatvára sa klávesom Escape
// a po zatvorení sa fokus vráti na tlačidlo, ktoré ho otvorilo.
export function Modal({
  title,
  children,
  onClose,
  labelledBy,
}: {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
  labelledBy?: string;
}) {
  const { t } = useLang();
  const box = useRef<HTMLDivElement>(null);
  const previous = useRef<HTMLElement | null>(null);
  useEffect(() => {
    previous.current = document.activeElement as HTMLElement;
    box.current?.focus();
    const key = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      previous.current?.focus();
    };
  }, [onClose]);
  const id = labelledBy ?? "dialog-title";
  return (
    <Sheet
      opened
      onBackdropClick={onClose}
      className="app-sheet"
      role="dialog"
      aria-modal="true"
      aria-labelledby={id}
      tabIndex={-1}
      ref={box}
    >
      <div className="sheet-handle" />
      <div className="sheet-head">
        <h2 id={id}>{title}</h2>
        <Button clear inline small rounded onClick={onClose} aria-label={t("Zavrieť", "Close")}>
          <Icon name="close" />
        </Button>
      </div>
      <div className="sheet-body">{children}</div>
    </Sheet>
  );
}
