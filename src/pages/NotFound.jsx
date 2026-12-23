import { Link } from "react-router-dom";
import { pages } from "../content/seo";
import usePage from "../usePage";

export default function NotFound() {
  usePage(pages.notFound.title, pages.notFound.description, { noindex: true });

  return (
    <div className="page">
      <section className="section page-top">
        <div className="wrap not-found">
          <p className="glitch serif" data-text="404">404</p>
          <h1 className="page-title">That page is not here</h1>
          <p className="lead">The address does not match a page on this site.</p>
          <div className="actions">
            <Link className="button button-glow" to="/">Home</Link>
            <Link className="button button-ghost" to="/work">Work</Link>
            <Link className="button button-ghost" to="/projects">Projects</Link>
            <Link className="button button-ghost" to="/contact">Contact</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
