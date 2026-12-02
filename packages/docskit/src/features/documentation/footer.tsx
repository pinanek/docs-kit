import { Link } from "../../components/navigation-link.js";
import ArrowLeft from "lucide-react/icons/arrow-left";
import ArrowRight from "lucide-react/icons/arrow-right";
import styles from "./footer.module.css";
import { flattenNavigation } from "../../config.js";
import { apiSections, sections } from "./navigation.js";

export function DocsFooter({ path }: { path: string }): import("react").JSX.Element | null {
  const pages = flattenNavigation(path.startsWith("/api-references/") ? apiSections : sections);
  const index = pages.findIndex((page) => page.href === path);
  if (index === -1) return null;

  const previous = pages[index - 1];
  const next = pages[index + 1];

  return (
    <footer className={styles.footer} data-pagefind-ignore>
      <nav className={styles.navigation} aria-label="Page navigation">
        {previous && (
          <Link className={styles.link} to={previous.href} rel="prev">
            <ArrowLeft size={16} aria-hidden="true" />
            <span className={styles.text}>
              <span className={styles.direction}>Previous</span>
              <span className={styles.title}>{previous.label}</span>
            </span>
          </Link>
        )}
        {next && (
          <Link className={`${styles.link} ${styles.next}`} to={next.href} rel="next">
            <span className={styles.text}>
              <span className={styles.direction}>Next</span>
              <span className={styles.title}>{next.label}</span>
            </span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        )}
      </nav>
    </footer>
  );
}
