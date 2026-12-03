import { readFile } from "node:fs/promises";
import { extname, isAbsolute, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { fontdb } from "resvg-napi";
import { nodeExtent, parse, renderPngAsync } from "resvg-napi/helpers";
import type { ResolvedDocsConfig } from "./config.js";

const paletteFile = new URL("./styles/theme/palette.css", import.meta.url);
const fontFamily = "Hanken Grotesk";
const fonts = new fontdb.Database();
for (const style of ["500Medium", "700Bold"]) {
  fonts.loadFontFile(
    fileURLToPath(
      import.meta.resolve(`@expo-google-fonts/hanken-grotesk/${style}/HankenGrotesk_${style}.ttf`),
    ),
  );
}

const cardWidth = 1200;
const cardHeight = 630;
const inset = 64;
const contentWidth = cardWidth - inset * 2;
const footerTop = 532;
const svgStart = `<svg xmlns="http://www.w3.org/2000/svg" width="${cardWidth}" height="${cardHeight}" font-family="${fontFamily}">`;
const graphemes = new Intl.Segmenter(undefined, { granularity: "grapheme" });

const mimeTypes: Record<string, string> = {
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
};

async function readLogo(config: ResolvedDocsConfig, projectRoot: string): Promise<string | null> {
  if (config.og === false || config.og.logo === false) return null;

  const logo =
    config.og.logo ?? (typeof config.logo === "string" ? config.logo : config.logo?.light);
  if (!logo || /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(logo)) return null;

  const publicRoot = resolve(projectRoot, "public");
  const pathname = decodeURIComponent(new URL(logo, "https://docs.invalid/").pathname);
  const file = resolve(publicRoot, pathname.replace(/^\/+/, ""));
  const publicPath = relative(publicRoot, file);

  if (publicPath === ".." || publicPath.startsWith(`..${sep}`) || isAbsolute(publicPath)) {
    throw new Error("The OG logo must be an asset inside public/.");
  }

  const mime = mimeTypes[extname(file).toLowerCase()];
  if (!mime) throw new Error("The OG logo must be an SVG, PNG, JPEG, or WebP image.");

  const data = await readFile(file);
  return `data:${mime};base64,${data.toString("base64")}`;
}

function escapeText(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function measure(text: string, size: number, weight: number): number {
  const { tree } = parse(
    `${svgStart}<text id="label" x="0" y="100" font-size="${size}" font-weight="${weight}">${escapeText(text)}</text></svg>`,
    { fonts },
  );
  try {
    const label = tree.nodeById("label");
    const extent = label && nodeExtent(label);
    return extent ? extent.x + extent.width : 0;
  } finally {
    tree.dispose();
  }
}

function wrapText(
  value: string,
  size: number,
  weight: number,
  width: number,
  limit: number,
): string[] {
  let remaining = value.trim().replace(/\s+/gu, " ");
  const lines: string[] = [];

  while (remaining && lines.length < limit) {
    if (measure(remaining, size, weight) <= width) {
      lines.push(remaining);
      break;
    }

    const segments = Array.from(graphemes.segment(remaining), ({ index }) => index);
    const suffix = lines.length === limit - 1 ? "…" : "";
    let first = 0;
    let last = segments.length - 1;

    // Find the longest prefix that fits without splitting a grapheme cluster.
    while (first < last) {
      const next = Math.ceil((first + last) / 2);
      const candidate = remaining.slice(0, segments[next]).trimEnd() + suffix;
      if (measure(candidate, size, weight) <= width) first = next;
      else last = next - 1;
    }

    const end = segments[first] ?? 0;
    if (suffix || end === 0) {
      lines.push(remaining.slice(0, end).trimEnd() + "…");
      break;
    }

    const wordEnd = remaining.lastIndexOf(" ", end);
    const breakAt = wordEnd > 0 ? wordEnd : end;
    lines.push(remaining.slice(0, breakAt).trimEnd());
    remaining = remaining.slice(breakAt).trimStart();
  }

  return lines;
}

function drawText(
  lines: string[],
  x: number,
  top: number,
  lineHeight: number,
  size: number,
  weight: number,
  fill: string,
  anchor = "start",
): string {
  return lines
    .map((line, index) => {
      const baseline = top + size + index * lineHeight;
      return `<text x="${x}" y="${baseline}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${escapeText(line)}</text>`;
    })
    .join("\n");
}

export async function renderOgImage(
  config: ResolvedDocsConfig,
  projectRoot: string,
): Promise<Uint8Array | undefined> {
  if (config.og === false) return;

  const [palette, logo] = await Promise.all([
    readFile(paletteFile, "utf8"),
    readLogo(config, projectRoot),
  ]);
  const colors = Object.fromEntries(
    Array.from(
      palette.split(":root.dark")[0]!.matchAll(/--c-cpn-([\w]+):\s*(#[\da-f]+);/g),
      ([, name, value]) => [name!, value!],
    ),
  );
  const og = config.og;
  const title = og.title ?? config.title;
  const headingLength = title.length + (og.highlight?.length ?? 0);
  const fontSize = headingLength > 70 ? 52 : headingLength > 40 ? 64 : 76;
  const headingHeight = Math.ceil(fontSize * 1.1);
  const titleTop = logo ? 180 : 96;
  const headingLimit = Math.floor((footerTop - titleTop - 28 - 42) / headingHeight);
  const titleLines = wrapText(title, fontSize, 700, contentWidth, 2);
  const highlightTop = titleTop + titleLines.length * headingHeight;
  const highlightLines = wrapText(
    og.highlight ?? "",
    fontSize,
    700,
    contentWidth,
    Math.min(2, headingLimit - titleLines.length),
  );
  const descriptionTop = highlightTop + highlightLines.length * headingHeight + 28;
  const descriptionLimit = Math.max(1, Math.min(3, Math.floor((footerTop - descriptionTop) / 42)));
  const description = wrapText(
    og.description ?? config.description,
    30,
    500,
    contentWidth,
    descriptionLimit,
  );
  const host = wrapText(new URL(config.url).host, 24, 500, contentWidth / 2, 1);
  const footerWidth = contentWidth - measure(host[0] ?? "", 24, 500) - 32;
  const footer = wrapText(og.footer ?? "Documentation", 24, 500, footerWidth, 1);

  const right = cardWidth - inset;
  const card = `${svgStart}
    <rect width="${cardWidth}" height="${cardHeight}" fill="${colors.base}"/>
    ${logo ? `<image href="${logo}" x="${inset}" y="48" width="320" height="96" preserveAspectRatio="xMinYMid meet"/>` : ""}
    ${drawText(titleLines, inset, titleTop, headingHeight, fontSize, 700, colors.text!)}
    ${drawText(highlightLines, inset, highlightTop, headingHeight, fontSize, 700, colors.blue!)}
    ${drawText(description, inset, descriptionTop, 42, 30, 500, colors.subtext0!)}
    <path d="M${inset} ${footerTop}H${right}" stroke="${colors.surface1}"/>
    ${drawText(footer, inset, footerTop + 20, 24, 24, 500, colors.subtext0!)}
    ${drawText(host, right, footerTop + 20, 24, 24, 500, colors.blue!, "end")}
  </svg>`;

  return renderPngAsync(card, { fonts });
}
