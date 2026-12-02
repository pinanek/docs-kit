import type { JSX } from "react";
import href from "katex/dist/katex.min.css?url";

export function MathStyles(): JSX.Element {
  return <link rel="stylesheet" href={href} precedence="default" />;
}
