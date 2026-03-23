// components/Dashboard.jsx
import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

export default function Dashboard() {
  const { user } = useAuth();

  // Redirect based on role
  if (user?.role === "admin" || user?.role === "super_admin") {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return <Navigate to="/dashboard/home" replace />;
}