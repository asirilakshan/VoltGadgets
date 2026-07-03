import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AdminRoute({ children }) {
  const { userInfo } = useAuth();
  return userInfo && userInfo.role === "admin" ? children : <Navigate to="/" replace />;
}
