import "@pinanek/docs-kit/styles.css";
import "virtual:docs-kit/styles";
import { SiteLayout } from "@pinanek/docs-kit/internal/layout";
export default SiteLayout;
export const getConfig = async () => ({ render: "static" }) as const;
