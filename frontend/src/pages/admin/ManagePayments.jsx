import React, { useEffect, useMemo, useState } from "react";
import api from "../../services/api";
import Loader from "../../components/Loader";
import Icon from "../../components/Icon";

const statuses = ["Pending", "Completed", "Failed", "Refunded"];
const statusClass = (s) => s.toLowerCase();

export default function ManagePayments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const fetchPayments = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/payments");
      setPayments(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  const updateStatus = async (id, status) => {
    await api.put(`/payments/${id}`, { status });
    fetchPayments();
  };

  const filtered = useMemo(() => {
    return payments.filter((p) => {
      const matchesSearch = (p.user?.name || "").toLowerCase().includes(search.toLowerCase()) || (p.transactionId || "").toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "All" || p.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [payments, search, statusFilter]);

  const totalCollected = payments.filter((p) => p.status === "Completed").reduce((s, p) => s + p.amount, 0);
  const totalPending = payments.filter((p) => p.status === "Pending").reduce((s, p) => s + p.amount, 0);

  if (loading) return <Loader />;

  return (
    <div className="admin-page">
      <div className="admin-page-head">
        <h2>Payment Information</h2>
        <p>{payments.length} transactions on record</p>
      </div>

      <div className="stats-grid" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
        <div className="stat-card">
          <div className="stat-top"><span className="icon-wrap"><Icon name="dollar" size={18} /></span></div>
          <h3>${totalCollected.toFixed(2)}</h3>
          <p>Collected</p>
        </div>
        <div className="stat-card">
          <div className="stat-top"><span className="icon-wrap"><Icon name="clock" size={18} /></span></div>
          <h3>${totalPending.toFixed(2)}</h3>
          <p>Pending settlement</p>
        </div>
        <div className="stat-card">
          <div className="stat-top"><span className="icon-wrap"><Icon name="card" size={18} /></span></div>
          <h3>{payments.length}</h3>
          <p>Total transactions</p>
        </div>
      </div>

      <div className="filter-bar">
        <div className="search-mini">
          <Icon name="search" size={15} />
          <input placeholder="Search by customer or transaction ID…" value={search} onChange={(e) => setSearch(e.target.value)} />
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
            <tr><th>Transaction</th><th>Customer</th><th>Order</th><th>Amount</th><th>Method</th><th>Status</th><th>Update</th></tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p._id}>
                <td className="mono">{p.transactionId || "—"}</td>
                <td>
                  <div style={{ fontWeight: 700 }}>{p.user?.name || "N/A"}</div>
                  <div style={{ fontSize: "0.76rem", color: "var(--text-muted)" }}>{new Date(p.createdAt).toLocaleDateString()}</div>
                </td>
                <td className="mono">{p.order ? `#${p.order._id.slice(-6).toUpperCase()}` : "—"}</td>
                <td className="mono">${p.amount.toFixed(2)}</td>
                <td>{p.method}</td>
                <td><span className={`status-pill ${statusClass(p.status)}`}>{p.status}</span></td>
                <td>
                  <select value={p.status} onChange={(e) => updateStatus(p._id, e.target.value)}>
                    {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={7} className="empty-table-state">No payments match your filters.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
