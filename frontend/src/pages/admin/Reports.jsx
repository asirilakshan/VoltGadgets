import React, { useEffect, useState } from "react";
import api from "../../services/api";
import Loader from "../../components/Loader";
import Icon from "../../components/Icon";

const PAYMENT_COLORS = {
  Card: "var(--circuit)",
  "Cash on Delivery": "var(--warning)",
  "Bank Transfer": "var(--success)",
};

export default function Reports() {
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
        setError(err.response?.data?.message || "Couldn't load report data. Please check your connection and try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchSummary();
  }, []);

  const exportCsv = () => {
    if (!summary) return;
    const rows = [
      ["Report", "VoltGadgets Sales Summary"],
      ["Generated", new Date().toLocaleString()],
      [],
      ["Metric", "Value"],
      ["Total Revenue", summary.totals.revenue.toFixed(2)],
      ["Total Orders", summary.totals.orders],
      ["Total Customers", summary.totals.customers],
      ["Total Products", summary.totals.products],
      ["Average Order Value", summary.totals.avgOrderValue.toFixed(2)],
      [],
      ["Month", "Revenue", "Orders"],
      ...summary.revenueByMonth.map((m) => [m.label, m.revenue.toFixed(2), m.orders]),
      [],
      ["Top Product", "Units Sold", "Revenue"],
      ...summary.topProducts.map((p) => [p.name, p.quantity, p.revenue.toFixed(2)]),
    ];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `voltgadgets-report-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  if (loading) return <Loader />;
  if (error) {
    return (
      <div className="admin-page">
        <p className="error-msg">{error}</p>
      </div>
    );
  }
  if (!summary) return null;

  const { totals, revenueByMonth, statusCounts, topProducts, lowStockProducts, paymentMethodCounts } = summary;
  const maxRevenue = Math.max(...revenueByMonth.map((m) => m.revenue), 1);
  const maxQty = Math.max(...topProducts.map((p) => p.quantity), 1);
  const totalPayments = Object.values(paymentMethodCounts).reduce((s, v) => s + v, 0) || 1;
  const statusEntries = Object.entries(statusCounts);
  const maxStatusCount = Math.max(...statusEntries.map(([, c]) => c), 1);

  return (
    <div className="admin-page">
      <div className="admin-page-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div>
          <h2>Reports &amp; Insights</h2>
          <p>Sales performance across the full order history</p>
        </div>
        <div className="export-row" style={{ marginBottom: 0 }}>
          <button className="btn-ghost btn-sm" onClick={() => window.print()}>
            <Icon name="download" size={15} /> Print
          </button>
          <button className="btn-primary btn-sm" onClick={exportCsv}>
            <Icon name="download" size={15} /> Export CSV
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-top"><span className="icon-wrap"><Icon name="dollar" size={18} /></span></div>
          <h3>${totals.revenue.toFixed(2)}</h3>
          <p>Total revenue</p>
        </div>
        <div className="stat-card">
          <div className="stat-top"><span className="icon-wrap"><Icon name="cart" size={18} /></span></div>
          <h3>{totals.orders}</h3>
          <p>Total orders</p>
        </div>
        <div className="stat-card">
          <div className="stat-top"><span className="icon-wrap"><Icon name="trendUp" size={18} /></span></div>
          <h3>${totals.avgOrderValue.toFixed(2)}</h3>
          <p>Avg. order value</p>
        </div>
        <div className="stat-card">
          <div className="stat-top"><span className="icon-wrap"><Icon name="users" size={18} /></span></div>
          <h3>{totals.customers}</h3>
          <p>Customers</p>
        </div>
      </div>

      <div className="reports-grid">
        <div className="chart-card">
          <div className="panel-head">
            <div>
              <span className="eyebrow">Last 6 months</span>
              <h3>Revenue &amp; order volume</h3>
            </div>
          </div>
          <svg viewBox="0 0 620 240" width="100%" height="240" role="img" aria-label="Revenue by month">
            {revenueByMonth.map((m, i) => {
              const barWidth = 56;
              const gap = (620 - barWidth * revenueByMonth.length) / (revenueByMonth.length + 1);
              const x = gap + i * (barWidth + gap);
              const barHeight = Math.max((m.revenue / maxRevenue) * 170, 3);
              const y = 195 - barHeight;
              return (
                <g key={m.key}>
                  <rect x={x} y={y} width={barWidth} height={barHeight} rx={9} fill="var(--circuit)" opacity={i === revenueByMonth.length - 1 ? 1 : 0.42} />
                  <text x={x + barWidth / 2} y={215} textAnchor="middle" fontSize="12" fontFamily="JetBrains Mono, monospace" fill="var(--text-muted)">{m.label}</text>
                  <text x={x + barWidth / 2} y={y - 10} textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono, monospace" fill="var(--text)">{m.revenue > 0 ? `$${Math.round(m.revenue)}` : ""}</text>
                  <text x={x + barWidth / 2} y={y - 24} textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="var(--text-muted)">{m.orders > 0 ? `${m.orders} ord` : ""}</text>
                </g>
              );
            })}
            <line x1="0" y1="195" x2="620" y2="195" stroke="var(--line)" strokeWidth="1" />
          </svg>
          <div className="chart-legend">
            <span className="legend-item"><span className="dot" style={{ background: "var(--circuit)" }} /> Monthly revenue</span>
          </div>
        </div>

        <div className="panel">
          <div className="panel-head">
            <div>
              <span className="eyebrow">Best sellers</span>
              <h3>Top products</h3>
            </div>
          </div>
          <div className="top-products-list">
            {topProducts.map((p, i) => (
              <div className="top-product-row" key={p.name + i}>
                <span className="rank">{i + 1}</span>
                {p.imageUrl ? <img src={p.imageUrl} alt={p.name} style={{ width: 32, height: 32, borderRadius: 8, objectFit: "cover" }} /> : <span className="ph thumb-cell" />}
                <div className="info">
                  <strong>{p.name}</strong>
                  <span>{p.quantity} sold · ${p.revenue.toFixed(2)}</span>
                </div>
              </div>
            ))}
            {topProducts.length === 0 && <p style={{ color: "var(--text-muted)", fontSize: "0.86rem" }}>No sales recorded yet.</p>}
          </div>
        </div>
      </div>

      <div className="reports-grid">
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
          </div>
        </div>

        <div className="panel">
          <div className="panel-head">
            <div>
              <span className="eyebrow">Checkout</span>
              <h3>Payment methods</h3>
            </div>
          </div>
          <div className="bar-list">
            {Object.entries(paymentMethodCounts).map(([method, count]) => (
              <div className="bar-row" key={method}>
                <span className="bar-label">{method}</span>
                <span className="bar-track">
                  <span className="bar-fill" style={{ width: `${(count / totalPayments) * 100}%`, background: PAYMENT_COLORS[method] || "var(--circuit)" }} />
                </span>
                <span className="bar-value">{count}</span>
              </div>
            ))}
            {Object.keys(paymentMethodCounts).length === 0 && <p style={{ color: "var(--text-muted)", fontSize: "0.86rem" }}>No payments recorded yet.</p>}
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="panel-head">
          <div>
            <span className="eyebrow">Inventory</span>
            <h3>Low stock watchlist</h3>
          </div>
        </div>
        <div className="low-stock-list">
          {lowStockProducts.map((p) => (
            <div className="low-stock-row" key={p._id}>
              <span>{p.name}</span>
              <span className="stock-count">{p.stock} left</span>
            </div>
          ))}
          {lowStockProducts.length === 0 && <p style={{ color: "var(--text-muted)", fontSize: "0.86rem" }}>All stock levels are healthy.</p>}
        </div>
      </div>
    </div>
  );
}
