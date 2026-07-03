import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";
import Loader from "../components/Loader";
import Icon from "../components/Icon";

const trackSteps = ["Processing", "Confirmed", "Shipped", "Out for Delivery", "Delivered"];
const stepIcons = ["package", "checkCircle", "box", "truck", "checkCircle"];

export default function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const { data } = await api.get(`/orders/${id}`);
        setOrder(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  if (loading) return <Loader />;
  if (!order) return <div className="simple-page"><p>Order not found.</p></div>;

  const isCancelled = order.orderStatus === "Cancelled";
  const currentIndex = trackSteps.indexOf(order.orderStatus);

  return (
    <div className="simple-page order-details-page">
      <div style={{ marginBottom: 16 }}>
        <Link to="/orders" style={{ fontSize: "0.86rem", color: "var(--text-muted)" }}>← Back to my orders</Link>
      </div>

      <div className="order-details-card">
        <div className="order-details-head">
          <div>
            <h2>Order #{order._id.slice(-8).toUpperCase()}</h2>
            <p className="order-meta">Placed on {new Date(order.createdAt).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })}</p>
          </div>
          <span className={`status-pill ${order.orderStatus.toLowerCase().replace(/ /g, "-")}`}>{order.orderStatus}</span>
        </div>

        {isCancelled ? (
          <div className="error-msg" style={{ marginTop: 16 }}>This order was cancelled.</div>
        ) : (
          <div className="order-track">
            {trackSteps.map((step, i) => (
              <div key={step} className={`track-step ${i < currentIndex ? "done" : i === currentIndex ? "current" : ""}`}>
                <span className="track-dot"><Icon name={stepIcons[i]} size={13} /></span>
                <span>{step}</span>
              </div>
            ))}
          </div>
        )}

        {(order.trackingNumber || order.courier) && (
          <div className="spec-list" style={{ marginTop: 24 }}>
            {order.courier && <div className="spec-row"><span>Courier</span><span>{order.courier}</span></div>}
            {order.trackingNumber && <div className="spec-row"><span>Tracking #</span><span className="mono">{order.trackingNumber}</span></div>}
            {order.estimatedDelivery && <div className="spec-row"><span>Estimated delivery</span><span>{new Date(order.estimatedDelivery).toLocaleDateString()}</span></div>}
          </div>
        )}
      </div>

      <div className="order-details-card">
        <h3>Shipping Address</h3>
        <p style={{ color: "var(--text-muted)" }}>
          {order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.postalCode}, {order.shippingAddress.country}
        </p>
        <h3 style={{ marginTop: 18 }}>Payment</h3>
        <p style={{ color: "var(--text-muted)" }}>{order.paymentMethod} — {order.paymentStatus}</p>
      </div>

      <div className="order-details-card">
        <h3>Items</h3>
        <div className="order-items-list">
          {order.items.map((item) => (
            <div key={item.product} className="cart-item" style={{ gridTemplateColumns: "56px 1fr auto" }}>
              {item.imageUrl ? <img src={item.imageUrl} alt={item.name} /> : <div className="image-placeholder small">{item.name.charAt(0)}</div>}
              <div className="cart-item-info">
                <h4>{item.name}</h4>
                <p>Qty {item.quantity} × ${item.price.toFixed(2)}</p>
              </div>
              <p className="line-total">${(item.price * item.quantity).toFixed(2)}</p>
            </div>
          ))}
        </div>

        <div className="spec-list" style={{ marginTop: 18 }}>
          <div className="spec-row"><span>Items price</span><span>${order.itemsPrice.toFixed(2)}</span></div>
          <div className="spec-row"><span>Shipping</span><span>{order.shippingPrice === 0 ? "Free" : `$${order.shippingPrice.toFixed(2)}`}</span></div>
        </div>
        <div className="summary-row total"><span>Total</span><span>${order.totalPrice.toFixed(2)}</span></div>
      </div>
    </div>
  );
}
