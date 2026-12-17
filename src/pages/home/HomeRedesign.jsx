import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import SEO from "../../components/SEO";
import { getSEOData } from "../../config/seoConfig";
import { API_ENDPOINTS } from "../../config/api";
import {
  heroSlides, stats, about, whyTrace, awards, partnersText, partnerLogos, processSteps,
  leadership, services, solutionAreas, testimonials, faqs, contactInfo, ctaPoints,
} from "./homeContent";
import { HeroArt, AboutArt, ServiceArt, SolutionArt } from "./HomeArt";
import "./Home.css";

const HERO_DELAY = 8000;
const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

// Cursor-following highlight on cards (reads --mx/--my in CSS)
const trackSpotlight = (e) => {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
};

function ScrollProgress() {
  const bar = useRef(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return <div className="hm-progress" aria-hidden="true"><span ref={bar} /></div>;
}

function SectionHead({ eyebrow, children, intro, align = "center", tone }) {
  return (
    <div className={`hm-head hm-head--${align}${tone ? ` hm-head--${tone}` : ""}`} data-aos="fade-up">
      {eyebrow && <span className="hm-eyebrow">{eyebrow}</span>}
      <h2 className="hm-title">{children}</h2>
      {intro && <p className="hm-intro">{intro}</p>}
    </div>
  );
}

function CountUp({ value, duration = 1600 }) {
  const ref = useRef(null);
  const animate = !prefersReducedMotion() && typeof IntersectionObserver !== "undefined";
  const [shown, setShown] = useState(animate ? 0 : value);

  useEffect(() => {
    const el = ref.current;
    if (!el || !animate) return;
    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - start) / duration);
        setShown(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration, animate]);

  return <span ref={ref}>{shown.toLocaleString("en-IN")}</span>;
}

