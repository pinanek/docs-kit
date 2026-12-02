import { Metadata } from "@pinanek/docskit/metadata";
import { Link } from "@pinanek/docskit/link";
import { CodeBlock } from "@pinanek/docskit/mdx";
import SourceExample from "./home/examples/source.md";
import ConfigExample from "./home/examples/config.md";
import BuildExample from "./home/examples/build.md";
import QuickStart from "./home/examples/quick-start.md";
import { HomeStory } from "./home/story";
import { ReadingPreview } from "./home/reading-preview";
import styles from "./home/home.module.css";

const codeComponents = { pre: CodeBlock };

export default function Homepage() {
  return (
    <div className={styles.home}>
      <Metadata path="/" />
      <header className={styles.intro}>
        <h1>Your docs. One package.</h1>
        <p>Write Markdown. Add your name and navigation. Ship a complete documentation site.</p>
        <p>Search, syntax highlighting, and light and dark themes included.</p>
        <div className={styles.actions}>
          <Link to="/docs/getting-started/installation/">Build your docs</Link>
          <Link to="/docs/reference/configuration/">See the configuration</Link>
        </div>
      </header>

      <HomeStory
        previews={[
          <SourceExample key="source" components={codeComponents} />,
          <ConfigExample key="config" components={codeComponents} />,
          <ReadingPreview key="reading" />,
          <BuildExample key="build" components={codeComponents} />,
        ]}
      />

      <div className={styles.resources}>
        <section aria-labelledby="home-quick-start" data-layout="split">
          <header>
            <h2 id="home-quick-start">Try the docs you’re reading.</h2>
            <p>
              This site runs on the local Docskit package. Clone the repository and start the
              documentation workspace.
            </p>
            <p className={styles.note}>
              The package isn’t published yet. The{" "}
              <Link to="/docs/getting-started/installation/">installation guide</Link> covers
              creating your own site from a tarball.
            </p>
          </header>
          <div>
            <QuickStart components={codeComponents} />
          </div>
        </section>

        <section aria-labelledby="home-defaults">
          <header>
            <h2 id="home-defaults">The details are already there.</h2>
            <p>A consistent reading experience, from the first heading to the next page.</p>
          </header>
          <dl>
            <div>
              <dt>
                <Link to="/docs/writing/markdown/">Made for your content</Link>
              </dt>
              <dd>
                Markdown, Comfit syntax highlighting, copyable code, code tabs, alerts, image
                captions, tables, and math. API generators can feed the same pipeline.
              </dd>
            </div>
            <div>
              <dt>
                <Link to="/docs/writing/navigation-and-links/">Built for the reader</Link>
              </dt>
              <dd>
                Nested navigation, an on-page outline, previous and next links, and local search.
                Responsive layouts and system-aware themes come with the package.
              </dd>
            </div>
            <div>
              <dt>
                <Link to="/docs/customization/branding/">Still your project</Link>
              </dt>
              <dd>
                Keep your content and assets. Add a custom homepage, Markdown components, or CSS
                through explicit options. Docskit owns the framework setup.
              </dd>
            </div>
          </dl>
        </section>
      </div>

      <section className={styles.closing} aria-labelledby="home-start">
        <h2 id="home-start">Give your docs a home.</h2>
        <p>Bring the words. The reading experience comes with them.</p>
        <Link to="/docs/getting-started/installation/">Create your documentation site</Link>
        <nav className={styles.references} aria-label="Explore Docskit">
          <Link to="/docs/">Read the overview</Link>
          <Link to="/docs/customization/branding/">Make it your own</Link>
          <Link to="/docs/publishing/deployment/">Deploy your docs</Link>
        </nav>
      </section>
    </div>
  );
}
