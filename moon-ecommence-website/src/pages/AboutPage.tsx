import "./AboutPage.css";
import Footer from "../components/Footer";
import Header from "../components/Header";
import AboutPage1 from "../assets/images/AboutPage1.png";
import AboutPage2 from "../assets/images/AboutPage2.png";
import AboutPage3 from "../assets/images/AboutPage3.png";
import AboutPage4 from "../assets/images/AboutPage4.png";
import AboutPage5 from "../assets/images/AboutPage5.png";
import AboutPage6 from "../assets/images/AboutPage6.png";
import AboutPage7 from "../assets/images/AboutPage7.png";
import AboutPage8 from "../assets/images/AboutPage8.png";

export default function AboutPage() {
  return (
    <div className="about">
      <Header />

      {/* Header Title */}
      <section className="about-hero">
        <h1>ABOUT MOON</h1>
        <p>
          Moon’s handmade ceramic products have been around since 1650,
          let’s explore our journey
        </p>
      </section>

      {/* Timeline */}
      <section className="timeline">
        <div className="timeline-text">
          <h3>1910</h3>
          <p>
            Lorem ipsum dolor sit amet consectetur adipiscing elit
            mattis sit phasellus mollis sit aliquam sit nullam neque
            ultrices.
          </p>
        </div>

        <div
          className="timeline-image"
          style={{ backgroundImage: `url(${AboutPage1})` }}
        />

        <div
          className="timeline-image"
          style={{ backgroundImage: `url(${AboutPage2})` }}
        />

        <div className="timeline-text">
          <h3>1990</h3>
          <p>
            Maecenas sem eros, rutrum vitae risus eget, vulputate
            aliquam nisi. dolor sit amet consectetur adipiscing elit
            mattis sit phasellus mollis sit aliquam sit
          </p>
        </div>

        <div className="timeline-text">
          <h3>2010</h3>
          <p>
            Rutrum vitae risus eget, vulputate aliquam nisi ex gravida
            neque tempus. sit aliquam sit nullam neque ultrices.
          </p>
        </div>

        <div
          className="timeline-image"
          style={{ backgroundImage: `url(${AboutPage3})` }}
        />
      </section>

      {/* How We Work */}
      <section className="how-we-work">
        <div
          className="work-image"
          style={{ backgroundImage: `url(${AboutPage4})` }}
        />

        <div className="work-text">
          <h2>HOW WE WORKS</h2>

          <h4>Product design</h4>
          <p>Lorem ipsum dolor sit amet consectetur adipiscing elit mattis sit phasellus mollis.</p>

          <h4>Crafted</h4>
          <p>Rutrum vitae risus eget, vulputate aliquam nisi ex gravida neque tempus.</p>

          <h4>Sell product</h4>
          <p>Maecenas sem eros, rutrum vitae risus eget, vulputate aliquam nisi.</p>
        </div>
      </section>

      {/* Team */}
      <section className="team">
        <h2>MEET OUR TEAM</h2>

        <div className="team-grid">
          {[
            [AboutPage5, "BERNIE PATTERSON", "CEO & Founder"],
            [AboutPage6, "OPHELIA VASE", "Creative Director"],
            [AboutPage7, "CORBIN HOSSAIN", "Artist"],
            [AboutPage8, "SEREN BOWL", "Marketing"],
          ].map(([img, name, role]) => (
            <div key={name} className="team-card">
              <div
                className="team-img"
                style={{ backgroundImage: `url(${img})` }}
              />
              <h5>{name}</h5>
              <span>{role}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter">
        <h3>FOR NEWS, COLLECTIONS & MORE</h3>
        <input placeholder="Enter your email address" />
        <button>SIGN UP</button>
      </section>

      <Footer />
    </div>
  );
}
