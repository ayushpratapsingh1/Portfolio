import { Link } from "react-router-dom";
import { tracks, work } from "../content/work";
import { Reveal, TiltCard } from "./fx";
import { Tag } from "./TechIcon";

export function WorkCard({ item, showStatus = false }) {
  return (
    <TiltCard className="card work-card">
      <Link className="card-link" to={`/work/${item.slug}`}>
        <span className="work-num">{item.index}</span>
        <span className="chip">{item.area} · {showStatus ? `${item.status} · ` : ""}{item.state}</span>
        <span className="work-title">{item.title}</span>
        <span className="work-summary">{item.summary}</span>
        <span className="tag-row">
          {item.stack.map((tag) => <Tag key={tag} name={tag} />)}
        </span>
        <span className="arrow">Read the case study</span>
      </Link>
    </TiltCard>
  );
}

export default function WorkTracks({ limit, showStatus = false }) {
  return (
    <div className="tracks">
      {tracks.map((track) => {
        const all = work.filter((item) => item.track === track.id);
        const items = limit ? all.slice(0, limit) : all;
        return (
          <section className="track" key={track.id} aria-labelledby={`track-${track.id}`}>
            <Reveal className="track-head">
              <p className="track-label"><span>{track.id}</span>{all.length} case studies</p>
              <h3 id={`track-${track.id}`}>{track.title}</h3>
              <p className="track-blurb">{track.blurb}</p>
            </Reveal>
            <div className="work-grid">
              {items.map((item, index) => (
                <Reveal key={item.slug} delay={index * 0.08}>
                  <WorkCard item={item} showStatus={showStatus} />
                </Reveal>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
