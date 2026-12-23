import { useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import External from "../components/External";
import { Reveal, TiltCard } from "../components/fx";
import { CardSkeleton } from "../components/Skeletons";
import { StackIcons } from "../components/TechIcon";
import { filters, projects } from "../content/projects";
import { useMotion } from "../motion";
import usePage from "../usePage";

export default function Projects() {
  usePage(
    "Projects — Ayush Pratap Singh",
    "Public repositories and the live demos that still respond.",
  );
  const { motion: on } = useMotion();
  const [area, setArea] = useState("all");
  const [shown, setShown] = useState("all");
  const [pending, setPending] = useState(false);
  const token = useRef(0);
  const visible = projects.filter((project) => shown === "all" || project.area === shown);

  function choose(next) {
    if (next === area) return;
    setArea(next);
    if (!on) {
      setShown(next);
      setPending(false);
      return;
    }
    const current = token.current + 1;
    token.current = current;
    setPending(true);
    window.setTimeout(() => {
      if (token.current !== current) return;
      setShown(next);
      setPending(false);
    }, 520);
  }

  return (
    <div className="page">
      <section className="section page-top">
        <div className="wrap">
          <Reveal className="section-head">
            <div>
              <p className="eyebrow">Projects</p>
              <h1 className="page-title">Code I can <span className="serif">link</span></h1>
            </div>
            <p>Every Source button opens the GitHub repository. Live opens a demo that responded when this site was built. A project without a Live button has a note saying why.</p>
          </Reveal>
          <LayoutGroup>
            <div className="filters" role="group" aria-label="Filter projects">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={area === filter.id}
                  onClick={() => choose(filter.id)}
                >
                  {area === filter.id ? <motion.span layoutId="filter-pill" className="filter-pill" /> : null}
                  <span>{filter.label}</span>
                  <span className="count">{filter.id === "all" ? projects.length : projects.filter((p) => p.area === filter.id).length}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
          {pending ? (
            <div className="project-grid" aria-hidden="true">
              {["a", "b", "c", "d", "e", "f"].map((key) => <CardSkeleton key={key} />)}
            </div>
          ) : (
            <motion.div layout className="project-grid">
              <AnimatePresence>
                {visible.map((project, index) => (
                  <motion.div
                    key={project.source}
                    layout
                    initial={{ opacity: 0, y: 30, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.45, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <TiltCard className="card project">
                      <div className="project-top"><p className="chip">{project.year} · {project.stack}</p><StackIcons stack={project.stack} /></div>
                      <h3><External href={project.source}>{project.title}</External></h3>
                      <p>{project.summary}</p>
                      {project.note ? <p className="note">{project.note}</p> : null}
                      <p className="project-links">
                        {project.live ? (
                          <External className="pill-link live" href={project.live}>{project.liveLabel}<span className="sr"> {project.title}</span></External>
                        ) : null}
                        <External className="pill-link" href={project.source}>Source<span className="sr"> for {project.title}</span></External>
                      </p>
                    </TiltCard>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
