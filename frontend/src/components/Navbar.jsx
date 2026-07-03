import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import Icon from "./Icon";

export default function Navbar() {
  const { userInfo, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/products?keyword=${encodeURIComponent(search)}`);
    setMobileOpen(false);
  };

  const handleLogout = () => {
    logout();
    navigate("/");
    setMobileOpen(false);
  };

  const initials = (name) =>
    name
      ?.split(" ")
      .map((p) => p[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  return (
    <header className="navbar">
      <div className="navbar-top">
        <div className="navbar-top-inner">
          <span><span className="dot" /> Free shipping on orders over $100</span>
          <span>24/7 Support · +94 11 222 3333</span>
        </div>
      </div>

      <div className="navbar-inner">
        <Link to="/" className="logo">
          <img src="/images/brand/logo-mark.svg" alt="VoltGadgets" />
          <span className="logo-text">
            <span>Volt<strong>Gadgets</strong></span>
            <span className="logo-sub">POWER UP</span>
          </span>
        </Link>

        <form onSubmit={handleSearch} className="search-form">
          <Icon name="search" size={17} />
          <input
            type="text"
            placeholder="Search phones, laptops, audio…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </form>

        <button className="nav-toggle" onClick={() => setMobileOpen((v) => !v)} aria-label="Toggle menu">
          <Icon name={mobileOpen ? "close" : "menu"} size={22} />
        </button>

        <nav className="nav-links" style={{ display: mobileOpen ? "flex" : undefined }}>
          <Link to="/products"><Icon name="grid" size={16} /><span className="label-text">Shop</span></Link>
          <Link to="/cart" className="cart-link">
            <Icon name="cart" size={18} />
            <span className="label-text">Cart</span>
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </Link>
          {userInfo ? (
            <>
              <Link to="/orders"><Icon name="package" size={16} /><span className="label-text">Orders</span></Link>
              {userInfo.role === "admin" && (
                <Link to="/admin">
                  <span className="admin-pill">ADMIN</span>
                </Link>
              )}
              <Link to="/profile" className="user-chip">
                <span className="avatar-pill">{initials(userInfo.name)}</span>
                <span className="label-text">{userInfo.name?.split(" ")[0]}</span>
              </Link>
              <button className="link-btn" onClick={handleLogout}>
                <Icon name="logOut" size={16} /><span className="label-text">Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register" className="btn-primary btn-sm">Sign up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
