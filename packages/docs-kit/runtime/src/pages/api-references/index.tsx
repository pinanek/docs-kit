import { Document } from "@pinanek/docs-kit/internal/documents";

export default function ApiReferencesPage() {
  return <Document slug={["api-references"]} />;
}

export const getConfig = async () => {
  return {
    render: "static",
  } as const;
};
