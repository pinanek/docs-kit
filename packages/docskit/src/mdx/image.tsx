import { url } from "../site.js";
import type { ComponentProps } from "react";
import styles from "./prose.module.css";

export function Image({
  className,
  alt,
  src,
  ...props
}: ComponentProps<"img">): import("react").JSX.Element {
  return (
    <img
      src={typeof src === "string" ? url(src) : src}
      alt={alt ?? ""}
      loading="lazy"
      decoding="async"
      {...props}
      className={[styles.image, className].filter(Boolean).join(" ")}
    />
  );
}
