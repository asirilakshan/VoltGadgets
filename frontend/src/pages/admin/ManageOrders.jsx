import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import Loader from "../../components/Loader";
import Icon from "../../components/Icon";

const statuses = ["Processing", "Confirmed", "Shipped", "Out for Delivery", "Delivered", "Cancelled"];
const statusClass = (status) => status.toLowerCase().replace(/\s+/g, "-");

export default function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/orders");
      setOrders(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (id, orderStatus) => {
    await api.put(`/orders/${id}/status`, { orderStatus });
    fetchOrders();
  };

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const matchesSearch =
        o._id.toLowerCase().includes(search.toLowerCase()) ||
        (o.user?.name || "").toLowerCase().includes(search.toLowerCase()) ||
        (o.user?.email || "").toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "All" || o.orderStatus === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

  if (loading) return <Loader />;

  return (
    <div className="admin-page">
      <div className="admin-page-head">
        <h2>Manage Orders</h2>
        <p>{orders.length} orders placed so far</p>
      </div>

      <div className="filter-bar">
        <div className="search-mini">
          <Icon name="search" size={15} />
          <input placeholder="Search by order ID or customer…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="select-mini">
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="All">All statuses</option>
            {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="table-scroll">
        <table className="admin-table">
          <thead>
            <tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Payment</th><th>Status</th><th>Update</th></tr>
          </thead>
          <tbody>
            {filtered.map((order) => (
              <tr key={order._id}>
                <td>
                  <Link className="order-id-link" to={`/orders/${order._id}`}>#{order._id.slice(-8).toUpperCase()}</Link>
                  <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>
                    {new Date(order.createdAt).toLocaleDateString()}
                  </div>
                </td>
                <td>
                  <div style={{ fontWeight: 700 }}>{order.user?.name || "N/A"}</div>
                  <div style={{ fontSize: "0.76rem", color: "var(--text-muted)" }}>{order.user?.email}</div>
                </td>
                <td className="mono">{order.items.reduce((s, i) => s + i.quantity, 0)} pcs</td>
                <td className="mono">${order.totalPrice.toFixed(2)}</td>
                <td><span className={`status-pill ${order.paymentStatus === "Paid" ? "completed" : order.paymentStatus === "Failed" ? "failed" : "pending"}`}>{order.paymentStatus}</span></td>
                <td><span className={`status-pill ${statusClass(order.orderStatus)}`}>{order.orderStatus}</span></td>
                <td>
                  <select value={order.orderStatus} onChange={(e) => updateStatus(order._id, e.target.value)}>
                    {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={7} className="empty-table-state">No orders match your filters.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
