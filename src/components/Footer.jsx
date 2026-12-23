import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { nav, profile } from "../content/profile";
import { upcoming } from "../content/experience";
import External from "./External";
import Logo from "./Logo";
import TechIcon from "./TechIcon";
import { Magnetic, Reveal } from "./fx";

const istFormat = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

function useIstClock() {
  const [now, setNow] = useState(() => istFormat.format(new Date()));
  useEffect(() => {
    const id = window.setInterval(() => setNow(istFormat.format(new Date())), 20000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

export default function Footer() {
  const time = useIstClock();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const elsewhere = [
    ["GitHub", profile.github],
    ["LinkedIn", profile.linkedin],
    ["LeetCode", profile.leetcode],
    ["Resume", profile.resume],
  ];

  return (
    <footer className="site-footer">
      <div className="wrap">
        <Reveal className="footer-top">
          <div>
            <p className="eyebrow">Get in touch</p>
            <p className="footer-big">
              Platforms that stay up, and <span className="serif">add up</span>.
            </p>
          </div>
          <div className="footer-cta">
            <Magnetic>
              <button type="button" className="footer-mail" onClick={copy} aria-live="polite">
                <span className="footer-mail-text">{profile.email}</span>
                <span className="footer-mail-hint">{copied ? "Copied" : "Copy"}</span>
              </button>
            </Magnetic>
            <Link className="button button-glow small" to="/contact">Write to me</Link>
          </div>
        </Reveal>

        <div className="footer-cols">
          <div className="footer-about">
            <p className="footer-brand"><Logo className="brand-mark" />Ayush Pratap Singh</p>
            <p>DevOps engineer at Reltio. I run the shared cloud platform and make it account for what it costs.</p>
          </div>
          <nav className="footer-col" aria-label="Footer">
            <p className="footer-col-title">Site</p>
            <Link to="/">Home</Link>
            {nav.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
          </nav>
          <div className="footer-col">
            <p className="footer-col-title">Elsewhere</p>
            {elsewhere.map(([label, href]) => (
              <External key={label} href={href} className="footer-link"><TechIcon name={label} />{label}<span aria-hidden="true" className="ext">↗</span></External>
            ))}
          </div>
          <div className="footer-col">
            <p className="footer-col-title">Currently</p>
            <p className="footer-status"><i className="dot-live" />On the cloud platform rotation</p>
            {upcoming.map((item) => (
              <p className="footer-status" key={item.name}>
                <i className="dot-soon" />
                {item.short} · {item.status.toLowerCase()}
              </p>
            ))}
          </div>
        </div>
      </div>

      <p className="footer-wordmark" aria-hidden="true">Ayush Pratap Singh</p>

      <div className="wrap footer-base">
        <p>© {new Date().getFullYear()} Ayush Pratap Singh</p>
        <p>India · {time} IST</p>
        <button type="button" className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
