import { createMemo, Show } from "solid-js";
import { Link } from "../../components/navigation-link.js";
import ArrowLeft from "@lucide/solid/icons/arrow-left";
import ArrowRight from "@lucide/solid/icons/arrow-right";
import styles from "./footer.module.css";
import { flattenNavigation } from "../../config.js";
import { apiSections, sections } from "./navigation.js";

const docsPages = flattenNavigation(sections);
const apiPages = flattenNavigation(apiSections);

export function DocsFooter(props: { path: string }): import("@solidjs/web").JSX.Element | null {
  const pages = () => (props.path.startsWith("/api-references/") ? apiPages : docsPages);
  const index = createMemo(() => pages().findIndex((page) => page.href === props.path));
  const previous = () => pages()[index() - 1];
  const next = () => pages()[index() + 1];

  return (
    <Show when={index() >= 0}>
      <footer class={styles.footer} data-pagefind-ignore>
        <nav class={styles.navigation} aria-label="Page navigation">
          <Show when={previous()}>
            {(page) => (
              <Link class={styles.link} to={page().href} rel="prev">
                <ArrowLeft size={16} aria-hidden="true" />
                <span class={styles.text}>
                  <span class={styles.direction}>Previous</span>
                  <span class={styles.title}>{page().label}</span>
                </span>
              </Link>
            )}
          </Show>
          <Show when={next()}>
            {(page) => (
              <Link class={`${styles.link} ${styles.next}`} to={page().href} rel="next">
                <span class={styles.text}>
                  <span class={styles.direction}>Next</span>
                  <span class={styles.title}>{page().label}</span>
                </span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            )}
          </Show>
        </nav>
      </footer>
    </Show>
  );
}
