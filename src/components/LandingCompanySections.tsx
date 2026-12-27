import { useEffect, useRef } from 'react'

const BUILD_STORE_URL = 'https://build.afuturemodern.com/'

export function AboutSection({ asPage = false }: { asPage?: boolean }) {
  const Heading = asPage ? 'h1' : 'h2'
  return (
<section className="section" data-od-id="about" id="about">
          <div className="container">
            <p className="section-label">About Future Modern</p>
            <div style={{ marginBottom: 'var(--gap-xl)', maxWidth: '72ch' }}>
              <Heading className={asPage ? 'h2' : undefined} style={{ marginBottom: 'var(--gap-md)' }}>The world's first <span style={{ background: 'linear-gradient(90deg, var(--accent), var(--magenta), var(--green))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Venture Labor Cooperative.</span></Heading>
              <p className="lead" style={{ maxWidth: '100%' }}>Future Modern is a cooperative talent agency operating at the intersection of art, tech and culture to deliver creative strategy, managed services, and labor solutions through a nexus of 1,000+ members and partners, many with Unicorn startup, FAANG, and Fortune 500 experience.</p>
              <p className="lead" style={{ maxWidth: '100%', marginTop: 'var(--gap-sm)', fontStyle: 'italic', fontSize: '15px', color: 'var(--magenta)' }}>We're not trying to be special. We are special. We don't care if anyone sees it.</p>
              <p className="company-resource-links"><a href="/governance">Explore cooperative governance <span aria-hidden="true">→</span></a><a href={`${BUILD_STORE_URL}partners`}>Explore product partners <span aria-hidden="true">→</span></a></p>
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
  )
}

export function WhySection() {
  return (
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
  )
}

export function ValuesSection({ showDirectoryLink = true }: { showDirectoryLink?: boolean }) {
  return (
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
                  {showDirectoryLink && <p className="company-resource-links"><a href={`${BUILD_STORE_URL}team`}>Member directory (members only) <span aria-hidden="true">→</span></a></p>}
                </div>
              </div>
            </div>
          </section>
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
