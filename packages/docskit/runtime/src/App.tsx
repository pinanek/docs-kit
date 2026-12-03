import "@pinanek/docskit/styles.css";
import "virtual:docskit/styles";
import { createRouter } from "@solidjs/router";
import { Link } from "@pinanek/docskit/link";
import { SiteLayout } from "@pinanek/docskit/layout";
import { lazy } from "solid-js";
import config from "virtual:docskit/config";
import { routes } from "./routes.js";

function NotFound() {
  return (
    <article style={{ padding: "4rem", "max-width": "70ch", margin: "auto" }}>
      <h1>Page not found</h1>
      <p>
        <Link to="/docs/">Return to documentation</Link>
      </p>
    </article>
  );
}

const Homepage = lazy(() => import("virtual:docskit/homepage"));
const Home = config.homepage
  ? Homepage
  : (routes.find(({ path }) => path === "/docs/")?.component ?? Homepage);

const Router = createRouter({
  base: import.meta.env.BASE_URL,
  routes: [{ path: "/", component: Home }, ...routes, { path: "*missing", component: NotFound }],
});

export default function App() {
  return <Router>{(props) => <SiteLayout>{props.children}</SiteLayout>}</Router>;
}
