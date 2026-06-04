import type { ReactNode } from "react";

type InfoBoxProps = {
  children: ReactNode;
  title?: string;
};

export function InfoBox({ children, title = "Helpful context" }: InfoBoxProps) {
  return (
    <aside className="callout callout-info">
      <strong>{title}</strong>
      <div>{children}</div>
    </aside>
  );
}
