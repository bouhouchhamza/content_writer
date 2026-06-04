import type { ReactNode } from "react";

type WarningBoxProps = {
  children: ReactNode;
  title?: string;
};

export function WarningBox({
  children,
  title = "When to seek care"
}: WarningBoxProps) {
  return (
    <aside className="callout callout-warning">
      <strong>{title}</strong>
      <div>{children}</div>
    </aside>
  );
}
