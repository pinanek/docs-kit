import { useNavigate } from "@solidjs/router";
import * as Combobox from "@kobalte/core/combobox";
import * as Dialog from "@kobalte/core/dialog";
import SearchIcon from "@lucide/solid/icons/search";
import X from "@lucide/solid/icons/x";
import { createEffect, createMemo, createSignal, onSettled } from "solid-js";
import { pagePath, url } from "../../site.js";
import type { SearchResult } from "./pagefind.js";
import { SearchHints } from "./search-results.js";
import styles from "./search.module.css";

export default function SearchContent(props: {
  close: () => void;
}): import("@solidjs/web").JSX.Element {
  let input: HTMLInputElement | undefined;
  onSettled(() => input?.focus());
  const navigate = useNavigate();
  const [query, setQuery] = createSignal("");
  const [attempt, setAttempt] = createSignal(0);
  const [response, setResponse] = createSignal<{ term: string; results: SearchResult[] | null }>();
  const term = createMemo(() => query().trim());
  const results = createMemo(() =>
    response()?.term === term() ? (response()?.results ?? []) : [],
  );
  const pending = () => Boolean(term() && response()?.term !== term());
  const failed = () => Boolean(term() && !pending() && response()?.results === null);

  createEffect(
    () => [term(), attempt()] as const,
    ([value]) => {
      if (!value) return;
      const controller = new AbortController();
      const timer = window.setTimeout(async () => {
        try {
          const { search } = await import("./pagefind.js");
          const matches = await search(value);
          if (!controller.signal.aborted) setResponse({ term: value, results: matches });
        } catch {
          if (!controller.signal.aborted) setResponse({ term: value, results: null });
        }
      }, 160);

      return () => {
        controller.abort();
        window.clearTimeout(timer);
      };
    },
  );

  return (
    <Combobox.Root<SearchResult>
      class={styles.combobox}
      options={results()}
      optionValue="url"
      optionTextValue={(item) => item.meta.title}
      defaultFilter={() => true}
      allowsEmptyCollection
      open
      onInputChange={setQuery}
      onChange={(result) => {
        if (!result) return;
        props.close();
        void navigate(url(pagePath(result.url)));
      }}
      itemComponent={(entry) => (
        <Combobox.Item item={entry.item} class={styles.result}>
          <Combobox.ItemLabel class={styles.resultTitle}>
            {entry.item.rawValue.meta.title}
          </Combobox.ItemLabel>
          <Combobox.ItemDescription class={styles.excerpt}>
            {entry.item.rawValue.excerpt}
          </Combobox.ItemDescription>
        </Combobox.Item>
      )}
    >
      <div class={styles.inputRow}>
        <SearchIcon size={20} aria-hidden="true" />
        <Combobox.Control class={styles.control}>
          <Combobox.Input
            ref={(element) => {
              input = element;
            }}
            class={styles.input}
            aria-label="Search documentation"
            placeholder="Search documentation…"
            autocomplete="off"
            autocapitalize="none"
            spellcheck={false}
            enterkeyhint="search"
          />
        </Combobox.Control>
        <Dialog.CloseButton class={styles.close} aria-label="Close search">
          <X size={20} aria-hidden="true" />
        </Dialog.CloseButton>
      </div>
      <output class={results().length ? styles.srOnly : styles.status} aria-live="polite">
        {!term()
          ? "Search guides and API reference."
          : pending()
            ? "Searching…"
            : failed()
              ? "Search couldn’t load. Try again."
              : results().length
                ? `${results().length} results`
                : `No results for “${term()}”. Try another term.`}
      </output>
      {failed() && (
        <button
          class={styles.retry}
          onClick={() => {
            setResponse(undefined);
            setAttempt((value) => value + 1);
          }}
        >
          Try again
        </button>
      )}
      <Combobox.Listbox
        class={styles.results}
        aria-label="Search results"
        aria-busy={pending() ? "true" : "false"}
      />
      <SearchHints />
    </Combobox.Root>
  );
}
