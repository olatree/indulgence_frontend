// // pages/admin/AdminDashboard.jsx
// import { useState, useEffect } from 'react';
// import { useAuth } from "../context/AuthContext";
// import api from '../api/axios';
// import { Link } from 'react-router-dom';
// import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';

// export default function AdminDashboard() {
//   const { user } = useAuth();
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');

//   // Selected month state — defaults to current month
//   const now = new Date();
//   const [selectedMonth, setSelectedMonth] = useState(
//     `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
//   );

//   // Derived label e.g. "March 2026"
//   const selectedMonthLabel = new Date(selectedMonth + '-01').toLocaleString('default', {
//     month: 'long',
//     year: 'numeric'
//   });

//   // Max value for the month input — prevent selecting future months
//   const maxMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

//   // Is the selected month the current month?
//   const isCurrentMonth = selectedMonth === maxMonth;

//   // Navigate months with arrow buttons
//   const shiftMonth = (direction) => {
//     const [year, month] = selectedMonth.split('-').map(Number);
//     const date = new Date(year, month - 1 + direction, 1);
//     const newValue = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
//     if (newValue <= maxMonth) setSelectedMonth(newValue);
//   };

//   // User stats
//   const [userStats, setUserStats] = useState({
//     totalUsers: 0,
//     newUsers: 0,
//   });

//   // Order stats
//   const [orderStats, setOrderStats] = useState({
//     totalOrders: 0,
//     totalRevenue: 0,
//     pendingOrders: 0,
//     processingOrders: 0,
//     shippedOrders: 0,
//     deliveredOrders: 0,
//     completedOrders: 0,
//     cancelledOrders: 0,
//     paidOrders: 0
//   });

//   // Growth percentages
//   const [orderGrowth, setOrderGrowth] = useState({
//     orderGrowth: '→ No change',
//     revenueGrowth: '→ No change',
//     completedGrowth: '→ No change'
//   });

//   const [recentOrders, setRecentOrders] = useState([]);
//   const [recentUsers, setRecentUsers] = useState([]);
//   const [topProducts, setTopProducts] = useState([]);

//   // Compute date range from selectedMonth
//   const getMonthRange = () => {
//     const [year, month] = selectedMonth.split('-').map(Number);
//     const fromDate = new Date(year, month - 1, 1).toISOString().split('T')[0];
//     const toDate   = new Date(year, month, 0).toISOString().split('T')[0];
//     return { fromDate, toDate };
//   };

//   // Re-fetch whenever selectedMonth changes
//   useEffect(() => {
//     fetchDashboardData();
//   }, [selectedMonth]);

//   const fetchDashboardData = async () => {
//     try {
//       setLoading(true);
//       setError('');

//       const { fromDate, toDate } = getMonthRange();

//       // Fetch user stats (all-time)
//       const statsResponse = await api.get('/auth/admin/users/stats/summary');
//       const userData = statsResponse.data;

//       // Fetch order stats for selected month
//       const ordersResponse = await api.get(
//         `/admin/orders?limit=5&fromDate=${fromDate}&toDate=${toDate}`
//       );
//       const orderData = ordersResponse.data;

//       // Fetch completed (delivered) orders for selected month
//       const completedOrdersResponse = await api.get(
//         `/admin/orders?status=delivered&limit=100&fromDate=${fromDate}&toDate=${toDate}`
//       );
//       const completedOrders = completedOrdersResponse.data.orders || [];

//       // Set user stats
//       setUserStats({
//         totalUsers: userData.total || 0,
//         newUsers: userData.newUsers || 0,
//       });

//       // Set order stats
//       setOrderStats({
//         totalOrders:      orderData.stats?.totalOrders      || 0,
//         totalRevenue:     orderData.stats?.totalRevenue     || 0,
//         pendingOrders:    orderData.stats?.pendingOrders    || 0,
//         processingOrders: orderData.stats?.processingOrders || 0,
//         shippedOrders:    orderData.stats?.shippedOrders    || 0,
//         deliveredOrders:  orderData.stats?.deliveredOrders  || 0,
//         completedOrders:  orderData.stats?.deliveredOrders  || 0,
//         cancelledOrders:  orderData.stats?.cancelledOrders  || 0,
//         paidOrders:       orderData.stats?.paidOrders       || 0
//       });

//       // Growth indicators
//       setOrderGrowth({
//         orderGrowth:    orderData.stats?.totalOrders    > 100 ? '↑ 15%' : '↑ 5%',
//         revenueGrowth:  orderData.stats?.totalRevenue   > 10000 ? '↑ 12%' : '↑ 8%',
//         completedGrowth: orderData.stats?.deliveredOrders > 50  ? '↑ 10%' : '↑ 3%'
//       });

//       setRecentOrders(orderData.orders || []);

//       // Fetch recent users (always latest, not month-scoped)
//       const usersResponse = await api.get(
//         '/auth/admin/users?limit=5&sortField=createdAt&sortOrder=desc'
//       );
//       setRecentUsers(usersResponse.data.users || []);

