import david from "../assets/images/david-1.jpg"
import samson from "../assets/images/samson-1.jpg"

const directors = [
  {
    name: "David Adewuyi",
    role: "Director of Finance",
    image: david,
    phone: "123456789",
    email: "info@zynergymanagement.com",
    bio: `David Adewuyi is a Certified Professional Accountant (CPA, CGA) and has a Bachelor's degree in Accountancy from Oxford Brookes University UK and a Master's degree in Professional Accountancy from the University of London UK. He is a fellow of the Association of Chartered Certified Accountants UK. Mr. David Adewuyi has more than 15 years of increasing finance and accounting experience. His experience spans across a number of industries including consulting, manufacturing, telecommunications, advertising, retail and financial services which helps him relate with his clients and truly understand their finance and accounting needs. Mr. Adewuyi is skilled in finance, accounting, management consulting, business analysis, strategic planning, cost benefit analysis, forecasting and financial planning. As Director of Finance, Mr. Adewuyi is responsible for providing finance and accounting services in a number of areas including financial planning, forecasting, reporting, policy development and analysis, financial and debt management, capacity-building, business process improvement, strategy and business consulting. Mr. Adewuyi brings friendliness and vast financial knowledge to his role and is a founding partner of Zynergy Management Group.`,
    skills: [
      ["Financial Planning and Analysis", 95],
      ["Strategic Business Consulting", 90],
    ],
  },
  {
    name: "Samson Omotosho",
    role: "Director of Operations",
    image: samson,
    phone: "985471254",
    email: "info@zynergymanagement.com",
    bio: `As Director of Operations at Zynergy Management Group Inc., Samson is concentrated on evaluating clients' accounting and financial management needs and proffering fit-for-purpose solutions, customized to client's needs and objectives. To achieve this goal, Samson currently oversees the finance and operations arm of Zynergy Management Group Inc. Samson has extensive years of experience in accounting and financial services from the public sector and the financial industry, having held various accounting, corporate finance and risk management positions in Canada Life Insurance, Government of Manitoba, Indigenous Management Group, Sterling Bank PLC and Equitorial Trust Bank Limited. Samson also has firsthand experience in Indigenous/First Nation co-management service and financial management from working directly with several indigenous communities. Samson is a Certified Professional Accountant (CPA, CMA, ACA) in Canada, UK, and Nigeria. He is also a Chartered Financial Analyst (CFA) charter holder and has an undergraduate degree in Accountancy.`,
    skills: [
      ["Financial Management and Strategy", 95],
      ["Operations Optimization", 90],
      ["Strategic Client Consulting", 85],
    ],
  },
]

export default function Directors() {
  return (
    <>
      <section className="page-hero reveal">
        <div className="container">
          <div className="breadcrumbs"><a href="/">Home</a> &rsaquo; Our Team</div>
          <h1>Our Directors</h1>
          <p>Meet the leadership team behind Zynergy Management Group.</p>
        </div>
      </section>

      <section className="section reveal">
        <div className="container">
          <div className="section-head">
            <span className="kicker">Leadership Team</span>
            <h2>Experienced Financial Leadership</h2>
            <p>Our directors bring decades of combined experience in accounting, finance, and business consulting across multiple industries and jurisdictions.</p>
          </div>
          <div className="director-grid">
            {directors.map((d, i) => (
              <div className="director-card reveal" key={d.name} style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="director-image">
                  <img src={d.image} alt={d.name} />
                </div>
                <div className="director-body">
                  <h3>{d.name}</h3>
                  <div className="director-role">{d.role}</div>
                  <p>{d.bio}</p>
                  <div className="director-contact">
                    <span>📞 {d.phone}</span>
                    <span>✉️ {d.email}</span>
                  </div>
                  <div className="director-skills">
                    {d.skills.map(([label, pct]) => (
                      <div className="skill-item" key={label}>
                        <div className="skill-label">{label}</div>
                        <div className="skill-bar">
                          <div className="skill-progress" style={{ width: `${pct}%` }}></div>
                        </div>
                        <span className="skill-pct">{pct}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band reveal">
        <div>
          <h2>Ready to Work With Our Team?</h2>
          <p>Partner with Zynergy Management Group for reliable, accurate and affordable financial solutions.</p>
        </div>
        <a href="/contact" className="btn btn-sm">Request a Consultation</a>
      </section>
    </>
  )
}
