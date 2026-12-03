import { HydrationScript, type JSX } from "@solidjs/web";
import { NavigationProgress } from "./components/navigation-link.js";
import { SiteNav } from "./components/site-nav.js";
import { SiteFooter } from "./components/site-footer.js";
import { COLOR_MODE_SCRIPT } from "./lib/color-mode.js";
import { site, url } from "./site.js";
import styles from "./features/documentation/layout.module.css";

export function RootElement(props: { children: JSX.Element }): import("@solidjs/web").JSX.Element {
  return (
    <html lang={site.lang}>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {typeof site.favicon === "string" ? (
          <link rel="icon" href={url(site.favicon)} />
        ) : site.favicon ? (
          <>
            <link rel="icon" href={url(site.favicon.light)} media="(prefers-color-scheme: light)" />
            <link rel="icon" href={url(site.favicon.dark)} media="(prefers-color-scheme: dark)" />
          </>
        ) : null}
        <script textContent={COLOR_MODE_SCRIPT} />
        <HydrationScript />
      </head>
      <body>
        <div id="root">{props.children}</div>
      </body>
    </html>
  );
}

export function SiteLayout(props: { children: JSX.Element }): import("@solidjs/web").JSX.Element {
  return (
    <>
      <NavigationProgress />
      <SiteNav />
      <main class="site-content">{props.children}</main>
      <SiteFooter />
    </>
  );
}

export function DocsLayout(props: { children: JSX.Element }): import("@solidjs/web").JSX.Element {
  return <div class={styles.layout}>{props.children}</div>;
}
