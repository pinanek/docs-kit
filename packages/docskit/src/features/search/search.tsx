"use client";

import { Kbd } from "../../components/kbd.js";
import type { SearchState } from "./search-results.js";
import { useKeyboardShortcuts } from "../../hooks/use-keyboard-shortcuts.js";
import { Autocomplete } from "@base-ui/react/autocomplete";
import { Dialog } from "@base-ui/react/dialog";
import SearchIcon from "lucide-react/icons/search";
import X from "lucide-react/icons/x";
import { type RefObject, useEffect, useRef, useState } from "react";
import styles from "./search.module.css";

const shortcut = "$mod+KeyK";

function SearchContent({
  inputRef,
  onNavigate,
}: {
  inputRef: RefObject<HTMLInputElement | null>;
  onNavigate: () => void;
}) {
  const [query, setQuery] = useState("");
  const [module, setModule] = useState<typeof import("./search-results.js") | "error">();
  const [state, setState] = useState<SearchState>({ query: "", results: [], status: "ready" });
  const term = query.trim();
  const pending = term !== "" && state.query !== term;
  const results = term && !pending && state.status === "ready" ? state.results : [];
  const Results = module === "error" ? undefined : module?.SearchResults;

  // Keep the input available for the dialog's initial focus while results load.
  useEffect(() => {
    let mounted = true;
    void import("./search-results.js").then(
      (loaded) => {
        if (mounted) setModule(loaded);
      },
      () => {
        if (mounted) setModule("error");
      },
    );
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <Autocomplete.Root
      items={results}
      value={query}
      onValueChange={setQuery}
      itemToStringValue={(item) => item.meta.title}
      filter={null}
      autoHighlight="always"
      inline
      open
    >
      <div className={styles.inputRow}>
        <SearchIcon size={20} aria-hidden="true" />
        <Autocomplete.Input
          ref={inputRef}
          className={styles.input}
          aria-label="Search documentation"
          placeholder="Search documentation…"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="search"
        />
        <Dialog.Close className={styles.close} aria-label="Close search">
          <X size={20} aria-hidden="true" />
        </Dialog.Close>
      </div>
      {Results ? (
        <Results
          term={term}
          state={state}
          results={results}
          onState={setState}
          onNavigate={onNavigate}
        />
      ) : (
        <output className={styles.status}>
          {module === "error"
            ? "Search couldn’t load. Reload the page to try again."
            : "Loading search…"}
        </output>
      )}
    </Autocomplete.Root>
  );
}

export function Search(): import("react").JSX.Element {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useKeyboardShortcuts(
    {
      [shortcut]: (event) => {
        event.preventDefault();
        setOpen((open) => !open);
      },
    },
    { allowInInputs: true },
  );

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        ref={trigger}
        className={styles.trigger}
        aria-label="Search documentation"
        aria-keyshortcuts="Meta+K Control+K"
      >
        <SearchIcon size={18} aria-hidden="true" />
        <span className={styles.triggerLabel}>Search docs…</span>
        <span className={styles.triggerKeys}>
          <Kbd shortcut={shortcut} />
        </span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className={styles.backdrop} />
        <Dialog.Popup className={styles.popup} initialFocus={input} finalFocus={trigger}>
          <Dialog.Title className={styles.srOnly}>Search documentation</Dialog.Title>
          <SearchContent inputRef={input} onNavigate={() => setOpen(false)} />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
