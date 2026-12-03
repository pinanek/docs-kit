import footerIcons from "virtual:docskit/footer-icons";
import { site, url } from "../site.js";
import { MarkdownLink } from "../mdx/link.js";
import { GitHubIcon } from "./icons/github.js";
import styles from "./site-footer.module.css";

export function SiteFooter(): import("@solidjs/web").JSX.Element {
  return (
    <footer class={styles.footer} data-pagefind-ignore>
      <div class={styles.inner}>
        <p>{site.copyright}</p>
        <nav class={styles.navigation} aria-label="Footer">
          <ul class={styles.links}>
            {site.footerLinks.map((link) => {
              const Icon =
                link.icon === "github" ? GitHubIcon : link.icon && footerIcons[link.icon];

              return (
                <li>
                  {Icon ? (
                    <a
                      class={styles.iconLink}
                      href={url(link.href)}
                      aria-label={link.label}
                      title={link.label}
                    >
                      <Icon width={16} height={16} aria-hidden="true" />
                    </a>
                  ) : (
                    <MarkdownLink href={link.href}>{link.label}</MarkdownLink>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
