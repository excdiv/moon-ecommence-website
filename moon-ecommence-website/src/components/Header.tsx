import { Link } from "react-router-dom";
import Icon from "./Icon";
import "./Header.css";
import Logo from "../assets/images/logo.png";

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-left">
        <img src={Logo} alt="Moon logo" className="logo-img" />
      </div>

      <nav className="header-nav">
        <Link to="/">Home</Link>
        <Link to="/shop">Shop</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <div className="header-icons">
        <Icon name="search" />
        <Icon name="user" />
        <Icon name="heart" />
        <Link to="/cart">
          <Icon name="cart" />
        </Link>
      </div>
    </header>
  );
}
