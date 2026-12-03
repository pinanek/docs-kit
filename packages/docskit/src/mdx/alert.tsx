import type { JSX } from "@solidjs/web";

const labels = {
  note: "Note",
  tip: "Tip",
  important: "Important",
  warning: "Warning",
  caution: "Caution",
};

export function Alert(props: {
  kind: keyof typeof labels;
  children: JSX.Element;
}): import("@solidjs/web").JSX.Element {
  return (
    <aside class="docskit-alert" data-kind={props.kind} aria-label={labels[props.kind]}>
      <div class="docskit-alert-header">{labels[props.kind]}</div>
      <div class="docskit-alert-content">{props.children}</div>
    </aside>
  );
}
