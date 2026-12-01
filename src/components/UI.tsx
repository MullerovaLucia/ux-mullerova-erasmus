import { useEffect, useRef } from "react";

export function Icon({
  name,
  size = 20,
}: {
  name:
    | "home"
    | "list"
    | "doc"
    | "bell"
    | "chevron"
    | "check"
    | "info"
    | "upload"
    | "mail"
    | "calendar"
    | "close"
    | "plane"
    | "edit";
  size?: number;
}) {
  const paths: Record<string, React.ReactNode> = {
    home: (
      <>
        <path d="M3 11 12 4l9 7" />
        <path d="M5 10v10h14V10M9 20v-6h6v6" />
      </>
    ),
    list: (
      <>
        <path d="M8 6h13M8 12h13M8 18h13" />
        <path d="M3 6h.01M3 12h.01M3 18h.01" />
      </>
    ),
    doc: (
      <>
        <path d="M6 2h8l4 4v16H6z" />
        <path d="M14 2v5h5M9 13h6M9 17h6" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M10 21h4" />
      </>
    ),
    chevron: <path d="m9 18 6-6-6-6" />,
    check: <path d="m5 12 4 4L19 6" />,
    info: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v6M12 7h.01" />
      </>
    ),
    upload: (
      <>
        <path d="M12 16V4M7 9l5-5 5 5" />
        <path d="M4 15v5h16v-5" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="3" />
        <path d="M8 3v4M16 3v4M3 10h18" />
      </>
    ),
    close: <path d="M6 6l12 12M18 6 6 18" />,
    plane: (
      <>
        <path d="m2 16 20-8-8 14-2-8z" />
        <path d="m12 14 10-6" />
      </>
    ),
    edit: (
      <>
        <path d="m4 20 4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10z" />
        <path d="m14 7 3 3" />
      </>
    ),
  };
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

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

export function CityIllustration({ small = false }: { small?: boolean }) {
  return (
    <svg
      className={small ? "city-art small" : "city-art"}
      viewBox="0 0 520 220"
      role="img"
      aria-label={small ? "Ilustrácia partnerského mesta" : "Ilustrácia mesta s lietadlom"}
    >
      <defs>
        <linearGradient id="sky" x1="0" x2="1">
          <stop stopColor="#dff0ff" />
          <stop offset="1" stopColor="#f2e9ff" />
        </linearGradient>
      </defs>
      <rect width="520" height="220" rx="26" fill="url(#sky)" />
      <circle cx="430" cy="52" r="25" fill="#ffcc5c" />
      <path
        d="M0 170c82-55 132-18 200-60 68-42 111 42 190 2 58-30 95-12 130 6v102H0z"
        fill="#9ed7b2"
      />
      <path d="M0 184h520v36H0z" fill="#70b8ed" />
      <g fill="#fff">
        <path d="M72 116h70v68H72z" />
        <path d="M153 87h78v97h-78z" />
        <path d="M244 126h92v58h-92z" />
        <path d="M350 98h78v86h-78z" />
      </g>
      <g fill="#007aff">
        <path d="M82 132h15v18H82zM108 132h15v18h-15zM169 106h17v20h-17zM196 106h17v20h-17zM367 115h17v20h-17zM396 115h17v20h-17z" />
      </g>
      <g
        transform="translate(290 36) rotate(-10)"
        fill="none"
        stroke="#007aff"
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
