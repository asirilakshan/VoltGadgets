import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Icon from "../components/Icon";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await login(email, password);
      navigate(data.role === "admin" ? "/admin" : "/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-visual">
        <span className="eyebrow">Welcome back</span>
        <h2>Pick up right where you left off.</h2>
        <p>Track orders, manage your wishlist, and check out faster with saved details.</p>
        <ul>
          <li><span className="icon-wrap"><Icon name="truck" size={14} /></span> Live order tracking</li>
          <li><span className="icon-wrap"><Icon name="shield" size={14} /></span> Secure, encrypted checkout</li>
          <li><span className="icon-wrap"><Icon name="refresh" size={14} /></span> Hassle-free 30-day returns</li>
        </ul>
      </div>
      <div className="auth-form-side">
        <form onSubmit={submitHandler} className="auth-form">
          <span className="eyebrow">Sign in</span>
          <h2>Welcome back</h2>
          <p className="form-sub">Enter your details to access your account.</p>
          {error && <p className="error-msg">{error}</p>}
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
          <label>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required />
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Signing in…" : "Login"}
          </button>
          <p className="switch-link">
            New here? <Link to="/register">Create an account</Link>
          </p>

        </form>
      </div>
    </div>
  );
}
