import LinkIcon from "@lucide/solid/icons/link";
import { createUniqueId, omit } from "solid-js";
import { Dynamic, type ComponentProps } from "@solidjs/web";
import styles from "./prose.module.css";

type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

export function Heading(
  props: ComponentProps<"h2"> & { as: HeadingTag },
): import("@solidjs/web").JSX.Element {
  const attributes = omit(props, "as", "children", "class", "id");
  const labelId = createUniqueId();

  return (
    <Dynamic
      component={props.as}
      {...attributes}
      id={props.id}
      data-pagefind-meta={props.as === "h1" ? "title" : undefined}
      aria-labelledby={props["aria-labelledby"] ?? (props["aria-label"] ? undefined : labelId)}
      class={[styles.heading, props.class]}
    >
      {props.id && (
        <a
          class={styles.headingAnchor}
          href={`#${encodeURIComponent(props.id)}`}
          aria-label="Link to this heading"
        >
          <LinkIcon size={16} aria-hidden="true" />
        </a>
      )}
      <span id={labelId}>{props.children}</span>
    </Dynamic>
  );
}
