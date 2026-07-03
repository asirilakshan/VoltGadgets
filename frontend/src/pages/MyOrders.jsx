import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import Loader from "../components/Loader";
import Icon from "../components/Icon";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await api.get("/orders/myorders");
        setOrders(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="simple-page orders-page">
      <h1>My Orders</h1>
      {orders.length === 0 ? (
        <div className="empty-state">
          <span className="icon-wrap"><Icon name="package" size={32} /></span>
          <h2>No orders yet</h2>
          <p>When you place an order, it'll show up here.</p>
          <Link to="/products" className="btn-primary">Start Shopping</Link>
        </div>
      ) : (
        <div className="table-scroll">
          <table className="orders-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Date</th>
                <th>Items</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td className="order-id-link">#{order._id.slice(-8).toUpperCase()}</td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td className="mono">{order.items.reduce((s, i) => s + i.quantity, 0)} pcs</td>
                  <td className="mono">${order.totalPrice.toFixed(2)}</td>
                  <td>{order.paymentStatus}</td>
                  <td><span className={`status-pill ${order.orderStatus.toLowerCase().replace(/ /g, "-")}`}>{order.orderStatus}</span></td>
                  <td>
                    <Link to={`/orders/${order._id}`} className="btn-ghost btn-sm">View <Icon name="arrowRight" size={14} /></Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
