import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useCart } from "../context/CartContext";
import Icon from "../components/Icon";

const paymentMethods = [
  { value: "Cash on Delivery", icon: "dollar", desc: "Pay when your order arrives" },
  { value: "Card", icon: "card", desc: "Visa, Mastercard, or debit" },
  { value: "Bank Transfer", icon: "package", desc: "Transfer directly from your bank" },
];

export default function Checkout() {
  const { cart, cartTotal, fetchCart } = useCart();
  const navigate = useNavigate();
  const [shippingAddress, setShippingAddress] = useState({
    street: "", city: "", postalCode: "", country: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setShippingAddress({ ...shippingAddress, [e.target.name]: e.target.value });
  };

  const placeOrder = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const { data } = await api.post("/orders", { shippingAddress, paymentMethod });
      await fetchCart();
      navigate(`/orders/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to place order");
    } finally {
      setSubmitting(false);
    }
  };

  const shippingPrice = cartTotal > 100 ? 0 : 9.99;

  return (
    <div className="simple-page checkout-page">
      <h1>Checkout</h1>
      <form onSubmit={placeOrder} className="checkout-form">
        <h2>Shipping Address</h2>
        {error && <p className="error-msg">{error}</p>}
        <label>Street address</label>
        <input name="street" value={shippingAddress.street} onChange={handleChange} placeholder="12 Lake Road" required />
        <label>City</label>
        <input name="city" value={shippingAddress.city} onChange={handleChange} placeholder="Negombo" required />
        <label>Postal code</label>
        <input name="postalCode" value={shippingAddress.postalCode} onChange={handleChange} placeholder="11500" required />
        <label>Country</label>
        <input name="country" value={shippingAddress.country} onChange={handleChange} placeholder="Sri Lanka" required />

        <h2>Payment Method</h2>
        <div className="payment-options">
          {paymentMethods.map((m) => (
            <label key={m.value} className={`payment-option ${paymentMethod === m.value ? "selected" : ""}`}>
              <input
                type="radio"
                name="paymentMethod"
                value={m.value}
                checked={paymentMethod === m.value}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <Icon name={m.icon} size={18} />
              <span>
                <strong style={{ display: "block" }}>{m.value}</strong>
                <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 400 }}>{m.desc}</span>
              </span>
            </label>
          ))}
        </div>

        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting ? "Placing order…" : "Place Order"}
        </button>
      </form>

      <div className="order-summary">
        <h3>Order Summary</h3>
        <div className="summary-items">
          {cart.items.map((item) => (
            <div key={item.product} className="summary-row">
              <span>{item.name} × {item.quantity}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="summary-row">
          <span>Subtotal</span>
          <span>${cartTotal.toFixed(2)}</span>
        </div>
        <div className="summary-row">
          <span>Shipping</span>
          <span>{shippingPrice === 0 ? "Free" : `$${shippingPrice.toFixed(2)}`}</span>
        </div>
        <div className="summary-row total">
          <span>Total</span>
          <span>${(cartTotal + shippingPrice).toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
