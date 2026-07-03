import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import Icon from "../components/Icon";

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, cartTotal } = useCart();
  const { userInfo } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!userInfo) {
      navigate("/login");
      return;
    }
    navigate("/checkout");
  };

  if (cart.items.length === 0) {
    return (
      <div className="simple-page">
        <div className="empty-state">
          <span className="icon-wrap"><Icon name="cart" size={32} /></span>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything yet. Let's fix that.</p>
          <Link to="/products" className="btn-primary">Browse Products</Link>
        </div>
      </div>
    );
  }

  const shipping = cartTotal > 100 ? 0 : 9.99;

  return (
    <div className="simple-page cart-page">
      <h1>Shopping Cart</h1>
      <div className="cart-layout">
        <div className="cart-list">
          {cart.items.map((item) => (
            <div key={item.product} className="cart-item">
              {item.imageUrl ? (
                <img src={item.imageUrl} alt={item.name} />
              ) : (
                <div className="image-placeholder small">{item.name.charAt(0)}</div>
              )}
              <div className="cart-item-info">
                <h4>{item.name}</h4>
                <p>${item.price.toFixed(2)} each</p>
              </div>
              <select
                value={item.quantity}
                onChange={(e) => updateQuantity(item.product, Number(e.target.value))}
              >
                {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>Qty: {n}</option>
                ))}
              </select>
              <p className="line-total">${(item.price * item.quantity).toFixed(2)}</p>
              <button className="remove-btn" onClick={() => removeFromCart(item.product)} aria-label="Remove item">
                <Icon name="trash" size={15} />
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>${(cartTotal + shipping).toFixed(2)}</span>
          </div>
          <button className="btn-primary btn-block" onClick={handleCheckout} style={{ marginTop: 16 }}>
            Proceed to Checkout <Icon name="arrowRight" size={16} />
          </button>
          <Link to="/products" style={{ display: "block", textAlign: "center", marginTop: 14, fontSize: "0.86rem", color: "var(--text-muted)" }}>
            ← Continue shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
