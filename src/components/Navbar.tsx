import { useState } from "react"

const PhoneIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72v12a2 2 0 0 1-2 2z"/></svg>
)
const MailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
)
const MapPinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
)
const ClockIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>
)
const MenuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
)
const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
)

import logoMain from "../assets/images/logo_main.png";

export default function Navbar({ activePath, onNavigate }: { activePath: string; onNavigate: (to: string) => void }) {
  const [open, setOpen] = useState(false)
  const links = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/services", label: "Services" },
    { to: "/blog", label: "Blog" },
    { to: "/contact", label: "Contact" },
  ]

  const handleNavClick = (e: React.MouseEvent, to: string) => {
    e.preventDefault()
    onNavigate(to)
  }

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar-inner">
          <span className="t-item"><PhoneIcon /> <a href="tel:+1204510566">+1 204 510 566</a></span>
          <span className="t-item"><MailIcon /> <a href="mailto:info@zynergymanagement.com">info@zynergymanagement.com</a></span>
          <span className="t-item"><MapPinIcon /> 138 Charbonneau Cres., Winnipeg, MB</span>
          <span className="t-item t-hours"><ClockIcon /> Mon&ndash;Fri 9:00&ndash;17:00, Sat 11:00&ndash;16:00</span>
        </div>
      </div>

      <div className="container header-inner">
        <a href="/" className="logo" onClick={(e) => handleNavClick(e, "/")}>
          <img className="logo-mark" src={logoMain} alt="Zynergy logo" />
          <div className="logo-text">
            <strong>Zynergy Management Group</strong>
            <span>Accounting &amp; Financial Solutions</span>
          </div>
        </a>

        <nav className={`main-nav ${open ? "open" : ""}`}>
          <ul>
            {links.map((l) => (
              <li key={l.to}>
                <a
                  href={l.to}
                  className={activePath === l.to ? "active" : ""}
                  onClick={(e) => handleNavClick(e, l.to)}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-cta">
          <button className="btn btn-sm btn-gold" onClick={(e) => handleNavClick(e, "/contact")}>
            Free Consultation
          </button>
          <button className="nav-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  )
}
