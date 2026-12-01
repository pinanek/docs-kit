import { Document } from "./features/documentation/document.js";
import { DocsLayout } from "./layout.js";

export default function Homepage(): import("react").JSX.Element {
  return (
    <DocsLayout>
      <Document />
    </DocsLayout>
  );
}
