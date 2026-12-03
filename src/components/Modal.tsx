import { useEffect, useRef } from "react";
import { Icon } from "./Icon";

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
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby={id}
        tabIndex={-1}
        ref={box}
      >
        <div className="sheet-handle" />
        <div className="sheet-head">
          <h2 id={id}>{title}</h2>
          <button className="icon-button" onClick={onClose} aria-label="Zavrieť">
            <Icon name="close" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
