import { site } from "../site.js";
import { Search } from "../features/search/search.js";
import { useCloseOnDesktop } from "../hooks/use-close-on-desktop.js";
import * as Dialog from "@kobalte/core/dialog";
import ArrowUpRight from "@lucide/solid/icons/arrow-up-right";
import Menu from "@lucide/solid/icons/menu";
import X from "@lucide/solid/icons/x";
import { createSignal } from "solid-js";
import { ColorModeButton } from "./color-mode-button.js";
import { GitHubIcon } from "./icons/github.js";
import { Logo } from "./logo.js";
import { Link } from "./navigation-link.js";
import styles from "./site-nav.module.css";

const links = site.links;

function GitHubLink(props: { iconOnly?: boolean }) {
  if (!site.repository) return null;
  return (
    <a
      class={styles.link}
      href={site.repository}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${site.name} on GitHub (opens in a new tab)`}
      title="GitHub"
    >
      {props.iconOnly ? (
        <GitHubIcon width={20} height={20} />
      ) : (
        <>
          GitHub <ArrowUpRight size={12} aria-hidden="true" />
        </>
      )}
    </a>
  );
}

export function SiteNav(): import("@solidjs/web").JSX.Element {
  const [open, setOpen] = createSignal(false);

  useCloseOnDesktop(open, () => setOpen(false));

  return (
    <header class={styles.header}>
      <nav class={styles.nav} aria-label="Main">
        <Link class={styles.brand} to="/" aria-label={`${site.name} home`}>
          <Logo class={styles.logo} />
        </Link>
        <div class={styles.desktopLinks}>
          {links.map(({ href, label }) => (
            <Link class={styles.link} to={href}>
              {label}
            </Link>
          ))}
        </div>
        <div class={styles.links}>
          <Search />
          <div class={styles.desktopLinks}>
            <GitHubLink iconOnly />
            <ColorModeButton />
          </div>
          <Dialog.Root open={open()} onOpenChange={setOpen}>
            <Dialog.Trigger class={styles.menuButton} aria-label="Open main menu">
              <Menu size={20} aria-hidden="true" />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay class={styles.backdrop} />
              <Dialog.Content class={styles.popup}>
                <div class={styles.popupHeader}>
                  <Dialog.Title class={styles.popupTitle}>{site.name}</Dialog.Title>
                  <Dialog.CloseButton class={styles.closeButton} aria-label="Close main menu">
                    <X size={20} aria-hidden="true" />
                  </Dialog.CloseButton>
                </div>
                <nav class={styles.menuLinks} aria-label="Main menu">
                  {links.map(({ href, label }) => (
                    <Link class={styles.link} to={href} onClick={() => setOpen(false)}>
                      {label}
                    </Link>
                  ))}
                  <GitHubLink />
                </nav>
                <div class={styles.menuFooter}>
                  <span>Color theme</span>
                  <ColorModeButton />
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </nav>
    </header>
  );
}
