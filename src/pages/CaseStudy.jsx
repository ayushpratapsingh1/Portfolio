import { Link, useParams } from "react-router-dom";
import { Reveal, TiltCard } from "../components/fx";
import { Tag } from "../components/TechIcon";
import { caseStudyMeta, pages } from "../content/seo";
import { work } from "../content/work";
import usePage from "../usePage";
import NotFound from "./NotFound";

export default function CaseStudy() {
  const { slug } = useParams();
  const index = work.findIndex((item) => item.slug === slug);
  const study = work[index];
  const meta = study ? caseStudyMeta(study) : pages.notFound;

  usePage(meta.title, meta.description, { noindex: !study });

  if (!study) return <NotFound />;

  const previous = index > 0 ? work[index - 1] : null;
  const next = index < work.length - 1 ? work[index + 1] : null;
  const blocks = [
    ["Problem", study.problem],
    ["What I built", study.built],
    ["How it ships", study.shipping],
    ["Still open", study.open],
  ].filter(([, text]) => text);

  return (
    <div className="page">
      <article className="section page-top study">
        <div className="wrap">
          <Reveal>
            <p className="crumbs"><Link to="/work">Work</Link> <span>/</span> {study.index}</p>
            <h1 className="page-title">{study.title}</h1>
            <p className="chip big">{study.area} · {study.status} · {study.state}</p>
            <p className="lead">{study.summary}</p>
            <div className="tag-row">
              {study.stack.map((item) => <Tag key={item} name={item} />)}
            </div>
          </Reveal>
          <div className="study-grid">
            {blocks.map(([title, text], i) => (
              <Reveal key={title} delay={i * 0.08}>
                <TiltCard className={`card study-block tone-${i % 4}`}>
                  <span className="study-step">0{i + 1}</span>
                  <h2>{title}</h2>
                  <p>{text}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
          <Reveal className="private-note card">
            This system is private. There is no public repository to link.
          </Reveal>
          <nav className="study-nav" aria-label="More work">
            {previous ? <Link className="card nav-card" to={`/work/${previous.slug}`}><span>Previous</span>{previous.title}</Link> : <span />}
            {next ? <Link className="card nav-card right" to={`/work/${next.slug}`}><span>Next</span>{next.title}</Link> : <span />}
          </nav>
        </div>
      </article>
    </div>
  );
}
