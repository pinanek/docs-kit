import Check from "@lucide/solid/icons/check";
import Copy from "@lucide/solid/icons/copy";
import TriangleAlert from "@lucide/solid/icons/triangle-exclamation-point";
import { createSignal, onSettled } from "solid-js";
import { Dynamic } from "@solidjs/web";
import { copyText } from "../lib/clipboard.js";

export function CopyPageButton(props: { href: string }): import("@solidjs/web").JSX.Element {
  const [state, setState] = createSignal<"idle" | "copying" | "copied" | "error">("idle");
  let request: AbortController | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;
  onSettled(() => () => {
    request?.abort();
    clearTimeout(timer);
  });

  const copy = async () => {
    clearTimeout(timer);
    request?.abort();
    const controller = new AbortController();
    request = controller;
    setState("copying");

    try {
      const markdown = (async () => {
        const response = await fetch(props.href, { signal: controller.signal });
        if (!response.ok) throw new Error("Markdown is unavailable");
        return response.text();
      })();
      await copyText(markdown);
      if (controller.signal.aborted) return;
      setState("copied");
    } catch {
      if (controller.signal.aborted) return;
      setState("error");
    }
    timer = setTimeout(() => setState("idle"), 2500);
  };

  const icon = () => (state() === "copied" ? Check : state() === "error" ? TriangleAlert : Copy);
  const label = () =>
    state() === "copying"
      ? "Copying…"
      : state() === "copied"
        ? "Copied"
        : state() === "error"
          ? "Try again"
          : "Copy page";

  return (
    <>
      <button
        type="button"
        onClick={copy}
        disabled={state() === "copying"}
        aria-label={state() === "error" ? "Copy failed. Try copying the page again" : label()}
      >
        <Dynamic component={icon()} size={14} aria-hidden="true" />
        {label()}
      </button>
      <output class="docskit-page-actions-status">
        {state() === "copied"
          ? "Page copied as Markdown"
          : state() === "error"
            ? "Could not copy the page. Use the Markdown link to read or download it."
            : ""}
      </output>
    </>
  );
}
