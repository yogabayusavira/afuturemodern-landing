import { useState, useRef, useEffect } from 'react'
import './style.css'
import TalentModal from './components/TalentModal'
import ProjectModal from './components/ProjectModal'
import ExperimentShowcase from './components/ExperimentShowcase'
import { experimentItems } from './data/portfolio'
import { AFFILIATIONS, logoSize } from './data/contributorAffiliations'

const BUILD_STORE_URL = 'https://build.afuturemodern.com/'

type StoreDecoration = 'christmas' | 'new-year' | null

function SeasonStoreLink({ decoration }: { decoration: StoreDecoration }) {
  return (
    <a className="btn btn-secondary nav-store" href={BUILD_STORE_URL}>
      <span>$BUILD.Store</span>
      <span className="nav-store-corner">
        <span className="nav-store-season">Season 1</span>
      </span>
      {decoration && <span className={`nav-store-decoration nav-store-decoration--${decoration}`} aria-hidden="true" />}
    </a>
  )
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [talentModalOpen, setTalentModalOpen] = useState(false)
  const [projectModalOpen, setProjectModalOpen] = useState(false)
  const [storeDecoration, setStoreDecoration] = useState<StoreDecoration>(null)

  useEffect(() => {
    let timer: number

    function updateStoreDecoration() {
      window.clearTimeout(timer)
      const now = new Date()
      const day = now.getDate()
      const month = now.getMonth()
      if (month === 11 && day < 30) {
        setStoreDecoration('christmas')
      } else if ((month === 11 && day >= 30) || (month === 0 && day <= 3)) {
        setStoreDecoration('new-year')
      } else {
        setStoreDecoration(null)
      }

      const midnight = new Date(now.getFullYear(), now.getMonth(), day + 1)
      timer = window.setTimeout(updateStoreDecoration, midnight.getTime() - now.getTime())
    }

    updateStoreDecoration()
    document.addEventListener('visibilitychange', updateStoreDecoration)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', updateStoreDecoration)
    }
  }, [])

  // Wave lines connecting People section → three Pillar cards
  const waveWrapperRef = useRef<HTMLDivElement>(null)
  const stemCardRef = useRef<HTMLDivElement>(null)
  const creativeCardRef = useRef<HTMLDivElement>(null)
  const proCardRef = useRef<HTMLDivElement>(null)
  const [waveData, setWaveData] = useState<{ vb: string; s: string; c: string; p: string } | null>(null)

  // Flat left-leaning dollar sign
  const dollarRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = dollarRef.current
    if (el) el.style.transform = 'rotate(3deg)'
  }, [])

  useEffect(() => {
    function measure() {
      const wrapper = waveWrapperRef.current
      const stemEl = stemCardRef.current
      const cEl = creativeCardRef.current
      const pEl = proCardRef.current
      if (!wrapper || !stemEl || !cEl || !pEl) return

      const wR = wrapper.getBoundingClientRect()
      const W = wR.width
      const H = wR.height

      function pt(el: HTMLElement) {
        const r = el.getBoundingClientRect()
        return { x: r.left - wR.left + r.width / 2, y: r.top - wR.top }
      }

      const s = pt(stemEl), c = pt(cEl), p = pt(pEl)

      function mkPath(ex: number, ey: number, startYFrac: number) {
        const sy = H * startYFrac
        const swing = W * 0.12
        const cp1 = { x: -swing, y: sy + (ey - sy) * 0.25 }
        const cp2 = { x: ex + swing * 0.5, y: sy + (ey - sy) * 0.7 }
        return `M 0 ${sy.toFixed(1)} C ${cp1.x.toFixed(1)} ${cp1.y.toFixed(1)}, ${cp2.x.toFixed(1)} ${cp2.y.toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`
      }

      setWaveData({
        vb: `0 0 ${W.toFixed(0)} ${H.toFixed(0)}`,
        s: mkPath(s.x, s.y, 0.08),
        c: mkPath(c.x, c.y, 0.10),
        p: mkPath(p.x, p.y, 0.12),
      })
    }

    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  return (
    <div className="landing-page">
      {/* ── Top Navigation ── */}
      <header className="topnav" data-od-id="topnav">
        <div className="container topnav-inner">
          <a className="logo" href={BUILD_STORE_URL} aria-label="Future Modern: visit $BUILD.Store">
            <img src="/images/brand/turtle-logo.png" alt="" style={{ height: '32px', width: 'auto' }} />
            <div className="logo-text">
              <span className="logo-title">$BUILD<span>.</span>Store</span>
              <span className="logo-sub">FUTURE MODERN</span>
            </div>
          </a>
          <nav>
            <a href="#about">About</a>
            <a href="#how-it-works">How We Work</a>
            <a href="#manifesto">Philosophy</a>
            <a href="#portfolio">Portfolio</a>
          </nav>
          <div className="nav-actions">
            <button className="btn btn-join" onClick={() => setTalentModalOpen(true)}>Join the cooperative</button>
            <button className="btn btn-primary" onClick={() => setProjectModalOpen(true)}>Start a project</button>
            <SeasonStoreLink decoration={storeDecoration} />
          </div>
          <button className="nav-toggle" aria-label="Menu" onClick={() => setMobileOpen(true)}>☰</button>
        </div>
      </header>

      {/* ── Mobile Overlay ── */}
      <div className={`mobile-overlay${mobileOpen ? ' open' : ''}`} id="mobileOverlay">
        <div className="mobile-overlay-header">
          <a className="logo" href={BUILD_STORE_URL} aria-label="Future Modern: visit $BUILD.Store">
            <img src="/images/brand/turtle-logo.png" alt="" style={{ height: '26px', width: 'auto' }} />
            <div className="logo-text">
              <span className="logo-title">$BUILD<span>.</span>Store</span>
              <span className="logo-sub">FUTURE MODERN</span>
            </div>
          </a>
          <button className="close-btn" onClick={() => setMobileOpen(false)}>✕</button>
        </div>
        <nav style={{ marginBottom: 'var(--gap-lg)' }}>
          <a href="#about" onClick={() => setMobileOpen(false)}>About</a>
          <a href="#how-it-works" onClick={() => setMobileOpen(false)}>How We Work</a>
          <a href="#manifesto" onClick={() => setMobileOpen(false)}>Philosophy</a>
          <a href="#portfolio" onClick={() => setMobileOpen(false)}>Portfolio</a>
        </nav>
        <div style={{ marginTop: 'var(--gap-md)', display: 'flex', flexDirection: 'column', gap: 'var(--gap-sm)' }}>
          <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => { setMobileOpen(false); setProjectModalOpen(true) }}>Start a project</button>
          <button className="btn btn-join" style={{ width: '100%', justifyContent: 'center' }} onClick={() => { setMobileOpen(false); setTalentModalOpen(true) }}>Join the cooperative</button>
          <SeasonStoreLink decoration={storeDecoration} />
        </div>
      </div>

      <main id="content">

        {/* ── Hero ── */}
        <div className="hero-stage">
          <video className="hero-video-bg" autoPlay muted loop playsInline preload="metadata" poster="/images/pillars/hero-thumbnail.webp">
            <source src="/mr2tkz2i-0702.mp4" type="video/mp4" />
          </video>
          <div className="hero-overlay" />
          <section className="section hero" data-od-id="hero">
            <div className="container hero-center">
              <p className="eyebrow" style={{ color: 'var(--green)' }}>Future Modern</p>
              <div className="hero-heading-wrap">
                <h1><span ref={dollarRef} className="hero-dollar" aria-hidden="true">$</span>BUILD<br />A TEAM</h1>
              </div>
              <p className="lead" style={{ marginInline: 'auto', maxWidth: '62ch' }}>
                Build a handpicked team from our network of experienced STEM, Creative Media, and Professional Services providers.
              </p>
              <div className="hero-cta">
                <button className="btn btn-primary" onClick={() => setProjectModalOpen(true)}>Start a project</button>
                <button className="btn btn-join" onClick={() => setTalentModalOpen(true)}>Join the cooperative</button>
                <a className="btn btn-secondary hero-store-link" href={BUILD_STORE_URL}>Visit $BUILD.Store <span aria-hidden="true">→</span></a>
              </div>
              <p className="hero-text-link"><a href="#" onClick={(e) => { e.preventDefault(); (window as any).Calendly?.initPopupWidget({ url: 'https://calendly.com/properpreparationism' }) }}>Prefer to talk first? Schedule a call →</a></p>
            </div>
          </section>

          <section className="container cred-strip" aria-labelledby="contributor-affiliations-title">
            <p id="contributor-affiliations-title">Contributors have shipped work at</p>
            <ul className="cred-logos" role="list">
              {AFFILIATIONS.map(({ name, logo, aspect, nudgeY }) => {
                const { width, height } = logoSize(aspect)
                return (
                  <li key={name}>
                    <img
                      src={`/images/affiliations/${logo}.svg`}
                      alt={name}
                      width={width}
                      height={height}
                      style={{ transform: nudgeY ? `translateY(${(nudgeY * height).toFixed(1)}px)` : undefined }}
                    />
                  </li>
                )
              })}
            </ul>
            <p className="cred-disclaimer">Contributor affiliations are listed for context only and do not imply endorsement of Future Modern or $BUILD.Store.</p>
          </section>
        </div>

        {/* ── About ── */}
        <section className="section" data-od-id="about" id="about">
          <div className="container">
            <p className="section-label">About Future Modern</p>
            <div style={{ marginBottom: 'var(--gap-xl)', maxWidth: '72ch' }}>
              <h2 style={{ marginBottom: 'var(--gap-md)' }}>The world's first <span style={{ background: 'linear-gradient(90deg, var(--accent), var(--magenta), var(--green))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Venture Labor Cooperative.</span></h2>
              <p className="lead" style={{ maxWidth: '100%' }}>Future Modern is a cooperative talent agency operating at the intersection of art, tech and culture to deliver creative strategy, managed services, and labor solutions through a nexus of 1,000+ members and partners, many with Unicorn startup, FAANG, and Fortune 500 experience.</p>
              <p className="lead" style={{ maxWidth: '100%', marginTop: 'var(--gap-sm)', fontStyle: 'italic', fontSize: '15px', color: 'var(--magenta)' }}>We're not trying to be special. We are special. We don't care if anyone sees it.</p>
              <p className="company-resource-links"><a href={`${BUILD_STORE_URL}governance`}>Explore cooperative governance <span aria-hidden="true">→</span></a><a href={`${BUILD_STORE_URL}partners`}>Explore product partners <span aria-hidden="true">→</span></a></p>
            </div>
            <div className="grid-3" style={{ marginTop: 'var(--gap-xl)' }}>
              <div className="principle-card">
                <h3>Turning workers into owners</h3>
                <p style={{ color: 'var(--muted)', fontSize: '15px' }}>Built by the people doing the work, structured to return value to those who create it.</p>
              </div>
              <div className="principle-card">
                <h3>People-powered, exclusively</h3>
                <p style={{ color: 'var(--muted)', fontSize: '15px' }}>No institutional capital. No outside ownership. The cooperative is the structure. The people are the proof.</p>
              </div>
              <div className="principle-card">
                <h3>Access is earned, not sold</h3>
                <p style={{ color: 'var(--muted)', fontSize: '15px' }}>Through invitation, application, or contribution — never a transaction.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Season 1 — the current Future Modern release */}
        <section className="season-entry" aria-labelledby="season-one-title">
          <div className="container season-entry-inner">
            <div>
              <p className="season-entry-label">Season 1</p>
              <h2 id="season-one-title"><a href={BUILD_STORE_URL}>$BUILD.Store</a></h2>
              <p>Where Future Modern organizes, staffs, and delivers work.</p>
            </div>
            <a className="season-entry-link" href={BUILD_STORE_URL}>Explore $BUILD.Store <span aria-hidden="true">→</span></a>
          </div>
        </section>

        {/* ── Why we built this ── */}
        <section className="section" data-od-id="why-we-built-this" style={{ position: 'relative' }}>
          <div className="container">
            <p className="section-label">Background</p>
            <div style={{ marginBottom: 'var(--gap-xl)', maxWidth: '72ch' }}>
              <h2 style={{ marginBottom: 'var(--gap-md)' }}>Why we built this</h2>
              <p className="lead" style={{ maxWidth: '100%' }}>Every worker knows the deal worth staying for.</p>
            </div>

            <div className="grid-2" style={{ gap: 'var(--gap-md)', marginBottom: 'var(--gap-md)' }}>
              {[
                { n: '01', text: 'Real equity for the effort.' },
                { n: '02', text: 'Pay tied to what you deliver.' },
                { n: '03', text: 'Hours structured around the work, not the office.' },
                { n: '04', text: 'Recognition for what you shipped, not how you performed.' },
              ].map(({ n, text }) => (
                <div className="step-card" key={n}>
                  <span className="step-deco" aria-hidden="true">{n}</span>
                  <div className="step-content" style={{ paddingLeft: 0 }}>
                    <p style={{ color: 'var(--fg)', fontSize: '15px', fontWeight: 500, margin: 0 }}>{text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid-3" style={{ marginTop: 'var(--gap-xl)' }}>
              <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '240px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--gap-md)' }}>
                    <h3 style={{ margin: 0 }}>Companies</h3>
                    <span className="pill" style={{ background: 'rgba(255, 255, 255, 0.05)', color: 'var(--muted)' }}>1 &amp; 2</span>
                  </div>
                  <p style={{ color: 'var(--muted)', fontSize: '15px', marginBottom: 'var(--gap-md)' }}>Equity + pay. Not the rest.</p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--muted)' }}><span className="platform-status status-good">✓</span> <span>Equity &amp; Pay</span></div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--muted)' }}><span className="platform-status status-bad">✕</span> <span style={{ textDecoration: 'line-through', opacity: 0.5 }}>Flexible Hours &amp; Results</span></div>
                </div>
              </div>

              <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '240px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--gap-md)' }}>
                    <h3 style={{ margin: 0 }}>Gig Platforms</h3>
                    <span className="pill" style={{ background: 'rgba(255, 255, 255, 0.05)', color: 'var(--muted)' }}>3 &amp; 4</span>
                  </div>
                  <p style={{ color: 'var(--muted)', fontSize: '15px', marginBottom: 'var(--gap-md)' }}>Flexibility + results. Not the rest.</p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--muted)' }}><span className="platform-status status-bad">✕</span> <span style={{ textDecoration: 'line-through', opacity: 0.5 }}>Equity &amp; Pay</span></div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--muted)' }}><span className="platform-status status-good">✓</span> <span>Flexible Hours &amp; Results</span></div>
                </div>
              </div>

              <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '240px', border: '1px solid var(--magenta)', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, right: 0, width: '150px', height: '150px', background: 'radial-gradient(circle, rgba(199, 34, 138, 0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--gap-md)' }}>
                    <h3 style={{ margin: 0, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Future Modern</h3>
                    <span className="pill" style={{ background: 'linear-gradient(90deg, var(--accent), var(--magenta))', color: 'var(--white)', fontWeight: 600 }}>All Four</span>
                  </div>
                  <p style={{ color: 'var(--fg)', fontSize: '15px', fontWeight: 500, marginBottom: 'var(--gap-md)' }}>The whole deal, structurally.</p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--fg)' }}><span className="platform-status status-good">✓</span> <span>Equity &amp; Pay</span></div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--fg)' }}><span className="platform-status status-good">✓</span> <span>Flexible Hours &amp; Results</span></div>
                </div>
              </div>
            </div>

            <div style={{ maxWidth: '48ch', margin: 'var(--gap-xl) auto 0', textAlign: 'center' }}>
              <p className="lead" style={{ fontSize: '20px', color: 'var(--muted)', fontStyle: 'italic' }}>
                "We looked. We couldn't find it. So we built it."
              </p>
            </div>
          </div>
        </section>


        {/* ── Purpose & How It Works Wave Wrapper ── */}
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          {/* Subtle Decorative Wave spanning from right side of screen to left side */}
          <svg
            className="section-wave"
            viewBox="0 0 1200 800"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '0',
              top: '0',
              height: '100%',
              width: '100%',
              zIndex: 0,
              opacity: 0.45,
              pointerEvents: 'none',
              maskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)',
              WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)'
            }}
          >
            <path d="M 1200 80 C -200 230, 1400 530, 0 680" stroke="var(--accent)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
            <path d="M 1200 110 C -200 260, 1400 560, 0 710" stroke="var(--magenta)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
            <path d="M 1200 140 C -200 290, 1400 590, 0 740" stroke="var(--green)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          </svg>

          {/* ── Purpose & Vision ── */}
          <section className="section" data-od-id="purpose-vision" id="purpose" style={{ position: 'relative', zIndex: 1 }}>
            <div className="container">
              <div className="grid-2">
                <div>
                  <p className="section-label">Purpose</p>
                  <h2 style={{ marginBottom: 'var(--gap-md)' }}>The wave others ride.</h2>
                  <p className="lead" style={{ maxWidth: '100%' }}>We exist to acknowledge and compensate the expression of original ideas and labor that move culture forward. Provenance first, then everything else.</p>
                </div>
                <div>
                  <p className="section-label">Vision</p>
                  <h2 style={{ marginBottom: 'var(--gap-md)' }}>Capital, redistributed.</h2>
                  <p className="lead" style={{ maxWidth: '100%' }}>To redistribute human and financial capital from concentrated powers to dynamic grassroots communities. To construct a world where community integrates with life, art, appreciation, and passion.</p>
                  <p className="lead" style={{ maxWidth: '100%', marginTop: 'var(--gap-md)', fontSize: '15px', color: 'var(--fg)' }}>Driven and debonair. Strong, aggressive, absurd, weird — self-assured and dynamic, creative and perceptive. We tackle missions with diligence, grit, and daring.</p>
                </div>
              </div>
              <div className="rare-block">
                <div className="rare-left">
                  <p className="section-label">Tagline</p>
                  <svg
                    viewBox="0 0 210 62"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-label="Rare∞"
                    style={{ height: '48px', display: 'block', maxWidth: '100%', overflow: 'visible' }}
                  >
                    <defs>
                      <linearGradient id="ri-gold" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#B8971E" />
                        <stop offset="50%" stopColor="#F4CF57" />
                        <stop offset="100%" stopColor="#B8971E" />
                      </linearGradient>
                      <linearGradient id="ri-spectrum" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#D828A0" />
                        <stop offset="55%" stopColor="#5070F0" />
                        <stop offset="100%" stopColor="#007048" />
                      </linearGradient>
                    </defs>
                    {/* textLength forces "Rare" to exactly 108px wide regardless of which font renders */}
                    <text x="0" y="52"
                      fontFamily="var(--font-display)"
                      fontWeight="700"
                      fontSize="60"
                      textLength="108"
                      lengthAdjust="spacing"
                      fill="#FFFFFF"
                      stroke="url(#ri-gold)"
                      strokeWidth="1.5"
                      style={{ paintOrder: 'stroke' }}>Rare</text>
                    <text x="112" y="35"
                      fontFamily="var(--font-display)"
                      fontWeight="700"
                      fontSize="54"
                      fill="url(#ri-spectrum)"
                      stroke="url(#ri-gold)"
                      strokeWidth="1"
                      style={{ paintOrder: 'stroke' }}>∞</text>
                  </svg>
                </div>
                <div className="rare-right">
                  <p className="rare-copy">For savvy seekers and independent creators who share a deep value for cultural contribution. We provide content, services, and resources counter to those currently found in legacy media and traditional industry, which fail to cater to their appetites.</p>
                </div>
              </div>
            </div>
          </section>

          {/* ── How It Works ── */}
          <section className="section" data-od-id="how-it-works" id="how-it-works" style={{ position: 'relative', zIndex: 1 }}>
            <div className="container">
              <div className="process-intro">
                <p className="section-label">$BUILD with the best.</p>
                <h2 style={{ marginBottom: 'var(--gap-md)' }}>How Future<br />Modern works</h2>
                <p className="lead process-lead">The biggest issue with most platforms is a race to the bottom which is why we vet our members and clients. We're proving there's a better way to organize talent.</p>
              </div>
              <div className="stack" style={{ gap: 'var(--gap-md)' }}>
                {[
                  { n: '01', title: 'Tell us about your project', body: 'Give us a description of your company, the goals you\'re working toward, and a timeline for execution. We\'ll work with you to find the right hire from our team to realize your vision.' },
                  { n: '02', title: 'Choose from 3–5 options', body: 'Not a flood of resumes. A curated set of qualified member teams, skill-filtered to your project.' },
                  { n: '03', title: 'Pick your lead, stay in the loop', body: 'Once awarded, the team runs delivery alongside your organization while you stay aligned through milestones and updates.' },
                  { n: '04', title: 'Closeout and distribution', body: 'Once work is delivered and payment is collected, revenue is distributed automatically to the contributors who shipped it. Attribution and contribution records remain with the cooperative.' },
                ].map(({ n, title, body }) => (
                  <div className="step-card" key={n}>
                    <span className="step-deco" aria-hidden="true">{n}</span>
                    <div className="step-content">
                      <p className="step-label">{n}</p>
                      <h3 style={{ marginBottom: '4px' }}>{title}</h3>
                      <p style={{ color: 'var(--muted)', fontSize: '14px' }}>{body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* ── People & Pillars Wave Wrapper ── */}
        <div ref={waveWrapperRef} style={{ position: 'relative', overflow: 'hidden' }}>
          {/* Measured wave lines from left edge → each pillar card top-center */}
          {waveData && (
            <svg
              viewBox={waveData.vb}
              fill="none"
              aria-hidden="true"
              style={{
                position: 'absolute', left: 0, top: 0,
                width: '100%', height: '100%',
                zIndex: 0, pointerEvents: 'none', opacity: 0.4,
                maskImage: 'linear-gradient(to bottom, transparent, black 10%)',
                WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 10%)',
              }}
            >
              <path d={waveData.s} stroke="var(--accent)" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke" />
              <path d={waveData.c} stroke="var(--magenta)" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke" />
              <path d={waveData.p} stroke="var(--green)" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke" />
            </svg>
          )}

          {/* ── People ── */}
          <section className="section" data-od-id="people" style={{ position: 'relative', zIndex: 1 }}>
            <div className="container">
              <p className="section-label">People-powered, exclusively</p>
              <h2 style={{ marginBottom: 'var(--gap-md)', maxWidth: '36ch' }}>The resumes speak for themselves.</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gap-md)', marginBottom: 'var(--gap-md)' }}>
                <p className="lead" style={{ maxWidth: '100%' }}>The people who built this are already reputed in their fields. Top performers at the companies they passed through. Founding hires at platforms that went on to IPO. <strong><span style={{ background: 'linear-gradient(90deg, #5B7BFF, #FF5DCB)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', fontWeight: 800 }}>Engineers</span></strong> at Caltech, Berkeley, and the Smithsonian. <strong><span style={{ background: 'linear-gradient(90deg, #FF5DCB, #10D995)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', fontWeight: 800 }}>Designers and Writers</span></strong> at Columbia Records, Bad Boy, Mad Decent, Complex. <strong><span style={{ background: 'linear-gradient(90deg, #10D995, #5B7BFF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', fontWeight: 800 }}>Operators</span></strong> at Microsoft, Amazon, Lenovo, Bird, WebMD, and the LADWP.</p>
                <p className="lead" style={{ maxWidth: '100%', fontSize: '16px', color: 'var(--fg)', fontWeight: 500 }}>$BUILD.Store is the platform we built so the next generation of that talent doesn't have to leave a half-dozen companies to be paid what their work is worth. The cooperative is the structure. The people are the proof. Apply for the whitelist <a href="#membership" style={{ textDecoration: 'underline dotted', textUnderlineOffset: '4px', color: 'inherit', cursor: 'pointer' }}>here</a>.</p>
              </div>
              <div className="disclaimer-fine">Contributor affiliations are listed for context only and do not imply endorsement of Future Modern Builderberg LLC or $BUILD.Store.</div>
            </div>
          </section>

          {/* ── Pillars ── */}
          <section className="section" data-od-id="pillars" id="pillars" style={{ position: 'relative', zIndex: 1 }}>
            <div className="container">
              <div style={{ textAlign: 'center', maxWidth: '52ch', margin: '0 auto var(--gap-xl)' }}>
                <p className="section-label">How we're organized</p>
                <h2 style={{ marginBottom: 'var(--gap-md)', textDecoration: 'underline', textUnderlineOffset: '6px', textDecorationThickness: '2px', textDecorationColor: 'var(--accent)' }}>The Three Pillars</h2>
                <p className="lead" style={{ marginTop: 'var(--gap-sm)', maxWidth: '100%' }}>Every member sits in at least one pillar. Many sit across two. A handful move freely through all three. The pillar framing is how opportunities are routed and how teams are built for serious briefs.</p>
              </div>
              <div className="grid-3">
                <div className="pillar-card card-stem" ref={stemCardRef}>
                  <div className="pillar-card-content">
                    <h3>STEM</h3>
                    <p>Full-stack engineering, AI/ML, blockchain, security, data, research, and more.</p>
                  </div>
                </div>
                <div className="pillar-card card-creative" ref={creativeCardRef}>
                  <div className="pillar-card-content">
                    <h3>Creative Media</h3>
                    <p>Music, film, editorial, design, direction, post-production, and more.</p>
                  </div>
                </div>
                <div className="pillar-card card-pro" ref={proCardRef}>
                  <div className="pillar-card-content">
                    <h3>Professional Services</h3>
                    <p>Strategy, legal, finance, operations, management consulting, and more.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>


        {/* ── Venture Labor ── */}
        <div className="contract-section-bg">
          {/* 4a. Contract-wide decor: vertical currents framing both sides */}
          <div className="decor-layer decor-contract" aria-hidden="true">
            <svg viewBox="0 0 1440 1600" preserveAspectRatio="xMidYMid slice" fill="none">
              <path d="M200 0 Q100 200 200 400 Q300 600 150 800 Q0 1000 200 1200 Q300 1400 200 1600" stroke="var(--accent)" strokeWidth="1.2" opacity="0.07" />
              <path d="M280 0 Q180 200 280 400 Q380 600 230 800 Q80 1000 280 1200 Q380 1400 280 1600" stroke="var(--magenta)" strokeWidth="0.8" opacity="0.05" />
              <path d="M1200 0 Q1300 200 1200 400 Q1100 600 1250 800 Q1400 1000 1200 1200 Q1100 1400 1200 1600" stroke="var(--accent)" strokeWidth="1" opacity="0.06" />
              <path d="M1120 0 Q1020 200 1120 400 Q1220 600 1070 800 Q920 1000 1120 1200 Q1220 1400 1120 1600" stroke="var(--green)" strokeWidth="0.6" opacity="0.04" />
              <circle cx="210" cy="150" r="2.5" fill="var(--accent)" opacity="0.35" />
              <circle cx="160" cy="380" r="2" fill="var(--accent)" opacity="0.25" />
              <circle cx="230" cy="620" r="2.5" fill="var(--accent)" opacity="0.2" />
              <circle cx="140" cy="850" r="1.5" fill="var(--accent)" opacity="0.15" />
              <circle cx="260" cy="1100" r="2" fill="var(--magenta)" opacity="0.2" />
              <circle cx="180" cy="1350" r="1.5" fill="var(--magenta)" opacity="0.15" />
              <circle cx="1180" cy="200" r="2" fill="var(--accent)" opacity="0.3" />
              <circle cx="1120" cy="450" r="2.5" fill="var(--green)" opacity="0.25" />
              <circle cx="1210" cy="700" r="2" fill="var(--green)" opacity="0.2" />
              <circle cx="1100" cy="950" r="1.5" fill="var(--accent)" opacity="0.15" />
              <circle cx="1220" cy="1250" r="2" fill="var(--magenta)" opacity="0.2" />
              <circle cx="1140" cy="1500" r="1.5" fill="var(--magenta)" opacity="0.12" />
            </svg>
          </div>
          {/* 4b. Venture Labor subsection: arrow-like sweep from left */}
          <div className="decor-layer decor-contract" aria-hidden="true" style={{ maskImage: 'linear-gradient(to bottom, black 0%, black 60%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 60%, transparent 100%)' }}>
            <svg viewBox="0 0 1440 600" preserveAspectRatio="xMidYMid slice" fill="none">
              <path d="M-100 200 Q300 100 600 250 Q900 400 1200 200 Q1400 80 1540 150" stroke="var(--accent)" strokeWidth="1.5" opacity="0.08" />
              <path d="M-100 260 Q350 150 650 300 Q950 450 1250 240 Q1450 120 1540 190" stroke="var(--magenta)" strokeWidth="1" opacity="0.06" />
              <path d="M-100 320 Q400 200 700 350 Q1000 500 1300 280 Q1500 160 1540 230" stroke="var(--green)" strokeWidth="0.7" opacity="0.04" />
              <circle cx="400" cy="180" r="2" fill="var(--accent)" opacity="0.3" />
              <circle cx="750" cy="300" r="2.5" fill="var(--accent)" opacity="0.25" />
              <circle cx="1100" cy="220" r="2" fill="var(--magenta)" opacity="0.2" />
              <circle cx="600" cy="400" r="1.5" fill="var(--green)" opacity="0.15" />
              <circle cx="1300" cy="280" r="2" fill="var(--accent)" opacity="0.2" />
            </svg>
          </div>
          <section className="section" data-od-id="venture-labor" id="venture-labor" style={{ position: 'relative', paddingBottom: 'calc(var(--gap-2xl) + var(--gap-lg))' }}>
            <div className="container">
              <p className="section-label">The contract</p>
              <h2 style={{ marginBottom: 'var(--gap-md)' }}>Venture Labor.</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gap-md)', marginBottom: 'var(--gap-lg)' }}>
                <p className="lead" style={{ maxWidth: '100%' }}>Venture Capital pools money and goes looking for labor to multiply it. Venture Labor is the inversion. Skilled labor pools its time and effort, and the upside on what gets shipped belongs to the people who shipped it.</p>
                <p className="lead" style={{ maxWidth: '100%', fontSize: '16px' }}>The phrase is honest about where we came from. Patrons used to buy into an artist's work to keep it moving until it sold. The tradition is old, and the controls around it were historically lazy: no point-of-sale discipline, contracts that read like favors, profit conversations that did not happen until the money was already gone. We kept the underlying idea and fixed the controls. We understand that workers are creating the value and deserve the upside of their contributions.</p>
                <p className="lead" style={{ maxWidth: '100%', color: 'var(--fg)', fontWeight: 500 }}>The cooperative is the structure. The people are the proof.</p>
              </div>
              <div className="compare-wrap">
                <div className="compare-grid">
                  <div className="compare-card vc">
                    <h3>Venture Capital</h3>
                    <p style={{ color: 'var(--muted)' }}>Capital seeks labor.</p>
                  </div>
                  <div className="compare-card vl">
                    <h3 style={{ color: 'var(--green)' }}>Venture Labor</h3>
                    <p style={{ color: 'var(--muted)' }}>Labor creates ownership.</p>
                  </div>
                </div>
                <svg className="compare-arrow" viewBox="0 0 100 40" fill="none" aria-hidden="true">
                  <path d="M8 20 Q25 4 50 20 Q75 36 92 20" stroke="var(--accent)" strokeWidth="1.5" opacity="0.6" />
                  <path d="M8 22 Q28 8 50 22 Q72 36 92 22" stroke="var(--magenta)" strokeWidth="1" opacity="0.4" />
                  <path d="M82 16l10 4-10 6" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
                </svg>
              </div>
            </div>
          </section>

          {/* ── Vetting Bar ── */}
          <section className="section vetting-bg" data-od-id="vetting-bar" id="manifesto" role="region" aria-label="Vetting standards" style={{ position: 'relative', borderTop: '1px solid var(--border)', minHeight: '100vh', overflow: 'hidden', paddingTop: 'clamp(96px, 12vw, 160px)' }}>
            <div className="vetting-overlay" />
            <div className="container vetting-content">
              <div style={{ display: 'flex', flexDirection: 'column', minHeight: '70vh' }}>
                <div className="vetting-text">
                  <p className="section-label">The vetting bar</p>
                  <h2 style={{ marginBottom: 'var(--gap-md)' }}>Ideological as much as technical.</h2>
                  <p className="lead" style={{ maxWidth: '100%' }}>The failure of pooled labor is not lack of talent, but talented people who disregard the agreement the moment a check clears. We vet for that first. The craft we can teach. The values we cannot, and we have stopped trying.</p>
                </div>
                <div className="vetting-card vetting-card-reveal">
                  <p className="lead">
                    "Anyone who can't handle money, in the sense that they throw out all ideals for it, is not one of us. We don't care how good they are."
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ── People-Powered ── */}
          <section className="section" data-od-id="people-powered" style={{ position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            {/* 4c. People-powered decor: ascending flow from bottom right */}
            <div className="decor-layer" aria-hidden="true" style={{
              maskImage: 'linear-gradient(to bottom, transparent 0%, black 25%, black 90%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 25%, black 90%, transparent 100%)'
            }}>
              <svg viewBox="0 0 1440 600" preserveAspectRatio="xMidYMid slice" fill="none">
                <path d="M1540 400 Q1200 300 900 450 Q600 600 300 400 Q100 250 -100 350" stroke="var(--green)" strokeWidth="1" opacity="0.06" />
                <path d="M1540 460 Q1250 350 950 500 Q650 650 350 450 Q150 300 -100 400" stroke="var(--accent)" strokeWidth="0.7" opacity="0.04" />
                <circle cx="1200" cy="350" r="2" fill="var(--green)" opacity="0.25" />
                <circle cx="950" cy="480" r="2.5" fill="var(--green)" opacity="0.2" />
                <circle cx="700" cy="520" r="2" fill="var(--accent)" opacity="0.2" />
                <circle cx="500" cy="420" r="1.5" fill="var(--accent)" opacity="0.15" />
                <circle cx="300" cy="350" r="2" fill="var(--magenta)" opacity="0.2" />
                <circle cx="1100" cy="500" r="1.5" fill="var(--magenta)" opacity="0.15" />
              </svg>
            </div>
            <div className="container">
              <div className="grid-2" style={{ alignItems: 'center' }}>
                <div>
                  <p className="section-label">What "people-powered" means</p>
                  <h2 style={{ marginBottom: 'var(--gap-sm)' }}>Four commitments that define the model.</h2>
                  <p className="lead" style={{ fontSize: '15px', color: 'var(--muted)', marginBottom: 'var(--gap-lg)', maxWidth: '100%', lineHeight: '1.6' }}>
                    Future Modern is a worker-owned cooperative. We combine managed services with technology, running on a lean 15% operations fee that sends 85% of revenue straight to the people doing the work.
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gap-md)' }}>
                    {[
                      { title: 'Earned, not bought', body: "Access is earned through invitation, application and vetting, or contribution to the cooperative's infrastructure. The whitelist is not for sale." },
                      { title: 'Admin-authored framing', body: 'Members submit objective fields: price, timeline, work samples. The cooperative authors positioning so the work speaks for itself.' },
                      { title: '85% to the people who shipped', body: 'Eighty-five percent of all client revenue goes directly to the member teams who delivered the work.' },
                      { title: 'Attribution is permanent', body: 'The ledger compounds across years. Contributions do not reset to zero when a contract closes.' },
                    ].map(({ title, body }) => (
                      <div key={title} style={{ borderLeft: '2px solid var(--accent)', paddingLeft: 'var(--gap-md)' }}>
                        <h3 style={{ color: 'var(--fg)', fontSize: '16px', marginBottom: '4px' }}>{title}</h3>
                        <p style={{ color: 'var(--muted)', fontSize: '14px', lineHeight: '1.5' }}>{body}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="waterfall-card">
                  <div className="waterfall-header">
                    <span className="waterfall-tagline">“Workers built it. Capital kept it.”</span>
                    <h3>The Revenue Waterfall</h3>
                  </div>

                  <div className="waterfall-bars">
                    {/* 85% Bar */}
                    <div className="waterfall-bar-group">
                      <div className="waterfall-bar-header">
                        <span className="waterfall-pct text-green">85%</span>
                        <span className="waterfall-label">Direct to Labor (You)</span>
                      </div>
                      <div className="waterfall-progress-bg">
                        <div className="waterfall-progress-fill accent-green" style={{ width: '85%' }}></div>
                      </div>
                      <p className="waterfall-subtext">No stacked platform taxes. No hidden cuts. Paid directly to the contributors who ship the code, design, and services.</p>
                    </div>

                    {/* 15% Bar */}
                    <div className="waterfall-bar-group">
                      <div className="waterfall-bar-header">
                        <span className="waterfall-pct text-muted">15%</span>
                        <span className="waterfall-label">Cooperative Operations</span>
                      </div>
                      <div className="waterfall-progress-bg">
                        <div className="waterfall-progress-fill accent-muted" style={{ width: '15%' }}></div>
                      </div>
                      <div className="waterfall-details">
                        <span>12% Active Administration</span>
                        <span>3% Treasury &amp; Liquidity</span>
                      </div>
                    </div>
                  </div>

                  <div className="waterfall-footer">
                    <div style={{ fontWeight: '600', color: 'var(--white)', fontSize: '13px', marginBottom: '14px' }}>
                      Platform comparison:
                    </div>
                    <div className="platform-comparison">
                      <div className="platform-row">
                        <span className="platform-status status-bad">✕</span>
                        <span className="platform-name">Upwork</span>
                        <span className="platform-fees">5%–10% client service fee + $0.99–$14.99 initiation. Freelancers pay ~10% variable fee + $0.60–$2.40/application in Connects. Double-sided extraction.</span>
                      </div>
                      <div className="platform-row">
                        <span className="platform-status status-bad">✕</span>
                        <span className="platform-name">Fiverr</span>
                        <span className="platform-fees">20% seller transaction fee + 5.5% buyer service surcharge</span>
                      </div>
                      <div className="platform-row">
                        <span className="platform-status status-bad">✕</span>
                        <span className="platform-name">Toptal</span>
                        <span className="platform-fees">Typical 40% to 50% client margin / markups with zero builder equity</span>
                      </div>
                      <div className="platform-row">
                        <span className="platform-status status-good">✓</span>
                        <span className="platform-name">$BUILD.Store</span>
                        <span className="platform-fees" style={{ background: 'linear-gradient(90deg, #10b981, #ffffff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontWeight: '600', display: 'inline-block' }}>15% flat operations fee · 85% to direct labor · Permanent equity</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ── Discipline & Shift ── */}
          <section className="section" data-od-id="discipline-shift" style={{ position: 'relative', borderTop: '1px solid var(--border)', background: 'var(--surface-deep)' }}>
            <div className="container">
              <div className="grid-2">
                <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <p className="section-label">The discipline</p>
                  <h2 style={{ marginBottom: 'var(--gap-sm)' }}>What we say no to.</h2>
                  <p className="lead" style={{ fontSize: '15px', marginBottom: 'var(--gap-lg)' }}>
                    Every refusal below is a discipline. The refusals produce the outcomes. Take one away and the model breaks.
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
                    {[
                      { title: "No pay for access.", desc: "Membership is earned by contribution, not cash." },
                      { title: "No paid tiers.", desc: "Every member owns their own rate." },
                      { title: "No sponsored listings.", desc: "Curation isn't an auction." },
                      { title: "No boosted profiles.", desc: "Merit isn't a line item." },
                      { title: "No selling user's personal data.", desc: "Trust is not a revenue stream." },
                      { title: "No Sales theater.", desc: "Honest pricing, honest tracking, honest scope, every time." },
                      { title: "No exit strategy.", desc: "Ownership is permanent by design." },
                      { title: "No discounts.", desc: "Value is set by the creator, not haggled by the buyer." },
                      { title: "No confusion about compensation.", desc: "The split is published before the work starts." }
                    ].map(({ title, desc }, idx) => (
                      <div key={idx} style={{ background: 'var(--surface)', padding: '14px 18px', borderRadius: 'var(--radius)', border: '1px solid var(--border)', borderLeft: '3px solid var(--accent)', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <div style={{ color: 'var(--fg)', fontSize: '14px', fontWeight: 600, marginBottom: '3px' }}>{title}</div>
                        <div style={{ color: 'var(--muted)', fontSize: '13px', lineHeight: '1.45' }}>{desc}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <p className="section-label">Structural Shift</p>
                  <h2 style={{ marginBottom: 'var(--gap-sm)' }}>What we changed</h2>
                  <p className="lead" style={{ fontSize: '15px', marginBottom: 'var(--gap-lg)' }}>
                    Concrete differences between the conventional freelance economy and the cooperative we built.
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gap-md)', flex: 1 }}>
                    {[
                      { before: "Platform takes ~10–20%, agency takes a margin, contributor gets the residual.", now: "Contributors keep 85% of contract revenue. The 15% house cut funds shared infrastructure, not outside shareholders." },
                      { before: "Direct contact info is a leak vector. Clients and contributors both hide it to keep the door open for off-platform deals.", now: "Information is gated until engagement begins. Contributors get attribution without becoming a circumvention target." },
                      { before: "Each contributor pitches themselves cold. Quality of self-presentation drowns out quality of work.", now: "Members submit objective fields: price, timeline, work samples. Executive Strategists author the positioning narrative consistently and honestly." },
                      { before: "Bidding platforms extract from both sides. Workers pay to be seen. Clients wade through 50+ proposals to find 3-5 matches.", now: "No bidding. No pay for access. The cooperative curates 3-5 qualified matches per skillset. Workers stay in delivery mode." },
                      { before: "When the contract closes, the relationship resets to zero. No equity, no compounding ownership.", now: "Contributors accrue $BUILD tokens on every shipped contract. Real attribution, real co-ownership, and real governance." }
                    ].map(({ before, now }, idx) => (
                      <div key={idx} style={{ background: 'var(--surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'baseline' }}>
                          <span className="pill" style={{ background: 'rgba(199, 34, 138, 0.1)', color: 'var(--magenta)', fontSize: '10px' }}>Before</span>
                          <span style={{ color: 'var(--muted)', fontSize: '13px', lineHeight: '1.4' }}>{before}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'baseline', borderTop: '1px solid var(--border)', paddingTop: '8px', marginTop: '4px' }}>
                          <span className="pill" style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', fontSize: '10px' }}>Now</span>
                          <span style={{ color: 'var(--fg)', fontSize: '13px', fontWeight: 500, lineHeight: '1.4' }}>{now}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ── Values & Standing ── */}
          <section className="section" data-od-id="values-standing" id="values" style={{ position: 'relative' }}>
            {/* 4d. Values & Standing decor: bilateral convergence */}
            <div className="decor-layer" aria-hidden="true" style={{
              maskImage: 'linear-gradient(to bottom, transparent 0%, black 20%, black 85%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 20%, black 85%, transparent 100%)'
            }}>
              <svg viewBox="0 0 1440 600" preserveAspectRatio="xMidYMid slice" fill="none">
                <path d="M-100 100 Q200 200 400 150 Q600 100 720 200 Q840 300 1040 200 Q1240 100 1540 200" stroke="var(--accent)" strokeWidth="1" opacity="0.06" />
                <path d="M-100 160 Q250 260 450 210 Q650 160 770 260 Q890 360 1090 260 Q1290 160 1540 260" stroke="var(--magenta)" strokeWidth="0.7" opacity="0.04" />
                <path d="M-100 220 Q300 320 500 270 Q700 220 820 320 Q940 420 1140 320 Q1340 220 1540 340" stroke="var(--green)" strokeWidth="0.5" opacity="0.03" />
                <circle cx="250" cy="180" r="2" fill="var(--accent)" opacity="0.25" />
                <circle cx="550" cy="220" r="2.5" fill="var(--accent)" opacity="0.2" />
                <circle cx="720" cy="280" r="2" fill="var(--magenta)" opacity="0.25" />
                <circle cx="900" cy="240" r="2.5" fill="var(--green)" opacity="0.2" />
                <circle cx="1100" cy="280" r="2" fill="var(--accent)" opacity="0.2" />
                <circle cx="1300" cy="220" r="1.5" fill="var(--magenta)" opacity="0.15" />
                <circle cx="450" cy="350" r="1.5" fill="var(--green)" opacity="0.15" />
                <circle cx="1050" cy="400" r="2" fill="var(--accent)" opacity="0.15" />
              </svg>
            </div>
            <div className="container">
              <div className="values-standing-split">
                {/* Left Column: Core Values */}
                <div className="values-column">
                  <div className="values-card">
                    <p className="section-label">Provenance · Discernment · Equity</p>
                    <h2 style={{ marginBottom: 'var(--gap-lg)' }}>Core values</h2>

                    <div className="values-list">
                      <div className="value-list-item">
                        <h3>Provenance</h3>
                        <p>Resources and acknowledgement flow back to original ideas and the labor that moves culture forward. Attribution is permanent.</p>
                      </div>
                      <div className="value-list-item">
                        <h3>Discernment</h3>
                        <p>Future Modern curates contributors, vets incoming RFPs, and assembles cross-pillar teams the way a strong agency partner would.</p>
                      </div>
                      <div className="value-list-item">
                        <h3>Equity</h3>
                        <p>Eighty-five percent of contract revenue flows to the people who shipped. $BUILD tokens accrue with contribution. The platform is owned by the people building it.</p>
                      </div>
                      <div className="value-list-item">
                        <h3>Truth and inquiry</h3>
                        <p>Where we are unsure, we say so. Where we are certain, we ship.</p>
                      </div>
                      <div className="value-list-item">
                        <h3>Tried and true × cutting edge</h3>
                        <p>Future Modern combines proven operations with new technology and strategy. The engineering follows the operations, not the other way around.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Member Cards */}
                <div className="standing-column">
                  <p className="section-label">Cooperative Standing</p>
                  <h3 style={{ marginBottom: 'var(--gap-sm)' }}>Members shipping the work</h3>
                  <p className="lead" style={{ marginBottom: 'var(--gap-lg)' }}>
                    Each contributor holds a standing tier within the cooperative's player-card system: Champion's Court gold, Future Modernist magenta, promotion-eligible blue, good standing green, and probation grey.
                  </p>

                  <div className="standing-grid-2col">
                    <InteractiveStandingCard
                      photo="/images/team/jamar-mccarthy.webp"
                      tier="tier-champion"
                      hasSheen
                      name="Jamar"
                      role="Cooperative Builder • Strategist"
                    />
                    <InteractiveStandingCard
                      photo="/images/team/big-baby-gandhi.webp"
                      tier="tier-future-modernist"
                      name="Big Baby Gandhi"
                      role="Musician • Producer • PharmD • Marketer"
                    />
                    <InteractiveStandingCard
                      photo="/images/team/chibu-o.webp"
                      tier="tier-future-modernist"
                      name="Chibu"
                      role="Data Analyst • Economist"
                    />
                    <InteractiveStandingCard
                      photo="/images/team/sunny-su.webp"
                      tier="tier-promotion"
                      name="Sunny"
                      role="Brand Designer • UI/UX Designer • Product Designer"
                    />
                    <InteractiveStandingCard
                      photo="/images/team/sahtyre.webp"
                      tier="tier-promotion"
                      name="Sahtyre"
                      role="Musician • VFX Artist • Video Editor • 3D Designer"
                    />
                    <InteractiveStandingCard
                      photo="/images/team/bayu.webp"
                      tier="tier-good-standing"
                      name="Bayu"
                      role="UI/UX Designer • Growth Marketer • Lead Generation Specialist"
                    />
                  </div>
                  <p className="company-resource-links"><a href={`${BUILD_STORE_URL}team`}>Member directory (members only) <span aria-hidden="true">→</span></a></p>
                </div>
              </div>
            </div>
          </section>
        </div>

        <ExperimentShowcase items={experimentItems} />

        {/* 4e. Membership + Footer decor: taper outward */}
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          <div className="decor-layer decor-bottom" aria-hidden="true">
            <svg viewBox="0 0 1440 500" preserveAspectRatio="xMidYMid slice" fill="none">
              <path d="M400 0 Q200 100 300 250 Q400 400 200 500" stroke="var(--accent)" strokeWidth="1" opacity="0.06" />
              <path d="M480 0 Q280 100 380 250 Q480 400 280 500" stroke="var(--magenta)" strokeWidth="0.7" opacity="0.04" />
              <path d="M960 0 Q1160 100 1060 250 Q960 400 1160 500" stroke="var(--accent)" strokeWidth="1" opacity="0.06" />
              <path d="M1040 0 Q1240 100 1140 250 Q1040 400 1240 500" stroke="var(--green)" strokeWidth="0.7" opacity="0.04" />
              <circle cx="350" cy="150" r="2" fill="var(--accent)" opacity="0.2" />
              <circle cx="280" cy="350" r="1.5" fill="var(--accent)" opacity="0.15" />
              <circle cx="1050" cy="200" r="2" fill="var(--green)" opacity="0.25" />
              <circle cx="1120" cy="380" r="1.5" fill="var(--green)" opacity="0.15" />
              <circle cx="720" cy="120" r="2" fill="var(--magenta)" opacity="0.2" />
              <circle cx="700" cy="300" r="1.5" fill="var(--magenta)" opacity="0.15" />
            </svg>
          </div>
          {/* 4f. Final CTA halo + constellation */}
          <div className="decor-layer" aria-hidden="true" style={{
            maskImage: 'radial-gradient(ellipse at 50% 40%, black 0%, black 30%, transparent 65%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 50% 40%, black 0%, black 30%, transparent 65%)'
          }}>
            <svg viewBox="0 0 1440 500" preserveAspectRatio="xMidYMid slice" fill="none">
              <ellipse cx="720" cy="220" rx="420" ry="200" stroke="var(--accent)" strokeWidth="0.8" opacity="0.2" fill="none" />
              <ellipse cx="720" cy="220" rx="340" ry="160" stroke="var(--magenta)" strokeWidth="0.6" opacity="0.15" fill="none" />
              <ellipse cx="720" cy="220" rx="260" ry="120" stroke="var(--green)" strokeWidth="0.5" opacity="0.12" fill="none" />
              <ellipse cx="720" cy="220" rx="180" ry="80" stroke="var(--accent)" strokeWidth="0.4" opacity="0.08" fill="none" />
              <circle cx="580" cy="140" r="2" fill="var(--accent)" opacity="0.35" />
              <circle cx="860" cy="160" r="2.5" fill="var(--accent)" opacity="0.3" />
              <circle cx="500" cy="220" r="1.5" fill="var(--accent)" opacity="0.25" />
              <circle cx="940" cy="240" r="1.5" fill="var(--magenta)" opacity="0.25" />
              <circle cx="660" cy="100" r="2" fill="var(--magenta)" opacity="0.3" />
              <circle cx="780" cy="90" r="1.5" fill="var(--green)" opacity="0.25" />
              <circle cx="450" cy="300" r="2" fill="var(--accent)" opacity="0.2" />
              <circle cx="990" cy="320" r="2" fill="var(--green)" opacity="0.2" />
              <circle cx="600" cy="350" r="1.5" fill="var(--magenta)" opacity="0.15" />
              <circle cx="840" cy="360" r="1.5" fill="var(--accent)" opacity="0.15" />
            </svg>
          </div>

          {/* ── Membership ── */}
          <section data-od-id="membership" id="membership" style={{ textAlign: 'center', position: 'relative', zIndex: 1, paddingBlock: 0 }}>
            <div className="membership-card">
              <div className="membership-card-inner">
                <p className="eyebrow">The Future Modernist</p>
                <h2 style={{ marginBottom: 'var(--gap-md)' }}>A creator at heart —<br />artist, engineer, builder.</h2>
                <p className="lead" style={{ margin: '0 auto var(--gap-lg)' }}>We have specialists, plenty of them. But the people who shape this cooperative are renaissance figures: comfortable directing a shoot in the morning, shipping a smart contract in the afternoon, sitting in a policy room that night.</p>
                <div className="hero-cta" style={{ justifyContent: 'center' }}>
                  <button className="btn btn-primary" onClick={() => setProjectModalOpen(true)}>Start a project</button>
                  <button className="btn btn-join" onClick={() => setTalentModalOpen(true)}>Join the cooperative</button>
                </div>
              </div>
            </div>
          </section>
        </div>

      </main>

      {/* ── Footer ── */}
      <footer className="pagefoot">
        <div className="container pagefoot-inner">
          <div className="logo">
            <img src="/images/brand/turtle-logo.png" alt="" style={{ height: '24px', width: 'auto' }} />
            <div className="logo-text">
              <span className="logo-title" style={{ fontSize: '14px' }}>$BUILD<span>.</span>Store</span>
              <span className="logo-sub" style={{ fontSize: '10px' }}>FUTURE MODERN</span>
            </div>
          </div>
          <div className="pagefoot-links">
            <a href="#about">About</a>
            <a href={`${BUILD_STORE_URL}team`}>Member directory</a>
            <a href={`${BUILD_STORE_URL}partners`}>Product partners</a>
            <a href={`${BUILD_STORE_URL}portfolio`}>Contributor portfolio</a>
            <a href={`${BUILD_STORE_URL}case-studies`}>Case studies</a>
            <a href={`${BUILD_STORE_URL}governance`}>Governance</a>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Whitelist</a>
          </div>
          <span style={{ fontSize: '12px' }}>© Future Modern Builderberg LLC</span>
        </div>
      </footer>

      <TalentModal isOpen={talentModalOpen} onClose={() => setTalentModalOpen(false)} />
      <ProjectModal isOpen={projectModalOpen} onClose={() => setProjectModalOpen(false)} />
    </div>
  )
}

let _gyroListening = false;

function InteractiveStandingCard({ photo, tier, hasSheen, name, role }: { photo: string; tier: string; hasSheen?: boolean; name: string; role: string }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const gyroRef = useRef<() => void>(null);
  const isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);

  useEffect(() => () => gyroRef.current?.(), []);

  const applyTilt = (tiltX: number, tiltY: number, instant = false) => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = `perspective(800px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
    card.style.transition = instant ? 'transform 0.05s linear' : 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)';
  };

  const resetTilt = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = `perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    card.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)';
  };

  // Desktop: mouse parallax
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile) return;
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    applyTilt(-((y / rect.height) - 0.5) * 12, ((x / rect.width) - 0.5) * 12, true);
  };

  // Mobile: start gyro on first card tap (user gesture required for iOS permission)
  const handleCardTap = async () => {
    if (!isMobile || _gyroListening) return;
    _gyroListening = true;

    if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
      try {
        const perm = await (DeviceOrientationEvent as any).requestPermission();
        if (perm !== 'granted') { _gyroListening = false; return; }
      } catch { _gyroListening = false; return; }
    }

    const handler = (e: DeviceOrientationEvent) => {
      const gamma = e.gamma ?? 0;
      const beta = e.beta ?? 0;
      const tiltY = Math.max(-12, Math.min(12, gamma * 0.12));
      const tiltX = Math.max(-12, Math.min(12, (beta - 45) * -0.08));
      applyTilt(tiltX, tiltY);
    };

    window.addEventListener('deviceorientation', handler);
    gyroRef.current = () => window.removeEventListener('deviceorientation', handler);
  };

  return (
    <div className="standing-item">
      <div
        ref={cardRef}
        className={`standing-card ${tier}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        onClick={handleCardTap}
        style={{
          transformStyle: 'preserve-3d',
          transform: 'perspective(800px) rotateX(0deg) rotateY(0deg)',
          transition: 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)'
        }}
      >
        <img src={photo} alt={`${name} — ${role} — Future Modern cooperative member`} className="standing-photo" style={{ transform: 'translateZ(-10px) scale(1.15)', transformStyle: 'preserve-3d' }} />
        <div className="standing-overlay" style={{ transform: 'translateZ(1px)' }} />
        <div className="standing-watermark" style={{ transform: 'translateZ(15px)' }}>Future Modern</div>
        {hasSheen && <div className="standing-sheen" style={{ transform: 'translateZ(20px)' }} aria-hidden="true" />}
      </div>
      <div className="standing-info">
        <div className="standing-name">{name}</div>
        <div className="standing-role">{role}</div>
      </div>
    </div>
  );
}
