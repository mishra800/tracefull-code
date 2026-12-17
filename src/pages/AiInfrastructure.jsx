import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import AiIcon from "./ai/AiIcon";
import "./AiInfrastructure.css";
import "./ai/AiTheme.css";

const IMG = "/assets/images/ai-infrastructure/";
const CONTACT = "/contact-us?topic=AI%20Infrastructure";

const pillars = [
  { icon: "chip", title: "Scalability for Growing AI Workloads" },
  { icon: "gauge", title: "Faster Processing with GPU Acceleration" },
  { icon: "database", title: "High-Speed Data Movement and Storage" },
  { icon: "shieldCheck", title: "Enterprise-Grade Reliability and Security" },
];

const solutions = [
  { title: "GPU Compute", img: "sol-gpu-compute.webp", text: "GPU-powered infrastructure for AI model training, development and inference." },
  { title: "Enterprise Servers", img: "sol-enterprise-servers.webp", text: "Scalable compute platforms designed around your workload requirements." },
  { title: "Storage Solutions", img: "sol-storage.webp", text: "High-performance storage to handle large datasets and data-intensive AI workloads." },
  { title: "High-Speed Networking", img: "sol-networking.webp", text: "Reliable and high-speed connectivity to support seamless AI operations." },
  { title: "AI-Ready Data Center", img: "sol-datacenter.webp", text: "Infrastructure planning and integration to support AI computing environments." },
  { title: "Infrastructure Integration", img: "sol-integration.webp", text: "End-to-end design, deployment and integration services tailored to your AI needs." },
];

const partners = [
  { name: "Nutanix", logo: "/assets/images/ai-labs/logo-nutanix.png", to: "/partners?partner=nutanix", text: "Hyperconverged infrastructure for modern AI and enterprise workloads." },
  { name: "HPE", logo: "/assets/images/ai-infrastructure/logo-hpe.png", to: "/partners?partner=hpe", text: "Enterprise servers, storage and networking for AI-driven organizations." },
  { name: "Lenovo", logo: "/assets/images/ai-labs/logo-lenovo.png", to: "/partners?partner=lenovo", text: "High-performance servers and infrastructure for AI and HPC workloads." },
];

const architecture = [
  { title: "AI Applications", img: "arch-ai-apps.webp", text: "Enterprise apps, models and workloads" },
  { title: "GPU Compute", img: "arch-gpu.webp", text: "High-performance GPU acceleration" },
  { title: "Enterprise Servers", img: "arch-servers.webp", text: "Scalable compute platforms" },
  { title: "Storage", img: "arch-storage.webp", text: "High-capacity, high-performance storage" },
  { title: "Networking", img: "arch-networking.webp", text: "High-speed connectivity" },
  { title: "Data Center", img: "arch-datacenter.webp", text: "AI-ready infrastructure" },
];

const useCases = [
  { icon: "building", title: "Enterprise AI", text: "Infrastructure for AI applications and enterprise workloads." },
  { icon: "brain", title: "AI/ML Development", text: "Compute resources for model development and experimentation." },
  { icon: "cap", title: "AI Labs", text: "Infrastructure for educational institutions, research and innovation.", to: "/ai-solutions/ai-labs" },
  { icon: "chartUp", title: "AI Inference", text: "Compute infrastructure for running AI models and application." },
];

const reasons = [
  { icon: "people", title: "Infrastructure Expertise", text: "Deep expertise across compute, storage, networking and data center solutions." },
  { icon: "network", title: "Multi-Vendor Solutions", text: "Access to leading OEMs and the right solutions for your requirements." },
  { icon: "gear", title: "Workload-Focused Design", text: "Infrastructure tailored to your AI workloads and performance goals." },
  { icon: "handshake", title: "Deployment & Integration Support", text: "End-to-end support from planning to deployment and integration." },
];

const Eyebrow = ({ children }) => <span className="ent-eyebrow">{children}</span>;

const GoldButton = ({ to, children, outline }) => (
  <Link to={to} className={`ent-btn${outline ? " ent-btn--outline" : ""}`}>
    {children}
    <span className="ent-btn__circle"><AiIcon name="arrow" /></span>
  </Link>
);

