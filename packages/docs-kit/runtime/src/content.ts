import type { DocumentModule } from "@pinanek/docs-kit/content";
export default import.meta.glob<DocumentModule>("/content/**/*.{md,mdx}");
