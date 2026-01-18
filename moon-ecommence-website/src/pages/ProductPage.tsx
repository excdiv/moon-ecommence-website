import "./ProductPage.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function ProductPage() {
  return (
    <>
      <Header />

      <div className="product-page">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          Home / Shop / Marin White Dinner Plate
        </div>

        {/* Product Main */}
        <section className="product-main">
          <div className="product-gallery">
            <div className="main-image" />
            <div className="thumbs">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="thumb" />
              ))}
            </div>
          </div>

          <div className="product-info">
            <h1>MARIN WHITE DINNER PLATE</h1>

            <div className="rating">
              ★★★★☆ <span>(1256 Reviews)</span>
              <span className="stock">Stock: In stock</span>
            </div>

            <div className="price">
              <strong>$35</strong> <span className="old">$50</span>
            </div>

            <div className="colors">
              <p>Color: Blue</p>
              <div className="color-options">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>

            <div className="actions">
              <div className="qty">
                <button>-</button>
                <span>1</span>
                <button>+</button>
              </div>

              <button className="add-cart">ADD TO CART</button>
            </div>

            <div className="buy-row">
              <button className="buy-now">BUY NOW</button>
              <button className="wish">♡</button>
            </div>

            <div className="share">
              Share this:
              <span>f</span>
              <span>t</span>
              <span>i</span>
              <span>in</span>
            </div>

            <div className="accordion">
              <p>Details +</p>
              <p>Dimensions +</p>
              <p>Reviews +</p>
            </div>
          </div>
        </section>

        {/* SIMILAR ITEMS */}
        <section className="similar">
          <h2>SIMILAR ITEMS</h2>

          <div className="similar-grid">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="product-card">
                <div className="product-img" />
                <h4>Product Name</h4>
                <span>$49.00</span>
                <p>Lorem ipsum dolor sit amet consectetur.</p>
                <button>ADD TO CART</button>
              </div>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}
