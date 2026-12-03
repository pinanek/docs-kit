import { createMemo, omit } from "solid-js";
import { url } from "../site.js";
import { Link } from "../components/navigation-link.js";
import ArrowUpRight from "@lucide/solid/icons/arrow-up-right";
import type { ComponentProps } from "@solidjs/web";
import styles from "./prose.module.css";

export function MarkdownLink(props: ComponentProps<"a">): import("@solidjs/web").JSX.Element {
  const attributes = omit(props, "children", "class", "href");
  const href = createMemo(() => {
    const value = props.href;
    return typeof value === "string" ? value || undefined : undefined;
  });
  const external = createMemo(() => /^(?:https?:)?\/\//i.test(href() ?? ""));
  const asset = createMemo(() => {
    const target = href();
    return Boolean(target?.startsWith("/") && /\.[a-z\d]+(?:[?#]|$)/i.test(target));
  });
  const internal = createMemo(() => {
    const target = href();
    const { download, target: linkTarget } = props;
    return (
      Boolean(target) &&
      !asset() &&
      !/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(target ?? "") &&
      (download === undefined || download === null || download === false) &&
      (typeof linkTarget !== "string" || linkTarget.toLowerCase() === "_self")
    );
  });

  const content = () => (
    <>
      <span class={styles.linkLabel}>{props.children}</span>
      {external() && <ArrowUpRight class={styles.externalIcon!} size={12} aria-hidden="true" />}
    </>
  );

  return (
    <>
      {internal() ? (
        <Link {...attributes} to={href()!} class={[styles.link, props.class]}>
          {content()}
        </Link>
      ) : (
        <a
          {...attributes}
          href={asset() ? url(href()!) : href()}
          class={[href() && styles.link, props.class]}
          target={external() ? "_blank" : props.target}
          rel={
            external() ? [props.rel, "noopener noreferrer"].filter(Boolean).join(" ") : props.rel
          }
        >
          {href() ? content() : props.children}
        </a>
      )}
    </>
  );
}
