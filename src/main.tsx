import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import CompanyPage from './CompanyPage'

const pathname = window.location.pathname.replace(/\/$/, '') || '/'
const companyPage = pathname === '/about' ? 'about' : pathname === '/work' ? 'work' : pathname === '/governance' ? 'governance' : null

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {companyPage ? <CompanyPage page={companyPage} /> : <App />}
  </StrictMode>,
)
