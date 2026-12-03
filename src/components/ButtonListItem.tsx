import { ListItem } from "konsta/react";
import type { ComponentProps } from "react";

// Položka zoznamu (Konsta ListItem), na ktorú sa dá kliknúť aj ju vybrať klávesnicou.
// Konsta by bez `href` vykreslila <a> bez odkazu (nedá sa naň dostať Tabom),
// preto ako klikateľnú časť použijeme skutočné tlačidlo <button>.
type Props = Omit<ComponentProps<typeof ListItem>, "onClick" | "link" | "linkComponent"> & {
  onClick: () => void;
  expanded?: boolean;
  pressed?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
};

export function ButtonListItem({ onClick, expanded, pressed, disabled, ariaLabel, linkProps, className = "", ...props }: Props) {
  return (
    <ListItem
      {...props}
      className={`button-item ${className}`}
      link
      linkComponent="button"
      linkProps={{
        type: "button",
        onClick,
        disabled,
        "aria-expanded": expanded,
        "aria-pressed": pressed,
        "aria-label": ariaLabel,
        ...linkProps,
      }}
    />
  );
}
