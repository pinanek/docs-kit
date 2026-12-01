import { Document } from "@pinanek/docskit/internal/documents";

export default function DocsPage() {
  return <Document />;
}

export const getConfig = async () => {
  return {
    render: "static",
  } as const;
};
