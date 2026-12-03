import { Metadata } from "@pinanek/docskit/metadata";
import { components } from "@pinanek/docskit/mdx";
import Download from "@lucide/solid/icons/download";

const appearances = ["light", "dark"] as const;

export default function LogosPage() {
  const { img: Image, a: AssetLink } = components;

  return (
    <article class="logos-page">
      <Metadata
        title="Logos"
        description="Download the Docskit logo in SVG format for light and dark backgrounds."
        path="/logos/"
      />
      <header class="logos-header">
        <h1>Logos</h1>
        <p>Download the Docskit logo as an SVG for light or dark backgrounds.</p>
      </header>
      <section class="logos-section" aria-labelledby="logo">
        <h2 id="logo">Logo</h2>
        <div class="logos-assets">
          {appearances.map((appearance) => {
            const filename = `docskit-logo-${appearance}.svg`;
            const label = `${appearance === "light" ? "Light" : "Dark"} background`;

            return (
              <figure>
                <div class="logos-preview" data-appearance={appearance}>
                  <Image
                    class="logos-wordmark"
                    src={`/logos/${filename}`}
                    alt={`Docskit logo for ${appearance} backgrounds`}
                    width={362}
                    height={112}
                  />
                </div>
                <figcaption class="logos-caption">
                  <span>{label}</span>
                  <AssetLink
                    href={`/logos/${filename}`}
                    download={filename}
                    aria-label={`Download logo for ${appearance} backgrounds (SVG)`}
                  >
                    <Download size={16} aria-hidden="true" />
                    Download SVG
                  </AssetLink>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>
    </article>
  );
}
