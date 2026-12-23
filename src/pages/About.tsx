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
          </div>
          <div className="about-text">
            <p>Zynergy Management group is an accounting firm which provides financial solutions to small, medium, and large-scale organizations, provides financial accounting and co-management services to First Nation Communities as well as personal and company tax management to our individual and corporate clients.</p>
            <p>Our highly experienced and customer-oriented team is focused on providing affordable and customised financial solutions to our clients. Professionalism and high ethical standards is the fabric of our service and we derive satisfaction in being a part of our clients' success story.</p>
            <p>For reliable, accurate and affordable services, we would like to partner with you and be part of your success story.</p>
            <p>At Zynergy Management Group we support your accounting and financial service needs every step of the way.</p>
          </div>
          <div className="about-images">
            <img className="rounded reveal" src="https://zynergymanagement.com/wp-content/uploads/2024/01/about-five.png" alt="Zynergy Management team meeting" />
            <img className="rounded reveal" src="https://zynergymanagement.com/wp-content/uploads/2024/01/about-seven-1.png" alt="Zynergy Management office" />
          </div>
          <a href="/services" className="btn btn-sm">Explore Our Services &rarr;</a>
        </div>
      </section>

      <section className="section-soft reveal">
        <div className="container">
          <div className="section-head">
            <span className="kicker">Why People Choose Us?</span>
            <h2>Our Commitment to You</h2>
          </div>
          <div className="split">
            <div className="why-grid">
              {[
                ["Expertise and Experience", "Choose us for our seasoned professionals with extensive expertise in accounting and finance. Our team brings years of experience, ensuring your financial matters are in capable hands."],
                ["Reliable and Timely Reporting", "Rely on us for timely and accurate financial reporting. Our commitment to delivering reliable financial information ensures you have the insights you need to make informed decisions for your business."],
                ["Personalized Client Service", "We prioritize our clients. Choosing us means selecting a partner dedicated to your success. We prioritize building strong client relationships, providing you with the attention and support you deserve."],
                ["Compliance and Accuracy", "Rest easy knowing that compliance and accuracy are our top priorities. Our team is well-versed in the latest regulations, ensuring that your financial matters are handled with precision and in accordance with the law."],
                ["Cost-Effective Solutions", "Partner with us to benefit from cost-effective accounting and finance solutions. We offer value for your investment, helping you optimize your financial processes without breaking the bank."],
                ["Scalability", "Choose our services for their scalability. Whether you're a startup or a well-established enterprise, our solutions can scale to accommodate your evolving financial needs."],
                ["Transparent Communication", "Opt for transparent communication at every step. We believe in keeping our clients informed and engaged, fostering a transparent and collaborative relationship."],
                ["Continuous Support", "Our commitment to your success doesn't end with services rendered. Choose us for continuous support and guidance, building a lasting partnership that evolves with your changing financial needs."],
                ["Cutting-edge Technology", "Stay ahead with our cutting-edge technology solutions. We leverage the latest advancements to provide efficient, accurate, and secure financial services, giving you peace of mind."],
                ["Client Success Stories", "Explore our success stories to see why clients choose us. Real-world examples of how we've helped businesses succeed in their financial endeavors can give you confidence in our capabilities."],
              ].map(([t, d]) => (
                <div className="why-item" key={t}>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
            <img className="rounded reveal float" src="https://zynergymanagement.com/wp-content/uploads/2024/01/about-seven-1.png" alt="Zynergy Management office" />
          </div>
        </div>
      </section>

      <section className="section reveal">
        <div className="container">
          <div className="section-head">
            <span className="kicker">Our Expert People</span>
            <h2>Meet Our Directors</h2>
          </div>
          <div className="team-grid">
            <div className="member reveal">
              <img src="https://zynergymanagement.com/wp-content/uploads/2017/08/david-1.jpg" alt="David Adewuyi" />
              <div className="member-body">
                <h3>David Adewuyi</h3>
                <div className="member-role">Director of Finance</div>
                <p>Certified Professional Accountant (CPA, CGA) with a Bachelor's degree in Accountancy. David leads our financial strategy and advisory work.</p>
              </div>
            </div>
            <div className="member reveal">
              <img src="https://zynergymanagement.com/wp-content/uploads/2017/08/samson-1.jpg" alt="Samson Omotosho" />
              <div className="member-body">
                <h3>Samson Omotosho</h3>
                <div className="member-role">Director of Operations</div>
                <p>Samson concentrates on evaluating clients' accounting and financial management to drive operational excellence.</p>
              </div>
            </div>
          </div>
          <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <a href="/director" className="btn btn-sm">View Full Director Profiles &rarr;</a>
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

      <section className="cta-band reveal">
        <div>
          <h2>Let's Build Your Financial Future</h2>
          <p>Partner with Zynergy Management Group for reliable, accurate and affordable financial solutions.</p>
        </div>
        <a href="/contact" className="btn btn-sm">Request a Consultation</a>
      </section>
    </>
  )
}
