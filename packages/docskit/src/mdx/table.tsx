import type { ComponentProps } from "react";

export function Table({
  className,
  ...props
}: ComponentProps<"table">): import("react").JSX.Element {
  return (
    <section
      className="docskit-table-container"
      tabIndex={0}
      aria-label={props["aria-label"] ?? "Table"}
    >
      <table {...props} className={["docskit-table", className].filter(Boolean).join(" ")} />
    </section>
  );
}
