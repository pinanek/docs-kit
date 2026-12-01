import type { DocumentModule } from "@pinanek/docskit/content";
export default import.meta.glob<DocumentModule>("/content/**/*.{md,mdx}");
