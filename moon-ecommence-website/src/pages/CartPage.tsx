import "./CartPage.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function CartPage() {
  return (
    <>
      <Header />

      <div className="cart-page">
        {/* Breadcrumb */}
        <div className="breadcrumb">Home / Shopping Cart</div>

        <h1 className="cart-title">Cart (3 item)</h1>

        {/* Cart Table */}
        <div className="cart-table">
          <div className="cart-head">
            <span />
            <span>PHOTO</span>
            <span>PRODUCT</span>
            <span>PRICE</span>
            <span>QUANTITY</span>
            <span>SUBTOTAL</span>
          </div>

          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="cart-row">
              <span className="remove">×</span>
              <div className="cart-img" />
              <p className="product-name">PORCELAIN DINNER PLATE</p>
              <span className="price">$59</span>

              <div className="qty">
                <button>-</button>
                <span>1</span>
                <button>+</button>
              </div>

              <span className="subtotal">$98</span>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="cart-actions">
          <div className="coupon">
            <input placeholder="Coupon code" />
            <button>APPLY COUPON</button>
          </div>

          <button className="update">UPDATE CART</button>
        </div>

        {/* Totals */}
        <div className="cart-bottom">
          <div className="cart-totals">
            <h3>Cart totals</h3>

            <div className="totals-row">
              <span>Subtotal</span>
              <span>$465.00</span>
            </div>

            <div className="totals-row">
              <span>Cart totals</span>
              <span>$500.00</span>
            </div>

            <button className="checkout">PROCEED TO CHECKOUT</button>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
