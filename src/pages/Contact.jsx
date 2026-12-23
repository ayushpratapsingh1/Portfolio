import ContactForm from "../components/ContactForm";
import External from "../components/External";
import { Reveal, TiltCard } from "../components/fx";
import TechIcon from "../components/TechIcon";
import { profile } from "../content/profile";
import usePage from "../usePage";

export default function Contact() {
  usePage(
    "Contact — Ayush Pratap Singh",
    "Email, phone, LinkedIn, GitHub, and a form that posts to the same inbox.",
  );

  const direct = [
    ["Email", profile.email, `mailto:${profile.email}`, false],
    ["Phone", profile.phone, profile.phoneHref, false],
    ["LinkedIn", "ayushpratapsingh1", profile.linkedin, true],
    ["GitHub", "ayushpratapsingh1", profile.github, true],
    ["Resume", "Open the PDF", profile.resume, true],
  ];

  return (
    <div className="page">
      <section className="section page-top">
        <div className="wrap">
          <Reveal className="section-head">
            <div>
              <p className="eyebrow">Contact</p>
              <h1 className="page-title">Write to <span className="serif">me</span></h1>
            </div>
            <p>Email is the reliable path. The form posts to the same inbox.</p>
          </Reveal>
          <div className="contact-grid">
            <div className="direct-list">
              {direct.map(([label, text, href, external], index) => (
                <Reveal key={label} delay={index * 0.06}>
                  {external ? (
                    <External className="card direct" href={href}>
                      <span className="direct-icon"><TechIcon name={label} /></span>
                      <span className="direct-text"><span className="chip">{label}</span><span>{text}</span></span>
                    </External>
                  ) : (
                    <a className="card direct" href={href}>
                      <span className="direct-icon"><TechIcon name={label} /></span>
                      <span className="direct-text"><span className="chip">{label}</span><span>{text}</span></span>
                    </a>
                  )}
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.1}>
              <TiltCard className="card form-card">
                <ContactForm />
              </TiltCard>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
