"use client";

import { site, versions } from "../site.js";
import { Search } from "../features/search/search.js";
import { useCloseOnDesktop } from "../hooks/use-close-on-desktop.js";
import { Dialog } from "@base-ui/react/dialog";
import ArrowUpRight from "lucide-react/icons/arrow-up-right";
import Menu from "lucide-react/icons/menu";
import X from "lucide-react/icons/x";
import { useState } from "react";
import { ColorModeButton } from "./color-mode-button.js";
import { GitHubIcon } from "./icons/github.js";
import { Logo } from "./logo.js";
import { Link } from "./navigation-link.js";
import styles from "./site-nav.module.css";

const links = site.links;

function GitHubLink({ iconOnly = false }: { iconOnly?: boolean }) {
  if (!site.repository) return null;
  return (
    <a
      className={styles.link}
      href={site.repository}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${site.name} on GitHub (opens in a new tab)`}
      title="GitHub"
    >
      {iconOnly ? (
        <GitHubIcon width={20} height={20} />
      ) : (
        <>
          GitHub <ArrowUpRight size={12} aria-hidden="true" />
        </>
      )}
    </a>
  );
}

export function SiteNav(): import("react").JSX.Element {
  const [open, setOpen] = useState(false);

  useCloseOnDesktop(open, () => setOpen(false));

  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Main">
        {site.basePath !== versions.homeBasePath ? (
          <a className={styles.brand} href={versions.homeBasePath} aria-label={`${site.name} home`}>
            <Logo className={styles.logo} />
          </a>
        ) : (
          <Link className={styles.brand} to="/" aria-label={`${site.name} home`}>
            <Logo className={styles.logo} />
          </Link>
        )}
        <div className={styles.desktopLinks}>
          {links.map(({ href, label }) => (
            <Link key={href} className={styles.link} to={href}>
              {label}
            </Link>
          ))}
        </div>
        <div className={styles.links}>
          <Search />
          <div className={styles.desktopLinks}>
            <GitHubLink iconOnly />
            <ColorModeButton />
          </div>
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger className={styles.menuButton} aria-label="Open main menu">
              <Menu size={20} aria-hidden="true" />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Backdrop className={styles.backdrop} />
              <Dialog.Popup className={styles.popup}>
                <div className={styles.popupHeader}>
                  <Dialog.Title className={styles.popupTitle}>{site.name}</Dialog.Title>
                  <Dialog.Close className={styles.closeButton} aria-label="Close main menu">
                    <X size={20} aria-hidden="true" />
                  </Dialog.Close>
                </div>
                <nav className={styles.menuLinks} aria-label="Main menu">
                  {links.map(({ href, label }) => (
                    <Link
                      key={href}
                      className={styles.link}
                      to={href}
                      onClick={() => setOpen(false)}
                    >
                      {label}
                    </Link>
                  ))}
                  <GitHubLink />
                </nav>
                <div className={styles.menuFooter}>
                  <span>Color theme</span>
                  <ColorModeButton />
                </div>
              </Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </nav>
    </header>
  );
}
