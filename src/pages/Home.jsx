import { Suspense, lazy } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import External from "../components/External";
import { CountUp, Magnetic, Marquee, Reveal, SplitTitle, Terminal, TiltCard } from "../components/fx";
import { SceneSkeleton } from "../components/Skeletons";
import WorkTracks from "../components/WorkTracks";
import { StackIcons } from "../components/TechIcon";
import { certificates, education, principles, ticker } from "../content/experience";
import { profile } from "../content/profile";
import { projects } from "../content/projects";
import { work } from "../content/work";
import usePage from "../usePage";

const Hero3D = lazy(() => import("../components/Hero3D"));

const terminal = [
  { cmd: true, text: "whoami" },
  { text: "ayush · devops engineer · reltio" },
  { cmd: true, text: "cat focus.txt" },
  { text: "devops · on-call · alerting · iam · ci" },
  { text: "finops · tagging · allocation · ownership" },
  { cmd: true, text: "cat certs-next.txt" },
  { text: "terraform associate · in progress" },
  { text: "cka · coming soon" },
  { cmd: true, text: "terraform plan" },
  { text: "No changes. Infrastructure matches the configuration.", tone: "ok" },
];

const stackRow = [...ticker, "AWS", "EKS", "Docker", "PagerDuty", "Python", "SQL"];

export default function Home() {
  usePage(
    "Ayush Pratap Singh — DevOps Engineer",
    "Ayush Pratap Singh is a DevOps engineer at Reltio, working on cloud platform operations and FinOps: on-call, alerting, access, cost allocation, virtual tagging, and ownership.",
  );
  const featured = projects.filter((project) => project.live);

  return (
    <div className="page">
      <section className="hero" aria-label="Introduction">
        <Suspense fallback={<SceneSkeleton />}>
          <Hero3D />
        </Suspense>
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <motion.p
              className="badge"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="pulse" />
              DevOps Engineer at Reltio
            </motion.p>
            <SplitTitle text="Ayush Pratap Singh" className="hero-title" delay={0.15} />
            <motion.p
              className="lead"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.85 }}
            >
              I keep the shared cloud platform <em className="serif">running</em>: on-call, alerting, access, and the environments teams build on. And I make it <em className="serif">accountable</em>: tagging, cost allocation, and an owner for every component.
            </motion.p>
            <motion.div
              className="actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.05 }}
            >
              <Magnetic><Link className="button button-glow" to="/work">See the work</Link></Magnetic>
              <Magnetic><External className="button button-ghost" href={profile.resume}>Resume</External></Magnetic>
              <Magnetic><External className="button button-ghost" href={profile.github}>GitHub</External></Magnetic>
              <Magnetic><External className="button button-ghost" href={profile.linkedin}>LinkedIn</External></Magnetic>
            </motion.div>
          </div>
          <motion.div
            className="hero-side"
            initial={{ opacity: 0, x: 40, rotate: 2 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Terminal lines={terminal} />
          </motion.div>
        </div>
        <div className="scroll-cue" aria-hidden="true"><span /></div>
      </section>

      <section className="wrap stats" aria-label="At a glance">
        {[
          { label: "Platform case studies", node: <CountUp to={work.length} /> },
          { label: "Public projects", node: <CountUp to={projects.length} /> },
          { label: "Final CGPA", node: <CountUp to={Number(education.cgpa)} decimals={2} /> },
          { label: "Certificates", node: <CountUp to={certificates.length} /> },
        ].map((stat, index) => (
          <Reveal key={stat.label} delay={index * 0.08} className="stat card">
            <p className="stat-value serif">{stat.node}</p>
            <p className="stat-label">{stat.label}</p>
          </Reveal>
        ))}
      </section>

      <div className="marquee-wrap">
        <Marquee items={stackRow} />
      </div>

      <section className="section">
        <div className="wrap">
          <Reveal className="section-head">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2>Platform systems I have been <span className="serif">building</span></h2>
            </div>
            <p>Private production work in two equal tracks, DevOps and FinOps. Each card opens a case study with the problem, the build, and what is still open.</p>
          </Reveal>
          <WorkTracks limit={2} />
          <Reveal className="more-row">
            <Link className="button button-ghost" to="/work">See all {work.length} case studies</Link>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal className="section-head">
            <div>
              <p className="eyebrow">How I work</p>
              <h2>Three rules I keep on the platform</h2>
            </div>
          </Reveal>
          <div className="principles">
            {principles.map(([index, text], i) => (
              <Reveal key={index} delay={i * 0.1}>
                <TiltCard className="card principle">
                  <span className="principle-num serif">{index}</span>
                  <p>{text}</p>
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
              <p className="eyebrow">Public code</p>
              <h2>Projects you can open right now</h2>
            </div>
            <p>Each of these has a live page that responded when this site was built. <Link to="/projects">See all {projects.length} projects</Link>.</p>
          </Reveal>
          <div className="project-grid">
            {featured.map((project, index) => (
              <Reveal key={project.source} delay={index * 0.06}>
                <TiltCard className="card project">
                  <div className="project-top"><p className="chip">{project.year} · {project.stack}</p><StackIcons stack={project.stack} /></div>
                  <h3><External href={project.live}>{project.title}</External></h3>
                  <p>{project.summary}</p>
                  <p className="project-links">
                    <External className="pill-link live" href={project.live}>{project.liveLabel}<span className="sr"> {project.title}</span></External>
                    <External className="pill-link" href={project.source}>Source<span className="sr"> for {project.title}</span></External>
                  </p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <Reveal className="wrap cta">
          <p className="eyebrow">Contact</p>
          <h2>Need someone who keeps the platform <span className="serif">up and accounted for</span>?</h2>
          <div className="actions center">
            <Magnetic><Link className="button button-glow" to="/contact">Write to me</Link></Magnetic>
            <Magnetic><a className="button button-ghost" href={`mailto:${profile.email}`}>{profile.email}</a></Magnetic>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
