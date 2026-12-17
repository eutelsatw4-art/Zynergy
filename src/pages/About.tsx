export default function About() {
  return (
    <>
      <section className="page-hero reveal">
        <div className="container">
          <div className="breadcrumbs"><a href="/">Home</a> &rsaquo; About</div>
          <h1>About Zynergy Management Group</h1>
          <p>Your partner for accounting, tax management and co-management services across Manitoba and beyond.</p>
        </div>
      </section>

      <section className="section reveal">
        <div className="container">
          <div className="section-head">
            <span className="kicker">Who We Are</span>
            <h2>Trusted Financial Partners</h2>
            <p>Zynergy Management Group is an accounting firm that provides financial solutions to small, medium and large-scale organizations. We deliver financial accounting and co-management services to First Nation Communities, as well as personal and corporate tax management for our individual and business clients.</p>
          </div>
          <div className="split reveal">
            <div>
              <p>Our highly experienced, customer-oriented team is focused on providing affordable and customised financial solutions. Professionalism and high ethical standards are the fabric of our service, and we derive satisfaction from being part of our clients’ success stories.</p>
              <p>We support your accounting and financial service needs every step of the way — whether you are a startup, an established enterprise, or a First Nation community.</p>
              <a href="/services" className="btn btn-sm">Explore Our Services &rarr;</a>
            </div>
            <img className="rounded reveal" src="https://zynergymanagement.com/wp-content/uploads/2024/01/about-five.png" alt="Zynergy Management team meeting" />
          </div>
        </div>
      </section>

      <section className="section-soft reveal">
        <div className="container">
          <div className="section-head">
            <span className="kicker">Why People Choose Us</span>
            <h2>Our Commitment to You</h2>
          </div>
          <div className="why-grid">
            {[["Expertise & Experience", "Seasoned professionals with years of accounting and finance experience."],
              ["Reliable Reporting", "Timely, accurate financial information for informed decisions."],
              ["Personalized Service", "A dedicated partner focused on building strong client relationships."],
              ["Compliance & Accuracy", "Well-versed in the latest regulations, handled with precision."],
              ["Cost-Effective", "Value-driven solutions that optimize your financial processes."],
              ["Scalable Solutions", "Services that grow with your evolving financial needs."],
              ["Transparent Communication", "Keeping you informed and engaged at every step."],
              ["Continuous Support", "Guidance that evolves with your changing needs."]].map(([t, d]) => (
              <div className="why-item" key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section reveal">
        <div className="container">
          <div className="section-head">
            <span className="kicker">Meet Our Team</span>
            <h2>Our Expert Advisors</h2>
          </div>
          <div className="team-grid">
            <div className="member reveal">
              <img src="https://zynergymanagement.com/wp-content/uploads/2017/08/david-1.jpg" alt="David Adewuyi" />
              <div className="member-body">
                <h3>David Adewuyi</h3>
                <div className="member-role">Director of Finance</div>
                <p>Certified Professional Accountant (CPA, CGA) with a Bachelor’s degree in Accountancy. David leads our financial strategy and advisory work.</p>
              </div>
            </div>
            <div className="member reveal">
              <img src="https://zynergymanagement.com/wp-content/uploads/2017/08/samson-1.jpg" alt="Samson Omotosho" />
              <div className="member-body">
                <h3>Samson Omotosho</h3>
                <div className="member-role">Director of Operations</div>
                <p>Samson concentrates on evaluating clients’ accounting and financial management to drive operational excellence.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-band reveal">
        <div>
          <h2>Let’s Build Your Financial Future</h2>
          <p>Partner with Zynergy Management Group for reliable, accurate and affordable financial solutions.</p>
        </div>
        <a href="/contact" className="btn btn-sm">Request a Consultation</a>
      </section>
    </>
  )
}
