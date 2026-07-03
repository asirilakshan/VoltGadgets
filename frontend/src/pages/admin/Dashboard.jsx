import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import Loader from "../../components/Loader";
import Icon from "../../components/Icon";

const statusClass = (status) => status.toLowerCase().replace(/\s+/g, "-");

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const { data } = await api.get("/reports/summary");
        setSummary(data);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || "Couldn't load dashboard data. Please check your connection and try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchSummary();
  }, []);

  if (loading) return <Loader />;
  if (error) {
    return (
      <div className="admin-page">
        <p className="error-msg">{error}</p>
      </div>
    );
  }
  if (!summary) return null;

  const { totals, revenueByMonth, statusCounts, lowStockProducts, recentOrders } = summary;
  const maxRevenue = Math.max(...revenueByMonth.map((m) => m.revenue), 1);
  const statusEntries = Object.entries(statusCounts);
  const maxStatusCount = Math.max(...statusEntries.map(([, c]) => c), 1);

  return (
    <div className="admin-page">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-top">
            <span className="icon-wrap"><Icon name="dollar" size={18} /></span>
            <span className="stat-delta up"><Icon name="trendUp" size={13} /> revenue</span>
          </div>
          <h3>${totals.revenue.toFixed(2)}</h3>
          <p>Total revenue</p>
        </div>
        <div className="stat-card">
          <div className="stat-top">
            <span className="icon-wrap"><Icon name="cart" size={18} /></span>
          </div>
          <h3>{totals.orders}</h3>
          <p>Total orders</p>
        </div>
        <div className="stat-card">
          <div className="stat-top">
            <span className="icon-wrap"><Icon name="users" size={18} /></span>
          </div>
          <h3>{totals.customers}</h3>
          <p>Customers</p>
        </div>
        <div className="stat-card">
          <div className="stat-top">
            <span className="icon-wrap"><Icon name="box" size={18} /></span>
          </div>
          <h3>{totals.products}</h3>
          <p>Products listed</p>
        </div>
      </div>

      <div className="admin-grid-2">
        <div className="panel">
          <div className="panel-head">
            <div>
              <span className="eyebrow">Last 6 months</span>
              <h3>Revenue overview</h3>
            </div>
          </div>
          <svg viewBox="0 0 560 220" width="100%" height="220" role="img" aria-label="Revenue by month bar chart">
            {revenueByMonth.map((m, i) => {
              const barWidth = 48;
              const gap = (560 - barWidth * revenueByMonth.length) / (revenueByMonth.length + 1);
              const x = gap + i * (barWidth + gap);
              const barHeight = Math.max((m.revenue / maxRevenue) * 160, 3);
              const y = 180 - barHeight;
              return (
                <g key={m.key}>
                  <rect x={x} y={y} width={barWidth} height={barHeight} rx={8} fill="var(--circuit)" opacity={i === revenueByMonth.length - 1 ? 1 : 0.45} />
                  <text x={x + barWidth / 2} y={200} textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono, monospace" fill="var(--text-muted)">
                    {m.label}
                  </text>
                  <text x={x + barWidth / 2} y={y - 8} textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="var(--text)">
                    {m.revenue > 0 ? `$${Math.round(m.revenue)}` : ""}
                  </text>
                </g>
              );
            })}
            <line x1="0" y1="180" x2="560" y2="180" stroke="var(--line)" strokeWidth="1" />
          </svg>
        </div>

        <div className="panel">
          <div className="panel-head">
            <div>
              <span className="eyebrow">Pipeline</span>
              <h3>Orders by status</h3>
            </div>
          </div>
          <div className="bar-list">
            {statusEntries.map(([status, count]) => (
              <div className="bar-row" key={status}>
                <span className="bar-label">{status}</span>
                <span className="bar-track">
                  <span className="bar-fill" style={{ width: `${(count / maxStatusCount) * 100}%` }} />
                </span>
                <span className="bar-value">{count}</span>
              </div>
            ))}
            {statusEntries.length === 0 && <p style={{ color: "var(--text-muted)", fontSize: "0.86rem" }}>No orders yet.</p>}
          </div>
        </div>
      </div>

      <div className="admin-grid-2">
        <div className="panel">
          <div className="panel-head">
            <div>
              <span className="eyebrow">Latest activity</span>
              <h3>Recent orders</h3>
            </div>
            <Link to="/admin/orders" className="view-all">View all <Icon name="arrowRight" size={14} /></Link>
          </div>
          <div className="table-scroll">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Customer</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((o) => (
                  <tr key={o._id}>
                    <td><Link className="order-id-link" to={`/admin/orders`}>#{o._id.slice(-6).toUpperCase()}</Link></td>
                    <td>{o.user?.name || "—"}</td>
                    <td className="mono">${o.totalPrice.toFixed(2)}</td>
                    <td><span className={`status-pill ${statusClass(o.orderStatus)}`}>{o.orderStatus}</span></td>
                  </tr>
                ))}
                {recentOrders.length === 0 && (
                  <tr><td colSpan={4} className="empty-table-state">No orders yet.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="panel">
          <div className="panel-head">
            <div>
              <span className="eyebrow">Restock soon</span>
              <h3>Low stock alerts</h3>
            </div>
            <Link to="/admin/products" className="view-all">Manage <Icon name="arrowRight" size={14} /></Link>
          </div>
          <div className="low-stock-list">
            {lowStockProducts.map((p) => (
              <div className="low-stock-row" key={p._id}>
                <span>{p.name}</span>
                <span className="stock-count">{p.stock} left</span>
              </div>
            ))}
            {lowStockProducts.length === 0 && <p style={{ color: "var(--text-muted)", fontSize: "0.86rem" }}>All stock levels healthy.</p>}
          </div>
        </div>
      </div>

      <div className="admin-page-head" style={{ marginTop: 8 }}>
        <h2>Quick actions</h2>
      </div>
      <div className="admin-links">
        <Link to="/admin/products" className="admin-link-card">
          <span className="icon-wrap"><Icon name="box" size={18} /></span> Manage Products
        </Link>
        <Link to="/admin/orders" className="admin-link-card">
          <span className="icon-wrap"><Icon name="cart" size={18} /></span> Manage Orders
        </Link>
        <Link to="/admin/deliveries" className="admin-link-card">
          <span className="icon-wrap"><Icon name="truck" size={18} /></span> Manage Deliveries
        </Link>
        <Link to="/admin/users" className="admin-link-card">
          <span className="icon-wrap"><Icon name="users" size={18} /></span> Manage Customers
        </Link>
        <Link to="/admin/payments" className="admin-link-card">
          <span className="icon-wrap"><Icon name="card" size={18} /></span> View Payments
        </Link>
        <Link to="/admin/reports" className="admin-link-card">
          <span className="icon-wrap"><Icon name="barChart" size={18} /></span> Generate Reports
        </Link>
      </div>
    </div>
  );
}
