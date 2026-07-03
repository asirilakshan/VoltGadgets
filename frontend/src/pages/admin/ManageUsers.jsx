import React, { useEffect, useMemo, useState } from "react";
import api from "../../services/api";
import Loader from "../../components/Loader";
import Icon from "../../components/Icon";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/users");
      setUsers(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUser = async (id) => {
    if (!window.confirm("Remove this customer? This can't be undone.")) return;
    await api.delete(`/users/${id}`);
    fetchUsers();
  };

  const toggleRole = async (user) => {
    const role = user.role === "admin" ? "customer" : "admin";
    await api.put(`/users/${user._id}`, { role });
    fetchUsers();
  };

  const initials = (name) =>
    name?.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();

  const filtered = useMemo(
    () => users.filter((u) => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())),
    [users, search]
  );

  const customerCount = users.filter((u) => u.role === "customer").length;
  const adminCount = users.filter((u) => u.role === "admin").length;

  if (loading) return <Loader />;

  return (
    <div className="admin-page">
      <div className="admin-page-head">
        <h2>Manage Customers</h2>
        <p>{customerCount} customers · {adminCount} admins</p>
      </div>

      <div className="filter-bar">
        <div className="search-mini">
          <Icon name="search" size={15} />
          <input placeholder="Search by name or email…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="table-scroll">
        <table className="admin-table">
          <thead>
            <tr><th>Customer</th><th>Phone</th><th>Location</th><th>Role</th><th>Joined</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u._id}>
                <td>
                  <div className="user-cell">
                    <span className="avatar-pill">{initials(u.name)}</span>
                    <div>
                      <div style={{ fontWeight: 700 }}>{u.name}</div>
                      <div style={{ fontSize: "0.76rem", color: "var(--text-muted)" }}>{u.email}</div>
                    </div>
                  </div>
                </td>
                <td className="mono">{u.phone || "—"}</td>
                <td>{u.address?.city ? `${u.address.city}, ${u.address.country}` : "—"}</td>
                <td><span className={`role-pill ${u.role}`}>{u.role}</span></td>
                <td className="mono">{new Date(u.createdAt).toLocaleDateString()}</td>
                <td>
                  <div className="row-actions">
                    <button className="icon-btn" onClick={() => toggleRole(u)} title={u.role === "admin" ? "Demote to customer" : "Promote to admin"}>
                      <Icon name={u.role === "admin" ? "users" : "shield"} size={14} />
                    </button>
                    <button className="icon-btn danger-btn" onClick={() => deleteUser(u._id)} aria-label="Delete">
                      <Icon name="trash" size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={6} className="empty-table-state">No customers match your search.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
