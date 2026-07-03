import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import Icon from "./Icon";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { userInfo } = useAuth();
  const navigate = useNavigate();
  const [imgFailed, setImgFailed] = useState(false);
  const finalPrice = product.discountPrice > 0 ? product.discountPrice : product.price;
  const discountPct = product.discountPrice > 0 ? Math.round(100 - (product.discountPrice / product.price) * 100) : 0;
  const rating = product.rating || 0;

  const handleQuickAdd = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.stock === 0) return;
    if (!userInfo) {
      navigate("/login");
      return;
    }
    try {
      await addToCart(product._id, 1);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="product-card">
      <Link to={`/products/${product._id}`} className="product-image-wrap">
        {product.imageUrl && !imgFailed ? (
          <img src={product.imageUrl} alt={product.name} onError={() => setImgFailed(true)} />
        ) : (
          <div className="image-placeholder">{product.name.charAt(0)}</div>
        )}
        <div className="tag-row">
          {discountPct > 0 && <span className="discount-tag">-{discountPct}%</span>}
          {product.stock > 0 && product.stock <= 5 && <span className="stock-tag low">Only {product.stock} left</span>}
        </div>
        <button className="quick-add" onClick={handleQuickAdd} aria-label="Quick add to cart" disabled={product.stock === 0}>
          <Icon name="cart" size={16} />
        </button>
      </Link>
      <div className="product-info">
        <p className="brand">{product.brand}</p>
        <Link to={`/products/${product._id}`}>
          <h3>{product.name}</h3>
        </Link>
        {rating > 0 && (
          <div className="rating-row">
            <span className="stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Icon key={i} name="star" size={12} filled={i < Math.round(rating)} />
              ))}
            </span>
            <span>{rating.toFixed(1)} ({product.numReviews || 0})</span>
          </div>
        )}
        <div className="price-row">
          <span className="price">${finalPrice.toFixed(2)}</span>
          {product.discountPrice > 0 && <span className="old-price">${product.price.toFixed(2)}</span>}
        </div>
        <p className={`stock ${product.stock > 0 ? "in" : "out"}`}>
          {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
        </p>
      </div>
    </div>
  );
}
