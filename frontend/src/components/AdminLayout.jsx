import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Icon from "./Icon";

const navItems = [
  { to: "/admin", end: true, icon: "grid", label: "Dashboard" },
  { to: "/admin/products", icon: "box", label: "Products" },
  { to: "/admin/orders", icon: "cart", label: "Orders" },
  { to: "/admin/deliveries", icon: "truck", label: "Deliveries" },
  { to: "/admin/users", icon: "users", label: "Customers" },
  { to: "/admin/payments", icon: "card", label: "Payments" },
  { to: "/admin/reports", icon: "barChart", label: "Reports" },
];

export default function AdminLayout() {
  const { userInfo, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const initials = (name) =>
    name
      ?.split(" ")
      .map((p) => p[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <img src="/images/brand/logo-mark.svg" alt="VoltGadgets" />
          <span className="brand-text">
            VoltGadgets
            <small>ADMIN CONSOLE</small>
          </span>
        </div>

        <nav className="admin-nav">
          <span className="nav-section-label">Manage</span>
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end}>
              <Icon name={item.icon} size={18} />
              <span className="label-text">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          <button className="link-btn" onClick={() => { logout(); navigate("/"); }}>
            <Icon name="arrowRight" size={16} style={{ transform: "rotate(180deg)" }} />
            <span className="label-text">Back to store</span>
          </button>
          <button className="link-btn" onClick={handleLogout}>
            <Icon name="logOut" size={16} />
            <span className="label-text">Logout</span>
          </button>
        </div>
      </aside>

      <div className="admin-main">
        <div className="admin-topbar">
          <div>
            <span className="eyebrow">Admin console</span>
            <h1>Welcome back, {userInfo?.name?.split(" ")[0] || "Admin"}</h1>
          </div>
          <div className="admin-topbar-actions">
            <span className="avatar-pill" style={{ width: 36, height: 36, fontSize: "0.85rem" }}>
              {initials(userInfo?.name) || "AD"}
            </span>
          </div>
        </div>
        <Outlet />
      </div>
    </div>
  );
}
