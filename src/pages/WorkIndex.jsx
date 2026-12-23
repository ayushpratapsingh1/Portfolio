import { Reveal } from "../components/fx";
import WorkTracks from "../components/WorkTracks";
import usePage from "../usePage";

export default function WorkIndex() {
  usePage(
    "Work — Ayush Pratap Singh",
    "Private platform systems in two tracks: DevOps (on-call, alerting, access, environments) and FinOps (virtual tagging, EKS cost, ownership, multi-cloud billing).",
  );

  return (
    <div className="page">
      <section className="section page-top">
        <div className="wrap">
          <Reveal className="section-head">
            <div>
              <p className="eyebrow">Work</p>
              <h1 className="page-title">Platform systems I have been <span className="serif">building</span></h1>
            </div>
            <p>Two tracks of the same job: keeping the shared cloud platform running, and making it account for what it costs. These systems are private, so each link opens a case study on this site, not a repository.</p>
          </Reveal>
          <WorkTracks showStatus />
        </div>
      </section>
    </div>
  );
}
