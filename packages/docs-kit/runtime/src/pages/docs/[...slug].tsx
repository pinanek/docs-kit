import { Document } from "@pinanek/docs-kit/internal/documents";
import { getStaticPaths } from "@pinanek/docs-kit/internal/documents";
import type { PageProps } from "waku/router";

export default function DocsContentPage({ slug }: PageProps<"/docs/[...slug]">) {
  return <Document slug={slug} />;
}

export const getConfig = async () => {
  return {
    render: "static",
    staticPaths: getStaticPaths(),
  } as const;
};
