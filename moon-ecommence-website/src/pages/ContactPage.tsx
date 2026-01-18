import "./ContactPage.css";
import Footer from "../components/Footer";
import Header from "../components/Header";
import ContactPage1 from "../assets/images/ContactPage1.png";



export default function ContactPage() {
  return (
    <div className="contact">
      <Header />
      {/* Hero */}
      <section className="contact-hero">
        <div className="contact-hero-left">
          <div className="hero-box">
            <div className="logo-mark" />
            <h1>CONTACT US</h1>
            <p>Follow us on social media</p>

            <div className="socials">
              <span>f</span>
              <span>t</span>
              <span>i</span>
              <span>in</span>
            </div>
          </div>
        </div>

        <div
          className="contact-hero-image"
          style={{ backgroundImage: `url(${ContactPage1})` }}
        />

      </section>

      {/* Info */}
      <section className="contact-info">
        <h2>GET IN TOUCH WITH US</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipiscing elit mattis sit
          phasellus mollis sit aliquam sit nullam.
        </p>

        <div className="details">
          <p><strong>Office Hours :</strong> Monday - Friday 8:00 am to 5:00 pm</p>
          <p><strong>Email :</strong> contact@company.com</p>
          <p><strong>Phone :</strong> (414) 687 - 5892</p>
          <p><strong>Location :</strong> 59 Middle Point Rd, San Francisco, 80412</p>
        </div>
      </section>

      {/* Form */}
      <section className="contact-form">
        <div className="form-grid">
          <input placeholder="Name" />
          <input placeholder="Email" />
          <input placeholder="Phone" />
          <input placeholder="Company" />
        </div>

        <textarea placeholder="Type your message here..." />

        <button className="send-btn">SEND MESSAGE →</button>
      </section>

      {/* Map */}
      <section className="map">
        <iframe
          title="map"
          src="https://www.google.com/maps?q=london&output=embed"
          loading="lazy"
        />
      </section>

      <Footer />


    </div>
  );
}
