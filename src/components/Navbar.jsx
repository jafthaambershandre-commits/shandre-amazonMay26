import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaSearch } from "react-icons/fa";

export default function Navbar({
  cartCount,
  onSearch,
  darkMode,
  toggleDarkMode,
}) {
  const [input, setInput] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(input);
    }, 400);

    return () => clearTimeout(timer);
  }, [input]);

  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">
        <img
          src="http://pngimg.com/uploads/amazon/amazon_PNG11.png"
          alt="Amazon"
          className="amazon-logo"
        />
      </Link>

      <div className="nav-location nav-hover">
        <span className="small-text">Deliver to</span>
        <span className="big-text">South Africa</span>
      </div>

      <div className="search-container">
        <select className="search-select">
          <option>All</option>
          <option>Electronics</option>
          <option>Fashion</option>
          <option>Books</option>
        </select>

        <input
          type="text"
          className="search-bar"
          placeholder="Search products..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className="search-btn">
          <FaSearch />
        </button>
      </div>

      <div className="nav-account nav-hover">
        <span className="small-text">Hello, sign in</span>
        <span className="big-text">Account & Lists</span>
      </div>

      {/* RETURNS */}
      <div className="nav-orders nav-hover">
        <span className="small-text">Returns</span>
        <span className="big-text">& Orders</span>
      </div>

      {/* WISHLIST */}
      <Link to="/wishlist" className="nav-wishlist nav-hover">
        ❤️ Wishlist
      </Link>

      {/* CART */}
      <Link to="/cart" className="nav-cart nav-hover">
        <span className="cart-text">🛒Basket</span>
        <span className="cart-count">{cartCount}</span>
      </Link>

      {/* DARK MODE */}
      <button className="dark-mode-btn" onClick={toggleDarkMode}>
        {darkMode ? "☀️" : "🌙"}
      </button>
    </nav>
  );
}
