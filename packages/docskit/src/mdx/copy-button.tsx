import { copyText } from "../lib/clipboard.js";
import Check from "@lucide/solid/icons/check";
import Copy from "@lucide/solid/icons/copy";
import TriangleAlert from "@lucide/solid/icons/triangle-exclamation-point";
import { createSignal, onSettled } from "solid-js";
import styles from "./code-block.module.css";

export function CopyButton(props: { text: string }): import("@solidjs/web").JSX.Element {
  const [state, setState] = createSignal<"idle" | "copying" | "copied" | "error">("idle");
  const [pointerCopy, setPointerCopy] = createSignal(false);
  let timer: ReturnType<typeof setTimeout> | undefined;
  let mounted = true;
  onSettled(() => () => {
    mounted = false;
    clearTimeout(timer);
  });

  const copy = async (event: MouseEvent) => {
    clearTimeout(timer);
    setPointerCopy(event.detail > 0);
    setState("copying");

    try {
      await copyText(props.text);
      if (!mounted) return;
      setState("copied");
    } catch {
      if (!mounted) return;
      setState("error");
    }

    timer = setTimeout(() => setState("idle"), 2000);
  };

  const label = () =>
    state() === "copied" ? "Copied" : state() === "error" ? "Copy failed. Try again" : "Copy code";

  return (
    <>
      <button
        type="button"
        class={styles.copyButton}
        onClick={copy}
        disabled={state() === "copying"}
        aria-label={label()}
        title={label()}
        data-copy-state={state()}
        data-pointer-copy={pointerCopy() || undefined}
      >
        <span class={`${styles.copyIcon} ${styles.copyIdle}`} aria-hidden="true">
          <Copy size={16} />
        </span>
        <span class={`${styles.copyIcon} ${styles.copyDone}`} aria-hidden="true">
          <Check size={16} />
        </span>
        {state() === "error" && (
          <span class={styles.copyIcon} aria-hidden="true">
            <TriangleAlert size={16} />
          </span>
        )}
      </button>
      <output class={styles.status}>
        {state() === "copied"
          ? "Code copied to clipboard"
          : state() === "error"
            ? "Could not copy code. Try again."
            : ""}
      </output>
    </>
  );
}