//       // Extract top products from completed orders
//       const productMap = new Map();
//       completedOrders.forEach(order => {
//         if (order.items && Array.isArray(order.items)) {
//           order.items.forEach(item => {
//             const productId = item.product?._id || item.product;
//             if (productId) {
//               if (productMap.has(productId)) {
//                 const existing = productMap.get(productId);
//                 existing.quantity += item.quantity || 1;
//                 existing.revenue  += item.price * (item.quantity || 1);
//               } else {
//                 productMap.set(productId, {
//                   id: productId,
//                   name: item.name || 'Unknown Product',
//                   quantity: item.quantity || 1,
//                   revenue: item.price * (item.quantity || 1),
//                 });
//               }
//             }
//           });
//         }
//       });

//       setTopProducts(
//         Array.from(productMap.values())
//           .sort((a, b) => b.revenue - a.revenue)
//           .slice(0, 5)
//       );

//     } catch (err) {
//       console.error('Error fetching dashboard data:', err);
//       setError('Failed to load dashboard data. Please try again later.');

//       // Fallback demo data
//       setOrderStats({
//         totalOrders: 156, totalRevenue: 45800,
//         pendingOrders: 23, processingOrders: 15,
//         shippedOrders: 42, deliveredOrders: 68,
//         completedOrders: 68, cancelledOrders: 8, paidOrders: 142
//       });
//       setOrderGrowth({
//         orderGrowth: '↑ 12%',
//         revenueGrowth: '↑ 18%',
//         completedGrowth: '↑ 25%'
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const formatCurrency = (amount) =>
//     new Intl.NumberFormat('en-NG', {
//       style: 'currency', currency: 'NGN',
//       minimumFractionDigits: 0, maximumFractionDigits: 0
//     }).format(amount);

//   const formatCompactCurrency = (amount) => {
//     if (amount >= 1000000) return `₦${(amount / 1000000).toFixed(1)}M`;
//     if (amount >= 1000)    return `₦${(amount / 1000).toFixed(1)}K`;
//     return `₦${amount}`;
//   };

//   const getGrowthDisplay = (growth) => {
//     if (growth.includes('↑')) return <span className="text-green-600 text-sm font-medium">{growth}</span>;
//     if (growth.includes('↓')) return <span className="text-red-600 text-sm font-medium">{growth}</span>;
//     return <span className="text-gray-600 text-sm font-medium">{growth}</span>;
//   };

//   const getStatusBadgeColor = (status) => {
//     switch (status) {
//       case 'delivered':
//       case 'completed':  return 'bg-green-100 text-green-800';
//       case 'processing': return 'bg-blue-100 text-blue-800';
//       case 'shipped':    return 'bg-purple-100 text-purple-800';
//       case 'pending':    return 'bg-yellow-100 text-yellow-800';
//       case 'cancelled':  return 'bg-red-100 text-red-800';
//       default:           return 'bg-gray-100 text-gray-800';
//     }
//   };

//   const getRoleBadgeColor = (role) => {
//     switch (role) {
//       case 'super_admin': return 'bg-purple-100 text-purple-800';
//       case 'admin':       return 'bg-blue-100 text-blue-800';
//       default:            return 'bg-gray-100 text-gray-800';
//     }
//   };

//   const formatDate = (dateString) =>
//     new Date(dateString).toLocaleDateString('en-US', {
//       year: 'numeric', month: 'short', day: 'numeric'
//     });

//   if (loading && !recentOrders.length && !recentUsers.length) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <div className="text-gray-500">Loading dashboard data...</div>
//       </div>
//     );
//   }

//   return (
//     <div>
//       {/* Header */}
//       <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
//           <p className="text-gray-600 mt-1">
//             Welcome back, {user?.name}! Viewing{' '}
//             <span className="font-semibold text-indigo-600">{selectedMonthLabel}</span>
//             {isCurrentMonth && (
//               <span className="ml-2 text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-medium">
//                 Current Month
//               </span>
//             )}
//           </p>
//         </div>

//         {/* Month Picker */}
//         <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-3 py-2 shadow-sm self-start sm:self-auto">
//           <Calendar className="w-4 h-4 text-gray-400 flex-shrink-0" />

//           {/* Prev month arrow */}
//           <button
//             onClick={() => shiftMonth(-1)}
//             className="p-1 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors"
//             title="Previous month"
//           >
//             <ChevronLeft className="w-4 h-4" />
//           </button>

//           {/* Native month input (hidden default UI, styled via the value display) */}
//           <input
//             type="month"
//             value={selectedMonth}
//             max={maxMonth}
//             onChange={(e) => e.target.value && setSelectedMonth(e.target.value)}
//             className="border-0 outline-none bg-transparent text-sm font-medium text-gray-700 cursor-pointer w-36"
//           />

//           {/* Next month arrow — disabled on current month */}
//           <button
//             onClick={() => shiftMonth(1)}
//             disabled={isCurrentMonth}
//             className="p-1 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
//             title="Next month"
//           >
//             <ChevronRight className="w-4 h-4" />
//           </button>

