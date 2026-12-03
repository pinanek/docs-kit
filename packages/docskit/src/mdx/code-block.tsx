import { createMemo, omit } from "solid-js";
import type { ComponentProps } from "@solidjs/web";
import styles from "./code-block.module.css";
import { CopyButton } from "./copy-button.js";
import { languageName } from "./language-name.js";

interface CodeBlockProps extends ComponentProps<"pre"> {
  "data-code"?: string;
  "data-language"?: string;
  "data-title"?: string;
}

export function CodeBlock(props: CodeBlockProps): import("@solidjs/web").JSX.Element {
  const attributes = omit(props, "children", "class", "data-code", "data-language", "data-title");
  const title = () => props["data-title"];
  const label = createMemo(() => languageName(props["data-language"] ?? "text"));

  return (
    <figure class={styles.block} aria-label={title() ?? `${label()} code`}>
      <figcaption class={styles.header}>
        <span class={styles.title} title={title()}>
          {title()}
        </span>
        <span class={styles.language}>{label()}</span>
      </figcaption>
      <div class={styles.body}>
        <CopyButton text={props["data-code"] ?? ""} />
        <pre {...attributes} class={[styles.pre, props.class]} tabindex={0}>
          {props.children}
        </pre>
      </div>
    </figure>
  );
}
