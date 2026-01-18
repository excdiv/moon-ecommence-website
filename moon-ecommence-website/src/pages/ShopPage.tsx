import "./ShopPage.css";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function ShopPage() {
  return (
    <>
      <Header />

      <div className="shop-page">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          Home / Shop
        </div>

        {/* Top Bar */}
        <div className="shop-top">
          <span>Showing 120 items</span>

          <div className="sort">
            Sort by: <span>Name ▾</span>
          </div>
        </div>

        <div className="shop-layout">
          {/* Sidebar */}
          <aside className="shop-sidebar">
            <Filter title="Category" items={[
              "Dinnerware",
              "Ceramic",
              "Furniture",
              "Decor Art",
              "Gifts sets"
            ]} />

            <Filter title="Price Range" items={[
              "$0 - $10",
              "$10 - $50",
              "$50 - $100",
              "$100 - $200",
              "> $200"
            ]} />

            <div className="filter">
              <h4>Color</h4>
              <div className="colors">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>

            <Filter title="Tags" items={[
              "Dinnerware",
              "Ceramic",
              "Furniture",
              "Decor Art",
              "Gifts sets"
            ]} />
          </aside>

          {/* Products */}
          <section className="shop-products">
            <div className="product-grid">
              {Array.from({ length: 9 }).map((_, i) => (
               <div key={i} className="product-card">
                  <Link to="/product" className="product-link">
                     <div className="product-img" />
                     <h4>Product Name</h4>
                   </Link>
                    <span className="price">$49.00</span>
                    <p>Lorem ipsum dolor sit amet consectetur.</p>
                    <button>ADD TO CART</button>
             </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="pagination">
              <span>‹</span>
              <span className="active">1</span>
              <span>2</span>
              <span>3</span>
              <span>4</span>
              <span>›</span>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </>
  );
}

function Filter({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="filter">
      <h4>{title}</h4>
      {items.map((item) => (
        <label key={item}>
          <input type="checkbox" />
          {item}
        </label>
      ))}
    </div>
  );
}
