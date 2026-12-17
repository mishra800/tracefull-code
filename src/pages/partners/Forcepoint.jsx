import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import { getSEOData } from '../../config/seoConfig';
import UseCaseSlider from '../../components/UseCaseSlider';
import { useAwardsSlider } from '../../hooks/useAwardsSlider';
import './Forcepoint.css';
import './partner-dark.css';

const forcepointUseCases = [
  { id: 'banking', category: 'BANKING', icon: 'fas fa-university', title: 'Banking & Financial Services (Data Protection & Compliance)', description: 'Problem: Banks require strong protection for financial data and customer information against insider threats and data leaks.', image: '/assets/images/use-cases/usecase4.png', linkTo: '/case-studies#forcepoint-banking' },
  { id: 'healthcare', category: 'HEALTHCARE', icon: 'fas fa-hospital', title: 'Healthcare (Patient Data Security)', description: 'Problem: Hospitals require protection for patient records and sensitive medical information against unauthorized access.', image: '/assets/images/use-cases/usecase5.png', linkTo: '/case-studies#forcepoint-healthcare' },
  { id: 'government', category: 'GOVERNMENT & DEFENCE', icon: 'fas fa-shield-alt', title: 'Government & Defence (Zero Trust Security)', description: 'Problem: Government sectors require strict access control, insider threat monitoring, and Zero Trust implementation.', image: '/assets/images/use-cases/usecase1.png', linkTo: '/case-studies#forcepoint-government' },
  { id: 'manufacturing', category: 'MANUFACTURING', icon: 'fas fa-industry', title: 'Manufacturing Industry (IP Protection)', description: 'Problem: Manufacturing companies require protection for production data, design documents, and intellectual property.', image: '/assets/images/use-cases/usecase7.png', linkTo: '/case-studies#forcepoint-manufacturing' },
  { id: 'it', category: 'IT & SOFTWARE', icon: 'fas fa-laptop', title: 'IT & Software Companies (Cloud & Endpoint Security)', description: 'Problem: IT companies require centralized protection for source code, cloud workloads, and remote workforce.', image: '/assets/images/use-cases/usecase6.png', linkTo: '/case-studies#forcepoint-it' },
  { id: 'retail', category: 'RETAIL', icon: 'fas fa-shopping-cart', title: 'Retail & E-Commerce (Customer Data Protection)', description: 'Problem: Retail organizations require protection for customer payment information and transaction systems.', image: '/assets/images/use-cases/usecase3.png', linkTo: '/case-studies#forcepoint-retail' },
];

