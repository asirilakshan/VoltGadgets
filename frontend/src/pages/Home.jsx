import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import Icon from "../components/Icon";

const categories = [
  { name: "Smartphones", icon: "smartphone", img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&q=75" },
  { name: "Laptops", icon: "laptop", img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&q=75" },
  { name: "Audio", icon: "headphones", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=75" },
  { name: "Wearables", icon: "watch", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&q=75" },
  { name: "Accessories", icon: "plug", img: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=300&q=75" },
  { name: "Gaming", icon: "gamepad", img: "https://images.unsplash.com/photo-1640955014216-75201056c829?w=300&q=75" },
  { name: "Smart Home", icon: "speaker", img: "https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=300&q=75" },
  { name: "Cameras", icon: "camera", img: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=300&q=75" },
];

const whyUs = [
  { icon: "truck", title: "Fast, Tracked Delivery", text: "Real-time tracking from warehouse to your doorstep, on every order." },
  { icon: "shield", title: "Secure Checkout", text: "Card, bank transfer, or cash on delivery — your data stays protected." },
  { icon: "refresh", title: "30-Day Easy Returns", text: "Changed your mind? Return unused items within 30 days, no hassle." },
  { icon: "headphones", title: "24/7 Real Support", text: "A real human, not a bot, is always one call or message away." },
];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await api.get("/products?limit=20");
        const all = data.products || [];
        const featuredOnes = all.filter((p) => p.isFeatured);
        const rest = all.filter((p) => !p.isFeatured);
        setFeatured([...featuredOnes, ...rest].slice(0, 8));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div>
      {/* ---------------- HERO ---------------- */}
      <section className="hero">
        <div className="hero-glow" />
        <div className="hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">New drops · weekly flash deals</span>
            <h1>Power up your <em>setup</em>, not your budget.</h1>
            <p>
              Phones, laptops, audio, wearables, and smart-home gear — handpicked,
              competitively priced, and delivered fast across the island.
            </p>
            <div className="hero-actions">
              <Link to="/products" className="btn-primary">
                Shop the Catalog <Icon name="arrowRight" size={17} />
              </Link>
              <Link to="/products?category=Smartphones" className="btn-dark">
                Browse Smartphones
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <strong>1,200+</strong>
                <span>Products live</span>
              </div>
              <div className="stat">
                <strong>24h</strong>
                <span>Avg. dispatch</span>
              </div>
              <div className="stat">
                <strong>30-day</strong>
                <span>Easy returns</span>
              </div>
            </div>
          </div>
          <div className="hero-art">
            {/* Main hero photo — aspirational tech workspace */}
            <div className="hero-photo-stack">
              <img
                className="hero-photo-main"
                src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1000&q=85"
                alt="Modern tech setup with laptop, phone and accessories"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1000&q=85";
                }}
              />
              {/* Floating product badge — top right */}
              <div className="hero-badge top-right">
                <img
                  src="https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=200&q=80"
                  alt="Earbuds"
                  onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.style.display="none"; }}
                />
                <div>
                  <span className="badge-label">Top Pick</span>
                  <span className="badge-name">Pro Earbuds</span>
                  <span className="badge-price">$69.99</span>
                </div>
              </div>
              {/* Floating product badge — bottom left */}
              <div className="hero-badge bottom-left">
                <img
                  src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&q=80"
                  alt="Smartwatch"
                  onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.style.display="none"; }}
                />
                <div>
                  <span className="badge-label">Sale</span>
                  <span className="badge-name">SmartWatch</span>
                  <span className="badge-price">$159.99</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- TRUST STRIP ---------------- */}
      <section className="trust-strip">
        <div className="trust-strip-inner">
          <div className="trust-item">
            <span className="icon-wrap"><Icon name="truck" size={18} /></span>
            <div><strong>Free shipping</strong><p>On orders over $100</p></div>
          </div>
          <div className="trust-item">
            <span className="icon-wrap"><Icon name="shield" size={18} /></span>
            <div><strong>Secure payments</strong><p>Card, bank or COD</p></div>
          </div>
          <div className="trust-item">
            <span className="icon-wrap"><Icon name="refresh" size={18} /></span>
            <div><strong>30-day returns</strong><p>No questions asked</p></div>
          </div>
          <div className="trust-item">
            <span className="icon-wrap"><Icon name="headphones" size={18} /></span>
            <div><strong>24/7 support</strong><p>Real humans, always on</p></div>
          </div>
        </div>
      </section>

      {/* ---------------- CATEGORIES ---------------- */}
      <section className="page-section">
        <div className="section-head">
          <div>
            <span className="eyebrow">Browse</span>
            <h2>Shop by category</h2>
          </div>
        </div>
        <div className="categories-strip">
          {categories.map((cat) => (
            <Link key={cat.name} to={`/products?category=${encodeURIComponent(cat.name)}`} className="category-chip">
              <div className="category-chip-img">
                <img
                  src={cat.img}
                  alt={cat.name}
                  onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.style.display = "none"; }}
                />
                <div className="category-chip-overlay" />
              </div>
              <span className="icon-wrap"><Icon name={cat.icon} size={18} /></span>
              <span className="category-chip-name">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------------- FEATURED PRODUCTS ---------------- */}
      <section className="page-section">
        <div className="section-head">
          <div>
            <span className="eyebrow">Handpicked</span>
            <h2>Featured products</h2>
            <p>The gear our customers keep coming back for.</p>
          </div>
          <Link to="/products" className="view-all">
            View all products <Icon name="arrowRight" size={16} />
          </Link>
        </div>
        {loading ? (
          <Loader />
        ) : (
          <div className="product-grid">
            {featured.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        )}
      </section>

      {/* ---------------- WHY US ---------------- */}
      <section className="page-section">
        <div className="section-head">
          <div>
            <span className="eyebrow">Why VoltGadgets</span>
            <h2>Shopping, simplified.</h2>
          </div>
        </div>
        <div className="why-grid">
          {whyUs.map((tile) => (
            <div className="why-tile" key={tile.title}>
              <span className="icon-wrap"><Icon name={tile.icon} size={20} /></span>
              <h3>{tile.title}</h3>
              <p>{tile.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- NEWSLETTER CTA ---------------- */}
      <div className="cta-banner">
        <div className="cta-banner-text">
          <span className="eyebrow">Stay charged</span>
          <h2>Get deals before they go live.</h2>
          <p>Join the list for early access to flash sales and new arrivals. No spam, ever.</p>
        </div>
        <form className="cta-form" onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="you@example.com" required />
          <button type="submit" className="btn-primary">Subscribe</button>
        </form>
      </div>
    </div>
  );
}
