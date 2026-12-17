export default function Contact() {
  return (
    <>
      <section className="page-hero reveal">
        <div className="container">
          <div className="breadcrumbs"><a href="/">Home</a> &rsaquo; Contact</div>
          <h1>Get in Touch</h1>
          <p>Experience customized financial solutions tailored to your business needs. Let’s partner for your financial success.</p>
        </div>
      </section>

      <section className="section reveal">
        <div className="container contact-grid">
          <div>
            <h2>Contact Information</h2>
            <p>A financial service firm of high repute, Zynergy Management Group offers customized financial solutions, accounting, tax management and co-management services to businesses and First Nation communities.</p>
            <ul className="info-list">
              <li>
                <div className="info-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg></div>
                <strong>Office Address</strong>
                <span>138 Charbonneau Crescent, Winnipeg, MB, R3X1C1</span>
              </li>
              <li>
                <div className="info-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72v12a2 2 0 0 1-2 2z" /></svg></div>
                <strong>Hotline</strong>
                <span><a href="tel:+1204510566">+1 204 510 566</a></span>
              </li>
              <li>
                <div className="info-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg></div>
                <strong>Email</strong>
                <span><a href="mailto:info@zynergymanagement.com">info@zynergymanagement.com</a></span>
              </li>
              <li>
                <div className="info-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12,6 12,12 16,14" /></svg></div>
                <strong>Office Hours</strong>
                <span>Mon&ndash;Fri 9:00&ndash;17:00 &bull; Sat 11:00&ndash;16:00</span>
              </li>
            </ul>
          </div>
          <div>
            <h2>Send Us a Message</h2>
            <form onSubmit={(e) => {
              e.preventDefault()
              document.getElementById("contactSuccess")?.classList.add("show")
              e.currentTarget.reset()
            }}>
              <div className="form-row">
                <div><label>Full Name</label><input type="text" required /></div>
                <div><label>Email Address</label><input type="email" required /></div>
              </div>
              <div><label>Phone Number</label><input type="tel" /></div>
              <div><label>Subject</label>
                <select required>
                  <option value="">How can we help?</option>
                  <option>Accounting & Bookkeeping</option>
                  <option>Tax Services</option>
                  <option>First Nation Management</option>
                  <option>Business Consulting</option>
                  <option>Operational Support</option>
                  <option>Other</option>
                </select>
              </div>
              <div><label>Message</label><textarea rows={5} required /></div>
              <button type="submit" className="btn btn-gold">Send Message</button>
            </form>
            <div className="form-success" id="contactSuccess">Thank you! Your message has been sent. We’ll get back to you shortly.</div>
            <p className="form-note">All fields marked * are required. We respect your privacy — see our Privacy Policy.</p>
          </div>
        </div>
      </section>

      <section className="section reveal">
        <div className="container">
          <div className="map-container">
            <iframe
              src="https://www.google.com/maps?q=138+Charbonneau+Crescent,+Winnipeg,+MB+R3X1C1&output=embed"
              width="100%"
              height="400"
              style={{ border: 0, borderRadius: "var(--radius)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Zynergy Management Group Location"
            />
          </div>
        </div>
      </section>
    </>
  )
}