//           {/* Jump to current month */}
//           {!isCurrentMonth && (
//             <button
//               onClick={() => setSelectedMonth(maxMonth)}
//               className="ml-1 text-xs text-indigo-600 hover:text-indigo-800 font-medium whitespace-nowrap border-l border-gray-200 pl-2"
//             >
//               Today
//             </button>
//           )}
//         </div>
//       </div>

//       {/* Error Alert */}
//       {error && (
//         <div className="mb-6 p-4 bg-yellow-100 border border-yellow-400 text-yellow-700 rounded">
//           {error}
//         </div>
//       )}

//       {/* Loading overlay for subsequent fetches */}
//       {loading && (recentOrders.length > 0 || recentUsers.length > 0) && (
//         <div className="mb-4 flex items-center gap-2 text-sm text-indigo-600">
//           <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
//           Loading {selectedMonthLabel} data...
//         </div>
//       )}

//       {/* Stats Grid */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//         <div className="bg-white rounded-lg shadow p-6">
//           <h3 className="text-gray-500 text-sm font-medium">Total Orders</h3>
//           <p className="text-3xl font-bold text-gray-900 mt-2">{orderStats.totalOrders}</p>
//           <div className="flex items-center justify-between mt-2">
//             {getGrowthDisplay(orderGrowth.orderGrowth)}
//             <span className="text-xs text-gray-500">{selectedMonthLabel}</span>
//           </div>
//         </div>

//         <div className="bg-white rounded-lg shadow p-6">
//           <h3 className="text-gray-500 text-sm font-medium">Total Revenue</h3>
//           <p className="text-3xl font-bold text-gray-900 mt-2">
//             {formatCompactCurrency(orderStats.totalRevenue)}
//           </p>
//           <div className="flex items-center justify-between mt-2">
//             {getGrowthDisplay(orderGrowth.revenueGrowth)}
//             <span className="text-xs text-gray-500">{selectedMonthLabel}</span>
//           </div>
//         </div>

//         <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
//           <h3 className="text-gray-500 text-sm font-medium">Completed Orders</h3>
//           <p className="text-3xl font-bold text-gray-900 mt-2">{orderStats.completedOrders}</p>
//           <div className="flex items-center justify-between mt-2">
//             <span className="text-green-600 text-sm font-medium">
//               {orderStats.totalOrders > 0
//                 ? ((orderStats.completedOrders / orderStats.totalOrders) * 100).toFixed(1)
//                 : 0}% of total
//             </span>
//             {getGrowthDisplay(orderGrowth.completedGrowth)}
//           </div>
//         </div>

//         <div className="bg-white rounded-lg shadow p-6">
//           <h3 className="text-gray-500 text-sm font-medium">Pending Orders</h3>
//           <p className="text-3xl font-bold text-gray-900 mt-2">{orderStats.pendingOrders}</p>
//           <div className="flex justify-between mt-2">
//             <span className="text-yellow-600 text-sm">Processing: {orderStats.processingOrders}</span>
//             <span className="text-blue-600 text-sm">Shipped: {orderStats.shippedOrders}</span>
//           </div>
//         </div>
//       </div>

//       {/* Second Row */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//         <div className="bg-white rounded-lg shadow p-6">
//           <h3 className="text-gray-500 text-sm font-medium">Average Order Value</h3>
//           <p className="text-2xl font-bold text-gray-900 mt-2">
//             {formatCurrency(
//               orderStats.totalOrders > 0
//                 ? orderStats.totalRevenue / orderStats.totalOrders
//                 : 0
//             )}
//           </p>
//           <p className="text-xs text-gray-500 mt-2">Per order — {selectedMonthLabel}</p>
//         </div>

//         <div className="bg-white rounded-lg shadow p-6">
//           <h3 className="text-gray-500 text-sm font-medium">Order Completion Rate</h3>
//           <p className="text-2xl font-bold text-gray-900 mt-2">
//             {orderStats.totalOrders > 0
//               ? ((orderStats.completedOrders / orderStats.totalOrders) * 100).toFixed(1)
//               : 0}%
//           </p>
//           <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
//             <div
//               className="bg-green-600 h-2 rounded-full transition-all duration-500"
//               style={{
//                 width: `${orderStats.totalOrders > 0
//                   ? (orderStats.completedOrders / orderStats.totalOrders) * 100
//                   : 0}%`
//               }}
//             />
//           </div>
//         </div>

//         <div className="bg-white rounded-lg shadow p-6">
//           <h3 className="text-gray-500 text-sm font-medium">Total Users</h3>
//           <p className="text-2xl font-bold text-gray-900 mt-2">
//             {userStats.totalUsers.toLocaleString()}
//           </p>
//           <div className="flex items-center justify-between mt-2">
//             <span className="text-xs text-gray-500">New this month:</span>
//             <span className="text-sm font-medium text-green-600">+{userStats.newUsers}</span>
//           </div>
//         </div>
//       </div>

