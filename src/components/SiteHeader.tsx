import { useEffect, useRef, useState } from 'react'

const pages = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/work', label: 'Work' },
  { href: '/governance', label: 'Governance' },
]

export default function SiteHeader({ onProject, onTalent }: { onProject: () => void; onTalent: () => void }) {
  const [open, setOpen] = useState(false)
  const [decoration, setDecoration] = useState<'christmas' | 'new-year' | null>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    menuRef.current?.querySelector<HTMLButtonElement>('.close-btn')?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); return }
      if (event.key !== 'Tab' || !menuRef.current) return
      const focusable = Array.from(menuRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'))
      const first = focusable[0], last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => { window.removeEventListener('keydown', onKeyDown); toggleRef.current?.focus() }
  }, [open])
  useEffect(() => {
    let timer: number
    const update = () => {
      window.clearTimeout(timer)
      const now = new Date(), month = now.getMonth(), day = now.getDate()
      setDecoration(month === 11 && day < 30 ? 'christmas' : (month === 11 && day >= 30) || (month === 0 && day <= 3) ? 'new-year' : null)
      timer = window.setTimeout(update, new Date(now.getFullYear(), month, day + 1).getTime() - now.getTime())
    }
    update()
    document.addEventListener('visibilitychange', update)
    return () => { window.clearTimeout(timer); document.removeEventListener('visibilitychange', update) }
  }, [])
  const current = window.location.pathname.replace(/\/$/, '') || '/'
  const navigation = pages.map(({ href, label }) => (
    <a key={href} href={href} aria-current={current === href ? 'page' : undefined}>{label}</a>
  ))
  return <>
    <header className="topnav" data-od-id="topnav">
      <div className="container topnav-inner">
        <a className="logo" href="https://build.afuturemodern.com/" aria-label="Future Modern: visit $BUILD.Store">
          <img src="/images/brand/turtle-logo.png" alt="" style={{ height: '32px', width: 'auto' }} />
          <div className="logo-text"><span className="logo-title">$BUILD<span>.</span>Store</span><span className="logo-sub">FUTURE MODERN</span></div>
        </a>
        <nav aria-label="Main navigation">{navigation}</nav>
        <div className="nav-actions">
          <button className="btn btn-join" onClick={onTalent}>Join the cooperative</button>
          <button className="btn btn-primary" onClick={onProject}>Start a project</button>
          <a className="btn btn-secondary nav-store" href="https://build.afuturemodern.com/">$BUILD.Store<span className="nav-store-corner"><span className="nav-store-season">Season 1</span></span>{decoration && <span className={`nav-store-decoration nav-store-decoration--${decoration}`} aria-hidden="true" />}</a>
        </div>
        <button ref={toggleRef} className="nav-toggle" aria-label="Open menu" aria-expanded={open} aria-controls="mobileOverlay" onClick={() => setOpen(true)}>☰</button>
      </div>
    </header>
    <div ref={menuRef} className={`mobile-overlay${open ? ' open' : ''}`} id="mobileOverlay" role="dialog" aria-modal="true" aria-label="Navigation" hidden={!open}>
      <div className="mobile-overlay-header">
        <a className="logo" href="https://build.afuturemodern.com/" aria-label="Future Modern: visit $BUILD.Store"><img src="/images/brand/turtle-logo.png" alt="" style={{ height: '26px', width: 'auto' }} /><div className="logo-text"><span className="logo-title">$BUILD<span>.</span>Store</span><span className="logo-sub">FUTURE MODERN</span></div></a>
        <button className="close-btn" aria-label="Close menu" onClick={() => setOpen(false)}>✕</button>
      </div>
      <nav aria-label="Mobile navigation" style={{ marginBottom: 'var(--gap-lg)' }}>{navigation}</nav>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gap-sm)' }}>
        <button className="btn btn-primary" onClick={() => { setOpen(false); onProject() }}>Start a project</button>
        <button className="btn btn-join" onClick={() => { setOpen(false); onTalent() }}>Join the cooperative</button>
        <a className="btn btn-secondary nav-store" href="https://build.afuturemodern.com/">Visit $BUILD.Store<span className="nav-store-corner"><span className="nav-store-season">Season 1</span></span>{decoration && <span className={`nav-store-decoration nav-store-decoration--${decoration}`} aria-hidden="true" />}</a>
      </div>
    </div>
  </>
}
