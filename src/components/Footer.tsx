export default function Footer({ onNavigate }: { onNavigate?: (to: string) => void }) {
  const year = new Date().getFullYear()
  const links = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About Us" },
    { to: "/services", label: "Services" },
    { to: "/blog", label: "Blog" },
    { to: "/contact", label: "Contact" },
    { to: "/privacy", label: "Privacy Policy" },
    { to: "/support", label: "Support" },
    { to: "/consultation", label: "Consultation" },
  ]
  const contact = [
    { to: "tel:+1204510566", label: "+1 204 510 566" },
    { to: "mailto:info@zynergymanagement.com", label: "info@zynergymanagement.com" },
    { to: "#", label: "138 Charbonneau Cres., Winnipeg, MB" },
    { to: "#", label: "Mon&ndash;Fri 9:00&ndash;17:00; Sat 11:00&ndash;16:00" },
  ]

  const handleLink = (e: React.MouseEvent, to: string) => {
    if (onNavigate && to.startsWith("/")) {
      e.preventDefault()
      onNavigate(to)
    }
  }

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="logo-mark">ZM</div>
          <p>Tailored financial solutions enhancing businesses and communities toward lasting financial success.</p>
        </div>
        <div>
          <h3>Useful Links</h3>
          <ul>
            {links.map((l) => (
              <li key={l.to}><a href={l.to} onClick={(e) => handleLink(e, l.to)}>{l.label}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Contact</h3>
          <ul>
            {contact.map((c) => (
              <li key={c.to}><a href={c.to}>{c.label}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Newsletter</h3>
          <p>Subscribe for financial insights, industry updates and tips.</p>
          <form className="newsletter-form" onSubmit={(e) => { e.preventDefault(); alert("Thanks for subscribing!") }}>
            <input type="email" placeholder="your@email.com" required />
            <button type="submit">Subscribe</button>
          </form>
          <p className="newsletter-msg" id="newsletterMsg" />
        </div>
      </div>
      <div className="footer-bottom">
        <div>&copy; {year} Zynergy Management Group. All Rights Reserved.</div>
        <div className="social">
          <a href="#">Facebook</a>
          <a href="#">X</a>
          <a href="#">LinkedIn</a>
          <a href="#">Instagram</a>
        </div>
      </div>
    </footer>
  )
}