export default function Forcepoint() {
  useAwardsSlider();
  const seoData = getSEOData('partnerForcepoint');
  return (
    <div className="forcepoint-page fp2-page pt-dark pt-accent-teal">
      <SEO
        title={seoData.title}
        description={seoData.description}
        keywords={seoData.keywords}
        ogImage={seoData.ogImage}
        canonical={seoData.canonical}
        structuredData={seoData.structuredData}
      />

      {/* ── HERO ── */}
      <section className="fp2-hero">
        <div className="fp2-hero-bg" aria-hidden="true"></div>
        <div className="fp2-hero-glow-left" aria-hidden="true"></div>
        <div className="fp2-hero-glow-right" aria-hidden="true"></div>
        <div className="fp2-hero-inner container">

          <div className="fp2-left" data-aos="fade-right" data-aos-duration="900">
            <h1 className="fp2-headline">
              Premier Forcepoint Data Security &amp; Zero Trust <span className="fp2-headline-accent">Solutions Partner</span>
            </h1>
            <div className="fp2-headline-rule"></div>
            <p className="fp2-desc">
              Comprehensive data loss prevention, Zero Trust security, and cloud protection - delivered by{' '}
              <Link to="/contact-us" className="fp2-desc-link">Trace Network &amp; Engineering.</Link>
            </p>

            <div className="fp2-feature-row">
              <div className="fp2-feat">
                <div className="fp2-feat-icon"><i className="fas fa-lock"></i></div>
                <div className="fp2-feat-body"><strong>Data Loss Prevention</strong><span>Stop data leaks before they happen.</span></div>
              </div>
              <div className="fp2-feat">
                <div className="fp2-feat-icon"><i className="fas fa-key"></i></div>
                <div className="fp2-feat-body"><strong>Zero Trust Access</strong><span>Verify every user, device, and session.</span></div>
              </div>
              <div className="fp2-feat">
                <div className="fp2-feat-icon"><i className="fas fa-eye"></i></div>
                <div className="fp2-feat-body"><strong>Insider Threat Detection</strong><span>Detect risky behavior before data is lost.</span></div>
              </div>
            </div>

            <div className="fp2-stats-row">
              <div className="fp2-stat-card"><i className="fas fa-building"></i><div><span className="fp2-stat-num">1000+</span><span className="fp2-stat-lbl">ENTERPRISE<br />DEPLOYMENTS</span></div></div>
              <div className="fp2-stat-card"><i className="fas fa-headset"></i><div><span className="fp2-stat-num">12hr</span><span className="fp2-stat-lbl">ISSUE<br />RESOLUTION</span></div></div>
              <div className="fp2-stat-card fp2-stat-brand"><i className="fas fa-award"></i><div><span className="fp2-stat-num">Certified</span><span className="fp2-stat-lbl">FORCEPOINT<br />PARTNER</span></div></div>
            </div>

            <div className="fp2-cta-row">
              <Link to="/contact-us" className="fp2-btn-ghost">Talk to Our Experts <i className="fas fa-chevron-right"></i></Link>
            </div>
          </div>

          <div className="fp2-right" data-aos="fade-left" data-aos-duration="900" data-aos-delay="150">
            <div className="fp2-product-glow" aria-hidden="true"></div>
            <div className="fp2-orbit-ring fp2-orbit-ring-1" aria-hidden="true">
              <div className="fp2-orbit-dot fp2-orbit-dot-1"></div>
              <div className="fp2-orbit-dot fp2-orbit-dot-2"></div>
              <div className="fp2-orbit-dot fp2-orbit-dot-3"></div>
            </div>
            <div className="fp2-orbit-ring fp2-orbit-ring-2" aria-hidden="true"></div>
            <div className="fp2-showcase">
              <div className="fp2-img-badge fp2-img-badge-tl"><i className="fas fa-lock"></i> Data Loss Prevention</div>
              <div className="fp2-img-badge fp2-img-badge-br"><i className="fas fa-shield-alt"></i> Zero Trust Security</div>
              <img loading="lazy" src="/assets/forceprint.png" alt="Forcepoint Data Security Platform" className="fp2-hero-product-img" onError={e => { e.target.style.opacity = '0.3'; }} />
              <div className="fp2-platform" aria-hidden="true">
                <div className="fp2-plat-ring fp2-plat-ring-1"></div>
                <div className="fp2-plat-ring fp2-plat-ring-2"></div>
                <div className="fp2-plat-ring fp2-plat-ring-3"></div>
                <div className="fp2-plat-surface"></div>
              </div>
            </div>
            <div className="fp2-industry-strip">
              <span className="fp2-ind-item"><i className="fas fa-lock"></i> DLP</span>
              <span className="fp2-ind-sep"></span>
              <span className="fp2-ind-item"><i className="fas fa-key"></i> Zero Trust</span>
              <span className="fp2-ind-sep"></span>
              <span className="fp2-ind-item"><i className="fas fa-cloud"></i> CASB</span>
              <span className="fp2-ind-sep"></span>
              <span className="fp2-ind-item"><i className="fas fa-globe"></i> SWG</span>
              <span className="fp2-ind-sep"></span>
              <span className="fp2-ind-item"><i className="fas fa-eye"></i> Insider Threat</span>
            </div>
          </div>

        </div>
      </section>

      
      
      

      {/* Use Cases */}
      {/* Career CTA — above Use Cases */}
      <section className="career-cta-section partner-cta-upgraded" data-aos="fade-up" data-aos-duration="900">
        <div className="career-cta-container">
          <div className="partner-cta-eyebrow"><i className="fas fa-shield-alt"></i><span>FREE DATA SECURITY CONSULT</span></div>
          <h2 className="career-cta-title partner-cta-title">Ready to Protect Your Data with Zero Trust?</h2>
          <p className="career-cta-text partner-cta-subtext">Speak with a senior consultant today. In 30 minutes you'll know:</p>
          <div className="partner-cta-points">
            <div className="partner-cta-point"><i className="fas fa-search"></i><span>Data leakage risks in your current environment</span></div>
            <div className="partner-cta-point"><i className="fas fa-bolt"></i><span>Quick wins to implement Zero Trust access controls</span></div>
            <div className="partner-cta-point"><i className="fas fa-calendar-alt"></i><span>An exact timeline & cost estimate — no obligations</span></div>
          </div>
          <div className="partner-cta-actions">
            <a href="https://wa.me/919000314411" target="_blank" rel="noopener noreferrer" className="partner-cta-primary"><i className="fab fa-whatsapp"></i> Book Your Free Strategy Call</a>
            <Link to="/contact-us" className="partner-cta-secondary"><i className="fas fa-envelope"></i> Send Us a Message</Link>
          </div>
        </div>
        <div className="partner-cta-glow-l" aria-hidden="true"></div>
        <div className="partner-cta-glow-r" aria-hidden="true"></div>
      </section>

      <UseCaseSlider useCases={forcepointUseCases} partnerColor="#00AF9A" title="Forcepoint Use Cases" subtitle="Successfully Deployed by Trace Network across diverse industry sectors" />

      {/* Awards */}
      <section className="awards-section">
        <div className="section-title text-center">
          <div className="section-title__tagline-box"><div className="section-title__tagline-shape-1"></div><span className="section-title__tagline">Awards</span><div className="section-title__tagline-shape-2"></div></div>
          <h2 className="section-title__title">Recognized &amp; Trusted <span>for Delivering </span><br />Value &amp; Excellence</h2>
        </div>
        <div className="awards-slider"><div className="awards-track">
          <div className="award-card"><img loading="lazy" src="/assets/images/award/1.png" alt="Award 1" /><span>Sophos Best Performing Partner (2024)</span></div>
          <div className="award-card"><img loading="lazy" src="/assets/images/award/2.png" alt="Award 2" /><span>Certification of Completion Aruba Instant (2023)</span></div>
          <div className="award-card"><img loading="lazy" src="/assets/images/award/3.png" alt="Award 3" /><span>Core Champion HPE Aruba Networking (2023)</span></div>
          <div className="award-card"><img loading="lazy" src="/assets/images/award/4.png" alt="Award 4" /><span>Sophos Top Performer of the Region</span></div>
          <div className="award-card"><img loading="lazy" src="/assets/images/award/5.png" alt="Award 5" /><span>Sophos Best Solution Partner</span></div>
          <div className="award-card"><img loading="lazy" src="/assets/images/award/6.png" alt="Award 6" /><span>Certified by SonicWall (2022)</span></div>
          <div className="award-card"><img loading="lazy" src="/assets/images/award/7.png" alt="Award 7" /><span>HPE Aruba Accelerating Next (2022)</span></div>
          <div className="award-card"><img loading="lazy" src="/assets/images/award/11.png" alt="Award 11" /><span>Sophos Best Top Performing Partner (2020)</span></div>
          <div className="award-card"><img loading="lazy" src="/assets/images/award/19.png" alt="Award 19" /><span>Sophos Top Performer Of the Region</span></div>
        </div></div>
      </section>

      {/* Why Leading Brands */}
      <section className="premium-cards-section" style={{ marginTop: '-20px' }}>
        <div className="premium-container">
          <div className="section-title text-center pb-4"><h2 className="section-title__title">Why Leading<span> Brands</span> Choose<span> Trace</span></h2></div>
          <div className="premium-card-grid">
            <div className="premium-service-card"><div className="premium-icon-wrapper"><img loading="lazy" src="/assets/images/certified.png" alt="certified" /></div><p><strong>Multi-vendor, Certified Network Security Expertise</strong> Partnering with 40+ global OEMs, Trace Network offers multi-vendor cybersecurity and network solutions that are future-proof and scalable.</p></div>
            <div className="premium-service-card"><div className="premium-icon-wrapper"><img loading="lazy" src="/assets/images/leadership.png" alt="leadership" /></div><p><strong>20+ Years of Cybersecurity Leadership</strong> With two decades of proven expertise, we provide enterprise IT security solutions across India.</p></div>
            <div className="premium-service-card"><div className="premium-icon-wrapper"><img loading="lazy" src="/assets/images/luxury.png" alt="luxury" /></div><p><strong>Customer-First, Value-Driven</strong> Our cost-effective services ensure maximum protection with right-sized solutions and lowest TCO.</p></div>
            <div className="premium-service-card"><div className="premium-icon-wrapper"><img loading="lazy" src="/assets/images/technical-support.png" alt="technical-support" /></div><p><strong>Local Presence with Rapid IT Support</strong> Engineers available in Hyderabad, Bengaluru, Chennai, Vijayawada, and Vizag.</p></div>
            <div className="premium-service-card"><div className="premium-icon-wrapper"><img loading="lazy" src="/assets/images/iso-certificate.png" alt="iso-certificate" /></div><p><strong>ISO 27001-Certified Cybersecurity Provider</strong> Following stringent change management and compliance practices.</p></div>
            <div className="premium-service-card"><div className="premium-icon-wrapper"><img loading="lazy" src="/assets/images/frame.png" alt="frame" /></div><p><strong>Proven Deployment Framework</strong> Assess → Design → Deploy → Optimise → Support ensures maximum ROI.</p></div>
            <div className="premium-service-card"><div className="premium-icon-wrapper"><img loading="lazy" src="/assets/images/agile.png" alt="agile" /></div><p><strong>Flexible MSSP &amp; Security Pricing Models</strong> CapEx, OpEx, or MSSP models to align with your business goals.</p></div>
          </div>
        </div>
      </section>

      {/* Special Offer */}
      <section className="greythr-special-offer" data-aos="fade-up" data-aos-duration="1000">
        <div className="container">
          <div className="greythr-offer-card">
            <div className="greythr-offer-glow-left" aria-hidden="true"></div>
            <div className="greythr-offer-glow-right" aria-hidden="true"></div>
            <div className="greythr-offer-stars" aria-hidden="true">
              <span className="gt-star gt-star-1">★</span><span className="gt-star gt-star-2">✦</span>
              <span className="gt-star gt-star-3">★</span><span className="gt-star gt-star-4">✦</span>
            </div>
            <div className="greythr-offer-content sify-offer-content-full">
              <div className="greythr-offer-badge"><i className="fas fa-gift"></i> SPECIAL OFFER</div>
              <h2 className="greythr-offer-title"><span className="greythr-offer-free">FREE POC</span> Available</h2>
              <div className="greythr-offer-pill"><span className="greythr-offer-pill-dot"></span>Exclusive Data Security Offer</div>
              <p className="greythr-offer-desc">Discover Forcepoint's data loss prevention and Zero Trust capabilities. Identify data leakage risks and insider threats in your enterprise environment under certified expert guidance.</p>
              <div className="greythr-offer-grid">
                <div className="greythr-offer-feature"><div className="greythr-offer-feat-icon"><i className="fas fa-shield-alt"></i></div><span>No Upfront Cost<br />for POC Setup</span><div className="greythr-offer-feat-bar"></div></div>
                <div className="greythr-offer-feature"><div className="greythr-offer-feat-icon"><i className="fas fa-sliders-h"></i></div><span>Tailored to Your<br />Security Policies</span><div className="greythr-offer-feat-bar"></div></div>
                <div className="greythr-offer-feature"><div className="greythr-offer-feat-icon"><i className="fas fa-tag"></i></div><span>Exclusive Partner<br />Pricing Plans</span><div className="greythr-offer-feat-bar"></div></div>
                <div className="greythr-offer-feature"><div className="greythr-offer-feat-icon"><i className="fas fa-headset"></i></div><span>Dedicated Expert<br />Support 24/7</span><div className="greythr-offer-feat-bar"></div></div>
              </div>
              <div className="greythr-offer-modules-row">
                <span className="greythr-offer-modules-label">POPULAR SOLUTIONS INCLUDED</span>
                <div className="greythr-offer-modules-list">
                  {['Data Loss Prevention (DLP)', 'Zero Trust Network Access', 'Secure Web Gateway', 'Insider Threat Protection'].map((m, i) => (
                    <React.Fragment key={m}>
                      <span className="greythr-offer-module"><i className="fas fa-shield-alt"></i> {m}</span>
                      {i < 3 && <span className="greythr-offer-sep">|</span>}
                    </React.Fragment>
                  ))}
                </div>
              </div>
              <Link to="/contact-us" className="greythr-contact-btn">CONTACT TRACE NETWORK <i className="fas fa-arrow-right"></i></Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

