import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import Loader from "../components/Loader";
import Icon from "../components/Icon";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const [imgFailed, setImgFailed] = useState(false);
  const { userInfo } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
        setQuantity(1);
        setImgFailed(false);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
    window.scrollTo({ top: 0 });
  }, [id]);

  const handleAddToCart = async () => {
    if (!userInfo) {
      navigate("/login");
      return;
    }
    await addToCart(product._id, quantity);
    setMessage("Added to cart!");
    setTimeout(() => setMessage(""), 2000);
  };

  if (loading) return <Loader />;
  if (!product) return <div className="simple-page"><p>Product not found.</p></div>;

  const finalPrice = product.discountPrice > 0 ? product.discountPrice : product.price;
  const discountPct = product.discountPrice > 0 ? Math.round(100 - (product.discountPrice / product.price) * 100) : 0;
  const specs = Object.entries(product.specifications || {});

  return (
    <div className="simple-page">
      <div style={{ marginBottom: 20, fontSize: "0.84rem", color: "var(--text-muted)" }}>
        <Link to="/products">Products</Link> <Icon name="chevronRight" size={12} /> <Link to={`/products?category=${encodeURIComponent(product.category)}`}>{product.category}</Link> <Icon name="chevronRight" size={12} /> <span>{product.name}</span>
      </div>

      <div className="product-details">
        <div className="product-details-image">
          {product.imageUrl && !imgFailed ? (
            <img src={product.imageUrl} alt={product.name} onError={() => setImgFailed(true)} />
          ) : (
            <div className="image-placeholder large">{product.name.charAt(0)}</div>
          )}
        </div>
        <div className="product-details-info">
          <p className="brand">{product.brand}</p>
          <h1>{product.name}</h1>
          <span className="category-tag"><Icon name="grid" size={13} /> {product.category}</span>

          {product.rating > 0 && (
            <div className="rating-row" style={{ marginBottom: 6 }}>
              <span className="stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Icon key={i} name="star" size={14} filled={i < Math.round(product.rating)} />
                ))}
              </span>
              <span>{product.rating.toFixed(1)} ({product.numReviews} reviews)</span>
            </div>
          )}

          <div className="price-row large">
            <span className="price">${finalPrice.toFixed(2)}</span>
            {product.discountPrice > 0 && (
              <>
                <span className="old-price">${product.price.toFixed(2)}</span>
                <span className="discount-tag">Save {discountPct}%</span>
              </>
            )}
          </div>

          <p className="description">{product.description}</p>

          {specs.length > 0 && (
            <div className="spec-list">
              {specs.map(([key, value]) => (
                <div className="spec-row" key={key}>
                  <span>{key}</span>
                  <span>{value}</span>
                </div>
              ))}
            </div>
          )}

          <p className={`stock ${product.stock > 0 ? "in" : "out"}`}>
            {product.stock > 0 ? `${product.stock} in stock — ships within 24h` : "Out of stock"}
          </p>

          {product.stock > 0 && (
            <div className="add-cart-row">
              <select value={quantity} onChange={(e) => setQuantity(Number(e.target.value))}>
                {Array.from({ length: Math.min(product.stock, 10) }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>Qty: {n}</option>
                ))}
              </select>
              <button className="btn-primary" onClick={handleAddToCart}>
                <Icon name="cart" size={17} /> Add to Cart
              </button>
            </div>
          )}
          {message && <p className="success-msg">{message}</p>}
        </div>
      </div>
    </div>
  );
}
