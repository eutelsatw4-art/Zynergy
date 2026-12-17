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
          <div className="section-head">
            <span className="kicker">Our Services</span>
            <h2>Comprehensive Financial Solutions</h2>
            <p>From bookkeeping and tax planning to First Nation co-management and operational support, we deliver tailored solutions across industries.</p>
          </div>
          <div className="services-list">
            {[
              "Bookkeeping & financial reports",
              "Tax planning & returns filing",
              "First Nation co-management",
              "Business consulting & risk management",
              "Operational support & systems",
              "Strategic budgeting & projections"
            ].map((service, i) => (
              <div className="service-item reveal" key={service} style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="service-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22,4 12,14.01 9,11.01" /></svg>
                </div>
                <span>{service}</span>
              </div>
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
          <div className="featured-grid">
            {[
              {
                title: "Financial Projections",
                desc: "Future financial scenario insights, strategic planning."
              },
              {
                title: "Tax Planning",
                desc: "Custom strategies for optimal tax management solutions."
              },
              {
                title: "Business Registration",
                desc: "Efficient setup for new businesses and ventures."
              },
              {
                title: "Account Reconciliation",
                desc: "Detailed financial account harmonization and accuracy."
              },
              {
                title: "Advisory Services",
                desc: "Expert advice for business growth and development strategies."
              },
              {
                title: "Financial Reports",
                desc: "Comprehensive analysis and presentation of financial data."
              }
            ].map((s, i) => (
              <div className="featured-item reveal" key={s.title} style={{ animationDelay: `${i * 0.1}s` }}>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section reveal">
        <div className="container">
          <div className="section-head">
            <span className="kicker">Our Process</span>
            <h2>How We Work With You</h2>
          </div>
          <div className="steps">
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
