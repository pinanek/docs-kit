import { icons as lucideIcons } from "lucide-react";
import type { FooterLink } from "../config.js";
import { site, url } from "../site.js";
import { MarkdownLink } from "../mdx/link.js";
import { GitHubIcon } from "./icons/github.js";
import styles from "./site-footer.module.css";

function FooterItem({ link }: { link: FooterLink }) {
  const Icon =
    link.icon === "github"
      ? GitHubIcon
      : link.icon && Object.hasOwn(lucideIcons, link.icon)
        ? lucideIcons[link.icon as keyof typeof lucideIcons]
        : undefined;

  return Icon ? (
    <a className={styles.iconLink} href={url(link.href)} aria-label={link.label} title={link.label}>
      <Icon width={16} height={16} aria-hidden="true" />
    </a>
  ) : (
    <MarkdownLink href={link.href}>{link.label}</MarkdownLink>
  );
}

export function SiteFooter(): import("react").JSX.Element {
  return (
    <footer className={styles.footer} data-pagefind-ignore>
      <div className={styles.inner}>
        <p>{site.copyright}</p>
        <nav className={styles.navigation} aria-label="Footer">
          <ul className={styles.links}>
            {site.footerLinks.map((link) => (
              <li key={link.href}>
                <FooterItem link={link} />
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
