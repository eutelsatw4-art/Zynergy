export default function Support() {
  return (
    <>
      <section className="page-hero reveal">
        <div className="container">
          <div className="breadcrumbs"><a href="/">Home</a> &rsaquo; Support</div>
          <h1>Support</h1>
          <p>Ongoing training and support to ensure seamless integration and utilization of your financial systems.</p>
        </div>
      </section>

      <section className="section reveal">
        <div className="container" style={{ maxWidth: "46rem" }}>
          <h2>How We Can Help</h2>
          <ul className="checklist" style={{ fontSize: "1rem", lineHeight: "2" }}>
            <li>Ongoing training on accounting systems and processes</li>
            <li>Technical support for implemented financial solutions</li>
            <li>Help with Indigenous Service Canada reporting and filings</li>
            <li>Assistance with tax preparation and year-end compliance</li>
            <li>General bookkeeping and reconciliation support</li>
          </ul>
          <div style={{ marginTop: "2.5rem" }}>
            <span className="kicker">Get Help</span>
            <h2>Need Assistance?</h2>
          </div>
          <a href="/contact" className="btn btn-sm">Contact Support &rarr;</a>
        </div>
      </section>
    </>
  )
}
