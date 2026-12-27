import { useEffect, useState } from 'react'
import SiteHeader from './components/SiteHeader'
import TalentModal from './components/TalentModal'
import ProjectModal from './components/ProjectModal'
import GovernanceContent from './components/GovernanceContent'
import { portfolioItems } from './data/portfolio'
import './style.css'

const STORE = 'https://build.afuturemodern.com'
const people = [
  ['Jamar', 'Cooperative Builder · Strategist', 'jamar-mccarthy'],
  ['Big Baby Gandhi', 'Musician · Producer · PharmD · Marketer', 'big-baby-gandhi'],
  ['Chibu', 'Data Analyst · Economist', 'chibu-o'],
  ['Sunny', 'Brand Designer · UI/UX Designer · Product Designer', 'sunny-su'],
  ['Sahtyre', 'Musician · VFX Artist · Video Editor · 3D Designer', 'sahtyre'],
  ['Bayu', 'UI/UX Designer · Growth Marketer · Lead Generation Specialist', 'bayu'],
]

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
    <main id="content" className="company-main container">
      {page === 'about' && <About />}
      {page === 'work' && <Work />}
      {page === 'governance' && <GovernanceContent />}
    </main>
    <footer className="pagefoot"><div className="container pagefoot-inner">
      <div className="logo">
        <img src="/images/brand/turtle-logo.png" alt="" style={{ height: '24px', width: 'auto' }} />
        <div className="logo-text"><span className="logo-title" style={{ fontSize: '14px' }}>$BUILD<span>.</span>Store</span><span className="logo-sub" style={{ fontSize: '10px' }}>FUTURE MODERN</span></div>
      </div>
      <nav className="pagefoot-links" aria-label="Footer navigation">
        <a href="/about">About</a><a href="/work">Work</a><a href="/governance">Governance</a><a href={`${STORE}/partners`}>Product partners</a><a href={`${STORE}/team`}>Member directory</a><a href={`${STORE}/policies/privacy`}>Privacy</a><a href={`${STORE}/policies`}>Terms</a><a href="/#membership">Whitelist</a><a href={STORE}>$BUILD.Store</a>
      </nav><span>© Future Modern Builderberg LLC</span>
    </div></footer>
    <TalentModal isOpen={talentOpen} onClose={() => setTalentOpen(false)} />
    <ProjectModal isOpen={projectOpen} onClose={() => setProjectOpen(false)} />
  </div>
}

function About() {
  return <>
    <header className="company-hero"><p className="section-label">About Future Modern</p><h1>Built by the people doing the work.</h1><p className="lead">Future Modern is a cooperative talent agency operating at the intersection of art, tech and culture to deliver creative strategy, managed services, and labor solutions through a nexus of members and partners.</p></header>
    <section className="company-copy"><h2>Why we built this</h2><p>Skilled labor pools its time and effort, and the upside on what gets shipped belongs to the people who shipped it. The cooperative is the structure. The people are the proof.</p><p>Future Modern curates contributors, vets incoming RFPs, and assembles cross-pillar teams across STEM, Creative Media and Professional Services.</p><p><a href="/#how-it-works">How we work →</a><a href="/#manifesto">Our philosophy →</a><a href="/governance">Explore how the cooperative is governed →</a></p></section>
    <section className="company-copy"><h2>People and partners</h2><p>Our network brings together contributors and partners across disciplines. Contributor affiliations are listed for context only and do not imply endorsement of Future Modern Builderberg LLC or $BUILD.Store.</p><div className="company-people">{people.map(([name, role, image]) => <article key={name}><img src={`/images/team/${image}.webp`} alt="" loading="lazy" /><h3>{name}</h3><p>{role}</p></article>)}</div><p><a href={`${STORE}/team`}>Member directory (members only) →</a> <a href={`${STORE}/partners`}>Explore product partners →</a></p></section>
    <section className="company-copy"><h2>Where the work happens</h2><p>$BUILD.Store is the platform Future Modern uses to organize, staff and deliver work.</p><p><a href={STORE}>Visit $BUILD.Store →</a></p></section>
  </>
}

function Work() {
  return <>
    <header className="company-hero"><p className="section-label">Selected work</p><h1>Work that moves culture.</h1><p className="lead">A look at projects shipped by our member teams across STEM, Creative Media and Professional Services.</p></header>
    <div className="company-work-grid">{portfolioItems.map(item => <a className="company-work-item" href={item.url} key={item.title} target="_blank" rel="noopener noreferrer"><img src={item.image} alt="" loading="lazy" /><span>{item.category}</span><h2>{item.title} ↗</h2><p>{item.description}</p></a>)}</div>
    <section className="company-copy"><h2>More from the cooperative</h2><p>Browse contributor work and published case studies on $BUILD.Store.</p><div className="company-resource-links"><a href={`${STORE}/portfolio`}>Contributor portfolio →</a><a href={`${STORE}/case-studies`}>Case studies →</a></div></section>
  </>
}
