import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import Loader from "../../components/Loader";
import Icon from "../../components/Icon";

const deliveryStatuses = ["Confirmed", "Shipped", "Out for Delivery", "Delivered"];
const statusClass = (s) => s.toLowerCase().replace(/\s+/g, "-");

const toDateInput = (d) => (d ? new Date(d).toISOString().slice(0, 10) : "");

export default function ManageDeliveries() {
  const [deliveries, setDeliveries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [edits, setEdits] = useState({});
  const [savingId, setSavingId] = useState(null);
  const [statusFilter, setStatusFilter] = useState("All");

  const fetchDeliveries = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/orders/deliveries/all");
      setDeliveries(data);
      const nextEdits = {};
      data.forEach((o) => {
        nextEdits[o._id] = {
          trackingNumber: o.trackingNumber || "",
          courier: o.courier || "",
          estimatedDelivery: toDateInput(o.estimatedDelivery),
          orderStatus: o.orderStatus,
        };
      });
      setEdits(nextEdits);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDeliveries();
  }, []);

  const handleField = (id, field, value) => {
    setEdits((prev) => ({ ...prev, [id]: { ...prev[id], [field]: value } }));
  };

  const saveDelivery = async (id) => {
    setSavingId(id);
    try {
      await api.put(`/orders/${id}/delivery`, edits[id]);
      await fetchDeliveries();
    } catch (error) {
      console.error(error);
    } finally {
      setSavingId(null);
    }
  };

  const filtered = statusFilter === "All" ? deliveries : deliveries.filter((d) => d.orderStatus === statusFilter);

  if (loading) return <Loader />;

  return (
    <div className="admin-page">
      <div className="admin-page-head">
        <h2>Manage Deliveries</h2>
        <p>Track couriers and update delivery status for confirmed orders</p>
      </div>

      <div className="filter-bar">
        <div className="select-mini">
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="All">All delivery stages</option>
            {deliveryStatuses.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {filtered.length === 0 && (
        <div className="panel empty-table-state">No orders are currently in the delivery pipeline.</div>
      )}

      {filtered.map((order) => {
        const edit = edits[order._id] || {};
        return (
          <div className="delivery-card" key={order._id}>
            <div className="delivery-card-head">
              <div>
                <h4>
                  <Link className="order-id-link" to={`/orders/${order._id}`}>#{order._id.slice(-8).toUpperCase()}</Link>
                  {"  "}— {order.user?.name || "N/A"}
                </h4>
                <div className="meta">
                  {order.shippingAddress?.city}, {order.shippingAddress?.country} · {order.items.reduce((s, i) => s + i.quantity, 0)} item(s) · ${order.totalPrice.toFixed(2)}
                </div>
              </div>
              <span className={`status-pill ${statusClass(order.orderStatus)}`}>{order.orderStatus}</span>
            </div>

            <div className="delivery-fields">
              <div>
                <label>Courier</label>
                <input
                  placeholder="e.g. SwiftPost"
                  value={edit.courier}
                  onChange={(e) => handleField(order._id, "courier", e.target.value)}
                />
              </div>
              <div>
                <label>Tracking number</label>
                <input
                  placeholder="e.g. SW1042938"
                  value={edit.trackingNumber}
                  onChange={(e) => handleField(order._id, "trackingNumber", e.target.value)}
                />
              </div>
              <div>
                <label>Estimated delivery</label>
                <input
                  type="date"
                  value={edit.estimatedDelivery}
                  onChange={(e) => handleField(order._id, "estimatedDelivery", e.target.value)}
                />
              </div>
              <div>
                <label>Delivery status</label>
                <select value={edit.orderStatus} onChange={(e) => handleField(order._id, "orderStatus", e.target.value)}>
                  {deliveryStatuses.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <button className="btn-secondary btn-sm" disabled={savingId === order._id} onClick={() => saveDelivery(order._id)}>
                  <Icon name="check" size={14} />
                  {savingId === order._id ? "Saving…" : "Save"}
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
