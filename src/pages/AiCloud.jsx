import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import AiIcon from "./ai/AiIcon";
import "./AiLabs.css";
import "./ai/AiPages.css";
import "./ai/AiTheme.css";

const IMG = "/assets/images/ai-cloud/";
const CONTACT = "/contact-us?topic=AI%20Cloud";

const solutions = [
  { title: "GPU Cloud", icon: "chip", img: "gpu-cloud.webp", text: "Access GPU computing resources for AI development, model training and inference." },
  { title: "Hybrid Cloud", icon: "cloudUp", img: "hybrid-cloud.webp", text: "Combine on-premises infrastructure with cloud resources to meet your workload requirements." },
  { title: "Private Cloud", icon: "servers", img: "private-cloud.webp", text: "Run workloads in a dedicated cloud environment aligned with your infrastructure and control requirements." },
  { title: "AI Workloads", icon: "brainHead", img: "ai-workloads.webp", text: "Support AI development, experimentation and deployment with flexible cloud resources." },
];

const reasons = [
  { title: "Reduce Initial Investment", icon: "dbDown", text: "Access cloud resources without significant upfront infrastructure costs." },
  { title: "Scale on Demand", icon: "chartUp", text: "Adjust computing resources as your AI workloads grow." },
  { title: "Flexible Deployment", icon: "cloudGear", text: "Choose cloud environments based on your performance and data requirements." },
  { title: "Simplify Infrastructure Management", icon: "gear", text: "Reduce the burden of managing physical infrastructure in-house." },
];

export default function AiCloud() {
  return (
    <div className="ail">
      <SEO
        title="AI Cloud | GPU Cloud, Hybrid & Private Cloud for AI Workloads | Trace Network"
        description="Access the cloud infrastructure needed to develop, deploy and scale AI workloads. Trace Network helps you identify GPU, hybrid and private cloud solutions tailored to your AI requirements."
        keywords="AI cloud, GPU cloud, hybrid cloud for AI, private cloud, AI workloads, cloud AI infrastructure"
      />

      {/* Hero */}
      <section className="ail-hero">
        <div className="ail-hero__media" aria-hidden="true">
          <img src={`${IMG}hero-ai-cloud.webp`} alt="" />
        </div>
        <div className="ail-wrap ail-hero__inner">
          <div className="ail-hero__content" data-aos="fade-up">
            <span className="ail-eyebrow">AI Cloud</span>
            <h1 className="ail-hero__title">
              Run AI Workloads <span>Without Building</span> <em className="ail-hero__tail">Everything Yourself</em>
            </h1>
            <p>Access the cloud infrastructure needed to develop, deploy and scale AI workloads without the complexity of building and maintaining everything on-premises.</p>
            <p>Trace Network helps you identify cloud solutions tailored to your AI computing and business requirements.</p>
            <a href="#ai-cloud-solutions" className="ail-btn">
              Explore AI Cloud Solutions <AiIcon name="arrow" className="ail-btn__icon" />
            </a>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="ail-section" id="ai-cloud-solutions">
        <div className="ail-wrap">
          <div className="ail-head" data-aos="fade-up">
            <span className="ail-eyebrow">Our Solutions</span>
            <h2 className="ail-title">Cloud Solutions for <span>AI Workloads</span></h2>
          </div>
          <div className="ail-solutions ail-solutions--4">
            {solutions.map((s, i) => (
              <Link key={s.title} to={CONTACT} className="ail-card ail-card--plain" data-aos="fade-up" data-aos-delay={i * 80}>
                <span className="ail-card__img"><img src={`${IMG}${s.img}`} alt={s.title} loading="lazy" /></span>
                <span className="ail-card__body">
                  <span className="ail-card__row">
                    <span className="ail-card__iconbox"><AiIcon name={s.icon} /></span>
                    <span className="ail-card__title">{s.title}</span>
                  </span>
                  <span className="ail-card__text">{s.text}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why AI Cloud */}
      <section className="ail-section ail-section--band">
        <div className="ail-wrap">
          <div className="ail-head" data-aos="fade-up">
            <span className="ail-eyebrow">Why AI Cloud?</span>
            <h2 className="ail-title">Why <span>AI Cloud?</span></h2>
          </div>
          <ul className="ail-audience">
            {reasons.map((r, i) => (
              <li key={r.title} data-aos="fade-up" data-aos-delay={i * 80}>
                <span className="ail-why__icon"><AiIcon name={r.icon} /></span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="ail-cta">
        <div className="ail-cta__media" aria-hidden="true">
          <img src={`${IMG}cta-cloud.webp`} alt="" loading="lazy" />
        </div>
        <div className="ail-wrap">
          <div className="ail-cta__content" data-aos="fade-up">
            <h2 className="ail-title ail-cta__title">Ready to Run AI <span>in the Cloud?</span></h2>
            <p>Let's identify the right cloud environment for your AI workloads, computing requirements and budget.</p>
            <Link to={CONTACT} className="ail-btn">
              Talk to Our Team <AiIcon name="arrow" className="ail-btn__icon" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
