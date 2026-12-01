```ts title="docs-kit.config.ts"
import { defineDocs } from "@pinanek/docs-kit";

export default defineDocs({
  name: "Your Project",
  description: "A guide to getting started.",
  url: "https://example.com",
  navigation: [
    {
      label: "Start here",
      items: [
        { label: "Overview", href: "/docs/" },
        {
          label: "Installation",
          href: "/docs/installation/",
        },
      ],
    },
  ],
});
```