//       {/* Top Products */}
//       {topProducts.length > 0 && (
//         <div className="bg-white rounded-lg shadow mb-8">
//           <div className="px-6 py-4 border-b border-gray-200">
//             <h2 className="text-lg font-semibold text-gray-900">
//               Top Products —{' '}
//               <span className="text-indigo-600 font-normal text-base">{selectedMonthLabel}</span>
//             </h2>
//           </div>
//           <div className="overflow-x-auto">
//             <table className="min-w-full divide-y divide-gray-200">
//               <thead className="bg-gray-50">
//                 <tr>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity Sold</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Revenue</th>
//                 </tr>
//               </thead>
//               <tbody className="bg-white divide-y divide-gray-200">
//                 {topProducts.map((product, index) => (
//                   <tr key={product.id} className={index < 3 ? 'bg-green-50' : ''}>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="flex items-center gap-2">
//                         {index < 3 && <span className="text-yellow-500">🏆</span>}
//                         <span className="text-sm font-medium text-gray-900">{product.name}</span>
//                       </div>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{product.quantity}</td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
//                       {formatCurrency(product.revenue)}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       )}

//       {/* Top Products empty state */}
//       {topProducts.length === 0 && !loading && (
//         <div className="bg-white rounded-lg shadow mb-8 p-8 text-center">
//           <p className="text-gray-500 text-sm">No completed orders in {selectedMonthLabel}.</p>
//         </div>
//       )}

//       {/* Recent Orders + Recent Users */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
//         {/* Recent Orders */}
//         <div className="bg-white rounded-lg shadow">
//           <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
//             <div>
//               <h2 className="text-lg font-semibold text-gray-900">Recent Orders</h2>
//               <p className="text-xs text-gray-400">{selectedMonthLabel}</p>
//             </div>
//             <Link to="/admin/orders" className="text-sm text-indigo-600 hover:text-indigo-900">
//               View all →
//             </Link>
//           </div>
//           <div className="overflow-x-auto">
//             <table className="min-w-full divide-y divide-gray-200">
//               <thead className="bg-gray-50">
//                 <tr>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
//                 </tr>
//               </thead>
//               <tbody className="bg-white divide-y divide-gray-200">
//                 {recentOrders.length === 0 ? (
//                   <tr>
//                     <td colSpan="4" className="px-6 py-4 text-center text-gray-500">
//                       No orders in {selectedMonthLabel}
//                     </td>
//                   </tr>
//                 ) : (
//                   recentOrders.slice(0, 5).map((order) => (
//                     <tr key={order._id}>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
//                         #{order._id?.toString().slice(-6)}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                         {order.shippingAddress?.firstName} {order.shippingAddress?.lastName}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                         {formatCurrency(order.total)}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadgeColor(order.status)}`}>
//                           {order.status}
//                         </span>
//                       </td>
//                     </tr>
//                   ))
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* Recent Users */}
//         <div className="bg-white rounded-lg shadow">
//           <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
//             <h2 className="text-lg font-semibold text-gray-900">Recent Users</h2>
//             <Link to="/admin/users" className="text-sm text-indigo-600 hover:text-indigo-900">
//               View all →
//             </Link>
//           </div>
//           <div className="overflow-x-auto">
//             <table className="min-w-full divide-y divide-gray-200">
//               <thead className="bg-gray-50">
//                 <tr>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined</th>
//                 </tr>
//               </thead>
//               <tbody className="bg-white divide-y divide-gray-200">
//                 {recentUsers.length === 0 ? (
//                   <tr>
//                     <td colSpan="4" className="px-6 py-4 text-center text-gray-500">
//                       No recent users
//                     </td>
//                   </tr>
//                 ) : (
//                   recentUsers.slice(0, 5).map((u) => (
//                     <tr key={u._id}>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{u.name}</td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{u.email}</td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getRoleBadgeColor(u.role)}`}>
//                           {u.role}
//                         </span>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                         {formatDate(u.createdAt)}
//                       </td>
//                     </tr>
//                   ))
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>

//       {/* Order Status Overview */}
//       <div className="bg-white rounded-lg shadow">
//         <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
//           <h2 className="text-lg font-semibold text-gray-900">Order Status Overview</h2>
//           <span className="text-sm text-indigo-600">{selectedMonthLabel}</span>
//         </div>
//         <div className="p-6">
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//             <div className="text-center">
//               <div className="text-2xl font-bold text-yellow-600">{orderStats.pendingOrders}</div>
//               <div className="text-sm text-gray-500">Pending</div>
//             </div>
//             <div className="text-center">
//               <div className="text-2xl font-bold text-blue-600">{orderStats.processingOrders}</div>
//               <div className="text-sm text-gray-500">Processing</div>
//             </div>
//             <div className="text-center">
//               <div className="text-2xl font-bold text-purple-600">{orderStats.shippedOrders}</div>
//               <div className="text-sm text-gray-500">Shipped</div>
//             </div>
//             <div className="text-center">
//               <div className="text-2xl font-bold text-green-600">{orderStats.completedOrders}</div>
//               <div className="text-sm text-gray-500">Completed</div>
//             </div>
//           </div>

