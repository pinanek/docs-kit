import * as Tabs from "@kobalte/core/tabs";
import { createMemo, createSignal, For } from "solid-js";
import type { JSX } from "@solidjs/web";
import styles from "./code-tabs.module.css";
import { languageName } from "./language-name.js";

export interface CodeTabDefinition {
  label: string;
  language?: string;
  title?: string;
}

interface CodeTabsProps {
  tabs: CodeTabDefinition[];
  label?: string;
  children: JSX.Element;
}

export default function CodeTabs(props: CodeTabsProps): JSX.Element {
  const [value, setValue] = createSignal<string>();
  const selected = createMemo(
    () => props.tabs.find((tab) => tab.label === value()) ?? props.tabs[0]!,
  );
  const detail = () => selected().title || languageName(selected().language);

  return (
    <Tabs.Root class={styles.root} value={selected().label} onChange={setValue}>
      <div class={styles.header}>
        <Tabs.List class={styles.list} aria-label={props.label ?? "Code examples"}>
          <For each={props.tabs}>
            {(tab) => (
              <Tabs.Trigger class={styles.tab} value={tab.label}>
                {tab.label}
              </Tabs.Trigger>
            )}
          </For>
        </Tabs.List>
        <span class={styles.detail} title={detail()}>
          {detail()}
        </span>
      </div>
      {props.children}
    </Tabs.Root>
  );
}
