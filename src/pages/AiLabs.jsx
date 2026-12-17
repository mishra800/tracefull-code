import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import "./AiLabs.css";
import "./ai/AiTheme.css";

const IMG = "/assets/images/ai-labs/";

// Line icons in the style of the design (orange outline)
const ICONS = {
  monitor: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /><path d="M7 8h4" /></>,
  servers: <><rect x="4" y="3" width="16" height="5" rx="1.5" /><rect x="4" y="9.5" width="16" height="5" rx="1.5" /><rect x="4" y="16" width="16" height="5" rx="1.5" /><path d="M7.5 5.5h.01M7.5 12h.01M7.5 18.5h.01" /></>,
  apps: <><rect x="4" y="4" width="6.5" height="6.5" rx="2" /><rect x="13.5" y="4" width="6.5" height="6.5" rx="2" /><rect x="4" y="13.5" width="6.5" height="6.5" rx="2" /><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2" /></>,
  database: <><ellipse cx="12" cy="5.5" rx="7" ry="2.5" /><path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13" /><path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" /></>,
  shield: <><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" /><path d="M9 12l2 2 4-4" /></>,
  cap: <><path d="M2 9l10-5 10 5-10 5-10-5z" /><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" /><path d="M22 9v6" /></>,
  microscope: <><path d="M6 21h12M9 21v-3a6 6 0 0 0 9-5.2" /><path d="M9.5 4.5l3-1.5 3.5 7-3 1.5z" /><path d="M11 12.5a2.5 2.5 0 1 0 0 .01" /><path d="M8 14l-2 1" /></>,
  building: <><rect x="4" y="3" width="11" height="18" rx="1" /><path d="M15 9h4a1 1 0 0 1 1 1v11h-5M7.5 7h4M7.5 11h4M7.5 15h4" /></>,
  people: <><circle cx="12" cy="7" r="3" /><circle cx="5.5" cy="9.5" r="2.2" /><circle cx="18.5" cy="9.5" r="2.2" /><path d="M7 20v-1.5A4.5 4.5 0 0 1 11.5 14h1A4.5 4.5 0 0 1 17 18.5V20M2.5 19v-1a3 3 0 0 1 3-3M21.5 19v-1a3 3 0 0 0-3-3" /></>,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
};

