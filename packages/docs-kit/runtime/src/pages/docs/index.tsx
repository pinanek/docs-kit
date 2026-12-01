import { Document } from "@pinanek/docs-kit/internal/documents";

export default function DocsPage() {
  return <Document />;
}

export const getConfig = async () => {
  return {
    render: "static",
  } as const;
};
