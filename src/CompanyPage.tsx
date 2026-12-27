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
      {page === 'governance' && <><PageHero image="/images/pillars/artist.webp" label="Governance" title="The Venture Labor OS" accent="Labor OS" description="Owners ship better work than renters. The upside belongs to the people who shipped it. Provenance, Discernment, Equity." /><div className="governance-page"><GovernanceContent /></div><CompanyCta title="Explore the policy library" description="Read the cooperative's formal documents and security information." links={[{ label: 'View policies', href: `${STORE}/policies` }, { label: 'Trust and security', href: `${STORE}/trust` }]} /></>}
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
    <div className="container company-page-intro"><div><p className="section-label">{label}</p><h1>{title.slice(0, -accent.length)}<span>{accent}</span></h1></div><p className="lead">{description}</p></div>
  </header>
}

function CompanyCta({ title, description, links }: { title: string; description: string; links: { label: string; href: string }[] }) {
  return <section className="membership-card company-cta"><div className="membership-card-inner">
    <h2>{title}</h2><p className="lead">{description}</p>
    <div className="hero-cta">{links.map((link, index) => <a key={link.href} className={`btn ${index === 0 ? 'btn-primary' : 'btn-secondary hero-store-link'}`} href={link.href}>{link.label} <span aria-hidden="true">→</span></a>)}</div>
  </div></section>
}

function About() {
  return <>
    <PageImage image="/images/pillars/artist.webp" />
    <AboutSection asPage />
    <WhySection />
    <ValuesSection showDirectoryLink={false} />
    <CompanyCta title="Explore Future Modern" description="Learn more about our work, our philosophy and our product partners." links={[{ label: 'How we work', href: '/#how-it-works' }, { label: 'Our philosophy', href: '/#manifesto' }, { label: 'Product partners', href: `${STORE}/partners` }, { label: 'Member directory (members only)', href: `${STORE}/team` }]} />
  </>
}

function Work() {
  return <>
    <PageImage image="/images/pillars/artist.webp" />
    <section className="section work-introduction"><div className="container grid-2">
      <div><p className="section-label">Our approach</p><h1 className="h2">The people are the proof.</h1></div>
      <div><p className="lead">We exist to acknowledge and compensate the expression of original ideas and labor that move culture forward. Provenance first, then everything else.</p><p className="lead">Future Modern curates contributors, vets incoming RFPs, and assembles cross-pillar teams across STEM, Creative Media and Professional Services.</p></div>
    </div></section>
    <section className="section work-directory" aria-labelledby="selected-work-title"><div className="container">
      <div className="work-directory-heading"><p className="section-label">Selected works</p><h2 id="selected-work-title">Explore the work</h2><p className="lead">Browse projects across our three pillars. Select a project to visit its site or published work.</p></div>
      <ol className="work-list">{portfolioItems.map(item => <li key={item.title}>
        <a className="work-list-item card" href={item.url} target="_blank" rel="noopener noreferrer">
          <div className="work-list-image"><img src={item.image} alt="" loading="lazy" /></div>
          <div className="work-list-copy"><span className="works-bento-cat">{item.category}</span><h3>{item.title}</h3><p>{item.description}</p><span className="work-list-action">View project <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></span></div>
        </a>
      </li>)}</ol>
    </div></section>
    <CompanyCta title="More from the cooperative" description="Explore contributor work and published case studies on $BUILD.Store." links={[{ label: 'Contributor portfolio', href: `${STORE}/portfolio` }, { label: 'Case studies', href: `${STORE}/case-studies` }]} />
  </>
}
