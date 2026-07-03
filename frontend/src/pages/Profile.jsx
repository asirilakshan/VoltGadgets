import React, { useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import Icon from "../components/Icon";

export default function Profile() {
  const { userInfo, updateUserInfo } = useAuth();
  const [name, setName] = useState(userInfo?.name || "");
  const [phone, setPhone] = useState(userInfo?.phone || "");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const initials = (n) => n?.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();

  const submitHandler = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    try {
      const payload = { name, phone };
      if (password) payload.password = password;
      const { data } = await api.put("/auth/profile", payload);
      updateUserInfo(data);
      setMessage("Profile updated successfully");
      setPassword("");
    } catch (err) {
      setError(err.response?.data?.message || "Update failed");
    }
  };

  return (
    <div className="simple-page" style={{ display: "flex", justifyContent: "center" }}>
      <form onSubmit={submitHandler} className="auth-form">
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
          <span className="avatar-pill" style={{ width: 48, height: 48, fontSize: "1.1rem" }}>{initials(userInfo?.name)}</span>
          <div>
            <span className="eyebrow">My account</span>
            <h2 style={{ marginTop: 4 }}>{userInfo?.name}</h2>
          </div>
        </div>
        {message && <p className="success-msg"><Icon name="checkCircle" size={14} /> {message}</p>}
        {error && <p className="error-msg">{error}</p>}
        <label>Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} />
        <label>Email</label>
        <input value={userInfo?.email} disabled />
        <label>Phone</label>
        <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+94 7X XXX XXXX" />
        <label>New password (leave blank to keep current)</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
        <button type="submit" className="btn-primary">Update Profile</button>
      </form>
    </div>
  );
}
