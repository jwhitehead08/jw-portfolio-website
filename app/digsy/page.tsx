import Link from 'next/link'
import Image from 'next/image'
import digsyHomepageImg from '../assets/digsy_homepage.png'

export const metadata = {
  title: 'Digsy — Pet-Centric Home Services',
}

export default function DigsyPage() {
  return (
    <div className="page-digsy">
      {/* HERO */}
      <header className="cs-hero cs-hero-digsy">
        <div className="container">
          <Link href="/" className="back-link">← Back to Portfolio</Link>
          <div className="cs-hero-content">
            <div className="cs-label">Startup — Work in Progress</div>
            <h1 className="cs-title">
              <span className="digsy-wordmark">Digsy</span>
            </h1>
            <p className="cs-subtitle">Pet-Centric Home Services</p>
            <div className="cs-meta">
              <div className="cs-meta-item">
                <span className="cs-meta-label">Type</span>
                <span className="cs-meta-value">Home Services + Web App</span>
              </div>
              <div className="cs-meta-item">
                <span className="cs-meta-label">Role</span>
                <span className="cs-meta-value">Founder / Engineer</span>
              </div>
              <div className="cs-meta-item">
                <span className="cs-meta-label">Stack</span>
                <span className="cs-meta-value">React · Next.js · SEO</span>
              </div>
            </div>
          </div>
          <div className="digsy-hero-art" aria-hidden="true">
            <div className="dha-paw">
              <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="40" cy="50" r="18" fill="currentColor" opacity="0.9" />
                <circle cx="20" cy="28" r="8" fill="currentColor" opacity="0.7" />
                <circle cx="34" cy="20" r="7" fill="currentColor" opacity="0.6" />
                <circle cx="48" cy="20" r="7" fill="currentColor" opacity="0.6" />
                <circle cx="62" cy="28" r="8" fill="currentColor" opacity="0.7" />
              </svg>
            </div>
          </div>
        </div>
      </header>

      {/* OVERVIEW */}
      <section className="section">
        <div className="container">
          <div className="digsy-overview-grid">
            <div>
              <p className="eyebrow">The Idea</p>
              <h2 className="section-title">
                Home services,<br />built for pet owners.
              </h2>
              <p className="digsy-overview-text">
                Digsy is a pet-centric home services company with a site built around two goals:
                rank for the searches pet owners are already making, and convert that traffic into
                booked leads with as little friction as possible.
              </p>
              <p className="digsy-overview-text">
                The site is the product. Every page, heading, and CTA is engineered to attract
                the right visitor and guide them to a service inquiry — no unnecessary steps, no noise.
              </p>
            </div>
            <div className="digsy-pillars">
              <div className="digsy-pillar">
                <div className="dp-icon">01</div>
                <h3>SEO-First Architecture</h3>
                <p>Pages are structured around high-intent queries pet owners are actively searching — semantic HTML, structured data, and metadata tuned for CTR from day one.</p>
              </div>
              <div className="digsy-pillar">
                <div className="dp-icon">02</div>
                <h3>Low-Friction Lead Capture</h3>
                <p>Every page drives toward a single conversion action. Forms are minimal, CTAs are intent-matched, and the path from landing to inquiry is as short as possible.</p>
              </div>
              <div className="digsy-pillar">
                <div className="dp-icon">03</div>
                <h3>Performance as Strategy</h3>
                <p>Fast load times aren&#39;t just UX — they&#39;re a ranking signal. Core Web Vitals are optimized to support both search placement and conversion rate.</p>
              </div>
              <div className="digsy-pillar">
                <div className="dp-icon">04</div>
                <h3>Jobber Integration (Roadmap)</h3>
                <p>Planned integration with Jobber will connect the lead capture forms directly to job management — turning a site inquiry into a scheduled job without manual data entry.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SITE */}
      <section className="section section-alt">
        <div className="container">
          <p className="eyebrow">The Site</p>
          <div className="cs-app-grid">
            <div className="cs-app-info">
              <h2 className="cs-app-title">Marketing Site</h2>
              <p className="cs-app-desc">
                The Digsy site is built to do the work of a sales team — attracting pet owners
                through organic search and converting them into service inquiries through a
                clear, low-friction experience. Content is organized around what pet owners
                are searching for, not around internal service categories.
              </p>
              <p className="cs-app-desc">
                Lead capture is embedded throughout: forms appear at natural decision points,
                CTAs are scoped to the page&#39;s intent, and the overall flow is designed to
                reduce drop-off at every step between discovery and a submitted inquiry.
              </p>
              <div className="digsy-feature-list">
                <div className="dfl-item">
                  <div className="dfl-dot"></div>
                  <span>Service pages structured around search intent</span>
                </div>
                <div className="dfl-item">
                  <div className="dfl-dot"></div>
                  <span>Inline lead capture forms with minimal required fields</span>
                </div>
                <div className="dfl-item">
                  <div className="dfl-dot"></div>
                  <span>Structured data markup for rich search results</span>
                </div>
                <div className="dfl-item">
                  <div className="dfl-dot"></div>
                  <span>Fast, mobile-first layout optimized for Core Web Vitals</span>
                </div>
                <div className="dfl-item">
                  <div className="dfl-dot"></div>
                  <span>Jobber integration planned to automate lead-to-job handoff</span>
                </div>
              </div>
              <div className="cs-app-tags">
                <span>React</span>
                <span>Next.js</span>
                <span>SEO</span>
                <span>Lead Capture</span>
                <span>Jobber (Roadmap)</span>
              </div>
            </div>

            <div className="cs-app-visual">
              <div className="mock-browser">
                <div className="mock-browser-bar">
                  <div className="mock-dots">
                    <span></span><span></span><span></span>
                  </div>
                  <div className="mock-url">digsy.io</div>
                </div>
                <Image src={digsyHomepageImg} alt="Digsy homepage" style={{ width: '100%', height: 'auto', display: 'block' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEO & LEAD CAPTURE */}
      <section className="section">
        <div className="container">
          <p className="eyebrow">Growth</p>
          <h2 className="section-title">Built to be found.<br />Built to convert.</h2>
          <div className="digsy-growth-grid">
            <div className="digsy-growth-block">
              <h3>Search Engine Optimization</h3>
              <p>
                Every page targets the queries pet owners are already typing — local service
                searches, pet-specific needs, and high-intent terms with clear commercial
                signals. Pages use semantic HTML, structured data markup, and metadata tuned
                for click-through rate from search results.
              </p>
              <p>
                Performance is treated as a ranking lever, not just UX. Core Web Vitals are
                monitored and optimized — fast LCP, minimal CLS, and lean JavaScript bundles
                that load instantly on mobile.
              </p>
              <div className="digsy-growth-tags">
                <span>Semantic HTML</span>
                <span>Structured Data</span>
                <span>Core Web Vitals</span>
                <span>Meta &amp; OG Tags</span>
                <span>Sitemap</span>
                <span>Canonical URLs</span>
              </div>
            </div>
            <div className="digsy-growth-block">
              <h3>Lead Capture</h3>
              <p>
                The site is built around a clear conversion funnel. Visitors land on
                intent-matched service pages, encounter direct value propositions, and are
                guided to a low-friction inquiry form — no account creation, no unnecessary steps.
              </p>
              <p>
                Planned Jobber integration will close the loop: form submissions will feed
                directly into job management, automatically creating a client record and
                service request without any manual data entry on the operations side.
              </p>
              <div className="digsy-growth-tags">
                <span>Lead Capture Forms</span>
                <span>CTA Optimization</span>
                <span>Funnel Design</span>
                <span>Jobber Integration</span>
                <span>Job Management</span>
                <span>Automation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TECH */}
      <section className="section section-alt">
        <div className="container">
          <p className="eyebrow">Under the Hood</p>
          <h2 className="section-title">How it&#39;s built.</h2>
          <div className="digsy-tech-grid">
            <div className="digsy-tech-card">
              <div className="dtc-number">Frontend</div>
              <h3>React / Next.js</h3>
              <p>
                A fast, SEO-friendly marketing site built with Next.js for static generation,
                optimal Core Web Vitals, and full control over metadata and structured data output.
              </p>
            </div>
            <div className="digsy-tech-card">
              <div className="dtc-number">Growth</div>
              <h3>SEO &amp; Conversion</h3>
              <p>
                Pages are architected around search intent from the start — structured data,
                semantic markup, and conversion-focused layouts that turn organic traffic into
                submitted leads.
              </p>
            </div>
            <div className="digsy-tech-card">
              <div className="dtc-number">Roadmap</div>
              <h3>Jobber Integration</h3>
              <p>
                Planned API integration with Jobber to pipe lead form data directly into job
                management — automating the handoff from site inquiry to scheduled service.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
