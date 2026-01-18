import "./Footer.css";
import Logo2 from "../assets/Images/logo2.png"


export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="footer-logo"><img src={Logo2} alt="Moon logo" /></div>
          <p>
            Lorem ipsum dolor sit amet consectetur adipiscing elit
            aliquam mauris sed ma.
          </p>
          <button className="footer-btn">GET STARTED →</button>
        </div>

        <div className="footer-links">
          <div>
            <h4>ABOUT US</h4>
            <p>Mission</p>
            <p>Our team</p>
            <p>Awards</p>
            <p>Testimonials</p>
            <p>Privacy policy</p>
          </div>

          <div>
            <h4>SERVICES</h4>
            <p>Web design</p>
            <p>Web development</p>
            <p>Mobile design</p>
            <p>UI/UX design</p>
            <p>Branding design</p>
          </div>

          <div>
            <h4>PORTFOLIO</h4>
            <p>Corporate websites</p>
            <p>E-commerce</p>
            <p>Mobile apps</p>
            <p>Landing pages</p>
            <p>UI/UX projects</p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          Copyright © 2023 Moon | All Rights Reserved |
          <span> Terms and Conditions </span>|
          <span> Privacy Policy</span>
        </p>
      </div>
    </footer>
  );
}
