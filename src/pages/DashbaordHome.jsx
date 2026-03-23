// // components/Dashboard.jsx
// import { useAuth } from "../context/AuthContext";
// import { Navigate } from "react-router-dom";
// // import UserLayout from "./layouts/UserLayout";
// // import AdminLayout from "./layouts/AdminLayout";

// export default function Dashboard() {
//   const { user } = useAuth();

//   // Redirect based on role
//   if (user?.role === "admin") {
//     return <Navigate to="/admin/dashboard" replace />;
//   }

//   return <Navigate to="/dashboard/home" replace />;
// }

// pages/user/DashboardHome.jsx
import { useAuth } from "../context/AuthContext";

export default function DashboardHome() {
  const { user } = useAuth();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user?.name}!</h1>
        <p className="text-gray-600 mt-2">Here's what's happening with your account today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-500 text-sm font-medium">Total Projects</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">12</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-500 text-sm font-medium">Active Tasks</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">8</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-500 text-sm font-medium">Completed</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">24</p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
        </div>
        <div className="p-6">
          <p className="text-gray-600">No recent activity to display.</p>
        </div>
      </div>
    </div>
  );
}