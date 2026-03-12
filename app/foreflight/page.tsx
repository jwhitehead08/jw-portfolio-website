import Link from 'next/link'
import Image from 'next/image'
import settingsImg from '../assets/settings_foreflight.png'
import fleetImg from '../assets/fleet_foreflight.png'
import cspImg from '../assets/csp_foreflight.png'
import ssoImg from '../assets/sso_foreflight.png'
import easaImg from '../assets/easa_comp_foreflight.png'
import flightsImg from '../assets/flights_foreflight.png'

export const metadata = {
  title: 'ForeFlight — Jeff Whitehead',
}

function BrowserFrame({ url, img, alt }: { url: string; img: Parameters<typeof Image>[0]['src']; alt: string }) {
  return (
    <div className="mock-browser">
      <div className="mock-browser-bar">
        <div className="mock-dots">
          <span></span><span></span><span></span>
        </div>
        <div className="mock-url">{url}</div>
      </div>
      <Image src={img} alt={alt} style={{ width: '100%', height: 'auto', display: 'block' }} />
    </div>
  )
}

export default function ForeFlightPage() {
  return (
    <>
      {/* CASE STUDY HERO */}
      <header className="cs-hero cs-hero-ff">
        <div className="container">
          <Link href="/" className="back-link">← Back to Portfolio</Link>
          <div className="cs-hero-content">
            <div className="cs-label">Professional Work</div>
            <h1 className="cs-title">ForeFlight</h1>
            <p className="cs-subtitle">
              Enterprise web applications built for pilots, dispatchers, and aviation
              administrators — owned end-to-end across frontend, BFF, and API layers.
            </p>
            <div className="cs-meta">
              <div className="cs-meta-item">
                <span className="cs-meta-label">Company</span>
                <span className="cs-meta-value">ForeFlight</span>
              </div>
              <div className="cs-meta-item">
                <span className="cs-meta-label">Role</span>
                <span className="cs-meta-value">Software Engineer</span>
              </div>
              <div className="cs-meta-item">
                <span className="cs-meta-label">Experience</span>
                <span className="cs-meta-value">4 Years</span>
              </div>
              <div className="cs-meta-item">
                <span className="cs-meta-label">Scale</span>
                <span className="cs-meta-value">Thousands of enterprise users</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* TECH STACK */}
      <section className="cs-stack-section section-alt">
        <div className="container">
          <p className="cs-stack-label">Technologies &amp; Tools</p>
          <div className="cs-stack-grid">
            {[
              'React', 'TypeScript', 'JavaScript (ES6+)', 'Python',
              'RTK / Redux', 'Webpack', 'Node.js', 'Express',
              'REST API', 'Jest', 'DataDog', 'Amplitude',
              'AWS', 'CI/CD', 'GitHub Copilot',
            ].map((tech) => (
              <div key={tech} className="cs-stack-tag">{tech}</div>
            ))}
          </div>
        </div>
      </section>

      {/* APP: SETTINGS */}
      <section className="cs-app section" id="settings">
        <div className="container">
          <div className="cs-app-grid">
            <div className="cs-app-info">
              <div className="cs-app-number">01</div>
              <h2 className="cs-app-title">Settings</h2>
              <p className="cs-app-desc">
                An organization-level settings interface that gives administrators full control
                over their ForeFlight configuration — managing account preferences, data policies,
                notification rules, and aviation profile settings across their entire organization.
              </p>
              <p className="cs-app-desc">
                Owned end-to-end from BFF API design to UI. The challenge was presenting a deep
                settings hierarchy without overwhelming admins. Clear section groupings, inline
                validation, optimistic updates, and a responsive layout tuned for desktop workflows.
              </p>
              <div className="cs-app-tags">
                <span>React</span>
                <span>TypeScript</span>
                <span>RTK / Redux</span>
                <span>BFF / Express</span>
                <span>REST API</span>
              </div>
            </div>
            <div className="cs-app-visual">
              <BrowserFrame url="foreflight.com/settings" img={settingsImg} alt="ForeFlight Settings page" />
            </div>
          </div>
        </div>
      </section>

      {/* APP: FLEET */}
      <section className="cs-app section section-alt" id="fleet">
        <div className="container">
          <div className="cs-app-grid cs-app-grid-reverse">
            <div className="cs-app-info">
              <div className="cs-app-number">02</div>
              <h2 className="cs-app-title">Fleet</h2>
              <p className="cs-app-desc">
                A dashboard view of all aircraft across an organization — built for enterprise
                operators who manage large fleets spanning multiple sub-organizations. Supports
                bulk update and copy operations, letting admins push configuration changes across
                many aircraft at once without manual repetition.
              </p>
              <p className="cs-app-desc">
                Aircraft can be sorted by organization or sub-organization and filtered by type,
                making it fast to scope work to a specific part of the fleet. Designed for
                high-availability environments where operational precision matters.
              </p>
              <div className="cs-app-tags">
                <span>React</span>
                <span>TypeScript</span>
                <span>RTK / Redux</span>
                <span>BFF / Express</span>
                <span>Bulk Operations</span>
              </div>
            </div>
            <div className="cs-app-visual">
              <BrowserFrame url="foreflight.com/fleet" img={fleetImg} alt="ForeFlight Fleet dashboard" />
            </div>
          </div>
        </div>
      </section>

      {/* APP: CSP */}
      <section className="cs-app section" id="csp">
        <div className="container">
          <div className="cs-app-grid">
            <div className="cs-app-info">
              <div className="cs-app-number">03</div>
              <h2 className="cs-app-title">Company Settings Policies</h2>
              <p className="cs-app-desc">
                A policy management interface that lets administrators define and enforce
                ForeFlight settings for all pilots in their organization. Rather than relying
                on individual pilots to configure their own accounts, admins set a baseline
                that propagates across the entire user base automatically.
              </p>
              <p className="cs-app-desc">
                Designed for flight departments and enterprise operators who need consistent,
                auditable configuration across crews — especially in regulated environments where
                ad-hoc settings drift can create compliance risk.
              </p>
              <div className="cs-app-tags">
                <span>React</span>
                <span>TypeScript</span>
                <span>RTK / Redux</span>
                <span>Policy Engine</span>
                <span>REST API</span>
              </div>
            </div>
            <div className="cs-app-visual">
              <BrowserFrame url="foreflight.com/csp" img={cspImg} alt="ForeFlight Company Settings Policies" />
            </div>
          </div>
        </div>
      </section>

      {/* APP: SSO */}
      <section className="cs-app section section-alt" id="sso">
        <div className="container">
          <div className="cs-app-grid cs-app-grid-reverse">
            <div className="cs-app-info">
              <div className="cs-app-number">04</div>
              <h2 className="cs-app-title">Single Sign-On</h2>
              <p className="cs-app-desc">
                An administrator interface for enabling and configuring SSO across an organization.
                Allows IT teams to connect ForeFlight to their identity provider so pilots and
                dispatchers can authenticate through their existing corporate credentials —
                eliminating separate password management and reducing access friction.
              </p>
              <p className="cs-app-desc">
                Built with clear state feedback and configuration validation to make SSO setup
                approachable for admins who may not be deep on identity infrastructure, while
                still surfacing the right controls for technical configuration.
              </p>
              <div className="cs-app-tags">
                <span>React</span>
                <span>TypeScript</span>
                <span>Identity Providers</span>
                <span>Admin UX</span>
                <span>REST API</span>
              </div>
            </div>
            <div className="cs-app-visual">
              <BrowserFrame url="foreflight.com/sso" img={ssoImg} alt="ForeFlight SSO configuration" />
            </div>
          </div>
        </div>
      </section>

      {/* APP: EASA */}
      <section className="cs-app section" id="easa">
        <div className="container">
          <div className="cs-app-grid">
            <div className="cs-app-info">
              <div className="cs-app-number">05</div>
              <h2 className="cs-app-title">EASA Compliance</h2>
              <p className="cs-app-desc">
                An administrator-facing compliance interface for enabling and managing EASA
                regulatory requirements across an organization. Allows operators working under
                European aviation authority jurisdiction to configure ForeFlight to meet strict
                EASA standards — ensuring the platform behavior aligns with regulatory obligations.
              </p>
              <p className="cs-app-desc">
                Built with precision and auditability in mind: every compliance toggle is
                consequential, so the interface prioritizes clarity over cleverness — surfacing
                the current compliance state and the impact of each setting without ambiguity.
              </p>
              <div className="cs-app-tags">
                <span>React</span>
                <span>TypeScript</span>
                <span>Compliance</span>
                <span>Regulated Environment</span>
                <span>REST API</span>
              </div>
            </div>
            <div className="cs-app-visual">
              <BrowserFrame url="foreflight.com/easa" img={easaImg} alt="ForeFlight EASA Compliance settings" />
            </div>
          </div>
        </div>
      </section>

      {/* APP: FLIGHTS */}
      <section className="cs-app section section-alt" id="flights">
        <div className="container">
          <div className="cs-app-grid cs-app-grid-reverse">
            <div className="cs-app-info">
              <div className="cs-app-number">06</div>
              <h2 className="cs-app-title">Flights</h2>
              <p className="cs-app-desc">
                A flight log and history viewer for pilots to track completed flights, review
                route details, and access post-flight data. Surfaces key stats at a glance —
                total hours, recent routes, and logbook summaries for thousands of active
                enterprise users.
              </p>
              <p className="cs-app-desc">
                Personally led the full migration of the Flights and filing page APIs from
                Python/Tornado to Node.js/Express/TypeScript — a large surface area covering
                every endpoint the feature depended on. The migration modernized the BFF layer,
                improved type safety end-to-end, and brought the stack in line with the rest
                of the frontend platform.
              </p>
              <div className="cs-app-tags">
                <span>React</span>
                <span>TypeScript</span>
                <span>RTK / Redux</span>
                <span>Node.js / Express</span>
                <span>Python / Tornado</span>
                <span>API Migration</span>
                <span>Amplitude</span>
              </div>
            </div>
            <div className="cs-app-visual">
              <BrowserFrame url="foreflight.com/flights" img={flightsImg} alt="ForeFlight Flights log" />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
