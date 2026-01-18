import "./BlogPage.css";
import Footer from "../components/Footer";
import Header from "../components/Header";


export default function BlogPage() {
  return (
    <div className="blog-page">
      <Header />
      {/* Hero */}
      <section className="blog-hero">
        <div className="blog-hero-image" />
        <div className="blog-hero-text">
          <h2>WHAT’S IN A GARDEN SET?</h2>
          <p>
            Maecenas sem eros, rutrum vitae risus eget, vulputate aliquam
            nisi. dolor sit amet consectetur adipiscing elit mattis sit
            phasellus mollis sit aliquam sit
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="blog-content">
        {/* Posts */}
        <div className="posts">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="post-card">
              <div className="post-image" />
              <div className="post-meta">
                <span>Brian Clark</span>
                <span>Jan 24, 2024</span>
              </div>
              <h3>How Can I Use Ceramic When I Decorate?</h3>
              <p>
                Lorem ipsum dolor sit amet consectetur adipiscing elit
                mattis sit phasellus mollis sit aliquam sit nullam neque
                ultrices.
              </p>
            </div>
          ))}

          {/* Pagination */}
          <div className="pagination">
            <span className="active">1</span>
            <span>2</span>
            <span>3</span>
            <span>4</span>
            <span>›</span>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="sidebar">
          <input className="search" placeholder="Search for product..." />

          <div className="sidebar-section">
            <h4>POPULAR POSTS</h4>
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="popular-post">
                <div className="thumb" />
                <p>What’s in a Garden set?</p>
              </div>
            ))}
          </div>

          <div className="sidebar-section">
            <h4>CATEGORIES</h4>
            <p>Dinnerware (3)</p>
            <p>Ceramic (5)</p>
            <p>Furniture (7)</p>
            <p>Decor Art (2)</p>
            <p>Gifts sets (8)</p>
          </div>

          <div className="sidebar-section">
            <h4>TAGS POST</h4>
            <div className="tags">
              {["Ceramic", "Kitchen", "Gifts sets", "Lamp", "Flower vase", "Plate"].map(
                (tag) => (
                  <span key={tag}>{tag}</span>
                )
              )}
            </div>
          </div>
        </aside>
      </section>

      <Footer />
    </div>
  );
}
