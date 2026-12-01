import { Link } from "@pinanek/docs-kit/link";
export default function NotFound() {
  return (
    <article style={{ padding: "4rem", maxWidth: "70ch", margin: "auto" }}>
      <h1>Page not found</h1>
      <p>
        <Link to="/docs/">Return to documentation</Link>
      </p>
    </article>
  );
}
export const getConfig = async () => ({ render: "static" }) as const;
