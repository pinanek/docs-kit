import { Document } from "@pinanek/docs-kit/internal/documents";
import { getStaticPaths } from "@pinanek/docs-kit/internal/documents";
import type { PageProps } from "waku/router";

export default function ApiReferencePage({ slug }: PageProps<"/api-references/[...slug]">) {
  return <Document slug={["api-references", ...slug]} />;
}

export const getConfig = async () => {
  return {
    render: "static",
    staticPaths: getStaticPaths("api-references"),
  } as const;
};
