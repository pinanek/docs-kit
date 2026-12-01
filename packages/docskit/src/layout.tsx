import type { ReactNode } from "react";
import { SiteNav } from "./components/site-nav.js";
import { SiteFooter } from "./components/site-footer.js";
import { COLOR_MODE_SCRIPT } from "./lib/color-mode.js";
import { site, url } from "./site.js";
import styles from "./features/documentation/layout.module.css";

export function RootElement({ children }: { children: ReactNode }): import("react").JSX.Element {
  return (
    <html lang={site.lang} suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {typeof site.favicon === "string" ? (
          <link rel="icon" href={url(site.favicon)} />
        ) : site.favicon ? (
          <>
            <link rel="icon" href={url(site.favicon.light)} media="(prefers-color-scheme: light)" />
            <link rel="icon" href={url(site.favicon.dark)} media="(prefers-color-scheme: dark)" />
          </>
        ) : null}
        <script dangerouslySetInnerHTML={{ __html: COLOR_MODE_SCRIPT }} />
      </head>
      <body>
        <div id="root">{children}</div>
      </body>
    </html>
  );
}

export function SiteLayout({ children }: { children: ReactNode }): import("react").JSX.Element {
  return (
    <>
      <SiteNav />
      <main className="site-content">{children}</main>
      <SiteFooter />
    </>
  );
}

export function DocsLayout({ children }: { children: ReactNode }): import("react").JSX.Element {
  return <div className={styles.layout}>{children}</div>;
}
