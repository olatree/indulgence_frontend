// pages/admin/AdminOrders.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Package, Search, Filter, ChevronDown, Calendar,
  ShoppingBag, CreditCard, Truck, CheckCircle,
  XCircle, AlertCircle, Clock, Download, Eye,
  ArrowUpDown, MoreVertical, Edit, Trash2,
  RefreshCw, FileText, Mail, Printer, Star,
  Users, TrendingUp, DollarSign, Box,
  Settings, Bell, Shield, Archive,
  Plus, Minus, Check, X, Loader2
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";
import toast from "react-hot-toast";

// ---------------------------------------------------------------------------
// Helper functions
// ---------------------------------------------------------------------------
const formatDate = (dateString) => {
  const options = { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

const formatCurrency = (amount) => {
  return `₦${amount?.toLocaleString() || 0}`;
};

const getStatusConfig = (status) => {
  const config = {
    pending: {
      bg: "bg-yellow-100",
      text: "text-yellow-800",
      icon: Clock,
      label: "Pending",
      color: "yellow",
      actions: ['processing', 'cancelled']
    },
    processing: {
      bg: "bg-blue-100",
      text: "text-blue-800",
      icon: Package,
      label: "Processing",
      color: "blue",
      actions: ['shipped', 'cancelled']
    },
    shipped: {
      bg: "bg-purple-100",
      text: "text-purple-800",
      icon: Truck,
      label: "Shipped",
      color: "purple",
      actions: ['delivered', 'cancelled']
    },
    delivered: {
      bg: "bg-green-100",
      text: "text-green-800",
      icon: CheckCircle,
      label: "Delivered",
      color: "green",
      actions: []
    },
    cancelled: {
      bg: "bg-red-100",
      text: "text-red-800",
      icon: XCircle,
      label: "Cancelled",
      color: "red",
      actions: []
    }
  };
  return config[status] || config.pending;
};

const getPaymentStatusConfig = (status) => {
  return status === 'paid' 
    ? { bg: "bg-green-100", text: "text-green-800", icon: CheckCircle, label: "Paid" }
    : { bg: "bg-yellow-100", text: "text-yellow-800", icon: AlertCircle, label: "Pending" };
};

// ---------------------------------------------------------------------------
// StatusBadge Component
// ---------------------------------------------------------------------------
const StatusBadge = ({ status, type = "order", size = "md" }) => {
  const config = type === "order" ? getStatusConfig(status) : getPaymentStatusConfig(status);
  const Icon = config.icon;
  
  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-3 py-1.5 text-sm",
    lg: "px-4 py-2 text-base"
  };

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full font-medium ${sizeClasses[size]} ${config.bg} ${config.text}`}>
      <Icon className={size === 'sm' ? 'w-3 h-3' : 'w-4 h-4'} />
      {config.label}
    </span>
  );
};

// ---------------------------------------------------------------------------
// StatCard Component
// ---------------------------------------------------------------------------
const StatCard = ({ title, value, icon: Icon, color, trend, subtitle }) => {
  const colorClasses = {
    pink: "bg-pink-100 text-pink-600",
    green: "bg-green-100 text-green-600",
    blue: "bg-blue-100 text-blue-600",
    purple: "bg-purple-100 text-purple-600",
    yellow: "bg-yellow-100 text-yellow-600",
    red: "bg-red-100 text-red-600",
    indigo: "bg-indigo-100 text-indigo-600"
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorClasses[color]}`}>
          <Icon className="w-6 h-6" />
        </div>
        {trend && (
          <span className={`text-sm font-medium ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {trend > 0 ? '+' : ''}{trend}%
          </span>
        )}
      </div>
      <h3 className="text-2xl font-bold text-gray-900 mb-1">{value}</h3>
      <p className="text-sm text-gray-600">{title}</p>
      {subtitle && <p className="text-xs text-gray-500 mt-2">{subtitle}</p>}
    </div>
  );
};

// ---------------------------------------------------------------------------
// FilterBar Component
// ---------------------------------------------------------------------------
const FilterBar = ({ 
  filters,
  onFilterChange,
  onSearch,
  onExport,
  totalOrders,
  onRefresh
}) => {
  const [showFilters, setShowFilters] = useState(false);

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'pending', label: 'Pending' },
    { value: 'processing', label: 'Processing' },
    { value: 'shipped', label: 'Shipped' },
    { value: 'delivered', label: 'Delivered' },
    { value: 'cancelled', label: 'Cancelled' }
  ];

  const paymentOptions = [
    { value: 'all', label: 'All Payments' },
    { value: 'paid', label: 'Paid' },
    { value: 'pending', label: 'Payment Pending' }
  ];

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'highest', label: 'Highest Amount' },
    { value: 'lowest', label: 'Lowest Amount' }
  ];

  const dateRangeOptions = [
    { value: 'all', label: 'All Time' },
    { value: 'today', label: 'Today' },
    { value: 'yesterday', label: 'Yesterday' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'year', label: 'This Year' },
    { value: 'custom', label: 'Custom Range' }
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
      {/* Search and Quick Actions */}
      <div className="flex flex-col lg:flex-row gap-4 mb-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by order ID, customer name, email..."
            value={filters.search}
            onChange={(e) => onSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-400 transition-colors"
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={onRefresh}
            className="px-4 py-3 border-2 border-gray-200 rounded-xl text-gray-700 hover:border-indigo-400 hover:bg-indigo-50 transition-colors flex items-center gap-2"
          >
            <RefreshCw className="w-5 h-5" />
            <span className="hidden sm:inline">Refresh</span>
          </button>
          
          <button
            onClick={onExport}
            className="px-4 py-3 border-2 border-gray-200 rounded-xl text-gray-700 hover:border-indigo-400 hover:bg-indigo-50 transition-colors flex items-center gap-2"
          >
            <Download className="w-5 h-5" />
            <span className="hidden sm:inline">Export</span>
          </button>
          
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-4 py-3 border-2 border-gray-200 rounded-xl text-gray-700 hover:border-indigo-400 hover:bg-indigo-50 transition-colors flex items-center gap-2"
          >
            <Filter className="w-5 h-5" />
            <span className="hidden sm:inline">Filters</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>

      {/* Advanced Filters */}
      {showFilters && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-gray-200">
          {/* Status Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Order Status
            </label>
            <select
              value={filters.status}
              onChange={(e) => onFilterChange('status', e.target.value)}
              className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-400"
            >
              {statusOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Payment Status Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Payment Status
            </label>
            <select
              value={filters.paymentStatus}
              onChange={(e) => onFilterChange('paymentStatus', e.target.value)}
              className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-400"
            >
              {paymentOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Date Range */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date Range
            </label>
            <select
              value={filters.dateRange}
              onChange={(e) => onFilterChange('dateRange', e.target.value)}
              className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-400"
            >
              {dateRangeOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Sort By */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sort By
            </label>
            <select
              value={filters.sortBy}
              onChange={(e) => onFilterChange('sortBy', e.target.value)}
              className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-400"
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Custom Date Range (shown when 'custom' is selected) */}
          {filters.dateRange === 'custom' && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  From Date
                </label>
                <input
                  type="date"
                  value={filters.fromDate}
                  onChange={(e) => onFilterChange('fromDate', e.target.value)}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  To Date
                </label>
                <input
                  type="date"
                  value={filters.toDate}
                  onChange={(e) => onFilterChange('toDate', e.target.value)}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-400"
                />
              </div>
            </>
          )}
        </div>
      )}

      {/* Results count and active filters */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div className="text-sm text-gray-600">
          Showing <span className="font-semibold text-indigo-600">{totalOrders}</span> orders
        </div>
        
        {/* Active filters */}
        <div className="flex flex-wrap gap-2">
          {filters.status !== 'all' && (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs">
              Status: {filters.status}
              <button onClick={() => onFilterChange('status', 'all')}>
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.paymentStatus !== 'all' && (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs">
              Payment: {filters.paymentStatus}
              <button onClick={() => onFilterChange('paymentStatus', 'all')}>
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.dateRange !== 'all' && (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs">
              Date: {filters.dateRange}
              <button onClick={() => onFilterChange('dateRange', 'all')}>
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// OrderTable Component
// ---------------------------------------------------------------------------
const OrderTable = ({ 
  orders, 
  onUpdateStatus, 
  onViewDetails, 
  onSendEmail,
  selectedOrders,
  onSelectOrder,
  onSelectAll,
  loading
}) => {
  const [expandedOrder, setExpandedOrder] = useState(null);

  const toggleExpand = (orderId) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
        <Loader2 className="w-12 h-12 text-indigo-600 animate-spin mx-auto mb-4" />
        <p className="text-gray-600">Loading orders...</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-left">
                <input
                  type="checkbox"
                  checked={selectedOrders.length === orders.length && orders.length > 0}
                  onChange={onSelectAll}
                  className="w-4 h-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
                />
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Order ID
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Customer
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Items
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Total
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Payment
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {orders.map((order) => {
              const statusConfig = getStatusConfig(order.status);
              const paymentConfig = getPaymentStatusConfig(order.paymentStatus);
              
              return (
                <>
                  <tr 
                    key={order._id}
                    className={`hover:bg-gray-50 transition-colors cursor-pointer ${
                      expandedOrder === order._id ? 'bg-indigo-50' : ''
                    }`}
                    onClick={() => toggleExpand(order._id)}
                  >
                    <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={selectedOrders.includes(order._id)}
                        onChange={() => onSelectOrder(order._id)}
                        className="w-4 h-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
                      />
                    </td>
                    <td className="px-6 py-4 font-mono text-sm">
                      #{order._id.slice(-8).toUpperCase()}
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-gray-900">
                          {order.shippingAddress?.firstName} {order.shippingAddress?.lastName}
                        </p>
                        <p className="text-xs text-gray-500">{order.shippingAddress?.email}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {formatDate(order.createdAt)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1">
                        <span className="font-medium">{order.items?.length || 0}</span>
                        <span className="text-xs text-gray-500">items</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-bold text-gray-900">
                      {formatCurrency(order.total)}
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={order.status} size="sm" />
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={order.paymentStatus} type="payment" size="sm" />
                    </td>
                    <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onViewDetails(order._id)}
                          className="p-2 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {statusConfig.actions.length > 0 && (
                          <select
                            onChange={(e) => onUpdateStatus(order._id, e.target.value)}
                            className="px-2 py-1 border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-indigo-400"
                            title="Update Status"
                            value=""
                          >
                            <option value="" disabled>Update</option>
                            {statusConfig.actions.map(action => (
                              <option key={action} value={action}>
                                Mark as {action}
                              </option>
                            ))}
                          </select>
                        )}
                      </div>
                    </td>
                  </tr>
                  
                  {/* Expanded Row - Order Details */}
                  {expandedOrder === order._id && (
                    <tr className="bg-indigo-50">
                      <td colSpan="9" className="px-6 py-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {/* Shipping Address */}
                          <div>
                            <h4 className="font-semibold text-sm mb-2 flex items-center gap-1">
                              <Package className="w-4 h-4" />
                              Shipping Address
                            </h4>
                            <p className="text-sm text-gray-600">
                              {order.shippingAddress?.address}<br />
                              {order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.zipCode}<br />
                              {order.shippingAddress?.country}<br />
                              Phone: {order.shippingAddress?.phone}
                            </p>
                          </div>

                          {/* Order Items */}
                          <div>
                            <h4 className="font-semibold text-sm mb-2">Order Items</h4>
                            <div className="space-y-2">
                              {order.items?.map((item, idx) => (
                                <div key={idx} className="flex items-center gap-2 text-sm">
                                  <span className="w-6 h-6 bg-indigo-200 rounded-full flex items-center justify-center text-xs">
                                    {item.quantity}
                                  </span>
                                  <span className="flex-1 text-gray-600 truncate">{item.name}</span>
                                  <span className="font-medium">{formatCurrency(item.price)}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Payment Info */}
                          <div>
                            <h4 className="font-semibold text-sm mb-2 flex items-center gap-1">
                              <CreditCard className="w-4 h-4" />
                              Payment Info
                            </h4>
                            <p className="text-sm text-gray-600">
                              Method: {order.paymentMethod}<br />
                              Status: {order.paymentStatus}<br />
                              Subtotal: {formatCurrency(order.subtotal)}<br />
                              Shipping: {order.shippingCost === 0 ? 'FREE' : formatCurrency(order.shippingCost)}<br />
                              <span className="font-bold">Total: {formatCurrency(order.total)}</span>
                            </p>
                            {order.paymentResult && (
                              <p className="text-xs text-gray-500 mt-2">
                                Ref: {order.paymentResult.id}
                              </p>
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              );
            })}
          </tbody>
        </table>
      </div>

      {orders.length === 0 && !loading && (
        <div className="p-12 text-center">
          <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No orders found</h3>
          <p className="text-gray-600">Try adjusting your filters or search criteria</p>
        </div>
      )}
    </div>
  );
};

// ---------------------------------------------------------------------------
// BulkActions Component
// ---------------------------------------------------------------------------
const BulkActions = ({ selectedOrders, onBulkAction, onClearSelection }) => {
  const [action, setAction] = useState('');

  if (selectedOrders.length === 0) return null;

  const handleActionChange = (e) => {
    const selectedAction = e.target.value;
    if (selectedAction) {
      onBulkAction(selectedAction);
      setAction('');
    }
  };

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50">
      <div className="bg-white rounded-full shadow-xl border border-indigo-200 px-6 py-3 flex items-center gap-4">
        <span className="text-sm font-medium text-gray-700">
          {selectedOrders.length} order{selectedOrders.length > 1 ? 's' : ''} selected
        </span>
        
        <div className="h-4 w-px bg-gray-300"></div>
        
        <select
          value={action}
          onChange={handleActionChange}
          className="px-3 py-1 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-indigo-400"
        >
          <option value="">Bulk Actions</option>
          <option value="processing">Mark as Processing</option>
          <option value="shipped">Mark as Shipped</option>
          <option value="delivered">Mark as Delivered</option>
          <option value="cancelled">Mark as Cancelled</option>
          <option value="export">Export Selected</option>
        </select>
        
        <button
          onClick={onClearSelection}
          className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// UpdateStatusModal Component
// ---------------------------------------------------------------------------
const UpdateStatusModal = ({ isOpen, onClose, onConfirm, order, currentStatus }) => {
  const [status, setStatus] = useState(currentStatus);
  const [note, setNote] = useState("");
  const [trackingNumber, setTrackingNumber] = useState("");
  const [carrier, setCarrier] = useState("");

  if (!isOpen) return null;

  const statusOptions = [
    { value: 'pending', label: 'Pending', icon: Clock },
    { value: 'processing', label: 'Processing', icon: Package },
    { value: 'shipped', label: 'Shipped', icon: Truck },
    { value: 'delivered', label: 'Delivered', icon: CheckCircle },
    { value: 'cancelled', label: 'Cancelled', icon: XCircle }
  ];

  const handleSubmit = () => {
    onConfirm(status, { note, trackingNumber, carrier });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl max-w-md w-full p-6">
        <h3 className="text-xl font-bold mb-4">Update Order Status</h3>
        
        <p className="text-sm text-gray-600 mb-4">
          Order #{order?._id?.slice(-8).toUpperCase()}
        </p>

        <div className="space-y-3 mb-4">
          {statusOptions.map((option) => {
            const Icon = option.icon;
            return (
              <label
                key={option.value}
                className={`flex items-center gap-3 p-3 border-2 rounded-xl cursor-pointer transition-all ${
                  status === option.value
                    ? 'border-indigo-500 bg-indigo-50'
                    : 'border-gray-200 hover:border-indigo-300'
                }`}
              >
                <input
                  type="radio"
                  name="status"
                  value={option.value}
                  checked={status === option.value}
                  onChange={(e) => setStatus(e.target.value)}
                  className="hidden"
                />
                <Icon className={`w-5 h-5 ${
                  status === option.value ? 'text-indigo-600' : 'text-gray-500'
                }`} />
                <span className={`flex-1 font-medium ${
                  status === option.value ? 'text-indigo-600' : 'text-gray-700'
                }`}>
                  {option.label}
                </span>
                {status === option.value && (
                  <Check className="w-5 h-5 text-indigo-600" />
                )}
              </label>
            );
          })}
        </div>

        {status === 'shipped' && (
          <div className="space-y-3 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tracking Number
              </label>
              <input
                type="text"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                placeholder="Enter tracking number"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Carrier
              </label>
              <select
                value={carrier}
                onChange={(e) => setCarrier(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-400"
              >
                <option value="">Select carrier</option>
                <option value="DHL">DHL</option>
                <option value="FedEx">FedEx</option>
                <option value="UPS">UPS</option>
                <option value="USPS">USPS</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
        )}

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Add Note (Optional)
          </label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add a note about this status update..."
            rows="3"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-400"
          />
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleSubmit}
            className="flex-1 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl font-semibold hover:from-indigo-600 hover:to-purple-600"
          >
            Update Status
          </button>
          <button
            onClick={onClose}
            className="flex-1 py-3 border-2 border-gray-200 rounded-xl font-semibold hover:border-indigo-300"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Main AdminOrders Component
// ---------------------------------------------------------------------------
export default function AdminOrders() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
    processingOrders: 0,
    shippedOrders: 0,
    deliveredOrders: 0,
    cancelledOrders: 0,
    paidOrders: 0
  });

  // Filter states
  const [filters, setFilters] = useState({
    search: "",
    status: "all",
    paymentStatus: "all",
    dateRange: "all",
    fromDate: "",
    toDate: "",
    sortBy: "newest"
  });

  // Selection states
  const [selectedOrders, setSelectedOrders] = useState([]);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedOrderForUpdate, setSelectedOrderForUpdate] = useState(null);

  // Pagination
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    pages: 0
  });

  // ---------------------------------------------------------------------------
  // Fetch orders
  // ---------------------------------------------------------------------------
  const fetchOrders = async () => {
    try {
      setLoading(true);
      // Build query params
      const params = new URLSearchParams({
        page: pagination.page,
        limit: pagination.limit,
        ...filters
      });
      
      const response = await api.get(`/admin/orders?${params}`);
      setOrders(response.data.orders || []);
      setStats(response.data.stats || {});
      setPagination(response.data.pagination || {});
      setError("");
    } catch (err) {
      console.error("Error fetching orders:", err);
      setError(err.response?.data?.message || "Failed to load orders");
      toast.error("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [pagination.page, filters.status, filters.paymentStatus, filters.dateRange, filters.sortBy]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (filters.search !== undefined) {
        fetchOrders();
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [filters.search]);

  // ---------------------------------------------------------------------------
  // Handlers
  // ---------------------------------------------------------------------------
  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPagination(prev => ({ ...prev, page: 1 })); // Reset to first page
  };

  const handleSearch = (value) => {
    setFilters(prev => ({ ...prev, search: value }));
  };

  const handleUpdateStatus = async (orderId, newStatus, data = {}) => {
    try {
      await api.put(`/admin/orders/${orderId}/status`, {
        status: newStatus,
        ...data
      });
      
      toast.success(`Order status updated to ${newStatus}`);
      fetchOrders(); // Refresh orders
      setShowStatusModal(false);
      setSelectedOrderForUpdate(null);
    } catch (err) {
      console.error("Error updating order:", err);
      toast.error(err.response?.data?.message || "Failed to update order status");
    }
  };

  const handleBulkAction = async (action) => {
    if (!action || selectedOrders.length === 0) return;

    try {
      if (action === 'export') {
        // Handle export
        const response = await api.post('/admin/orders/bulk', {
          action: 'export',
          orderIds: selectedOrders
        });
        
        // Create CSV
        const orders = response.data.data;
        // ... CSV generation logic
        
        toast.success(`${selectedOrders.length} orders exported`);
      } else {
        await api.post('/admin/orders/bulk', {
          action: 'status',
          orderIds: selectedOrders,
          data: { status: action }
        });
        
        toast.success(`${selectedOrders.length} orders updated to ${action}`);
      }
      
      setSelectedOrders([]);
      fetchOrders();
    } catch (err) {
      console.error("Error performing bulk action:", err);
      toast.error(err.response?.data?.message || "Failed to perform bulk action");
    }
  };

  const handleExport = async () => {
    try {
      const params = new URLSearchParams(filters);
      const response = await api.get(`/admin/orders/export/csv?${params}`, {
        responseType: 'blob'
      });
      
      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `orders-export-${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      
      toast.success("Orders exported successfully");
    } catch (err) {
      console.error("Error exporting orders:", err);
      toast.error("Failed to export orders");
    }
  };

  const handleSelectOrder = (orderId) => {
    setSelectedOrders(prev => 
      prev.includes(orderId)
        ? prev.filter(id => id !== orderId)
        : [...prev, orderId]
    );
  };

  const handleSelectAll = () => {
    if (selectedOrders.length === orders.length) {
      setSelectedOrders([]);
    } else {
      setSelectedOrders(orders.map(o => o._id));
    }
  };

  const handleClearSelection = () => {
    setSelectedOrders([]);
  };

  const handlePageChange = (newPage) => {
    setPagination(prev => ({ ...prev, page: newPage }));
    window.scrollTo(0, 0);
  };

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------
  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Management</h1>
        <p className="text-gray-600">
          Manage and track all customer orders in one place
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="Total Orders"
          value={stats.totalOrders}
          icon={Package}
          color="indigo"
        />
        <StatCard
          title="Total Revenue"
          value={formatCurrency(stats.totalRevenue)}
          icon={DollarSign}
          color="green"
        />
        <StatCard
          title="Pending"
          value={stats.pendingOrders}
          icon={Clock}
          color="yellow"
        />
        <StatCard
          title="Processing"
          value={stats.processingOrders}
          icon={Package}
          color="blue"
        />
        <StatCard
          title="Shipped"
          value={stats.shippedOrders}
          icon={Truck}
          color="purple"
        />
        <StatCard
          title="Delivered"
          value={stats.deliveredOrders}
          icon={CheckCircle}
          color="green"
        />
        <StatCard
          title="Cancelled"
          value={stats.cancelledOrders}
          icon={XCircle}
          color="red"
        />
        <StatCard
          title="Paid Orders"
          value={stats.paidOrders}
          icon={CreditCard}
          color="indigo"
        />
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
          <p className="text-red-600 text-sm font-medium flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            {error}
          </p>
        </div>
      )}

      {/* Filter Bar */}
      <FilterBar
        filters={filters}
        onFilterChange={handleFilterChange}
        onSearch={handleSearch}
        onExport={handleExport}
        onRefresh={fetchOrders}
        totalOrders={pagination.total}
      />

      {/* Orders Table */}
      <OrderTable
        orders={orders}
        onUpdateStatus={(orderId, newStatus) => {
          const order = orders.find(o => o._id === orderId);
          setSelectedOrderForUpdate(order);
          setShowStatusModal(true);
        }}
        onViewDetails={(orderId) => navigate(`/admin/orders/${orderId}`)}
        onSendEmail={(order) => console.log('Send email to:', order)}
        selectedOrders={selectedOrders}
        onSelectOrder={handleSelectOrder}
        onSelectAll={handleSelectAll}
        loading={loading}
      />

      {/* Pagination */}
      {pagination.pages > 1 && (
        <div className="mt-6 flex justify-center gap-2">
          <button
            onClick={() => handlePageChange(pagination.page - 1)}
            disabled={pagination.page === 1}
            className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-indigo-50"
          >
            Previous
          </button>
          <span className="px-4 py-2 text-sm text-gray-700">
            Page {pagination.page} of {pagination.pages}
          </span>
          <button
            onClick={() => handlePageChange(pagination.page + 1)}
            disabled={pagination.page === pagination.pages}
            className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-indigo-50"
          >
            Next
          </button>
        </div>
      )}

      {/* Bulk Actions */}
      <BulkActions
        selectedOrders={selectedOrders}
        onBulkAction={handleBulkAction}
        onClearSelection={handleClearSelection}
      />

      {/* Update Status Modal */}
      <UpdateStatusModal
        isOpen={showStatusModal}
        onClose={() => {
          setShowStatusModal(false);
          setSelectedOrderForUpdate(null);
        }}
        onConfirm={(status, data) => 
          handleUpdateStatus(selectedOrderForUpdate?._id, status, data)
        }
        order={selectedOrderForUpdate}
        currentStatus={selectedOrderForUpdate?.status}
      />
    </div>
  );
}