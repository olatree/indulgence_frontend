// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { AuthProvider } from "./context/AuthContext";
// import Login from "./pages/Login";
// import Dashboard from "./pages/Dashboard";
// import ProtectedRoute from "./routes/ProtectedRoute";
// import Register from "./pages/Register";
// import PublicRoute from "./routes/PublicRoute";
// import AdminDashboard from "./pages/AdminDashboard";
// import UserLayout from "./layouts/UserLayout";
// import AdminLayout from "./layouts/AdminLayout";
// import DashboardHome from "./pages/DashbaordHome";
// import CategoryManagement from "./pages/CategoryManagement";
// import ProductManagement from "./pages/ProductManagement";
// import Store from "./pages/Store";

// export default function App() {
//   return (
//     <BrowserRouter>
//       <AuthProvider>
//         <Routes>
//           <Route element={<PublicRoute />}>
//             <Route path="/" element={<Store />} />
//             <Route path="/login" element={<Login />} />
//             <Route path="/register" element={<Register />} />
//           </Route>

//           <Route element={<ProtectedRoute />}>

//              {/* User Routes */}
//             <Route element={<UserLayout />}>
//               <Route path="/dashboard/" element={<Dashboard />} />
//               <Route path="/dashboard/home" element={<DashboardHome />} />
//               {/* <Route path="/profile" element={<Profile />} />
//               <Route path="/settings" element={<Settings />} /> */}
//             </Route>

//             {/* Admin Routes */}
//             <Route element={<AdminLayout />}>
//               <Route path="/admin/dashboard" element={<AdminDashboard />} />
//               <Route path="/admin/category" element={<CategoryManagement />} />
//               <Route path="/admin/products" element={<ProductManagement />} />
//               {/* //  <Route path="/admin/users" element={<AdminUsers />} />
//               // <Route path="/admin/reports" element={<AdminReports />} />
//               // <Route path="/admin/settings" element={<AdminSettings />} />  */}
//             </Route>
//           </Route>
//         </Routes>
//       </AuthProvider>
//     </BrowserRouter>
//   );
// }


import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";

// Auth Pages
import Login from "./pages/Login";
import Register from "./pages/Register";

// Store Pages
import StoreLayout from "./layouts/StoreLayout";
import Home from "./pages/store/Home";
import Shop from "./pages/store/Shop";
import ProductDetail from "./pages/store/ProductDetail";
import Cart from "./pages/store/Cart";
import Checkout from "./pages/store/Checkout";
import OrderSuccess from "./pages/store/OrderSuccess";

// User Pages
import Dashboard from "./pages/Dashboard";
import DashboardHome from "./pages/DashbaordHome";

// Admin Pages
import AdminDashboard from "./pages/AdminDashboard";
import CategoryManagement from "./pages/CategoryManagement";
import ProductManagement from "./pages/ProductManagement";

// Layouts & Routes
import ProtectedRoute from "./routes/ProtectedRoute";
import PublicRoute from "./routes/PublicRoute";
import UserLayout from "./layouts/UserLayout";
import AdminLayout from "./layouts/AdminLayout";
import Orders from "./pages/store/Orders";
import OrderDetails from "./pages/store/OrderDetail";
import AdminOrders from "./pages/AdminOrders";
import UserManagement from "./pages/UserManagement";
import Deals from "./pages/store/Deals";
import Support from "./pages/store/Support";
import Blog from "./pages/store/Blog";
import ContactMessages from "./pages/ContaceMessages";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>
            {/* Public Store Routes */}
            <Route element={<StoreLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:slug" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/deals" element={<Deals />} />
              <Route path="/support" element={<Support />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/messages" element={<ContactMessages />} />
            </Route>

            {/* Auth Routes */}
            <Route element={<PublicRoute />}>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
            </Route>

            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
              {/* Store Checkout (requires auth) */}
              <Route element={<StoreLayout />}>
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/order-success/:orderId" element={<OrderSuccess />} />
                <Route path="/dashboard/orders" element={<Orders />} />
                <Route path="/dashboard/orders/:orderId" element={<OrderDetails />} />
              </Route>

              {/* User Routes */}
              <Route element={<UserLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/dashboard/home" element={<DashboardHome />} />
                <Route path="/dashboard/orders" element={<div>My Orders Page</div>} />
                <Route path="/dashboard/profile" element={<div>Profile Page</div>} />
              </Route>

              {/* Admin Routes */}
              <Route element={<AdminLayout />}>
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/category" element={<CategoryManagement />} />
                <Route path="/admin/products" element={<ProductManagement />} />
                <Route path="/admin/orders" element={<AdminOrders />} />
                <Route path="/admin/users" element={<UserManagement />} />
              </Route>
            </Route>
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}