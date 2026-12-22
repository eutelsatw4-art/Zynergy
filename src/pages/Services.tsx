import fin from "../assets/images/financial-management.jpg"
import first from "../assets/images/first-nation-management-service.jpg"
import tax from "../assets/images/tax-services.jpg"
import consult from "../assets/images/business-consulting.jpg"
import ops from "../assets/images/operational-support.jpg"

const services = [
  {
    title: "Financial Management",
    image: fin,
    desc: "Tailored financial solutions for businesses—Bookkeeping, Reports, Budgeting, and Projections. Our meticulous approach ensures precision in accounting and future projections for a secure financial path.",
    subs: [
      ["Bookkeeping", "Accurate recording and organization of financial transactions. Our detailed bookkeeping services maintain an up-to-date ledger, offering a clear financial picture."],
      ["Financial Reports", "Detailed, customized financial statements for informed decision-making. We deliver comprehensive reports highlighting key financial metrics, aiding strategic planning."],
      ["Budgeting", "Strategic financial planning and management for business stability. Our budgeting services optimize spending and resource allocation for growth and sustainability."],
      ["Financial Projections / Cashflow Forecasting", "Predictive financial analysis ensuring future financial security. We provide insightful projections and cash flow forecasts, aiding in proactive decision-making."],
    ],
  },
  {
    title: "First Nation Management Services",
    image: first,
    desc: "Specialized financial and management support—Co-Management, Reconciliation, Canada Reporting, Grant Writing, Budgeting, and Staff Training.",
    subs: [
      ["First Nation Co-Management", "Collaborative financial management with First Nation communities. We offer tailored co-management solutions that respect cultural nuances."],
      ["Account Reconciliation", "Precise balancing and verification of financial records. Our reconciliation services ensure accuracy and compliance in financial reporting."],
      ["Indigenous Service Canada Reporting", "Accurate and compliant reporting for Indigenous Service Canada. We specialize in streamlined reporting methods aligned with ISC requirements."],
      ["Grant and Proposal Writing", "Expert grant applications and proposal crafting. Our team excels in securing funds through persuasive, tailored grant proposals."],
      ["Budgeting", "Strategic financial planning for community and organizational growth. Our budgeting services drive sustainable financial growth aligned with community objectives."],
      ["Staff Training", "Tailored training programs to enhance financial literacy. We empower communities through comprehensive financial education initiatives."],
    ],
  },
  {
    title: "Tax Services",
    image: tax,
    desc: "Comprehensive tax planning and management—Tax Planning, Returns Filing, and Tax Management.",
    subs: [
      ["Tax Planning", "Strategic tax strategies to optimize financial outcomes. Our tax planning services ensure compliance while minimizing liabilities."],
      ["Tax Returns Filing", "Accurate and timely filing of individual and corporate tax returns. We navigate tax laws meticulously, ensuring error-free submissions."],
      ["Tax Management", "Expertise in handling complex tax matters effectively. We provide proactive tax management solutions for optimal financial health."],
    ],
  },
  {
    title: "Business Consulting",
    image: consult,
    desc: "Holistic business advisory—Consulting, Advisory, Registration, and Risk Management services.",
    subs: [
      ["Business Consulting", "Tailored consultancy for optimal business growth. Our consulting services offer strategic direction for sustainable expansion."],
      ["Advisory Services", "Strategic advice for informed business decisions. We provide valuable insights to guide critical business moves."],
      ["Business Registration", "Expert guidance through business registration procedures. We simplify and expedite the registration process for seamless setup."],
      ["Business Risk Management", "Identifying and mitigating potential business risks. Our risk management services safeguard businesses against uncertainties."],
    ],
  },
  {
    title: "Operational Support Services",
    image: ops,
    desc: "Efficient operational solutions—Process Definition, Internal Control Evaluation, System Implementation, Training, and Accounting System Design.",
    subs: [
      ["Process Definition", "Streamlining and defining effective business processes. We optimize workflows for enhanced efficiency and productivity."],
      ["Internal Control Evaluation", "Assessment of internal controls for optimization. Our evaluations fortify controls, minimizing operational vulnerabilities."],
      ["System Implementation", "Integration of cutting-edge systems for efficiency. We implement innovative systems tailored to business needs for optimal performance."],
      ["Training and Support", "Ongoing training and support for seamless operations. We empower teams with continuous learning and guidance."],
      ["Accounting System Design", "Tailored design of accounting systems for accuracy and efficiency. Our custom systems ensure error-free financial management."],
    ],
  },
]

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
          <div className="services-grid">
            {services.map((s, i) => (
              <div className="service-card reveal" key={s.title} style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="service-card-image">
                  <img src={s.image} alt={s.title} />
                </div>
                <div className="service-card-body">
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <ul className="sub-service-list">
                    {s.subs.map(([t, d]) => (
                      <li key={t}>
                        <strong>{t}</strong>
                        <p>{d}</p>
                      </li>
                    ))}
                  </ul>
                </div>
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
