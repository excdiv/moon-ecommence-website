import "./CheckoutPage.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function CheckoutPage() {
  return (
    <>
      <Header />

      <div className="checkout-page">
        {/* Breadcrumb */}
        <div className="breadcrumb">Cart / Shipping / Payment</div>

        <div className="checkout-layout">
          {/* Left—Billing */}
          <section className="billing">
            <h2>Billing Details</h2>

            <div className="form-grid">
              <Field label="First Name *" placeholder="Samantha Clarcken" />
              <Field label="Last Name *" placeholder="Clarcken" />

              <Field label="Company" placeholder="Moon" />
              <Select label="Country / Region *" />

              <FieldFull label="Street address *" placeholder="Address" />

              <Field label="Town / City *" placeholder="City" />
              <Select label="State *" />

              <Field label="ZIP Code" placeholder="Zip code" />
              <Field label="Phone *" placeholder="(123) 456 - 7890" />

              <FieldFull label="Email" placeholder="example@youremail.com" />
              <Textarea label="Order notes" placeholder="Type your message here..." />
            </div>

            <div className="checkout-nav">
              <button className="back">← RETURN TO CART</button>
              <button className="continue">CONTINUE TO SHIPPING →</button>
            </div>
          </section>

          {/* Summary */}
          <aside className="summary">
            <div className="order-summary">
              <h3>Product</h3>
              <h3>Subtotal</h3>

              <SummaryRow name="Porcelain Dinner Plate (27cm)" price="$59.00" />
              <SummaryRow name="Ophelia Matte Natural Vase" price="$168.00" />
              <SummaryRow name="Luana Bowl" price="$49.00" />

              <div className="divider" />

              <SummaryRow name="Subtotal" price="$475.00" />
              <SummaryRow name="Shipping" price="$15.00" />

              <div className="total">
                <span>Total</span>
                <strong>$490.00</strong>
              </div>
            </div>

            <div className="payment">
              <h3>Payment</h3>

              <label className="radio">
                <input type="radio" checked readOnly />
                Credit card
              </label>

              <input placeholder="Card number" />
              <input placeholder="Name on card" />

              <div className="card-grid">
                <input placeholder="Expiration date (MM/YY)" />
                <input placeholder="Security code" />
              </div>

              <label className="radio">
                <input type="radio" />
                PayPal
              </label>

              <button className="place-order">PLACE ORDER</button>
            </div>
          </aside>
        </div>
      </div>

      <Footer />
    </>
  );
}

/* Small helpers */

function Field({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <div className="field">
      <label>{label}</label>
      <input placeholder={placeholder} />
    </div>
  );
}

function FieldFull({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <div className="field full">
      <label>{label}</label>
      <input placeholder={placeholder} />
    </div>
  );
}

function Textarea({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <div className="field full">
      <label>{label}</label>
      <textarea placeholder={placeholder} />
    </div>
  );
}

function Select({ label }: { label: string }) {
  return (
    <div className="field">
      <label>{label}</label>
      <select>
        <option>United States</option>
      </select>
    </div>
  );
}

function SummaryRow({ name, price }: { name: string; price: string }) {
  return (
    <div className="summary-row">
      <span>{name}</span>
      <span>{price}</span>
    </div>
  );
}
