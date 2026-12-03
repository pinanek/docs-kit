import { site, url } from "../site.js";
import styles from "./logo.module.css";
export function Logo(props: { class?: string | undefined }): import("@solidjs/web").JSX.Element {
  if (!site.logo) return <span>{site.name}</span>;

  if (typeof site.logo === "string") {
    return <img class={props.class} src={url(site.logo)} alt="" />;
  }

  return (
    <span class={props.class}>
      <img class={styles.light} src={url(site.logo.light)} alt="" />
      <img class={styles.dark} src={url(site.logo.dark)} alt="" />
    </span>
  );
}