const Icon = ({ name, className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {ICONS[name]}
  </svg>
);

const solutions = [
  { title: "GPU Workstations", icon: "monitor", img: "gpu-workstations.webp", text: "High-performance workstations for AI/ML development, model training and hands-on experimentation." },
  { title: "GPU Servers", icon: "servers", img: "gpu-servers.webp", text: "Scalable computing infrastructure for AI workloads, collaborative research and model development." },
  { title: "AI Software & Platforms", icon: "apps", img: "ai-software.webp", text: "Software environments and platforms to support AI development, experimentation and learning." },
  { title: "Networking & Storage", icon: "database", img: "networking-storage.webp", text: "Reliable connectivity and data storage to support AI workloads and shared computing environments." },
  { title: "Security & Infrastructure Management", icon: "shield", img: "security-management.webp", text: "Protect AI Lab infrastructure, manage access and maintain visibility across connected systems." },
];

const audiences = [
  { title: "Universities & Engineering Colleges", icon: "cap", text: "Set up AI/ML labs for practical learning, academic projects and advanced computing." },
  { title: "Research Institutions", icon: "microscope", text: "Support experimentation, data-intensive research and AI model development." },
  { title: "Enterprise R&D Teams", icon: "building", text: "Create dedicated environments for AI prototyping, testing and innovation." },
  { title: "Corporate Training Centres", icon: "people", text: "Provide infrastructure for AI skills development, technical training and hands-on workshops." },
];

const partners = [
  { name: "Nutanix", logo: "/assets/images/ai-labs/logo-nutanix.png", to: "/partners?partner=nutanix", tags: ["Infrastructure Platforms", "Virtualization", "Enterprise AI"] },
  { name: "HPE", logo: "/assets/images/ai-labs/logo-hpe.png", to: "/partners?partner=hpe", tags: ["GPU Servers", "Enterprise Storage"] },
  { name: "Lenovo", logo: "/assets/images/ai-labs/logo-lenovo.png", to: "/partners?partner=lenovo", tags: ["AI Workstations", "GPU Servers", "High-Performance Computing"] },
];

const Eyebrow = ({ children }) => <span className="ail-eyebrow">{children}</span>;

export default function AiLabs() {
  return (
    <div className="ail">
      <SEO
        title="AI Labs | GPU Workstations, Servers & AI Lab Setup | Trace Network"
        description="Trace Network helps educational institutions, research teams and enterprises plan and deploy AI Labs with GPU workstations, GPU servers, AI software, networking, storage and security."
        keywords="AI lab setup, GPU workstations, GPU servers, AI infrastructure, AI lab for colleges, AI research lab, enterprise AI lab"
      />

      {/* Hero */}
      <section className="ail-hero">
        <div className="ail-hero__media" aria-hidden="true">
          <img src={`${IMG}hero-lab.webp`} alt="" />
        </div>
        <div className="ail-wrap ail-hero__inner">
          <div className="ail-hero__content" data-aos="fade-up">
            <Eyebrow>AI Labs</Eyebrow>
            <h1 className="ail-hero__title">
              Build an Environment for <span>AI Learning, Experimentation and Research</span>
            </h1>
            <p>Create AI-ready environments for learning, research and innovation with the right combination of GPU computing, servers, software and supporting infrastructure.</p>
            <p>Trace Network helps educational institutions, research teams and enterprises plan and deploy AI Labs tailored to their requirements.</p>
            <Link to="/contact-us?topic=AI%20Labs" className="ail-btn">
              Plan Your AI Lab <Icon name="arrow" className="ail-btn__icon" />
            </Link>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="ail-section">
        <div className="ail-wrap">
          <div className="ail-head" data-aos="fade-up">
            <Eyebrow>Our Solutions</Eyebrow>
            <h2 className="ail-title">Everything You Need to Build an <span>AI Lab</span></h2>
          </div>
          <div className="ail-solutions">
            {solutions.map((s, i) => (
              <Link
                key={s.title}
                to="/contact-us?topic=AI%20Labs"
                className={`ail-card${i > 2 ? " ail-card--wide" : ""}`}
                data-aos="fade-up"
                data-aos-delay={(i % 3) * 80}
              >
                <span className="ail-card__img"><img src={`${IMG}${s.img}`} alt={s.title} loading="lazy" /></span>
                <span className="ail-card__body">
                  <Icon name={s.icon} className="ail-card__icon" />
                  <span className="ail-card__title">{s.title}</span>
                  <span className="ail-card__text">{s.text}</span>
                  <span className="ail-circle"><Icon name="arrow" /></span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Who can benefit */}
      <section className="ail-section ail-section--band">
        <div className="ail-wrap">
          <div className="ail-head" data-aos="fade-up">
            <Eyebrow>Who Can Benefit?</Eyebrow>
            <h2 className="ail-title">AI Labs for <span>Learning, Research and Innovation</span></h2>
          </div>
          <ul className="ail-audience">
            {audiences.map((a, i) => (
              <li key={a.title} data-aos="fade-up" data-aos-delay={i * 80}>
                <Icon name={a.icon} className="ail-audience__icon" />
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Technology partners */}
      <section className="ail-section">
        <div className="ail-wrap">
          <div className="ail-head" data-aos="fade-up">
            <Eyebrow>Our Technology Partners</Eyebrow>
            <h2 className="ail-title">The Right Technologies for Your <span>AI Lab</span></h2>
            <p className="ail-intro">We bring together infrastructure and technology solutions from leading OEMs to help build AI Labs aligned with your computing, research and learning requirements.</p>
          </div>
          <div className="ail-partners">
            {partners.map((p, i) => (
              <Link key={p.name} to={p.to} className="ail-partner" data-aos="fade-up" data-aos-delay={i * 80}>
                <span className="ail-partner__logo"><img src={p.logo} alt={p.name} loading="lazy" /></span>
                <span className="ail-partner__tags">{p.tags.join(" | ")}</span>
                <span className="ail-circle ail-circle--light"><Icon name="arrow" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="ail-cta">
        <div className="ail-cta__media" aria-hidden="true">
          <img src={`${IMG}cta-ai-lab.webp`} alt="" loading="lazy" />
        </div>
        <div className="ail-wrap">
          <div className="ail-cta__content" data-aos="fade-up">
            <Eyebrow>Planning to Set Up an AI Lab?</Eyebrow>
            <h2 className="ail-title">Planning to Set Up an <span>AI Lab?</span></h2>
            <p>Whether you're equipping an engineering college, establishing a research facility or building an enterprise AI environment, Trace Network can help you identify the right infrastructure for your objectives.</p>
            <Link to="/contact-us?topic=AI%20Labs" className="ail-btn">
              Discuss Your AI Lab Requirements <Icon name="arrow" className="ail-btn__icon" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
