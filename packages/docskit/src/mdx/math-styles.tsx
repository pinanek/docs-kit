import { useHead, type JSX } from "@solidjs/web";
import href from "katex/dist/katex.min.css?url";

export function MathStyles(): JSX.Element {
  useHead({ tag: "link", props: { rel: "stylesheet", href } });
  return null;
}
