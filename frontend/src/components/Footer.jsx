import React from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="logo">
              <img src="/images/brand/logo-mark.svg" alt="VoltGadgets" />
              <span>VoltGadgets</span>
            </Link>
            <p>
              Your one-stop shop for the latest phones, laptops, audio gear, and smart-home tech —
              curated, tested, and shipped fast.
            </p>
            <div className="footer-socials">
              <a href="#" aria-label="Facebook"><Icon name="facebook" size={16} /></a>
              <a href="#" aria-label="Twitter"><Icon name="twitter" size={16} /></a>
              <a href="#" aria-label="Instagram"><Icon name="instagram" size={16} /></a>
              <a href="#" aria-label="YouTube"><Icon name="youtube" size={16} /></a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Shop</h4>
            <ul>
              <li><Link to="/products">All Products</Link></li>
              <li><Link to="/products?category=Smartphones">Smartphones</Link></li>
              <li><Link to="/products?category=Laptops">Laptops</Link></li>
              <li><Link to="/products?category=Audio">Audio</Link></li>
              <li><Link to="/products?category=Gaming">Gaming</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Account</h4>
            <ul>
              <li><Link to="/orders">My Orders</Link></li>
              <li><Link to="/profile">Profile</Link></li>
              <li><Link to="/cart">Cart</Link></li>
              <li><Link to="/login">Sign In</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Get in touch</h4>
            <ul>
              <li className="contact-line"><Icon name="mapPin" size={15} /><span>Negombo, Western Province, Sri Lanka</span></li>
              <li className="contact-line"><Icon name="phone" size={15} /><span>+94 11 222 3333</span></li>
              <li className="contact-line"><Icon name="mail" size={15} /><span>support@voltgadgets.test</span></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} VoltGadgets. All rights reserved.</span>
          <div className="payment-icons">
            <span>VISA</span>
            <span>MC</span>
            <span>COD</span>
            <span>BANK</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
