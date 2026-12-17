export default function Services() {
  return (
    <>
      <section className="page-hero reveal">
        <div className="container">
          <div className="breadcrumbs"><a href="/">Home</a> &rsaquo; Services</div>
          <h1>Our Services</h1>
          <p>A comprehensive portfolio of financial services to empower your business and personal financial goals.</p>
        </div>
      </section>

      <section className="section reveal">
        <div className="container">
          <p style={{ color: "#5b6b7a", maxWidth: "46rem", marginBottom: "2rem" }}>
            From bookkeeping and tax planning to First Nation co-management and operational support, we deliver tailored solutions across industries.
          </p>
          <div className="cards">
            {[
              {
                icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="2" width="18" height="20" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>,
                title: "Financial Management",
                desc: "Meticulous bookkeeping, detailed financial reports, strategic budgeting and cash flow forecasts to empower informed decision-making.",
                items: ["Bookkeeping & record keeping", "Financial statements", "Strategic budgeting", "Financial projections", "Cash flow forecasts"]
              },
              {
                icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>,
                title: "First Nation Management Services",
                desc: "Co-management strategies, account reconciliation, Indigenous Service Canada reporting, grant writing and budgeting.",
                items: ["Co-management strategies", "Account reconciliation", "ISC reporting", "Grant writing", "Budgeting & staff training"]
              },
              {
                icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
                title: "Tax Services",
                desc: "Strategic tax planning, precise tax return filing and expert tax management navigating complex Canadian tax laws.",
                items: ["Strategic tax planning", "Returns filing", "Tax management", "Liability minimization", "Returns maximization"]
              },
              {
                icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="4" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="4" /></svg>,
                title: "Business Consulting",
                desc: "Expert advisory guidance, business registration, risk management and comprehensive services tailored to individual needs.",
                items: ["Business registration", "Risk management", "Strategic planning", "Compliance advisory", "Growth strategies"]
              },
              {
                icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
                title: "Operational Support",
                desc: "Process design, internal control evaluation, system implementation, training and accounting system design.",
                items: ["Process design", "Internal controls", "System implementation", "Training & support", "Accounting systems"]
              }
            ].map((c, i) => (
              <section className="card reveal" key={c.title} style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="icon">{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
                <ul>{c.items.map((it) => <li key={it}>{it}</li>)}</ul>
                <a href="#" className="card-link">View details &rarr;</a>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="section-soft reveal">
        <div className="container">
          <div className="section-head">
            <span className="kicker">Featured Services</span>
            <h2>Quick-Start Offerings</h2>
          </div>
          <div className="featured">
            <div className="chips">
              <li>Financial Projections</li>
              <li>Tax Planning</li>
              <li>Business Registration</li>
              <li>Account Reconciliation</li>
              <li>Advisory Services</li>
              <li>Financial Reports</li>
            </div>
          </div>
          <div className="steps" style={{ marginTop: "2.5rem" }}>
            {[
              ["Discovery", "We learn about your business, goals and financial challenges."],
              ["Analysis", "We review your records and identify opportunities and risks."],
              ["Strategy", "We build a tailored financial plan aligned to your objectives."],
              ["Support", "Ongoing management, reporting and advisory as you grow."]
            ].map(([t, d], i) => (
              <div className="step reveal" key={t} style={{ animationDelay: `${i * 0.1}s` }}>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band reveal">
        <div>
          <h2>Which Service Do You Need?</h2>
          <p>Tell us about your goals and we’ll recommend the right solution.</p>
        </div>
        <a href="/contact" className="btn btn-sm">Get a Free Consultation</a>
      </section>
    </>
  )
}
