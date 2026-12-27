import './StoreFooter.css'

// Mirrors BUILD.Store's public footer. Relative product routes use its origin.
const STORE = 'https://build.afuturemodern.com'
const groups = [
  { title: 'Explore', links: [
    { href: '/about', label: 'About' },
    { href: '/work', label: 'Portfolio' },
    { href: `${STORE}/cohort`, label: 'Spotlights' },
    { href: `${STORE}/articles`, label: 'Articles' },
    { href: `${STORE}/partners`, label: 'Partners' },
  ] },
  { title: 'Work with us', links: [
    { href: `${STORE}/contracts`, label: 'Open RFPs' },
    { href: 'https://calendly.com/properpreparationism', label: 'Schedule a call', external: true },
    { href: `${STORE}/jobs`, label: 'Jobs' },
    { href: `${STORE}/store`, label: 'Store' },
    { href: `${STORE}/signup`, label: 'Get started' },
    { href: `${STORE}/contact`, label: 'Contact' },
  ] },
  { title: 'Future Modern', links: [
    { href: '/', label: 'Future Modern' },
    { href: `${STORE}/portfolio?pillar=stem`, label: 'STEM' },
    { href: `${STORE}/portfolio?pillar=creative-media`, label: 'Creative Media' },
    { href: `${STORE}/portfolio?pillar=professional-services`, label: 'Professional Services' },
    { href: `${STORE}/trust`, label: 'Trust & security' },
    { href: '/governance', label: 'Governance' },
  ] },
]

export default function StoreFooter() {
  return <footer className="store-footer">
    <div className="store-footer-upper">
      <img className="store-footer-watermark" aria-hidden="true" src="/brand/footer-turtle-watermark.png" alt="" />
      <div className="store-footer-grid">
        <div className="store-footer-brand">
          <a className="store-footer-wordmark" href="/"><img src="/images/brand/turtle-logo.png" alt="" />FUTURE MODERN</a>
          <p>Future Modern organizes, staffs, and delivers work through $BUILD.Store.</p>
          <a className="store-footer-explore" href="/work">Explore our work →</a>
        </div>
        {groups.map(group => <div key={group.title} className="store-footer-group">
          <h2>{group.title}</h2>
          <ul>{group.links.map(link => <li key={link.href}><a href={link.href} {...('external' in link && link.external ? { target: '_blank', rel: 'noreferrer' } : {})}>{link.label}</a></li>)}</ul>
        </div>)}
      </div>
    </div>
    <div className="store-footer-bottom"><div className="store-footer-bottom-inner">
      <span>© {new Date().getFullYear()} FUTURE MODERN · A creative technology cooperative. All rights reserved.</span>
      <div className="store-footer-legal">
        <a href={`${STORE}/policies/privacy`}>Privacy</a><a href={`${STORE}/policies`}>Terms</a><a href={`${STORE}/policies/covenant`}>Code of conduct</a>
        <span aria-hidden="true" className="store-footer-divider" />
        <a href="https://github.com/SwissSavage/-BUILD.Store" aria-label="$BUILD.Store on GitHub" target="_blank" rel="noreferrer"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg></a>
        <a href="https://www.facebook.com/afuturemodern/" aria-label="Future Modern on Facebook" target="_blank" rel="noreferrer"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>
        <a href="https://www.linkedin.com/company/future-modern" aria-label="Future Modern on LinkedIn" target="_blank" rel="noreferrer"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg></a>
      </div>
    </div></div>
  </footer>
}
