import "@pinanek/docskit/styles.css";
import "virtual:docskit/styles";
import { SiteLayout } from "@pinanek/docskit/internal/layout";
export default SiteLayout;
export const getConfig = async () => ({ render: "static" }) as const;
