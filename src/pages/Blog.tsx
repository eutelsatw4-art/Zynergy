export default function Blog() {
  const posts = [
    {
      image: "https://zynergymanagement.com/wp-content/uploads/2017/08/case-studies-5-min.jpg",
      date: "02 Jan 2024",
      cats: "Consultation, Financial Forecast",
      title: "Crafting Your Path to Prosperity",
      excerpt: "Effective financial planning starts with meticulous records. Our bookkeeping and financial accounting services set the foundation for informed and strategic decision-making."
    },
    {
      image: "https://zynergymanagement.com/wp-content/uploads/2017/08/case-studies-2-min-1.jpg",
      date: "02 Jan 2024",
      cats: "Consultation, Financial Advise",
      title: "Co-Management with Zynergy",
      excerpt: "First Nation communities deserve robust financial structures. We work hand-in-hand to manage financial resources efficiently and sustainably."
    },
    {
      image: "https://zynergymanagement.com/wp-content/uploads/2017/08/service-04-min.jpg",
      date: "02 Jan 2024",
      cats: "Financial Forecast, Taxation",
      title: "Maximize Returns with Zynergy’s Expertise",
      excerpt: "Tax season can be daunting — we turn it into an opportunity for financial growth through strategy, not just compliance."
    }
  ]
  return (
    <>
      <section className="page-hero reveal">
        <div className="container">
          <div className="breadcrumbs"><a href="/">Home</a> &rsaquo; Blog</div>
          <h1>Latest News</h1>
          <p>Financial insights, industry updates and valuable tips for your business and personal finances.</p>
        </div>
      </section>

      <section className="section reveal">
        <div className="container">
          <div className="blog-grid">
            {posts.map((p) => (
              <article className="post reveal" key={p.title}>
                <img src={p.image} alt={p.title} />
                <div className="post-body">
                  <div className="post-meta">{p.date} &bull; {p.cats}</div>
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                  <a href="#" className="read-more">Read more &rarr;</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-soft reveal">
        <div className="container split">
          <div>
            <h3>Recent Posts</h3>
            <ul className="checklist" style={{ fontSize: "0.95rem" }}>
              <li>Crafting Your Path to Prosperity</li>
              <li>Co-Management with Zynergy</li>
              <li>Maximize Returns with Zynergy’s Expertise</li>
            </ul>
            <a href="#" className="btn btn-sm">View Archive &rarr;</a>
          </div>
          <div>
            <h3>Categories</h3>
            <ul className="checklist" style={{ fontSize: "0.95rem" }}>
              <li>Consultation</li>
              <li>Financial Advise</li>
              <li>Financial Forecast</li>
              <li>Taxation</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
