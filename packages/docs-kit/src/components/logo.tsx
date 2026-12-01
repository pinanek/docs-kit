import { site, url } from "../site.js";
import styles from "./logo.module.css";
export function Logo({
  className,
}: {
  className?: string | undefined;
}): import("react").JSX.Element {
  if (!site.logo) return <span>{site.name}</span>;

  if (typeof site.logo === "string") {
    return <img className={className} src={url(site.logo)} alt="" />;
  }

  return (
    <span className={className}>
      <img className={styles.light} src={url(site.logo.light)} alt="" />
      <img className={styles.dark} src={url(site.logo.dark)} alt="" />
    </span>
  );
}
