import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Icon from "../components/Icon";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await register(name, email, password, phone);
      navigate(data.role === "admin" ? "/admin" : "/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-visual">
        <span className="eyebrow">Join VoltGadgets</span>
        <h2>Create your account in under a minute.</h2>
        <p>Get early access to flash deals, save your shipping details, and track every order in one place.</p>
        <ul>
          <li><span className="icon-wrap"><Icon name="zap" size={14} /></span> Early access to flash sales</li>
          <li><span className="icon-wrap"><Icon name="heart" size={14} /></span> Save favorites &amp; wishlists</li>
          <li><span className="icon-wrap"><Icon name="package" size={14} /></span> One-click reorders</li>
        </ul>
      </div>
      <div className="auth-form-side">
        <form onSubmit={submitHandler} className="auth-form">
          <span className="eyebrow">Create account</span>
          <h2>Let's get you set up</h2>
          <p className="form-sub">It only takes a minute.</p>
          {error && <p className="error-msg">{error}</p>}
          <label>Full name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" required />
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
          <label>Phone (optional)</label>
          <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+94 7X XXX XXXX" />
          <label>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" required minLength={6} />
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Creating account…" : "Register"}
          </button>
          <p className="switch-link">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
