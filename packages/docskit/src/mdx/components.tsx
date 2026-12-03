import type { MDXComponents } from "./types.js";
import type { ComponentProps } from "@solidjs/web";
import type { JSX } from "@solidjs/web";
import { Alert } from "./alert.js";
import { CodeBlock } from "./code-block.js";
import { lazy } from "solid-js";
import { Heading } from "./heading.js";
import { Image } from "./image.js";
import { MarkdownLink } from "./link.js";
import { Table } from "./table.js";

const CodeTab: typeof import("./code-tab.js").default = lazy(() => import("./code-tab.js"));
const CodeTabs: typeof import("./code-tabs.js").default = lazy(() => import("./code-tabs.js"));

type HeadingComponents = {
  [Tag in "h1" | "h2" | "h3" | "h4" | "h5" | "h6"]: (props: ComponentProps<Tag>) => JSX.Element;
};

type MarkdownComponents = HeadingComponents & {
  a: typeof MarkdownLink;
  img: typeof Image;
  Alert: typeof Alert;
  pre: typeof CodeBlock;
  table: typeof Table;
  CodeTabs: typeof CodeTabs;
  CodeTab: typeof CodeTab;
};

export const components: MarkdownComponents = {
  h1: (props) => <Heading as="h1" {...props} />,
  h2: (props) => <Heading as="h2" {...props} />,
  h3: (props) => <Heading as="h3" {...props} />,
  h4: (props) => <Heading as="h4" {...props} />,
  h5: (props) => <Heading as="h5" {...props} />,
  h6: (props) => <Heading as="h6" {...props} />,
  a: MarkdownLink,
  img: Image,
  Alert,
  pre: CodeBlock,
  table: Table,
  CodeTabs,
  CodeTab,
} satisfies MDXComponents;
