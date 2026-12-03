import * as Dialog from "@kobalte/core/dialog";
import SearchIcon from "@lucide/solid/icons/search";
import { createSignal, lazy, Loading } from "solid-js";
import { Kbd } from "../../components/kbd.js";
import { useKeyboardShortcuts } from "../../hooks/use-keyboard-shortcuts.js";
import styles from "./search.module.css";

const SearchContent = lazy(() => import("./search-content.js"));
const shortcut = "$mod+KeyK";

export function Search(): import("@solidjs/web").JSX.Element {
  const [open, setOpen] = createSignal(false);
  let dialog: HTMLElement | undefined;

  useKeyboardShortcuts(
    {
      [shortcut]: (event) => {
        event.preventDefault();
        setOpen((value) => !value);
      },
    },
    { allowInInputs: true },
  );

  return (
    <Dialog.Root open={open()} onOpenChange={setOpen}>
      <Dialog.Trigger
        class={styles.trigger}
        aria-label="Search documentation"
        aria-keyshortcuts="Meta+K Control+K"
      >
        <SearchIcon size={18} aria-hidden="true" />
        <span class={styles.triggerLabel}>Search docs…</span>
        <span class={styles.triggerKeys}>
          <Kbd shortcut={shortcut} />
        </span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay class={styles.backdrop} />
        <Dialog.Content
          class={styles.popup}
          ref={(element) => {
            dialog = element;
          }}
          onOpenAutoFocus={(event) => {
            const input = dialog?.querySelector<HTMLInputElement>("input[role=combobox]");
            if (!input) return;
            event.preventDefault();
            input.focus();
          }}
        >
          <Dialog.Title class={styles.srOnly}>Search documentation</Dialog.Title>
          <Loading fallback={<output class={styles.status}>Loading search…</output>}>
            <SearchContent close={() => setOpen(false)} />
          </Loading>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
