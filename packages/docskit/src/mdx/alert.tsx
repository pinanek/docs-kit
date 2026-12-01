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
    <aside className="docskit-alert" data-kind={kind} aria-label={labels[kind]}>
      <div className="docskit-alert-header">{labels[kind]}</div>
      <div className="docskit-alert-content">{children}</div>
    </aside>
  );
}
