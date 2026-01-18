import "./HomePage.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import LogoIcon from "../assets/images/icon.png";
import Slider from "../assets/images/Slider.png";
import HomePage1 from "../assets/images/HomePage1.png";
import HomePage2 from "../assets/images/HomePage2.png";
import HomePage3 from "../assets/images/HomePage3.png";
import HomePage4 from "../assets/images/HomePage4.png";
import HomePage5 from "../assets/images/HomePage5.png";
import HomePage6 from "../assets/images/HomePage6.png";
import HomePage7 from "../assets/images/HomePage7.png";
import HomePage8 from "../assets/images/HomePage8.png";
import HomePage9 from "../assets/images/HomePage9.png";
import HomePage10 from "../assets/images/HomePage10.png";
import HomePage11 from "../assets/images/HomePage11.png";
import HomePage12 from "../assets/images/HomePage12.png";
import HomePage13 from "../assets/images/HomePage13.png";
import HomePage14 from "../assets/images/HomePage14.png";
import HomePage15 from "../assets/images/HomePage15.png";
import HomePage16 from "../assets/images/HomePage16.png";
import HomePage17 from "../assets/images/HomePage17.png";
import HomePage18 from "../assets/images/HomePage18.png";
import HomePage19 from "../assets/images/HomePage19.png";
import HomePage20 from "../assets/images/HomePage20.png";


const categories = [
  { title: "Tableware", image: HomePage1 },
  { title: "Home Decor", image: HomePage2 },
  { title: "Holiday", image: HomePage3 },
  { title: "Collection", image: HomePage4 },
];

const bestSellers = [
  HomePage19,
  HomePage7,
  HomePage8,
  HomePage9,
  HomePage10,
  HomePage11,
  HomePage12,
  HomePage13,
];

const newArrivals = [
  HomePage16,
  HomePage17,
  HomePage18,
  HomePage6,
  
];

const HomePage: React.FC = () => {
  return (
    <>
      <Header />

      <div className="home">
        {/* Hero */}
        <section className="hero">
          <div className="hero-text">
             <img
                src={LogoIcon}
                alt="Moon ceramic mark"
                className="hero-logo-icon"
              />
            <span className="hero-badge">
              Handcrafted in Viet Nam since 1450
            </span>
            <h1>
              BAT TRANG <br /> DINNER SET
            </h1>
            <button>SHOP NOW</button>
          </div>

          <div
            className="hero-image"
            style={{ backgroundImage: `url(${Slider})` }}
          />
        </section>

        {/* Categories */}
        <section className="categories">
          {categories.map((cat) => (
            <div key={cat.title} className="category-card">
              <div
                className="category-img"
                style={{ backgroundImage: `url(${cat.image})` }}
              />
              <p>{cat.title}</p>
            </div>
          ))}
        </section>

        {/* Promo */}
        <section className="promo">
          <div className="promo-text">
            <h3>
              UP TO 40% OFF OUR <br /> CHRISTMAS COLLECTION
            </h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit sed do
              eiusmod tempor.
            </p>
            <button>SHOP NOW</button>
          </div>

          <div
            className="promo-image"
            style={{ backgroundImage: `url(${HomePage5})` }}
          />
        </section>

        {/* Best Sellers */}
        <section className="products">
          <h2>BEST SELLERS</h2>

          <div className="product-grid">
            {bestSellers.map((img, i) => (
              <div key={i} className="product-card">
                <div
                  className="product-img"
                  style={{ backgroundImage: `url(${img})` }}
                />
                <h4>Product Name</h4>
                <span>$40.00</span>
                <button>ADD TO CART</button>
              </div>
            ))}
          </div>
        </section>

        {/* Story */}
        <section className="story">
          <div className="story-card">
            <h3>
              MADE IN VIET NAM <br /> SINCE 1450
            </h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
            <button>LEARN MORE</button>
          </div>

          <div
            className="story-image"
            style={{ backgroundImage: `url(${HomePage14})` }}
          />

          <div
            className="story-image"
            style={{ backgroundImage: `url(${HomePage15})` }}
          />

          <div className="story-card">
            <h3>OUR HISTORY</h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
            <button>LEARN MORE</button>
          </div>
        </section>

        {/* New Arrivals */}
        <section className="products">
          <h2>DISCOVER NEW ARRIVALS</h2>

          <div className="product-grid">
            {newArrivals.map((img, i) => (
              <div key={i} className="product-card">
                <div
                  className="product-img"
                  style={{ backgroundImage: `url(${img})` }}
                />
                <h4>Product Name</h4>
                <span>$45.00</span>
                <button>ADD TO CART</button>
              </div>
            ))}
          </div>
        </section>

        {/* Blog */}
        <section className="blog">
          <div className="blog-text">
            <span>TABLEWARE</span>
            <h3>
              THE SECRETS TO A <br /> KITCHEN ROOM
            </h3>
            <p>Lorem ipsum dolor sit amet consectetur.</p>
            <button>READ MORE</button>
          </div>

          <div
            className="blog-image"
            style={{ backgroundImage: `url(${HomePage20})` }}
          />
        </section>

        {/* Newsletter */}
        <section className="newsletter">
          <h3>FOR NEWS, COLLECTIONS & MORE!</h3>
          <input className="input" placeholder="Enter your email address" />
          <button>SIGN UP</button>
        </section>
      </div>

      <Footer />
    </>
  );
};

export default HomePage;
