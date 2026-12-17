import slide1 from "../assets/images/slide1.png";
import fin from "../assets/images/financial-management.jpg";
import first from "../assets/images/first-nation-management-service.jpg";
import tax from "../assets/images/tax-services.jpg";
import consult from "../assets/images/business-consulting.jpg";
import ops from "../assets/images/operational-support.jpg";

const slides = [slide1, fin, first, tax, consult, ops];

const Card = ({ icon, title, desc, items, to }: { icon: any; title: string; desc: string; items: string[]; to: string }) => (
  <section className="card reveal">
    <div className="icon">{icon}</div>
    <h3>{title}</h3>
    <p>{desc}</p>
    <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
    <a href={to} className="card-link">View details &rarr;</a>
  </section>
)

export default function Home() {
  return (
    <>
      <section className="hero reveal">
        <div className="hero-slider">
          {slides.map((src, i) => (
            <div key={i} className="hero-slide" style={{ backgroundImage: `url(${src})` }} />
          ))}
        </div>
        <div className="container hero-grid">
          <div className="hero-copy reveal">
            <span className="eyebrow">Your financial partner</span>
            <h1>Your Financial Future, Our <em>Expertise</em></h1>
            <p className="lead">Discover unparalleled financial solutions at Zynergy Management Group. From tax management to First Nation co-management, our expert team ensures your business succeeds at every step.</p>
            <div className="hero-actions">
              <a href="/services" className="btn btn-sm">Explore Services</a>
              <a href="/contact" className="btn btn-gold btn-sm">Get Started</a>
            </div>
            <ul className="hero-points">
              <li>Bookkeeping &amp; financial reports</li>
              <li>Tax planning &amp; returns filing</li>
              <li>First Nation co-management</li>
              <li>Business consulting &amp; risk management</li>
              <li>Operational support &amp; systems</li>
              <li>Strategic budgeting &amp; projections</li>
            </ul>
          </div>
          <div className="hero-media reveal">
            <div className="hero-badge">
              <strong>Free Consulting</strong>
              <span>Book a 30-minute discovery call — no obligation.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="stats reveal">
        <div className="container">
          <div className="stats-grid">
            <div className="stat"><div className="num">10</div><div className="lbl">All Employees</div></div>
            <div className="stat"><div className="num">100</div><div className="lbl">Happy Clients</div></div>
            <div className="stat"><div className="num">100</div><div className="lbl">Satisfaction</div></div>
            <div className="stat"><div className="num">100</div><div className="lbl">Cases Completed</div></div>
          </div>
        </div>
      </section>

      <section className="section reveal">
        <div className="container">
          <div className="section-head">
            <span className="kicker">Our Services</span>
            <h2>Comprehensive Financial Solutions</h2>
            <p>Tailored financial solutions for businesses, communities, and individuals — from bookkeeping to strategic tax planning.</p>
          </div>
          <div className="cards marquee">
            {[
              {
                icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="2" width="18" height="20" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>,
                title: "Financial Management",
                desc: "Bookkeeping, detailed financial reports, strategic budgeting and cash flow forecasts to empower informed decision-making.",
                items: ["Bookkeeping & record keeping", "Financial statements", "Strategic budgeting", "Financial projections", "Cash flow forecasts"],
                to: "/services"
              },
              {
                icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>,
                title: "First Nation Management Services",
                desc: "Co-management, account reconciliation, Indigenous Service Canada reporting, grant writing and budgeting.",
                items: ["Co-management strategies", "Account reconciliation", "ISC reporting", "Grant writing", "Budgeting & staff training"],
                to: "/services"
              },
              {
                icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
                title: "Tax Services",
                desc: "Strategic tax planning, precise tax return filing and expert tax management navigating complex Canadian tax laws.",
                items: ["Strategic tax planning", "Returns filing", "Tax management", "Liability minimization", "Returns maximization"],
                to: "/services"
              },
              {
                icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="4" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="4" /></svg>,
                title: "Business Consulting",
                desc: "Expert advisory guidance, business registration, risk management and comprehensive services tailored to individual needs.",
                items: ["Business registration", "Risk management", "Strategic planning", "Compliance advisory", "Growth strategies"],
                to: "/services"
              },
              {
                icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
                title: "Operational Support",
                desc: "Process design, internal control evaluation, system implementation, training and accounting system design.",
                items: ["Process design", "Internal controls", "System implementation", "Training & support", "Accounting systems"],
                to: "/services"
              },
              {
                icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2c-3.87 0-7 3.13-7 7s3.13 7 7 7 7-3.13 7-7-3.13-7-7-7z"/><path d="M9 11l3 3 4-4"/><path d="M18 11l-3 3-4-4"/></svg>,
                title: "Retirement Planning",
                desc: "Comprehensive retirement strategies, pension planning, and long-term financial security planning.",
                items: ["Retirement strategies", "Pension planning", "Long-term security", "401k advisory", "IRA planning"],
                to: "/services"
              },
              {
                icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.89"/></svg>,
                title: "Estate Planning",
                desc: "Will preparation, trust creation, and estate distribution planning for your legacy.",
                items: ["Will preparation", "Trust creation", "Estate distribution", "Legacy planning", "Probate support"],
                to: "/services"
              }
            ].flatMap(c => [c, c]).map((c, i) => (
              <Card key={c.title + i} {...c} />
            ))}
          </div>
          <div className="featured reveal">
            <h3>Featured Services</h3>
            <div className="chips">
              <li>Financial Projections</li>
              <li>Tax Planning</li>
              <li>Business Registration</li>
              <li>Account Reconciliation</li>
              <li>Advisory Services</li>
              <li>Financial Reports</li>
            </div>
          </div>
        </div>
      </section>

      <section className="section-soft reveal">
        <div className="container split">
          <div className="reveal">
            <h2>Why Choose Zynergy?</h2>
            <p>Affordable, customised financial solutions delivered with professionalism and the highest ethical standards.</p>
            <ul className="checklist">
              <li><strong>Expertise and experience</strong> — seasoned accounting and finance professionals.</li>
              <li><strong>Reliable and timely reporting</strong> — accurate insights for informed decisions.</li>
              <li><strong>Personalized client service</strong> — a partner dedicated to your success.</li>
              <li><strong>Compliance and accuracy</strong> — up-to-date with current regulations.</li>
              <li><strong>Cost-effective solutions</strong> — value for your investment.</li>
              <li><strong>Continuous support</strong> — lasting partnerships that grow with you.</li>
            </ul>
            <a href="/about" className="btn btn-sm">About Us &rarr;</a>
          </div>
          <img className="rounded reveal" src="https://zynergymanagement.com/wp-content/uploads/2024/01/about-five.png" alt="Zynergy team consultation" />
        </div>
      </section>

      <section className="cta-band reveal">
        <div>
          <h2>Ready to Take Your Business to New Heights?</h2>
          <p>We look forward to getting to know you and helping your business reach new levels.</p>
        </div>
        <a href="/contact" className="btn btn-sm">Request a Consultation</a>
      </section>
    </>
  )
}
