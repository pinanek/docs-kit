import { Link } from "@pinanek/docskit/link";
import { Metadata } from "@pinanek/docskit/metadata";

export default function Homepage() {
  return (
    <article className="handbook-home">
      <Metadata path="/" />
      <header>
        <h1>A place for your project’s knowledge.</h1>
        <p>
          This example replaces the homepage with a React component while keeping Docskit’s
          navigation, search, theme controls, and footer.
        </p>
        <Link to="/docs/installation/">Read the installation guide</Link>
      </header>
      <section aria-labelledby="handbook-guides">
        <h2 id="handbook-guides">Start with the sample guides</h2>
        <p>
          Documentation stays in Markdown. Open the overview to see code tabs, alerts, tables, and
          math, or browse the API reference.
        </p>
        <ul>
          <li>
            <Link to="/docs/">Documentation overview</Link>
          </li>
          <li>
            <Link to="/api-references/">API reference</Link>
          </li>
        </ul>
      </section>
    </article>
  );
}
