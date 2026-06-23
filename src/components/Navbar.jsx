// src/components/Navbar.jsx
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cartCount } = useCart();
  const { pathname } = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="nav-logo">
          LUXE<span>MART</span>
        </Link>

        <div className="nav-links">
          <Link to="/" className={pathname === "/" ? "active" : ""}>Home</Link>
          <Link to="/shop" className={pathname === "/shop" ? "active" : ""}>Shop</Link>
          <Link to="/products" className={pathname === "/products" ? "active" : ""}>All Products</Link>
        </div>

        <div className="nav-actions">
          <Link to="/cart" className="cart-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
          <Link to="/orders" className="orders-btn">Orders</Link>
          <Link to="/login" className={pathname === "/login" ? "active" : ""}>Login</Link>
        </div>
      </div>
    </nav>
  );
}
