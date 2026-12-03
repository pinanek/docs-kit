import * as Tabs from "@kobalte/core/tabs";
import type { JSX } from "@solidjs/web";
import styles from "./code-tabs.module.css";

export default function CodeTab(props: {
  label: string;
  children: JSX.Element;
}): import("@solidjs/web").JSX.Element {
  return (
    <Tabs.Content class={styles.panel} value={props.label} forceMount>
      {props.children}
    </Tabs.Content>
  );
}
