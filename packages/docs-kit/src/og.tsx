import { Buffer } from "node:buffer";
import { render } from "takumi-js";
import font from "@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2?inline";
import logo from "virtual:docs-kit/og-logo";
import palette from "./styles/theme/palette.css?raw";
import { site } from "./site.js";

const colors = Object.fromEntries(
  Array.from(
    palette.split(":root.dark")[0]!.matchAll(/--c-cpn-([\w]+):\s*(#[\da-f]+);/g),
    ([, name, value]) => [name!, value!],
  ),
);

function OgCard(): import("react").JSX.Element {
  const og = site.og || {};
  const title = og.title ?? site.title;
  const headingLength = title.length + (og.highlight?.length ?? 0);
  const fontSize = headingLength > 70 ? 52 : headingLength > 40 ? 64 : 76;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        padding: "48px 64px",
        backgroundColor: colors.base,
        color: colors.text,
        fontFamily: "Hanken Grotesk",
        fontWeight: 500,
      }}
    >
      {logo && (
        <img
          src={logo}
          alt=""
          width={320}
          height={96}
          style={{ objectFit: "contain", objectPosition: "left center" }}
        />
      )}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          marginTop: logo ? 36 : 48,
          fontSize,
          fontWeight: 700,
          lineHeight: 1.1,
          letterSpacing: "-0.025em",
        }}
      >
        <div>{title}</div>
        {og.highlight && <div style={{ color: colors.blue }}>{og.highlight}</div>}
      </div>
      <div style={{ marginTop: 28, fontSize: 30, lineHeight: 1.4, color: colors.subtext0 }}>
        {og.description ?? site.description}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: 32,
          position: "absolute",
          bottom: 48,
          left: 64,
          right: 64,
          paddingTop: 20,
          borderTop: `1px solid ${colors.surface1}`,
          fontSize: 24,
          color: colors.subtext0,
        }}
      >
        <div>{og.footer ?? "Documentation"}</div>
        <div style={{ color: colors.blue }}>{new URL(site.url).host}</div>
      </div>
    </div>
  );
}

export async function getOgImage(): Promise<Response> {
  if (site.og === false) return new Response("Not found", { status: 404 });

  const png = await render(OgCard(), {
    width: 1200,
    height: 630,
    format: "png",
    fonts: [
      { name: "Hanken Grotesk", data: Buffer.from(font.slice(font.indexOf(",") + 1), "base64") },
    ],
  });

  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
}

export async function getOgImageConfig(): Promise<{ render: "static" | "dynamic" }> {
  return { render: site.og === false ? "dynamic" : "static" };
}
