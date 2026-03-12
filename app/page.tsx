import Link from 'next/link'

export const metadata = {
  title: 'Jeff Whitehead — Software Engineer',
}

export default function Home() {
  const skills = [
    'TypeScript', 'JavaScript (ES6+)', 'Python',
    'React', 'RTK / Redux', 'Webpack', 'CSS / SCSS',
    'Node.js', 'Express', 'REST APIs',
    'Jest', 'DataDog', 'Amplitude',
    'AWS', 'Git', 'CI/CD',
    'GitHub Copilot', 'ChatGPT', 'Gemini', 'Claude Code',
  ]

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-inner container">
          <div className="hero-label">Frontend · Product-Focused · 4 Years</div>
          <h1 className="hero-name">
            Jeff<br />Whitehead
          </h1>
          <p className="hero-bio">
            Software engineer specializing in React and TypeScript — 4 years building and scaling
            SaaS applications used by thousands of enterprise users. I own features end-to-end,
            from API design to polished UI, and work closely with product and design to ship
            experiences that actually matter.
          </p>
          <div className="hero-cta">
            <Link href="#work" className="btn btn-primary">View Work</Link>
            <Link href="#contact" className="btn btn-ghost">Get in Touch</Link>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="hv-ring r1"></div>
          <div className="hv-ring r2"></div>
          <div className="hv-ring r3"></div>
          <div className="hv-dot"></div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="section">
        <div className="container">
          <p className="eyebrow">Selected Work</p>
          <h2 className="section-title">
            Two projects.<br />Very different worlds.
          </h2>

          <div className="work-list">
            <Link href="/foreflight" className="work-item foreflight-item">
              <div className="work-item-visual">
                <div className="wi-badge">Professional</div>
                <div className="wi-apps">
                  <span>Settings</span>
                  <span>Flights</span>
                  <span>Fleet</span>
                  <span>FRAT</span>
                </div>
              </div>
              <div className="work-item-info">
                <div className="wi-company">ForeFlight</div>
                <h3 className="wi-title">Aviation Web Platform</h3>
                <p className="wi-desc">
                  Four web applications serving pilots, dispatchers, and aviation operators —
                  from personal flight logs to enterprise fleet management and risk assessment.
                </p>
                <div className="wi-tags">
                  <span>React</span>
                  <span>TypeScript</span>
                  <span>REST API</span>
                  <span>Enterprise UX</span>
                </div>
                <div className="wi-cta">View Case Study →</div>
              </div>
            </Link>

            <Link href="/digsy" className="work-item digsy-item">
              <div className="work-item-visual">
                <div className="wi-badge">Personal Project</div>
                <div className="digsy-logo-hero">
                  <span className="digsy-d">D</span>igsy
                </div>
                <div className="wi-tagline">Pet Mods for Modern Pets</div>
              </div>
              <div className="work-item-info">
                <div className="wi-company">Digsy</div>
                <h3 className="wi-title">Pet Mods for Modern Pets</h3>
                <p className="wi-desc">
                  A smart pet products brand with a companion web app — real-time door control,
                  event history, and remote management for your pet&#39;s smart door.
                </p>
                <div className="wi-tags">
                  <span>React</span>
                  <span>Node.js</span>
                  <span>IoT</span>
                  <span>Product Design</span>
                </div>
                <div className="wi-cta">View Project →</div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section section-alt">
        <div className="container">
          <p className="eyebrow">About</p>
          <div className="about-grid">
            <div className="about-text">
              <h2 className="section-title">
                Building software<br />that actually ships.
              </h2>
              <p>
                I&#39;m a product-focused software engineer with 4 years of experience building
                React and TypeScript SaaS applications in high-availability, regulated environments.
                At ForeFlight, I owned complex features end-to-end — spanning frontend, BFF, and
                API layers — for products used by thousands of enterprise aviation professionals.
              </p>
              <p>
                I collaborate closely with product and design, care deeply about code quality, and
                stay current with AI coding tools that keep me shipping faster. Outside of
                professional work, I&#39;m building Digsy — smart pet products with a modern
                companion app.
              </p>
            </div>
            <div className="skills-block">
              <p className="skills-label">Technologies &amp; Tools</p>
              <div className="skills-list">
                {skills.map((skill) => (
                  <div key={skill} className="skill-tag">{skill}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <div className="container">
          <div className="contact-block">
            <p className="eyebrow">Contact</p>
            <h2 className="section-title">Let&#39;s work together.</h2>
            <p className="contact-text">
              Open to new roles and interesting projects. Drop me a line and I&#39;ll get back to you.
            </p>
            <a href="mailto:jwhitehead08@gmail.com" className="btn btn-primary btn-lg">
              Say Hello →
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
