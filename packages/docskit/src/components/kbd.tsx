import styles from "./kbd.module.css";

const labels: Record<string, string> = {
  $mod: "⌘",
  Meta: "⌘",
  Control: "Ctrl",
  Shift: "Shift",
  Alt: "⌥",
};

export function Kbd(props: { shortcut: string }): import("@solidjs/web").JSX.Element {
  return (
    <span class={styles.keys} aria-hidden="true">
      {props.shortcut.split("+").map((key) => (
        <kbd class={styles.key}>{labels[key] ?? key.replace(/^Key/, "")}</kbd>
      ))}
    </span>
  );
}
