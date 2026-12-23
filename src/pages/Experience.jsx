import External from "../components/External";
import { Reveal, TiltCard } from "../components/fx";
import TechIcon, { Tag } from "../components/TechIcon";
import { certificates, education, experience, skills, upcoming } from "../content/experience";
import { profile } from "../content/profile";
import usePage from "../usePage";

export default function Experience() {
  usePage(
    "Experience — Ayush Pratap Singh",
    "DevOps engineer at Reltio since July 2025. B.Tech in Computer Science completed July 2026, CGPA 8.60.",
  );

  return (
    <div className="page">
      <section className="section page-top">
        <div className="wrap">
          <Reveal className="section-head">
            <div>
              <p className="eyebrow">Experience</p>
              <h1 className="page-title">Cloud platform, on the rotation and <span className="serif">off it</span></h1>
            </div>
            <p>{experience.intro}</p>
          </Reveal>
          <div className="timeline">
            <Reveal className="timeline-item">
              <span className="timeline-dot" />
              <TiltCard className="card role">
                <div className="role-top">
                  <div>
                    <h2>{experience.title}</h2>
                    <p className="chip">{experience.org}</p>
                  </div>
                  <p className="when">{experience.when}</p>
                </div>
                <div className="role-split">
                  {experience.groups.map((group) => (
                    <div key={group.title}>
                      <p className="track-label"><span>{group.title}</span></p>
                      <ul className="role-list">
                        {group.points.map((point) => <li key={point}>{point}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              </TiltCard>
            </Reveal>
            <Reveal className="timeline-item" delay={0.1}>
              <span className="timeline-dot pink" />
              <TiltCard className="card role">
                <div className="role-top">
                  <div>
                    <h2>{education.degree}</h2>
                    <p className="chip">{education.school}</p>
                  </div>
                  <p className="when">{education.dates}</p>
                </div>
                <div className="edu-stats">
                  <div><span className="serif big-num">{education.cgpa}</span><p>Final CGPA</p></div>
                  <div><span className="serif big-num">2026</span><p>Completed in July</p></div>
                </div>
              </TiltCard>
            </Reveal>
            <Reveal className="timeline-item" delay={0.15}>
              <span className="timeline-dot lime" />
              <TiltCard className="card role">
                <div className="role-top">
                  <div>
                    <h2>{education.earlier.credential}</h2>
                    <p className="chip">{education.earlier.school}</p>
                  </div>
                  <p className="when">{education.earlier.dates}</p>
                </div>
              </TiltCard>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal className="section-head">
            <div>
              <p className="eyebrow">Skills</p>
              <h2>What I use on the <span className="serif">platform</span></h2>
            </div>
            <p>DevOps and FinOps carry equal weight in the job, so they get equal space here.</p>
          </Reveal>
          <div className="skill-grid">
            {skills.map((group, index) => (
              <Reveal key={group.title} delay={index * 0.08}>
                <TiltCard className={`card skill tone-${index % 4}`}>
                  <h3>{group.title}</h3>
                  <div className="tag-row">
                    {group.items.map((item) => <Tag key={item} name={item} />)}
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal className="section-head">
            <div>
              <p className="eyebrow">Certifications</p>
              <h2>Earned, and <span className="serif">in progress</span></h2>
            </div>
            <p>
              Terraform Associate is in progress and CKA is next. Practice profiles: <External href={profile.leetcode}>LeetCode</External> and <External href={profile.hackerrank}>HackerRank</External>.
            </p>
          </Reveal>
          <div className="cert-grid upcoming-grid">
            {upcoming.map((item, index) => (
              <Reveal key={item.name} delay={index * 0.06}>
                <div className="card cert cert-upcoming">
                  <TechIcon name={item.logo} className="cert-logo" />
                  <span className="cert-status"><i />{item.status}</span>
                  <span className="cert-name">{item.name}</span>
                  <span className="chip">{item.issuer}</span>
                  <span className="cert-note">{item.note}</span>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="cert-grid">
            {certificates.map((item, index) => (
              <Reveal key={item.href} delay={index * 0.06}>
                <External className="card cert" href={item.href}>
                  <span className="chip">{item.when}</span>
                  <span className="cert-name">{item.name}</span>
                  <span className="arrow">Open certificate</span>
                </External>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
