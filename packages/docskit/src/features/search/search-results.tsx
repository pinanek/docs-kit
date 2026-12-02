import { Kbd } from "../../components/kbd.js";
import { Link } from "../../components/navigation-link.js";
import { search, type SearchResult } from "./pagefind.js";
import { Autocomplete } from "@base-ui/react/autocomplete";
import ArrowDown from "lucide-react/icons/arrow-down";
import ArrowUp from "lucide-react/icons/arrow-up";
import CornerDownLeft from "lucide-react/icons/corner-down-left";
import { useEffect, useState } from "react";
import styles from "./search.module.css";

export type SearchState = { query: string; results: SearchResult[]; status: "ready" | "error" };

export function SearchResults({
  term,
  state,
  results,
  onState,
  onNavigate,
}: {
  term: string;
  state: SearchState;
  results: SearchResult[];
  onState: (state: SearchState) => void;
  onNavigate: () => void;
}): import("react").JSX.Element {
  const [attempt, setAttempt] = useState(0);
  const pending = term !== "" && state.query !== term;

  useEffect(() => {
    if (!term) return;

    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      search(term).then(
        (results) => {
          if (!controller.signal.aborted) onState({ query: term, results, status: "ready" });
        },
        () => {
          if (!controller.signal.aborted) onState({ query: term, results: [], status: "error" });
        },
      );
    }, 160);

    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [term, attempt, onState]);

  const message = !term
    ? "Search guides and API reference."
    : pending
      ? "Searching…"
      : state.status === "error"
        ? "Search couldn’t load. Try again."
        : results.length === 0
          ? `No results for “${term}”. Try another term.`
          : `${results.length} results`;

  return (
    <>
      <Autocomplete.Status className={results.length > 0 ? styles.srOnly : styles.status}>
        {message}
      </Autocomplete.Status>
      {term && !pending && state.status === "error" && (
        <button
          className={styles.retry}
          onClick={() => {
            onState({ query: "", results: [], status: "ready" });
            setAttempt((attempt) => attempt + 1);
          }}
        >
          Try again
        </button>
      )}
      <Autocomplete.List className={styles.results} aria-label="Search results" aria-busy={pending}>
        {(result: SearchResult) => (
          <Autocomplete.Item
            key={result.url}
            value={result}
            className={styles.result}
            render={(props) => (
              <Link {...props} to={result.url}>
                {props.children}
              </Link>
            )}
            onClick={onNavigate}
          >
            <span className={styles.resultTitle}>{result.meta.title}</span>
            <span className={styles.excerpt}>{result.excerpt}</span>
          </Autocomplete.Item>
        )}
      </Autocomplete.List>
      <div className={styles.footer} aria-hidden="true">
        <span>
          <ArrowUp size={12} />
          <ArrowDown size={12} /> Navigate
        </span>
        <span>
          <CornerDownLeft size={12} /> Open
        </span>
        <span className={styles.escape}>
          <Kbd shortcut="Esc" /> Close
        </span>
      </div>
    </>
  );
}