export default function AiInfrastructure() {
  return (
    <div className="ent">
      <SEO
        title="AI Infrastructure | GPU Compute, Servers, Storage & AI Data Centers | Trace Network"
        description="Deploy AI-ready infrastructure with the right combination of GPU compute, enterprise servers, storage and high-speed networking. Trace Network helps businesses integrate infrastructure tailored to their AI requirements."
        keywords="AI infrastructure, enterprise AI, GPU compute, enterprise servers, AI storage, AI networking, AI data center, Nutanix, HPE, Lenovo"
      />

      {/* Hero */}
      <section className="ent-hero">
        <div className="ent-hero__media" aria-hidden="true">
          <img src={`${IMG}hero.webp`} alt="" />
        </div>
        <div className="ent-wrap">
          <div className="ent-hero__content" data-aos="fade-up">
            <Eyebrow>AI Infrastructure</Eyebrow>
            <h1 className="ent-hero__title">
              Build the Foundation <span>for AI Workloads</span>
            </h1>
            <p>Deploy AI-ready infrastructure with the right combination of GPU compute, enterprise servers, storage and high-speed networking.</p>
            <p>Trace Network helps businesses identify and integrate infrastructure solutions tailored to their AI requirements.</p>
            <GoldButton to={CONTACT}>Discuss Your Requirements</GoldButton>
            <div className="ent-hero__partners">
              <span>Technology Partners</span>
              <img src={`${IMG}hero-logo-nutanix.png`} alt="Nutanix" />
              <img src={`${IMG}hero-logo-hpe.png`} alt="HPE" className="ent-hero__logo-hpe" />
              <img src={`${IMG}hero-logo-lenovo.png`} alt="Lenovo" />
            </div>
          </div>
        </div>
      </section>

      {/* Why it matters */}
      <section className="ent-section ent-section--light">
        <div className="ent-wrap ent-split">
          <div data-aos="fade-up">
            <Eyebrow>Why AI Infrastructure Matters</Eyebrow>
            <h2 className="ent-title">Powering the Next Generation of Innovation</h2>
            <p className="ent-lead">AI workloads demand high performance, scalability and reliable infrastructure. The right foundation helps you accelerate innovation and unlock greater business value.</p>
          </div>
          <ul className="ent-pillars">
            {pillars.map((p, i) => (
              <li key={p.title} data-aos="fade-up" data-aos-delay={i * 80}>
                <span className="ent-round"><AiIcon name={p.icon} /></span>
                <span className="ent-pillars__title">{p.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Solutions */}
      <section className="ent-section ent-section--dark">
        <div className="ent-wrap">
          <div className="ent-head-row" data-aos="fade-up">
            <div>
              <Eyebrow>Our Solutions</Eyebrow>
              <h2 className="ent-title">Infrastructure Built <span>for AI</span></h2>
              <p className="ent-lead">From compute to storage and networking, we provide the essential building blocks to support your AI journey.</p>
            </div>
            <GoldButton to={CONTACT} outline>Discuss Your Requirements</GoldButton>
          </div>
          <div className="ent-solutions">
            {solutions.map((s, i) => (
              <article key={s.title} className="ent-card" data-aos="fade-up" data-aos-delay={(i % 6) * 60}>
                <span className="ent-card__img"><img src={`${IMG}${s.img}`} alt={s.title} loading="lazy" /></span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="ent-section ent-section--cream">
        <div className="ent-wrap ent-partners">
          <div data-aos="fade-up">
            <Eyebrow>Our Technology Partners</Eyebrow>
            <h2 className="ent-title">The Right Technologies for Your AI Infrastructure</h2>
            <p className="ent-lead">We work with leading technology OEMs to identify and integrate infrastructure suited to your business requirements.</p>
          </div>
          <div className="ent-partners__cards">
            {partners.map((p, i) => (
              <div key={p.name} className="ent-partner" data-aos="fade-up" data-aos-delay={i * 80}>
                <span className="ent-partner__logo"><img src={p.logo} alt={p.name} loading="lazy" /></span>
                <p>{p.text}</p>
                <Link to={p.to} className="ent-partner__btn">
                  Explore {p.name} <AiIcon name="arrow" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section className="ent-section ent-section--dark">
        <div className="ent-wrap">
          <div className="ent-head-row ent-head-row--text" data-aos="fade-up">
            <div>
              <Eyebrow>AI Infrastructure Architecture</Eyebrow>
              <h2 className="ent-title">End-to-End Infrastructure for AI Workloads</h2>
            </div>
            <p className="ent-lead">A complete infrastructure stack to support your AI applications, from compute and storage to networking and data center.</p>
          </div>
          <ol className="ent-arch">
            {architecture.map((a, i) => (
              <li key={a.title} data-aos="fade-up" data-aos-delay={i * 80}>
                <span className="ent-arch__img"><img src={`${IMG}${a.img}`} alt={a.title} loading="lazy" /></span>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Use cases */}
      <section className="ent-section ent-section--light">
        <div className="ent-wrap">
          <div className="ent-head-row ent-head-row--text" data-aos="fade-up">
            <div>
              <Eyebrow>Where AI Infrastructure Fits</Eyebrow>
              <h2 className="ent-title">Powering AI Across Industries and Use Cases</h2>
            </div>
            <p className="ent-lead">Our infrastructure solutions support a wide range of AI applications, from enterprise deployments to research and innovation.</p>
          </div>
          <div className="ent-uses">
            {useCases.map((u, i) => {
              const body = (
                <>
                  <span className="ent-round ent-round--lg"><AiIcon name={u.icon} /></span>
                  <span>
                    <span className="ent-uses__title">{u.title}</span>
                    <span className="ent-uses__text">{u.text}</span>
                  </span>
                </>
              );
              return u.to ? (
                <Link key={u.title} to={u.to} className="ent-use" data-aos="fade-up" data-aos-delay={i * 80}>{body}</Link>
              ) : (
                <div key={u.title} className="ent-use" data-aos="fade-up" data-aos-delay={i * 80}>{body}</div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Trace */}
      <section className="ent-section ent-section--cream">
        <div className="ent-wrap ent-why">
          <div data-aos="fade-up">
            <Eyebrow>Why Choose Trace Network</Eyebrow>
            <h2 className="ent-title">Your Partner for AI Infrastructure</h2>
            <p className="ent-lead">We help businesses build, deploy and manage AI-ready infrastructure with the right combination of technology, expertise and support.</p>
          </div>
          <ul className="ent-reasons">
            {reasons.map((r, i) => (
              <li key={r.title} data-aos="fade-up" data-aos-delay={i * 80}>
                <span className="ent-round"><AiIcon name={r.icon} /></span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="ent-cta">
        <div className="ent-cta__media" aria-hidden="true">
          <img src={`${IMG}cta-chip.webp`} alt="" loading="lazy" />
        </div>
        <div className="ent-wrap">
          <div className="ent-cta__content" data-aos="fade-up">
            <Eyebrow>Get Started</Eyebrow>
            <h2 className="ent-cta__title">Planning Your <span>AI Infrastructure?</span></h2>
            <p>Let's identify the right infrastructure for your AI workloads, performance requirements and budget.</p>
            <GoldButton to={CONTACT}>Talk to Our Team</GoldButton>
          </div>
        </div>
      </section>
    </div>
  );
}
