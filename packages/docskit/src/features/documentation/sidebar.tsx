import { Link } from "../../components/navigation-link.js";
import type { TocItem } from "./types.js";
import { useCloseOnDesktop } from "../../hooks/use-close-on-desktop.js";
import { isPointerActivation } from "../../lib/pointer-activation.js";
import * as Collapsible from "@kobalte/core/collapsible";
import * as Dialog from "@kobalte/core/dialog";
import ChevronRight from "@lucide/solid/icons/chevron-right";
import Menu from "@lucide/solid/icons/menu";
import X from "@lucide/solid/icons/x";
import { createMemo, createSignal, For } from "solid-js";
import { apiSections, type Group, type Item, sections } from "./navigation.js";
import styles from "./sidebar.module.css";
import { DocsToc } from "./toc.js";

type ItemProps = {
  item: Item;
  path: string;
  onNavigate?: (() => void) | undefined;
};

function containsPath(item: Item, path: string): boolean {
  return "items" in item
    ? item.items.some((child) => containsPath(child, path))
    : path === item.href ||
        (item.href !== "/docs/" && item.href !== "/api-references/" && path.startsWith(item.href));
}

function SidebarGroup(props: ItemProps & { item: Group }) {
  const active = createMemo(() => containsPath(props.item, props.path));
  const [open, setOpen] = createSignal(active);
  return (
    <Collapsible.Root open={open()} onOpenChange={setOpen}>
      <Collapsible.Trigger class={styles.trigger} data-active={active() || undefined}>
        <ChevronRight class={styles.chevron!} size={14} aria-hidden="true" />
        {props.item.label}
      </Collapsible.Trigger>
      <Collapsible.Content>
        <ul class={styles.nested}>
          <For each={props.item.items}>
            {(child) => (
              <SidebarItem item={child} path={props.path} onNavigate={props.onNavigate} />
            )}
          </For>
        </ul>
      </Collapsible.Content>
    </Collapsible.Root>
  );
}

function SidebarItem(props: ItemProps) {
  return (
    <li>
      {"items" in props.item ? (
        <SidebarGroup item={props.item} path={props.path} onNavigate={props.onNavigate} />
      ) : (
        <Link
          to={props.item.href}
          class={styles.link}
          aria-current={props.path === props.item.href ? "page" : undefined}
          data-active={containsPath(props.item, props.path) || undefined}
          onClick={() => props.onNavigate?.()}
        >
          {props.item.label}
        </Link>
      )}
    </li>
  );
}

function SidebarNavigation(props: {
  apiReferences: boolean;
  path: string;
  onNavigate?: () => void;
}) {
  const navigationSections = () => (props.apiReferences ? apiSections : sections);

  return (
    <nav
      class={styles.navigation}
      aria-label={props.apiReferences ? "API references" : "Documentation"}
    >
      <For each={navigationSections()}>
        {(section) => (
          <section class={styles.section}>
            <h2 class={styles.heading}>{section.label}</h2>
            <ul class={styles.list}>
              <For each={section.items}>
                {(item) => (
                  <SidebarItem item={item} path={props.path} onNavigate={props.onNavigate} />
                )}
              </For>
            </ul>
          </section>
        )}
      </For>
    </nav>
  );
}

export function DocsSidebar(props: {
  apiReferences?: boolean;
  toc: TocItem[];
  path: string;
}): import("@solidjs/web").JSX.Element {
  const currentPath = () => `${props.path.replace(/\/$/, "")}/`;
  const title = () => (props.apiReferences ? "API references" : "Documentation");
  const [open, setOpen] = createSignal(false);
  const [pointerMotion, setPointerMotion] = createSignal(false);

  useCloseOnDesktop(open, () => {
    setPointerMotion(false);
    setOpen(false);
  });

  return (
    <>
      <a class={styles.skipLink} href="#docs-content">
        Skip to content
      </a>
      <aside class={styles.desktop}>
        <SidebarNavigation apiReferences={props.apiReferences ?? false} path={currentPath()} />
      </aside>
      <div class={styles.mobile}>
        <Dialog.Root open={open()} onOpenChange={setOpen}>
          <Dialog.Trigger
            class={styles.menuButton}
            onClick={(event) => setPointerMotion(isPointerActivation(event))}
          >
            <Menu size={18} aria-hidden="true" />
            {title()}
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay
              class={styles.backdrop}
              data-pointer-motion={pointerMotion() || undefined}
            />
            <Dialog.Content class={styles.popup} data-pointer-motion={pointerMotion() || undefined}>
              <div class={styles.popupHeader}>
                <Dialog.Title class={styles.popupTitle}>{title()}</Dialog.Title>
                <Dialog.CloseButton class={styles.closeButton} aria-label="Close navigation">
                  <X size={20} aria-hidden="true" />
                </Dialog.CloseButton>
              </div>
              <SidebarNavigation
                apiReferences={props.apiReferences ?? false}
                path={currentPath()}
                onNavigate={() => {
                  setPointerMotion(false);
                  setOpen(false);
                }}
              />
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
        <DocsToc items={props.toc} compact />
      </div>
    </>
  );
}