function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = heroSlides.length;
  const go = useCallback((i) => setIndex((i + count) % count), [count]);

  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const t = setTimeout(() => go(index + 1), HERO_DELAY);
    return () => clearTimeout(t);
  }, [index, paused, go]);

  return (
    <section
      className="hm-hero"
      aria-roledescription="carousel"
      aria-label="Highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="hm-hero__backdrop" aria-hidden="true">
        <span className="hm-hero__grid" />
        <span className="hm-orb hm-orb--1" />
        <span className="hm-orb hm-orb--2" />
      </div>

      <div className="hm-wrap hm-hero__inner">
        <div className="hm-hero__art">
          <HeroArt />
        </div>
        {heroSlides.map((s, i) => (
          <div
            key={s.label}
            className={`hm-hero__slide${i === index ? " is-active" : ""}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            aria-hidden={i !== index}
          >
            <span className="hm-hero__kicker">
              <i className="fas fa-shield-alt" aria-hidden="true"></i> Trace Network &amp; Engineering · Since 2005
            </span>
            <h2 className="hm-hero__title">
              {s.title.map(([line, hl], li) => (
                <span key={line} className={`hm-hero__line${hl ? " hm-hl" : ""}`} style={{ "--i": li }}>{line}</span>
              ))}
            </h2>
            <p className="hm-hero__text">{s.text}</p>
            <div className="hm-hero__actions">
              <Link to="/contact-us" className="hm-btn hm-btn--primary" tabIndex={i === index ? 0 : -1}>
                {s.cta} <i className="fas fa-arrow-right" aria-hidden="true"></i>
              </Link>
              <a href={contactInfo.phoneHref} className="hm-btn hm-btn--ghost" tabIndex={i === index ? 0 : -1}>
                <i className="fas fa-phone" aria-hidden="true"></i> {contactInfo.phone}
              </a>
            </div>
          </div>
        ))}

        <div className="hm-hero__controls">
          <div className="hm-hero__tabs" role="tablist" aria-label="Choose slide">
            {heroSlides.map((s, i) => (
              <button
                key={s.label}
                type="button"
                role="tab"
                aria-selected={i === index}
                className={`hm-hero__tab${i === index ? " is-active" : ""}`}
                onClick={() => go(i)}
              >
                <span className="hm-hero__tab-num">0{i + 1}</span>
                <span className="hm-hero__tab-label">{s.label}</span>
                <span className="hm-hero__tab-bar" aria-hidden="true">
                  <span style={i === index && !paused ? { animationDuration: `${HERO_DELAY}ms` } : undefined} />
                </span>
              </button>
            ))}
          </div>
          <div className="hm-hero__arrows">
            <button type="button" className="hm-icon-btn" onClick={() => go(index - 1)} aria-label="Previous slide">
              <i className="fas fa-arrow-left" aria-hidden="true"></i>
            </button>
            <button type="button" className="hm-icon-btn" onClick={() => go(index + 1)} aria-label="Next slide">
              <i className="fas fa-arrow-right" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="hm-stats" aria-label="Success by the numbers">
      <div className="hm-wrap">
        <div className="hm-stats__card" data-aos="fade-up">
          <h2 className="hm-stats__heading">Success <span className="hm-hl">by</span> The <span className="hm-hl">Numbers</span></h2>
          <ul className="hm-stats__list">
            {stats.map((s) => (
              <li key={s.label}>
                <span className="hm-stats__icon" aria-hidden="true"><i className={`fas ${s.icon}`}></i></span>
                <span className="hm-stats__value"><CountUp value={s.value} />+</span>
                <span className="hm-stats__label">{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="hm-section hm-about">
      <div className="hm-wrap hm-about__grid">
        <div className="hm-about__media" data-aos="fade-right">
          <AboutArt />
          <div className="hm-about__badge">
            <strong><CountUp value={20} />+</strong>
            <span>Years of<br />Experience</span>
          </div>
        </div>
        <div className="hm-about__body" data-aos="fade-left">
          <span className="hm-eyebrow">About Us</span>
          <h1 className="hm-title">
            Delivering Secure <span className="hm-hl">Network &amp; Cybersecurity</span> Solutions <span className="hm-hl">for Over Two Decades</span>
          </h1>
          <p className="hm-lead">{about.text}</p>
          <ul className="hm-checks">
            {about.points.map((p) => (
              <li key={p}><i className="fas fa-check" aria-hidden="true"></i><span>{p}</span></li>
            ))}
          </ul>
          <Link to="/company-profile" className="hm-btn hm-btn--dark">
            Learn More <i className="fas fa-arrow-right" aria-hidden="true"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="hm-section hm-services">
      <div className="hm-wrap">
        <SectionHead eyebrow="Services">Services Built for <span className="hm-hl">Security &amp; Scale</span></SectionHead>
        <div className="hm-services__grid">
          {services.map((s, i) => (
            <Link key={s.title} to={s.href} className="hm-service hm-spot" onPointerMove={trackSpotlight} data-aos="fade-up" data-aos-delay={(i % 4) * 60}>
              <span className="hm-service__img">
                <ServiceArt kind={s.art} />
              </span>
              <span className="hm-service__body">
                <span className="hm-service__title">{s.title}</span>
                <span className="hm-service__text">{s.text}</span>
                <span className="hm-service__more">Learn more <i className="fas fa-arrow-right" aria-hidden="true"></i></span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Solutions() {
  const [active, setActive] = useState(solutionAreas[0].key);
  const area = solutionAreas.find((a) => a.key === active);

  return (
    <section className="hm-section hm-solutions">
      <div className="hm-wrap">
        <SectionHead eyebrow="Our Services">
          Securing <span className="hm-hl">Your Business</span> With Our Cybersecurity, Cloud <span className="hm-hl">and Networking Solutions</span>
        </SectionHead>

        <div className="hm-solutions__panel" data-aos="fade-up">
          <div className="hm-solutions__tabs" role="tablist" aria-label="Solution areas">
            {solutionAreas.map((a, i) => (
              <button
                key={a.key}
                type="button"
                role="tab"
                id={`hm-tab-${a.key}`}
                aria-selected={a.key === active}
                aria-controls={`hm-panel-${a.key}`}
                className={`hm-solutions__tab${a.key === active ? " is-active" : ""}`}
                onClick={() => setActive(a.key)}
              >
                <span className="hm-solutions__num">0{i + 1}</span>
                {a.title}
              </button>
            ))}
          </div>

          <div className="hm-solutions__content" role="tabpanel" id={`hm-panel-${area.key}`} aria-labelledby={`hm-tab-${area.key}`}>
            <div className="hm-solutions__img" key={area.key}>
              <SolutionArt kind={area.key} />
            </div>
            <div className="hm-solutions__info" key={`info-${area.key}`}>
              <h3>{area.title}</h3>
              <ul className="hm-checks hm-checks--grid">
                {area.items.map((item) => (
                  <li key={item}><i className="fas fa-check" aria-hidden="true"></i><span>{item}</span></li>
                ))}
              </ul>
              <Link to={area.href} className="hm-textlink">
                Explore {area.title} <i className="fas fa-arrow-right" aria-hidden="true"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyTrace() {
  return (
    <section className="hm-section hm-why">
      <div className="hm-wrap">
        <div className="hm-why__grid">
          <div className="hm-why__intro" data-aos="fade-up">
            <span className="hm-eyebrow">Why Trace</span>
            <h2 className="hm-title">Why Leading <span className="hm-hl">Brands</span> Choose <span className="hm-hl">Trace</span></h2>
            <Link to="/contact-us" className="hm-btn hm-btn--primary">
              Talk to an expert today <i className="fas fa-arrow-right" aria-hidden="true"></i>
            </Link>
          </div>
          {whyTrace.map((w, i) => (
            <article key={w.title} className="hm-why__card hm-spot" onPointerMove={trackSpotlight} data-aos="fade-up" data-aos-delay={(i % 4) * 60}>
              <span className="hm-why__icon"><img src={w.icon} alt="" loading="lazy" /></span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="hm-section hm-process">
      <div className="hm-wrap">
        <SectionHead eyebrow="Our Process">
          Delivering Future-Proof <span className="hm-hl">Solutions from</span> Planning to Deployment
        </SectionHead>
        <ol className="hm-process__list" data-aos="fade">
          <li className="hm-process__track" aria-hidden="true"><span /></li>
          {processSteps.map((s, i) => (
            <li key={s.title} className="hm-process__step" data-aos="fade-up" data-aos-delay={i * 80}>
              <span className="hm-process__num">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section className="hm-section hm-partners">
      <div className="hm-wrap hm-partners__grid">
        <div className="hm-partners__text" data-aos="fade-up">
          <span className="hm-eyebrow">Our Partners</span>
          <h2 className="hm-title">United for <span className="hm-hl">Smart Solutions</span></h2>
          {partnersText.map((t) => <p key={t}>{t}</p>)}
        </div>
        <div className="hm-partners__logos" data-aos="fade-up">
          {partnerLogos.map((row, r) => (
            <div key={r} className={`hm-marquee${r % 2 ? " hm-marquee--reverse" : ""}`}>
              <div className="hm-marquee__track">
                {[...row, ...row].map((logo, i) => (
                  <span key={`${logo.name}-${i}`} className="hm-logo" aria-hidden={i >= row.length}>
                    <img src={logo.src} alt={i < row.length ? logo.name : ""} title={logo.name} loading="lazy" />
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Awards() {
  const scroller = useRef(null);
  const scroll = (dir) => {
    const el = scroller.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  return (
    <section className="hm-section hm-awards">
      <div className="hm-wrap">
        <div className="hm-awards__top">
          <SectionHead eyebrow="Awards" align="left">
            Recognized &amp; Trusted <span className="hm-hl">for Delivering</span> Value &amp; Excellence
          </SectionHead>
          <div className="hm-awards__arrows">
            <button type="button" className="hm-icon-btn hm-icon-btn--light" onClick={() => scroll(-1)} aria-label="Previous awards">
              <i className="fas fa-arrow-left" aria-hidden="true"></i>
            </button>
            <button type="button" className="hm-icon-btn hm-icon-btn--light" onClick={() => scroll(1)} aria-label="Next awards">
              <i className="fas fa-arrow-right" aria-hidden="true"></i>
            </button>
          </div>
        </div>
        <ul className="hm-awards__track" ref={scroller} tabIndex={0} aria-label="Awards and certifications">
          {awards.map((a) => (
            <li key={a.src} className="hm-award">
              <span className="hm-award__img"><img src={a.src} alt={a.title} loading="lazy" /></span>
              <span className="hm-award__title">{a.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Leadership() {
  return (
    <section className="hm-section hm-team">
      <div className="hm-wrap hm-team__grid">
        <div className="hm-team__text" data-aos="fade-up">
          <span className="hm-eyebrow">Our Experts</span>
          <h2 className="hm-title">Meet Our <span className="hm-hl">Leadership</span></h2>
          {leadership.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </div>
        <ul className="hm-team__people">
          {leadership.people.map((p, i) => (
            <li key={p.name} className="hm-person" data-aos="fade-up" data-aos-delay={i * 80}>
              <span className="hm-person__photo"><img src={p.photo} alt={p.name} loading="lazy" /></span>
              <span className="hm-person__name">{p.name}</span>
              <span className="hm-person__role">{p.role}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="hm-section hm-testimonials">
      <div className="hm-wrap">
        <SectionHead eyebrow="Testimonials">Client <span className="hm-hl">Success Stories</span></SectionHead>
        <div className="hm-testimonials__grid">
          {testimonials.map((t, i) => (
            <figure key={t.name} className="hm-quote" data-aos="fade-up" data-aos-delay={(i % 2) * 80}>
              <div className="hm-quote__stars" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((n) => <i key={n} className="fas fa-star" aria-hidden="true"></i>)}
              </div>
              <blockquote>{t.text}</blockquote>
              <figcaption>
                <span className="hm-quote__avatar" aria-hidden="true">{t.name.charAt(0)}</span>
                <span>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState(1);
  return (
    <section className="hm-section hm-faq">
      <div className="hm-wrap hm-faq__grid">
        <div className="hm-faq__intro" data-aos="fade-up">
          <span className="hm-eyebrow">Have Questions?</span>
          <h2 className="hm-title">Answers That Empower <span className="hm-hl">Your IT Decisions</span></h2>
          <div className="hm-faq__contact">
            <a href={`mailto:${contactInfo.email}`}><i className="fas fa-envelope" aria-hidden="true"></i> {contactInfo.email}</a>
            <a href={contactInfo.phoneHref}><i className="fas fa-phone" aria-hidden="true"></i> {contactInfo.phone}</a>
          </div>
        </div>
        <div className="hm-faq__list" data-aos="fade-up">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={`hm-faq__item${isOpen ? " is-open" : ""}`}>
                <h3>
                  <button
                    type="button"
                    className="hm-faq__q"
                    aria-expanded={isOpen}
                    aria-controls={`hm-faq-${i}`}
                    id={`hm-faq-q-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    {f.q}
                    <i className={`fas ${isOpen ? "fa-minus" : "fa-plus"}`} aria-hidden="true"></i>
                  </button>
                </h3>
                <div className="hm-faq__a" id={`hm-faq-${i}`} role="region" aria-labelledby={`hm-faq-q-${i}`} hidden={!isOpen}>
                  <p>{f.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const navigate = useNavigate();

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name?.value?.trim();
    const email = form.email?.value?.trim();
    const Phone = form.Phone?.value?.trim();
    const subject = form.subject?.value || "General Inquiry";
    const message = form.message?.value?.trim();
    if (!name || !email || !Phone || !message) return;

    // Fire-and-forget: send to backend but don't block navigation on failure
    fetch(API_ENDPOINTS.CONTACT_SEND, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, Phone, subject, message }),
    }).catch((err) => console.warn("Contact API unavailable:", err));

    navigate("/thank-you");
  };

  return (
    <section className="hm-section hm-contact" id="contact">
      <div className="hm-wrap">
        <div className="hm-contact__card" data-aos="fade-up">
          <div className="hm-contact__info">
            <span className="hm-eyebrow">Get In Touch</span>
            <h2 className="hm-title">Tell us your most <span className="hm-hl">pressing IT Challenge</span></h2>
            <ul className="hm-contact__list">
              <li>
                <span className="hm-contact__icon"><i className="fas fa-envelope" aria-hidden="true"></i></span>
                <span><small>Email Us</small><a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a></span>
              </li>
              <li>
                <span className="hm-contact__icon"><i className="fas fa-phone" aria-hidden="true"></i></span>
                <span><small>Contact Us</small><a href={contactInfo.phoneHref}>{contactInfo.phone}</a></span>
              </li>
              <li>
                <span className="hm-contact__icon"><i className="fas fa-map-marker-alt" aria-hidden="true"></i></span>
                <span><small>Our Address</small>{contactInfo.address.map((l) => <span key={l} className="hm-contact__line">{l}</span>)}</span>
              </li>
            </ul>
          </div>

          <form id="contactForm" className="hm-form" onSubmit={handleContactSubmit}>
            <input type="hidden" name="access_key" value="9589aa5c-bd8c-4789-9109-e7b12282602f" />
            <label className="hm-field">
              <span>Full Name</span>
              <input type="text" name="name" placeholder="Enter your name" autoComplete="name" required />
            </label>
            <label className="hm-field">
              <span>Email Address</span>
              <input type="email" name="email" placeholder="example@gmail.com" autoComplete="email" required />
            </label>
            <label className="hm-field">
              <span>Phone Number</span>
              <input type="tel" name="Phone" placeholder="+91 **********" autoComplete="tel" required />
            </label>
            <label className="hm-field">
              <span>Services</span>
              <select name="subject" className="ignore" required defaultValue={contactInfo.serviceOptions[0]}>
                {contactInfo.serviceOptions.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </label>
            <label className="hm-field hm-field--full">
              <span>Inquiry about</span>
              <textarea name="message" rows="4" placeholder="Write your message" required></textarea>
            </label>
            <div className="hm-field--full">
              <button type="submit" className="hm-btn hm-btn--primary hm-btn--block">
                Submit Now <i className="fas fa-arrow-right" aria-hidden="true"></i>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="hm-cta">
      <div className="hm-wrap hm-cta__inner" data-aos="fade-up">
        <div>
          <h2 className="hm-cta__title">Ready to Build a Future-Ready IT Environment?</h2>
          <p className="hm-cta__text">Speak with a senior consultant today. In 30 minutes you'll know:</p>
          <ul className="hm-cta__list">
            {ctaPoints.map((p) => <li key={p}><i className="fas fa-check-circle" aria-hidden="true"></i> {p}</li>)}
          </ul>
        </div>
        <a href="https://wame.pro/tracenetwork" target="_blank" rel="noopener noreferrer" className="hm-btn hm-btn--primary hm-btn--lg">
          Book Your Free Strategy Call <i className="fas fa-arrow-right" aria-hidden="true"></i>
        </a>
      </div>
    </section>
  );
}

export default function Home() {
  const seoData = getSEOData("home");

  return (
    <div className="hm">
      <SEO title={seoData.title} description={seoData.description} keywords={seoData.keywords} />
      <ScrollProgress />
      <Hero />
      <Stats />
      <About />
      <Services />
      <Solutions />
      <WhyTrace />
      <Process />
      <Partners />
      <Awards />
      <Leadership />
      <Testimonials />
      <Faq />
      <Contact />
      <FinalCta />
    </div>
  );
}