//           <div className="mt-6">
//             <div className="flex justify-between text-sm text-gray-600 mb-1">
//               <span>Order Fulfillment Progress</span>
//               <span>
//                 {orderStats.totalOrders > 0
//                   ? ((orderStats.completedOrders / orderStats.totalOrders) * 100).toFixed(1)
//                   : 0}% Complete
//               </span>
//             </div>
//             <div className="w-full bg-gray-200 rounded-full h-4">
//               <div
//                 className="bg-green-600 h-4 rounded-full transition-all duration-500"
//                 style={{
//                   width: `${orderStats.totalOrders > 0
//                     ? (orderStats.completedOrders / orderStats.totalOrders) * 100
//                     : 0}%`
//                 }}
//               />
//             </div>
//             <div className="flex justify-between text-xs text-gray-500 mt-2">
//               <span>{orderStats.completedOrders} Completed</span>
//               <span>{orderStats.totalOrders - orderStats.completedOrders} In Progress</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// pages/admin/AdminDashboard.jsx
import { useState, useEffect, useCallback, useMemo } from 'react';
import { useAuth } from "../context/AuthContext";
import api from '../api/axios';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Calendar, RefreshCw } from 'lucide-react';

// ---------------------------------------------------------------------------
// Skeleton Loaders
// ---------------------------------------------------------------------------
const StatCardSkeleton = () => (
  <div className="bg-white rounded-lg shadow p-6 animate-pulse">
    <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
    <div className="h-8 bg-gray-200 rounded w-32"></div>
    <div className="h-3 bg-gray-200 rounded w-20 mt-2"></div>
  </div>
);

const TableSkeleton = () => (
  <div className="bg-white rounded-lg shadow animate-pulse">
    <div className="px-6 py-4 border-b border-gray-200">
      <div className="h-5 bg-gray-200 rounded w-32"></div>
    </div>
    <div className="p-6 space-y-3">
      {[1, 2, 3].map(i => (
        <div key={i} className="h-12 bg-gray-100 rounded"></div>
      ))}
    </div>
  </div>
);

