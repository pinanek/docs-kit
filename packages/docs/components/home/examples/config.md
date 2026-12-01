```ts title="docskit.config.ts"
import { defineDocs } from "@pinanek/docskit";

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
