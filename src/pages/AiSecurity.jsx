import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import AiIcon from "./ai/AiIcon";
import "./AiLabs.css";
import "./ai/AiPages.css";
import "./ai/AiTheme.css";

const IMG = "/assets/images/ai-security/";
const CONTACT = "/contact-us?topic=AI%20Security";

// Cards link to existing solution pages where one exists
const solutions = [
  { title: "AI Data Security", img: "ai-data-security.webp", to: CONTACT, text: "Protect sensitive business data across AI applications, interactions and workflows." },
  { title: "Shadow AI Protection", img: "shadow-ai.webp", to: CONTACT, text: "Identify unauthorized AI tools and help prevent sensitive data from reaching unapproved applications." },
  { title: "Data Loss Prevention (DLP)", img: "dlp.webp", to: "/data-security/data-loss-prevention", text: "Monitor and control the movement of sensitive data across endpoints, networks and cloud applications." },
  { title: "Zero Trust Security", img: "zero-trust.webp", to: "/network-security/ztna", text: "Control access to business resources through identity verification and context-based security policies." },
  { title: "Endpoint Security", img: "endpoint-security.webp", to: "/network-security/endpoint-security-edr-xdr", text: "Protect business devices against malware, ransomware and evolving cyber threats." },
  { title: "Network Security", img: "network-security.webp", to: "/network-security/firewall", text: "Secure network traffic, applications and connected environments against unauthorized access and threats." },
];

const partners = [
  { name: "Forcepoint", logo: `${IMG}logo-forcepoint.png`, to: "/partners?partner=forcepoint", tags: ["AI Data Security", "Data Loss Prevention"] },
  { name: "Sophos", logo: `${IMG}logo-sophos.png`, to: "/partners?partner=sophos", tags: ["Endpoint Security", "Network Security", "Managed Detection and Response"] },
  { name: "Palo Alto Networks", logo: `${IMG}logo-paloalto.png`, to: "/partners?partner=paloalto", tags: ["Network Security", "Cloud Security", "Secure Access"] },
  { name: "Netskope", logo: `${IMG}logo-netskope.png`, to: CONTACT, tags: ["Cloud Security", "Data Protection", "Secure Access"] },
];

export default function AiSecurity() {
  return (
    <div className="ail">
      <SEO
        title="AI Security | AI Data Security, Shadow AI & DLP | Trace Network"
        description="Protect your data as AI enters the enterprise. Trace Network secures data, users and AI environments with AI data security, shadow AI protection, DLP, zero trust, endpoint and network security."
        keywords="AI security, AI data security, shadow AI, data loss prevention, zero trust, endpoint security, network security, Forcepoint, Sophos, Palo Alto, Netskope"
      />

      {/* Hero */}
      <section className="ail-hero">
        <div className="ail-hero__media" aria-hidden="true">
          <img src={`${IMG}hero-ai-security.webp`} alt="" />
        </div>
        <div className="ail-wrap ail-hero__inner">
          <div className="ail-hero__content" data-aos="fade-up">
            <span className="ail-eyebrow">AI Security</span>
            <h1 className="ail-hero__title">
              Protect Your Data as <span>AI Enters the Enterprise</span>
            </h1>
            <p>As AI adoption grows, so do the risks of sensitive data exposure, unauthorized AI usage and emerging cyber threats.</p>
            <p>Trace Network helps businesses secure their data, users and AI environments with security solutions tailored to their requirements.</p>
            <a href="#ai-security-solutions" className="ail-btn">
              Explore AI Security Solutions <AiIcon name="arrow" className="ail-btn__icon" />
            </a>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="ail-section" id="ai-security-solutions">
        <div className="ail-wrap">
          <div className="ail-head" data-aos="fade-up">
            <span className="ail-eyebrow">Our Solutions</span>
            <h2 className="ail-title">Security for the <span>AI-Driven Enterprise</span></h2>
          </div>
          <div className="ail-solutions ail-solutions--3">
            {solutions.map((s, i) => (
              <Link key={s.title} to={s.to} className="ail-card ail-card--side" data-aos="fade-up" data-aos-delay={(i % 3) * 80}>
                <span className="ail-card__img"><img src={`${IMG}${s.img}`} alt={s.title} loading="lazy" /></span>
                <span className="ail-card__body">
                  <span className="ail-card__title">{s.title}</span>
                  <span className="ail-card__text">{s.text}</span>
                  <span className="ail-circle"><AiIcon name="arrow" /></span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Technology partners */}
      <section className="ail-section ail-section--band">
        <div className="ail-wrap">
          <div className="ail-head" data-aos="fade-up">
            <span className="ail-eyebrow">Our Technology Partners</span>
            <h2 className="ail-title">Security Solutions from <span>Leading OEMs</span></h2>
            <p className="ail-intro">We bring together security technologies from leading OEMs to help businesses address evolving cyber risks, protect sensitive information and strengthen their security posture.</p>
          </div>
          <div className="ail-partners ail-partners--4">
            {partners.map((p, i) => (
              <Link key={p.name} to={p.to} className="ail-partner" data-aos="fade-up" data-aos-delay={i * 80}>
                <span className="ail-partner__logo"><img src={p.logo} alt={p.name} loading="lazy" /></span>
                <span className="ail-partner__tags">{p.tags.join(" | ")}</span>
                <span className="ail-circle ail-circle--light"><AiIcon name="arrow" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="ail-cta">
        <div className="ail-cta__media" aria-hidden="true">
          <img src={`${IMG}cta-security.webp`} alt="" loading="lazy" />
        </div>
        <div className="ail-wrap">
          <div className="ail-cta__content ail-cta__content--wide" data-aos="fade-up">
            <h2 className="ail-title ail-cta__title">Is Your Business Ready for the <span>New AI Security Challenges?</span></h2>
            <p>Let's identify potential security gaps and explore solutions to protect your data, users and IT environment.</p>
            <Link to={CONTACT} className="ail-btn">
              Talk to Our Security Team <AiIcon name="arrow" className="ail-btn__icon" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
