import { Suspense, useEffect, useState } from "react";
import { NavLink, useLocation, useOutlet } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { nav, profile } from "../content/profile";
import { useMotion } from "../motion";
import External from "./External";
import Footer from "./Footer";
import Logo from "./Logo";
import { PageSkeleton } from "./Skeletons";

function Cursor() {
  const { motion: on } = useMotion();
  useEffect(() => {
    const dot = document.querySelector(".cursor-glow");
    if (!dot || !on || !window.matchMedia("(pointer: fine)").matches) return undefined;
    const onMove = (event) => {
      dot.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [on]);
  return <div className="cursor-glow" aria-hidden="true" />;
}

export default function Layout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const outlet = useOutlet();
  const { motion: on, setMotion } = useMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });

  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const id = window.setTimeout(() => {
      document.documentElement.classList.remove("is-booting");
    }, on ? 650 : 0);
    return () => window.clearTimeout(id);
  }, [on]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <div className="aurora" aria-hidden="true"><span /><span /><span /></div>
      <div className="grid-bg" aria-hidden="true" />
      <Cursor />
      <div className="boot" aria-hidden="true">
        <div className="boot-inner">
          <Logo className="boot-logo" />
          <span className="boot-bar"><i /></span>
          <PageSkeleton />
        </div>
      </div>
      <a className="skip" href="#content">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <NavLink className="brand" to="/" end>
            <Logo className="brand-mark" />
            <span className="brand-name">Ayush Pratap Singh</span>
          </NavLink>
          <nav className={open ? "nav is-open" : "nav"} id="site-nav" aria-label="Site">
            {nav.map((item) => (
              <NavLink key={item.to} to={item.to} className="nav-link">
                {({ isActive }) => (
                  <>
                    {isActive ? <motion.span layoutId="nav-pill" className="nav-pill" transition={{ type: "spring", stiffness: 380, damping: 30 }} /> : null}
                    <span className="nav-text">{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <button
              type="button"
              className="motion-toggle"
              aria-pressed={on}
              onClick={() => setMotion(!on)}
              title="Turn animation on or off"
            >
              <span className="motion-dot" />
              Motion {on ? "on" : "off"}
            </button>
            <External className="button button-glow small" href={profile.resume}>Resume</External>
            <button
              className="nav-toggle"
              type="button"
              aria-expanded={open}
              aria-controls="site-nav"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>
      <main id="content">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <Suspense fallback={<PageSkeleton />}>{outlet}</Suspense>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </>
  );
}
