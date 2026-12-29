import { useEffect, useState } from 'react'
import SiteHeader from './components/SiteHeader'
import StoreFooter from './components/StoreFooter'
import TalentModal from './components/TalentModal'
import ProjectModal from './components/ProjectModal'
import GovernanceContent from './components/GovernanceContent'
import { portfolioItems } from './data/portfolio'
import { AboutSection, WhySection, ValuesSection } from './components/LandingCompanySections'
import './style.css'

const STORE = 'https://build.afuturemodern.com'
export default function CompanyPage({ page }: { page: 'about' | 'work' | 'governance' }) {
  const [talentOpen, setTalentOpen] = useState(false)
  const [projectOpen, setProjectOpen] = useState(false)
  useEffect(() => {
    const titles = { about: 'About Future Modern', work: 'Our work · Future Modern', governance: 'Governance · Future Modern' }
    const descriptions = { about: 'Meet the people and principles behind Future Modern.', work: 'Selected work from Future Modern across STEM, Creative Media and Professional Services.', governance: 'Explore the Future Modern cooperative governance framework.' }
    document.title = titles[page]
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `https://afuturemodern.com/${page}`)
    document.querySelector('meta[name="description"]')?.setAttribute('content', descriptions[page])
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', titles[page])
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', descriptions[page])
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', `https://afuturemodern.com/${page}`)
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', titles[page])
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', descriptions[page])
  }, [page])
  return <div className="landing-page company-page">
    <SiteHeader onProject={() => setProjectOpen(true)} onTalent={() => setTalentOpen(true)} />
    <main id="content">
      {page === 'about' && <About />}
      {page === 'work' && <Work />}
      {page === 'governance' && <><PageHero image="/images/pillars/artist.webp" label="Governance" title="The Venture Labor OS" accent="Labor OS" description="Owners ship better work than renters. The upside belongs to the people who shipped it. Provenance, Discernment, Equity." /><div className="governance-page"><GovernanceContent /></div></>}
      <CompanyCta onProject={() => setProjectOpen(true)} onTalent={() => setTalentOpen(true)} />
    </main>
    <StoreFooter />
    <TalentModal isOpen={talentOpen} onClose={() => setTalentOpen(false)} />
    <ProjectModal isOpen={projectOpen} onClose={() => setProjectOpen(false)} />
  </div>
}

function PageImage({ image }: { image: string }) {
  return <div className="company-image-hero" style={{ backgroundImage: `url(${image})` }} aria-hidden="true"><div className="hero-overlay" /></div>
}

function PageHero({ image, label, title, accent, description }: { image: string; label: string; title: string; accent: string; description: string }) {
  return <header>
    <PageImage image={image} />
    <div className="container company-page-intro"><div><p className="section-label">{label}</p><h1>{title.slice(0, -accent.length)}<span>{accent}</span></h1></div><div><p className="lead">{description}</p><p className="governance-topics-label">Explore how the cooperative works</p><nav className="governance-jump" aria-label="Governance topics"><a href="#tier">People and participation</a><a href="#revenue">Pay and revenue</a><a href="#voting">Voting and change</a><a href="#governance-diagram">Explore the framework diagram</a></nav></div></div>
  </header>
}

function CompanyCta({ onProject, onTalent }: { onProject: () => void; onTalent: () => void }) {
  return <section className="membership-card company-cta"><div className="membership-card-inner">
    <p className="eyebrow">The Future Modernist</p>
    <h2 style={{ marginBottom: 'var(--gap-md)' }}>A creator at heart —<br />artist, engineer, builder.</h2>
    <p className="lead" style={{ margin: '0 auto var(--gap-lg)' }}>We have specialists, plenty of them. But the people who shape this cooperative are renaissance figures: comfortable directing a shoot in the morning, shipping a smart contract in the afternoon, sitting in a policy room that night.</p>
    <div className="hero-cta"><button className="btn btn-primary" onClick={onProject}>Start a project</button><button className="btn btn-join" onClick={onTalent}>Join the cooperative</button></div>
  </div></section>
}