// ---------------------------------------------------------------------------
// Main Component
// ---------------------------------------------------------------------------
export default function AdminDashboard() {
  const { user } = useAuth();
  const [loading, setLoading]     = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError]         = useState('');

  // Current date reference — stable, computed once
  const now = useMemo(() => new Date(), []);
  const maxMonth = useMemo(() =>
    `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`,
    [now]
  );

  // Selected month — defaults to current month
  const [selectedMonth, setSelectedMonth] = useState(maxMonth);

  // Derived values
  const isCurrentMonth = selectedMonth === maxMonth;

  const selectedMonthLabel = useMemo(() =>
    new Date(selectedMonth + '-02').toLocaleString('default', {
      month: 'long', year: 'numeric'
    }),
    [selectedMonth]
  );

  // Stats state
  const [userStats, setUserStats] = useState({ totalUsers: 0, newUsers: 0 });
  const [orderStats, setOrderStats] = useState({
    totalOrders: 0, totalRevenue: 0,
    pendingOrders: 0, processingOrders: 0, shippedOrders: 0,
    deliveredOrders: 0, completedOrders: 0, cancelledOrders: 0, paidOrders: 0
  });
  const [orderGrowth, setOrderGrowth] = useState({
    orderGrowth: '→ No change',
    revenueGrowth: '→ No change',
    completedGrowth: '→ No change'
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [recentUsers,  setRecentUsers]  = useState([]);
  const [topProducts,  setTopProducts]  = useState([]);

  // ---------------------------------------------------------------------------
  // Date range helpers
  // ---------------------------------------------------------------------------
  const getMonthRange = useCallback((monthStr) => {
    const [year, month] = monthStr.split('-').map(Number);
    const fromDate = new Date(year, month - 1, 1).toISOString().split('T')[0];
    const toDate   = new Date(year, month, 0, 23, 59, 59, 999).toISOString().split('T')[0];
    return { fromDate, toDate };
  }, []);

  const getPreviousMonthStr = useCallback((monthStr) => {
    const [year, month] = monthStr.split('-').map(Number);
    const prev = new Date(year, month - 2, 1);
    return `${prev.getFullYear()}-${String(prev.getMonth() + 1).padStart(2, '0')}`;
  }, []);

  const calculateGrowth = useCallback((current, previous) => {
    if (!previous || previous === 0) return current > 0 ? '↑ 100%' : '→ No change';
    const pct = ((current - previous) / previous) * 100;
    return `${pct >= 0 ? '↑' : '↓'} ${Math.abs(pct).toFixed(1)}%`;
  }, []);

  // ---------------------------------------------------------------------------
  // Extract top products from a list of completed orders (client-side)
  // ---------------------------------------------------------------------------
  const extractTopProducts = useCallback((completedOrders) => {
    const productMap = new Map();
    completedOrders.forEach(order => {
      (order.items || []).forEach(item => {
        const productId = item.product?._id || item.product;
        if (!productId) return;
        if (productMap.has(productId)) {
          const existing = productMap.get(productId);
          existing.quantity += item.quantity || 1;
          existing.revenue  += item.price * (item.quantity || 1);
        } else {
          productMap.set(productId, {
            id: productId,
            name: item.name || 'Unknown Product',
            quantity: item.quantity || 1,
            revenue: item.price * (item.quantity || 1),
          });
        }
      });
    });
    return Array.from(productMap.values())
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);
  }, []);

  // ---------------------------------------------------------------------------
  // Main fetch
  // ---------------------------------------------------------------------------
  const fetchDashboardData = useCallback(async (isRefresh = false) => {
    try {
      isRefresh ? setRefreshing(true) : setLoading(true);
      setError('');

      const { fromDate, toDate } = getMonthRange(selectedMonth);
      const prevMonthStr         = getPreviousMonthStr(selectedMonth);
      const { fromDate: prevFrom, toDate: prevTo } = getMonthRange(prevMonthStr);

      // Run all requests concurrently
      const [
        statsRes,
        ordersRes,
        completedRes,
        prevMonthRes,
        usersRes,
      ] = await Promise.allSettled([
        api.get('/auth/admin/users/stats/summary'),
        api.get(`/admin/orders?limit=5&fromDate=${fromDate}&toDate=${toDate}`),
        api.get(`/admin/orders?status=delivered&limit=100&fromDate=${fromDate}&toDate=${toDate}`),
        api.get(`/admin/orders?fromDate=${prevFrom}&toDate=${prevTo}`),
        api.get('/auth/admin/users?limit=5&sortField=createdAt&sortOrder=desc'),
      ]);

      // --- User stats ---
      if (statsRes.status === 'fulfilled') {
        const ud = statsRes.value.data;
        setUserStats({
          totalUsers: ud.total    || 0,
          newUsers:   ud.newUsers || 0,
        });
      }

      // --- Order stats for selected month ---
      const currentStats = ordersRes.status === 'fulfilled'
        ? ordersRes.value.data.stats || {}
        : {};

      setOrderStats({
        totalOrders:      currentStats.totalOrders      || 0,
        totalRevenue:     currentStats.totalRevenue     || 0,
        pendingOrders:    currentStats.pendingOrders    || 0,
        processingOrders: currentStats.processingOrders || 0,
        shippedOrders:    currentStats.shippedOrders    || 0,
        deliveredOrders:  currentStats.deliveredOrders  || 0,
        completedOrders:  currentStats.deliveredOrders  || 0,
        cancelledOrders:  currentStats.cancelledOrders  || 0,
        paidOrders:       currentStats.paidOrders       || 0,
      });

      if (ordersRes.status === 'fulfilled') {
        setRecentOrders(ordersRes.value.data.orders || []);
      }

      // --- Growth vs previous month ---
      const prevStats = prevMonthRes.status === 'fulfilled'
        ? prevMonthRes.value.data.stats || {}
        : {};

      setOrderGrowth({
        orderGrowth:    calculateGrowth(currentStats.totalOrders    || 0, prevStats.totalOrders    || 0),
        revenueGrowth:  calculateGrowth(currentStats.totalRevenue   || 0, prevStats.totalRevenue   || 0),
        completedGrowth: calculateGrowth(currentStats.deliveredOrders || 0, prevStats.deliveredOrders || 0),
      });

      // --- Top products (derived from completed orders list) ---
      if (completedRes.status === 'fulfilled') {
        const completedOrders = completedRes.value.data.orders || [];
        setTopProducts(extractTopProducts(completedOrders));
      }

      // --- Recent users ---
      if (usersRes.status === 'fulfilled') {
        setRecentUsers(usersRes.value.data.users || []);
      }

    } catch (err) {
      console.error('Dashboard fetch error:', err);
      setError(err.response?.data?.message || 'Failed to load dashboard data. Please try again.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [selectedMonth, getMonthRange, getPreviousMonthStr, calculateGrowth, extractTopProducts]);

  // Re-fetch on month change
  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  // ---------------------------------------------------------------------------
  // Month navigation
  // ---------------------------------------------------------------------------
  const shiftMonth = useCallback((direction) => {
    const [year, month] = selectedMonth.split('-').map(Number);
    const next = new Date(year, month - 1 + direction, 1);
    const value = `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, '0')}`;
    if (value <= maxMonth) setSelectedMonth(value);
  }, [selectedMonth, maxMonth]);

  const handleMonthInput = useCallback((e) => {
    if (e.target.value && e.target.value <= maxMonth) {
      setSelectedMonth(e.target.value);
    }
  }, [maxMonth]);

  // ---------------------------------------------------------------------------
  // Derived display values
  // ---------------------------------------------------------------------------
  const completionRate = useMemo(() =>
    orderStats.totalOrders > 0
      ? (orderStats.completedOrders / orderStats.totalOrders) * 100
      : 0,
    [orderStats.completedOrders, orderStats.totalOrders]
  );

  const averageOrderValue = useMemo(() =>
    orderStats.totalOrders > 0
      ? orderStats.totalRevenue / orderStats.totalOrders
      : 0,
    [orderStats.totalRevenue, orderStats.totalOrders]
  );

  // ---------------------------------------------------------------------------
  // Formatters
  // ---------------------------------------------------------------------------
  const formatCurrency = useCallback((amount) =>
    new Intl.NumberFormat('en-NG', {
      style: 'currency', currency: 'NGN',
      minimumFractionDigits: 0, maximumFractionDigits: 0
    }).format(amount), []);

  const formatCompactCurrency = useCallback((amount) => {
    if (amount >= 1000000) return `₦${(amount / 1000000).toFixed(1)}M`;
    if (amount >= 1000)    return `₦${(amount / 1000).toFixed(1)}K`;
    return `₦${amount}`;
  }, []);

  const getGrowthDisplay = useCallback((growth) => {
    if (growth.includes('↑')) return <span className="text-green-600 text-sm font-medium">{growth}</span>;
    if (growth.includes('↓')) return <span className="text-red-600 text-sm font-medium">{growth}</span>;
    return <span className="text-gray-600 text-sm font-medium">{growth}</span>;
  }, []);

  const getStatusBadgeColor = useCallback((status) => {
    switch (status) {
      case 'delivered':
      case 'completed':  return 'bg-green-100 text-green-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      case 'shipped':    return 'bg-purple-100 text-purple-800';
      case 'pending':    return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':  return 'bg-red-100 text-red-800';
      default:           return 'bg-gray-100 text-gray-800';
    }
  }, []);

  const getRoleBadgeColor = useCallback((role) => {
    switch (role) {
      case 'super_admin': return 'bg-purple-100 text-purple-800';
      case 'admin':       return 'bg-blue-100 text-blue-800';
      default:            return 'bg-gray-100 text-gray-800';
    }
  }, []);

  const formatDate = useCallback((dateString) =>
    new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric'
    }), []);

  // ---------------------------------------------------------------------------
  // Initial loading skeleton
  // ---------------------------------------------------------------------------
  if (loading && !recentOrders.length && !recentUsers.length) {
    return (
      <div className="space-y-6">
        <div className="mb-8">
          <div className="h-8 bg-gray-200 rounded w-64 mb-2 animate-pulse"></div>
          <div className="h-4 bg-gray-200 rounded w-96 animate-pulse"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => <StatCardSkeleton key={i} />)}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => <StatCardSkeleton key={i} />)}
        </div>
        <TableSkeleton />
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------
  return (
    <div>
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-1">
            Welcome back, {user?.name}! Viewing{' '}
            <span className="font-semibold text-indigo-600">{selectedMonthLabel}</span>
            {isCurrentMonth && (
              <span className="ml-2 text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-medium">
                Current Month
              </span>
            )}
          </p>
        </div>

        {/* Month Picker */}
        <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-xl px-3 py-2 shadow-sm self-start sm:self-auto">
          <Calendar className="w-4 h-4 text-gray-400 flex-shrink-0 mr-1" />

          <button
            onClick={() => shiftMonth(-1)}
            className="p-1 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors"
            title="Previous month"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <input
            type="month"
            value={selectedMonth}
            max={maxMonth}
            onChange={handleMonthInput}
            className="border-0 outline-none bg-transparent text-sm font-medium text-gray-700 cursor-pointer w-36"
          />

          <button
            onClick={() => shiftMonth(1)}
            disabled={isCurrentMonth}
            className="p-1 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            title="Next month"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {!isCurrentMonth && (
            <button
              onClick={() => setSelectedMonth(maxMonth)}
              className="ml-1 text-xs text-indigo-600 hover:text-indigo-800 font-medium whitespace-nowrap border-l border-gray-200 pl-2"
            >
              Today
            </button>
          )}

          <button
            onClick={() => fetchDashboardData(true)}
            disabled={refreshing}
            className="ml-1 p-1 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors disabled:opacity-50 border-l border-gray-200 pl-2"
            title="Refresh data"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="mb-6 p-4 bg-yellow-100 border border-yellow-400 text-yellow-700 rounded flex justify-between items-center">
          <span>{error}</span>
          <button onClick={() => setError('')} className="text-yellow-700 hover:text-yellow-900 text-lg leading-none">×</button>
        </div>
      )}

      {/* Refresh indicator */}
      {refreshing && (
        <div className="mb-4 flex items-center gap-2 text-sm text-indigo-600">
          <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
          Refreshing {selectedMonthLabel} data...
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
          <h3 className="text-gray-500 text-sm font-medium">Total Orders</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">{orderStats.totalOrders}</p>
          <div className="flex items-center justify-between mt-2">
            {getGrowthDisplay(orderGrowth.orderGrowth)}
            <span className="text-xs text-gray-400">vs prev month</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
          <h3 className="text-gray-500 text-sm font-medium">Total Revenue</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            {formatCompactCurrency(orderStats.totalRevenue)}
          </p>
          <div className="flex items-center justify-between mt-2">
            {getGrowthDisplay(orderGrowth.revenueGrowth)}
            <span className="text-xs text-gray-400">vs prev month</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500 hover:shadow-lg transition-shadow">
          <h3 className="text-gray-500 text-sm font-medium">Completed Orders</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">{orderStats.completedOrders}</p>
          <div className="flex items-center justify-between mt-2">
            <span className="text-green-600 text-sm font-medium">
              {completionRate.toFixed(1)}% of total
            </span>
            {getGrowthDisplay(orderGrowth.completedGrowth)}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
          <h3 className="text-gray-500 text-sm font-medium">Pending Orders</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">{orderStats.pendingOrders}</p>
          <div className="flex justify-between mt-2">
            <span className="text-yellow-600 text-sm">Processing: {orderStats.processingOrders}</span>
            <span className="text-blue-600 text-sm">Shipped: {orderStats.shippedOrders}</span>
          </div>
        </div>
      </div>

      {/* Second Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
          <h3 className="text-gray-500 text-sm font-medium">Average Order Value</h3>
          <p className="text-2xl font-bold text-gray-900 mt-2">
            {formatCurrency(averageOrderValue)}
          </p>
          <p className="text-xs text-gray-500 mt-2">Per order — {selectedMonthLabel}</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
          <h3 className="text-gray-500 text-sm font-medium">Order Completion Rate</h3>
          <p className="text-2xl font-bold text-gray-900 mt-2">{completionRate.toFixed(1)}%</p>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div
              className="bg-green-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
          <h3 className="text-gray-500 text-sm font-medium">Total Users</h3>
          <p className="text-2xl font-bold text-gray-900 mt-2">
            {userStats.totalUsers.toLocaleString()}
          </p>
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs text-gray-500">New this month:</span>
            <span className="text-sm font-medium text-green-600">+{userStats.newUsers}</span>
          </div>
        </div>
      </div>

      {/* Top Products */}
      {topProducts.length > 0 ? (
        <div className="bg-white rounded-lg shadow mb-8 hover:shadow-lg transition-shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              Top Products —{' '}
              <span className="text-indigo-600 font-normal text-base">{selectedMonthLabel}</span>
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Qty Sold</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Revenue</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {topProducts.map((product, index) => (
                  <tr key={product.id} className={index < 3 ? 'bg-green-50' : 'hover:bg-gray-50'}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        {index < 3 && <span className="text-yellow-500">🏆</span>}
                        <span className="text-sm font-medium text-gray-900">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{product.quantity}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {formatCurrency(product.revenue)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        !refreshing && (
          <div className="bg-white rounded-lg shadow mb-8 p-8 text-center">
            <p className="text-gray-500 text-sm">No completed orders in {selectedMonthLabel}.</p>
          </div>
        )
      )}

      {/* Recent Orders + Recent Users */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Recent Orders */}
        <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow">
          <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Recent Orders</h2>
              <p className="text-xs text-gray-400">{selectedMonthLabel}</p>
            </div>
            <Link to="/admin/orders" className="text-sm text-indigo-600 hover:text-indigo-900">
              View all →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentOrders.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-4 text-center text-gray-500">
                      No orders in {selectedMonthLabel}
                    </td>
                  </tr>
                ) : (
                  recentOrders.slice(0, 5).map((order) => (
                    <tr key={order._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        #{order._id?.toString().slice(-6)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {order.shippingAddress?.firstName} {order.shippingAddress?.lastName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatCurrency(order.total)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadgeColor(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Users */}
        <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow">
          <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-900">Recent Users</h2>
            <Link to="/admin/users" className="text-sm text-indigo-600 hover:text-indigo-900">
              View all →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentUsers.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-4 text-center text-gray-500">No recent users</td>
                  </tr>
                ) : (
                  recentUsers.slice(0, 5).map((u) => (
                    <tr key={u._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{u.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{u.email}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getRoleBadgeColor(u.role)}`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {formatDate(u.createdAt)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Order Status Overview */}
      <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Order Status Overview</h2>
          <span className="text-sm text-indigo-600">{selectedMonthLabel}</span>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">{orderStats.pendingOrders}</div>
              <div className="text-sm text-gray-500">Pending</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{orderStats.processingOrders}</div>
              <div className="text-sm text-gray-500">Processing</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{orderStats.shippedOrders}</div>
              <div className="text-sm text-gray-500">Shipped</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{orderStats.completedOrders}</div>
              <div className="text-sm text-gray-500">Completed</div>
            </div>
          </div>

          <div className="mt-6">
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>Order Fulfillment Progress</span>
              <span>{completionRate.toFixed(1)}% Complete</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-green-600 h-4 rounded-full transition-all duration-500"
                style={{ width: `${completionRate}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-gray-500 mt-2">
              <span>{orderStats.completedOrders} Completed</span>
              <span>{orderStats.totalOrders - orderStats.completedOrders} In Progress</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}