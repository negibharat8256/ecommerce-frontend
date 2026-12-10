import { NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { cartItems } = useCart();
  const { wishlist } = useWishlist();
  const { theme, toggleTheme } = useTheme();

  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const menuRef = useRef<HTMLElement | null>(null);

  const { isLoggedIn, user, logout } = useAuth();

  // ✅ Close menu on resize (desktop)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ✅ Click outside to close menu
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && e.target instanceof Node && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  // ✅ Prevent body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };


  return (
    <nav className="navbar" ref={menuRef}>
      <div className="nav-left">
        <NavLink to="/" className="logo">
          <span className="brand-mark">e</span>
          <span className="brand-copy">
            <h2>everyday<span>.</span></h2>
            <small>GOOD THINGS, EVERY DAY</small>
          </span>
        </NavLink>
      </div>

      {/* ===== Desktop Links ===== */}
      <div className="nav-right desktop">
        <NavLink to="/products" className="nav-link">
          Products
        </NavLink>

        {isLoggedIn && (
          <NavLink to="/wishlist" className="nav-link">
            Wishlist <span className="nav-count">{wishlist.length}</span>
          </NavLink>
        )}

        {isLoggedIn && (
          <NavLink to="/cart" className="nav-link">
            Bag <span className="nav-count">{cartItems.reduce((sum, item) => sum + item.qty, 0)}</span>
          </NavLink>
        )}

        {!isLoggedIn ? (
          <NavLink to="/login" className="nav-link auth-nav-link">
            Login
          </NavLink>
        ) : (
          <button className="nav-link logout-btn" onClick={handleLogout}>
            Logout
          </button>
        )}

        <button className="theme-btn" onClick={toggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}>
          {theme === "light" ? "🌙" : "☀️"}
        </button>
      </div>

      {/* ===== Burger ===== */}
      <button className="burger" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
        {open ? "×" : "☰"}
      </button>

      {/* ===== Mobile Menu ===== */}
      <div className={`mobile-menu ${open ? "open" : ""}`}>
        <div className="mobile-menu-heading">
          <span className="mobile-menu-heading-icon">✳</span>
          <div>
            <strong>{isLoggedIn && user ? `Hello, ${user.name}` : "Your next favorite is waiting"}</strong>
            <small>{isLoggedIn ? "Pick up where you left off." : "A little something for your everyday."}</small>
          </div>
        </div>
        <div className="mobile-menu-links">
          <NavLink to="/products" className="mobile-menu-link" onClick={() => setOpen(false)}>
            <span className="mobile-link-icon">01</span><span>Explore products</span><span className="mobile-link-arrow">→</span>
          </NavLink>

          {isLoggedIn && (
            <NavLink to="/wishlist" className="mobile-menu-link" onClick={() => setOpen(false)}>
              <span className="mobile-link-icon">♡</span><span>Your wishlist</span><span className="mobile-link-count">{wishlist.length}</span>
            </NavLink>
          )}

          {isLoggedIn && (
            <NavLink to="/cart" className="mobile-menu-link" onClick={() => setOpen(false)}>
              <span className="mobile-link-icon">02</span><span>Your shopping bag</span><span className="mobile-link-count">{cartItems.reduce((sum, item) => sum + item.qty, 0)}</span>
            </NavLink>
          )}
        </div>

        {!isLoggedIn ? (
          <NavLink to="/login" className="mobile-signin-link" onClick={() => setOpen(false)}>
            Sign in or create account <span>→</span>
          </NavLink>
        ) : (
          <button className="mobile-logout" onClick={handleLogout}>
            Logout
          </button>
        )}

        <div className="mobile-divider" />

        <button
          className="mobile-theme-btn"
          onClick={() => {
            toggleTheme();
            setOpen(false);
          }}
        >
          <span>{theme === "light" ? "☾" : "☼"}</span>
          {theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
          <span className="mobile-link-arrow">→</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