function About() {
  return <>
    <PageImage image="/images/pillars/artist.webp" />
    <AboutSection asPage />
    <section className="section about-added"><div className="container grid-2">
      <div><p className="section-label">People-powered, exclusively</p><h2>The resumes speak for <span className="work-heading-gradient">themselves.</span></h2></div>
      <div><p className="lead">The people who built Future Modern have worked across engineering, design, writing and operations, bringing experience from institutions and companies including Caltech, the Smithsonian, Columbia Records, Microsoft and Amazon.</p><p className="lead">Our work has grown through relationships: people who have seen us deliver and stayed in the room. We curate around people who have done the work and care about doing it right.</p><p className="lead">$BUILD.Store is the platform we built so the next generation of that talent has another way to be paid for what their work is worth. The cooperative is the structure. The people are the proof.</p></div>
    </div></section>
    <WhySection />
    <section className="section about-added"><div className="container">
      <p className="section-label">How we work</p><h2>Three pillars, <span className="work-heading-gradient">one cooperative.</span></h2>
      <p className="lead" style={{ maxWidth: '72ch' }}>Our members work across disciplines. Future Modern curates contributors, vets incoming briefs and assembles teams around the work.</p>
      <div className="grid-3" style={{ marginTop: 'var(--gap-xl)' }}>
        <div className="principle-card"><h3>STEM</h3><p>Full-stack engineering, AI and machine learning, blockchain, security, data and research.</p></div>
        <div className="principle-card"><h3>Creative Media</h3><p>Music, film, editorial, design, direction and post-production.</p></div>
        <div className="principle-card"><h3>Professional Services</h3><p>Strategy, legal, finance, operations and management consulting.</p></div>
      </div>
    </div></section>
    <section className="section about-added"><div className="container grid-2">
      <div><p className="section-label">The cooperative model</p><h2>Ownership follows <span className="work-heading-gradient">the work.</span></h2></div>
      <div><p className="lead">Venture Labor brings skilled people together to contribute their time and effort, with the upside on what gets shipped belonging to the people who shipped it.</p><p className="lead">Access is earned through invitation, application and vetting, or contribution. Members participate in governance, and the cooperative directs 85% of client revenue to the teams delivering the work.</p><p className="company-resource-links"><a href="/governance">Explore cooperative governance <span aria-hidden="true">→</span></a></p></div>
    </div></section>
    <AboutDetails />
    <ValuesSection />
    <section className="section"><div className="container">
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
    </div></section>
  </>
}

