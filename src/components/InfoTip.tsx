import { Icon } from "./Icon";

export const InfoTip = ({ children }: { children: React.ReactNode }) => (
  <span className="info-tip" tabIndex={0}>
    <Icon name="info" size={17} />
    <span role="tooltip">{children}</span>
  </span>
);
