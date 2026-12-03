import ArrowDown from "@lucide/solid/icons/arrow-down";
import ArrowUp from "@lucide/solid/icons/arrow-up";
import CornerDownLeft from "@lucide/solid/icons/corner-down-left";
import { Kbd } from "../../components/kbd.js";
import styles from "./search.module.css";

export function SearchHints(): import("@solidjs/web").JSX.Element {
  return (
    <div class={styles.footer} aria-hidden="true">
      <span>
        <ArrowUp size={12} />
        <ArrowDown size={12} /> Navigate
      </span>
      <span>
        <CornerDownLeft size={12} /> Open
      </span>
      <span class={styles.escape}>
        <Kbd shortcut="Esc" /> Close
      </span>
    </div>
  );
}
