import "../styles/navigation-progress.css";
import { useIsRouting } from "@solidjs/router";
import { createEffect, omit } from "solid-js";
import type { ComponentProps } from "@solidjs/web";
import { pagePath, url } from "../site.js";
import { finishProgress, startProgress } from "../lib/nprogress.js";

export interface LinkProps extends Omit<ComponentProps<"a">, "href"> {
  to: string;
}

export function NavigationProgress(): null {
  const pending = useIsRouting();
  createEffect(pending, (active) => {
    if (!active) return;
    startProgress();
    return finishProgress;
  });
  return null;
}

export function Link(props: LinkProps): import("@solidjs/web").JSX.Element {
  const attributes = omit(props, "to", "children");
  return (
    <a {...attributes} href={url(pagePath(props.to))}>
      {props.children}
    </a>
  );
}
