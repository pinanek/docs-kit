import { omit } from "solid-js";
import { url } from "../site.js";
import type { ComponentProps } from "@solidjs/web";
import styles from "./prose.module.css";

export function Image(props: ComponentProps<"img">): import("@solidjs/web").JSX.Element {
  const attributes = omit(props, "class", "alt", "src");
  return (
    <img
      src={typeof props.src === "string" ? url(props.src) : props.src}
      alt={props.alt ?? ""}
      loading="lazy"
      decoding="async"
      {...attributes}
      class={[styles.image, props.class]}
    />
  );
}
