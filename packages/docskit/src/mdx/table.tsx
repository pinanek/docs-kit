import { omit } from "solid-js";
import type { ComponentProps } from "@solidjs/web";

export function Table(props: ComponentProps<"table">): import("@solidjs/web").JSX.Element {
  const attributes = omit(props, "class");
  return (
    <section
      class="docskit-table-container"
      tabindex={0}
      aria-label={props["aria-label"] ?? "Table"}
    >
      <table {...attributes} class={["docskit-table", props.class]} />
    </section>
  );
}
