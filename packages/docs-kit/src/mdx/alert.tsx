import type { ReactNode } from "react";

const labels = {
  note: "Note",
  tip: "Tip",
  important: "Important",
  warning: "Warning",
  caution: "Caution",
};

export function Alert({
  kind,
  children,
}: {
  kind: keyof typeof labels;
  children: ReactNode;
}): import("react").JSX.Element {
  return (
    <aside className="docs-kit-alert" data-kind={kind} aria-label={labels[kind]}>
      <div className="docs-kit-alert-header">{labels[kind]}</div>
      <div className="docs-kit-alert-content">{children}</div>
    </aside>
  );
}
