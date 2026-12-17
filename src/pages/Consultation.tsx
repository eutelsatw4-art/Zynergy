export default function Consultation() {
  return (
    <>
      <section className="page-hero reveal">
        <div className="container">
          <div className="breadcrumbs"><a href="/">Home</a> &rsaquo; Free Consultation</div>
          <h1>Book Your Free Consultation</h1>
          <p>We look forward to getting to know you and helping you take your business to new heights.</p>
        </div>
      </section>

      <section className="section reveal">
        <div className="container" style={{ maxWidth: "46rem" }}>
          <h2>Request a Consultation</h2>
          <p>Discover unparalleled financial solutions at Zynergy Management Group. Our expert team ensures your success with personalized services, from tax management to co-management.</p>
          <form onSubmit={(e) => {
            e.preventDefault()
            document.getElementById("consultSuccess")?.classList.add("show")
            e.currentTarget.reset()
          }}>
            <div className="form-row">
              <div><label>Full Name</label><input type="text" required /></div>
              <div><label>Email Address</label><input type="email" required /></div>
            </div>
            <div><label>Phone Number</label><input type="tel" required /></div>
            <div><label>Service of Interest</label>
              <select required>
                <option value="">Select a service</option>
                <option>Accounting & Bookkeeping</option>
                <option>Tax Services</option>
                <option>First Nation Management</option>
                <option>Business Consulting</option>
                <option>Operational Support</option>
              </select>
            </div>
            <div><label>Preferred Date</label><input type="date" /></div>
            <div><label>Message</label><textarea rows={4} /></div>
            <button type="submit" className="btn btn-gold">Request Consultation</button>
          </form>
                      <div className="form-success" id="consultSuccess">Thank you! Your consultation request has been received. We’ll contact you to confirm your appointment.</div>
          <p className="form-note">Prefer to call? Reach us at <a href="tel:+1204510566">+1 204 510 566</a>.</p>
        </div>
      </section>
    </>
  )
}
