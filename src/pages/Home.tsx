import slide1 from "../assets/images/slide1.png";
import fin from "../assets/images/financial-management.jpg";
import first from "../assets/images/first-nation-management-service.jpg";
import tax from "../assets/images/tax-services.jpg";
import consult from "../assets/images/business-consulting.jpg";
import ops from "../assets/images/operational-support.jpg";

const slides = [slide1, fin, first, tax, consult, ops];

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
            <span className="eyebrow shimmer">Your financial partner</span>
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
          <div className="hero-media reveal float">
            <div className="hero-badge float">
              <strong>Free Consulting</strong>
              <span>Book a 30-minute discovery call — no obligation.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="stats reveal">
        <div className="container">
          <div className="stats-grid">
            <div className="stat"><div className="num pop-in">10</div><div className="lbl">All Employees</div></div>
            <div className="stat"><div className="num pop-in">100</div><div className="lbl">Happy Clients</div></div>
            <div className="stat"><div className="num pop-in">100</div><div className="lbl">Satisfaction</div></div>
            <div className="stat"><div className="num pop-in">100</div><div className="lbl">Cases Completed</div></div>
          </div>
        </div>
      </section>

      <section className="section reveal">
        <div className="container">
          <div className="section-head">
            <span className="kicker">Featured Services</span>
            <h2>Comprehensive Financial Solutions</h2>
            <p>Zynergy Management Group offers a comprehensive portfolio of financial services to empower your business and personal financial goals.</p>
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
              <div className="featured-item reveal pop-in" key={s.title} style={{ animationDelay: `${i * 0.15}s` }}>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
            <a href="/services" className="btn btn-sm">View All Services &rarr;</a>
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
        <a href="/contact" className="btn btn-sm pulse">Request a Consultation</a>
      </section>
    </>
  )
}
