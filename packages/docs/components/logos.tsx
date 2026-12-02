import { Metadata } from "@pinanek/docskit/metadata";
import { components } from "@pinanek/docskit/mdx";
import Download from "lucide-react/icons/download";

const assets = [
  { name: "Logo", file: "docskit-logo", width: 493, height: 160 },
  { name: "Icon", file: "docskit-icon", width: 160, height: 160 },
] as const;
const appearances = ["light", "dark"] as const;

export default function LogosPage() {
  const { img: Image, a: AssetLink } = components;

  return (
    <article className="logos-page">
      <Metadata
        title="Logos"
        description="Download Docskit logos and icons in SVG format for light and dark backgrounds."
        path="/logos/"
      />
      <header className="logos-header">
        <h1>Logos</h1>
        <p>
          Download the Docskit logo and icon as SVGs, with variants for light and dark backgrounds.
        </p>
      </header>
      {assets.map(({ name, file, width, height }) => (
        <section key={file} className="logos-section" aria-labelledby={file}>
          <h2 id={file}>{name}</h2>
          <div className="logos-assets">
            {appearances.map((appearance) => {
              const filename = `${file}-${appearance}.svg`;
              const label = `${appearance === "light" ? "Light" : "Dark"} background`;

              return (
                <figure key={appearance}>
                  <div className="logos-preview" data-appearance={appearance}>
                    <Image
                      className={name === "Logo" ? "logos-wordmark" : "logos-icon"}
                      src={`/logos/${filename}`}
                      alt={`Docskit ${name.toLowerCase()} for ${appearance} backgrounds`}
                      width={width}
                      height={height}
                    />
                  </div>
                  <figcaption className="logos-caption">
                    <span>{label}</span>
                    <AssetLink
                      href={`/logos/${filename}`}
                      download={filename}
                      aria-label={`Download ${name.toLowerCase()} for ${appearance} backgrounds (SVG)`}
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
      ))}
    </article>
  );
}