function AboutDetails() {
  const standards = [
    ['No pay for access', 'Membership is earned by contribution, not cash.'],
    ['No paid tiers', 'Every member owns their own rate.'],
    ['No sponsored listings or boosted profiles', "Curation isn't an auction and merit isn't a line item."],
    ['No selling personal data', 'Trust is not a revenue stream.'],
    ['No sales theater', 'Honest pricing, honest tracking, honest scope.'],
    ['No exit strategy', 'Ownership is permanent by design.'],
    ['No discounts', 'Value is set by the creator, not haggled by the buyer.'],
    ['No confusion about compensation', 'The split is published before the work starts.'],
  ]
  const competencies = [
    ['Technical', 'Web design and development, blockchain, data science and machine learning, mechanical and electrical engineering, robotics, cybersecurity, scientific liaison and technical writing.'],
    ['Creative', 'Content marketing, advertising, music, product and graphic design, game and fashion design, film direction and event planning.'],
    ['Business & Professional', 'Managed services, product management, consulting, strategy, psychiatry and psychology, family medicine, health and employment law, pharmaceuticals and medical writing.'],
  ]
  const questions = [
    ['What does cooperative mean in practice?', 'Cash flow follows the work, and the people delivering engagements receive the largest share. Standing is earned through contribution and peer review. The cooperative covenant and operating agreement document the model.'],
    ['How does someone become a member?', 'The default path begins with contribution: prospects work on a project, receive peer review and may be invited into full membership. Partners can also collaborate on delivery without full membership.'],
    ['Do clients need to use Web3?', 'No. Clients can hire the cooperative without using a wallet. Web3 infrastructure supports portable proof of standing and verifiable contribution history.'],
  ]
  return <>
    <section className="section about-added"><div className="container grid-2">
      <div><p className="section-label">The contract</p><h2>We call this <span className="work-heading-gradient">Venture Labor.</span></h2></div>
      <div><p className="lead">Venture Capital pools money and goes looking for labor to multiply it. Venture Labor is the inversion: skilled labor pools its time and effort, and the upside on what gets shipped belongs to the people who shipped it.</p><p className="lead">The idea draws on the tradition of patrons supporting artists, with more discipline around contracts, payment and the value workers create.</p><h3>The vetting bar</h3><p className="lead">Craft and shared values both matter. Future Modern vets for people who respect the agreement as well as the work.</p></div>
    </div></section>
    <section className="section about-added" id="standards"><div className="container"><p className="section-label">The discipline</p><h2>What we say <span className="work-heading-gradient">no to.</span></h2><p className="lead">The commitments that shape how the cooperative works.</p><div className="grid-2 about-standards" style={{ marginTop: 'var(--gap-xl)' }}>{standards.map(([title, body]) => <div className="step-card about-standard" key={title}><h3>{title}</h3><p>{body}</p></div>)}</div></div></section>
    <section className="section about-added"><div className="container grid-2"><div><p className="section-label">Structural shift</p><h2>What we <span className="work-heading-gradient">changed.</span></h2></div><div><p className="lead">Contributors receive 85% of contract revenue; the remaining share supports the people who run the deal and cooperative operations.</p><p className="lead">Instead of paying to be seen or bidding against dozens of proposals, contributors submit their work and the cooperative curates qualified matches. Attribution and contribution history continue beyond a single contract.</p><p className="lead">Members submit objective details such as price, timeline and work samples; the cooperative helps frame the work consistently and honestly.</p></div></div></section>
    <section className="section about-added" id="expertise"><div className="container"><p className="section-label">Our expertise</p><h2>Core <span className="work-heading-gradient">competencies.</span></h2><p className="lead">The disciplines our interdisciplinary network brings to client work.</p><div className="grid-3" style={{ marginTop: 'var(--gap-xl)' }}>{competencies.map(([title, body]) => <div className="principle-card" key={title}><h3>{title}</h3><p>{body}</p></div>)}</div></div></section>
    <section className="section about-added" id="questions"><div className="container grid-2"><div><p className="section-label">Common questions</p><h2>Questions about <span className="work-heading-gradient">the cooperative.</span></h2></div><div>{questions.map(([question, answer]) => <div className="about-answer" key={question}><h3>{question}</h3><p className="lead">{answer}</p></div>)}<p className="company-resource-links"><a href="/governance">Explore the governance framework <span aria-hidden="true">→</span></a></p></div></div></section>
  </>
}

function Work() {
  const [category, setCategory] = useState('All')
  const categories = Array.from(new Set(portfolioItems.map(item => item.category))).sort()
  const visibleItems = category === 'All' ? portfolioItems : portfolioItems.filter(item => item.category === category)
  return <>
    <PageImage image="/images/pillars/artist.webp" />
    <section className="section work-introduction"><div className="container grid-2">
      <div><p className="section-label">Our approach</p><h1 className="h2">The people are <span className="work-heading-gradient">the proof.</span></h1></div>
      <div><p className="lead">We exist to acknowledge and compensate the expression of original ideas and labor that move culture forward. Provenance first, then everything else.</p><p className="lead">Future Modern curates contributors, vets incoming RFPs, and assembles cross-pillar teams across STEM, Creative Media and Professional Services.</p></div>
    </div></section>
    <section className="section work-directory" aria-labelledby="selected-work-title"><div className="container">
      <div className="work-directory-heading"><p className="section-label">Selected works</p><h2 id="selected-work-title">Explore the work</h2><p className="lead">Browse projects across our three pillars. Select a project to visit its site or published work.</p><p className="company-resource-links"><a href={`${STORE}/case-studies`}>View published case studies <span aria-hidden="true">→</span></a></p></div>
      <div className="work-filter"><label htmlFor="work-category">Filter by category</label><select id="work-category" value={category} onChange={event => setCategory(event.target.value)}><option value="All">All categories</option>{categories.map(name => <option key={name} value={name}>{name}</option>)}</select><span aria-live="polite">{visibleItems.length} {visibleItems.length === 1 ? 'project' : 'projects'}</span></div>
      <ol className="work-list">{visibleItems.map(item => <li key={item.title}>
        <a className="work-list-item card" href={item.url} target="_blank" rel="noopener noreferrer">
          <div className="work-list-image"><img src={item.image} alt="" loading="lazy" /></div>
          <div className="work-list-copy"><span className="works-bento-cat">{item.category}</span><h3>{item.title}</h3><p>{item.description}</p><span className="work-list-action">View project <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></span></div>
        </a>
      </li>)}</ol>
    </div></section>
  </>
}
