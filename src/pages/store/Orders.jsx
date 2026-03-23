import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Package, Search, Filter, ChevronDown, Calendar,
  ShoppingBag, CreditCard, Truck, CheckCircle,
  XCircle, AlertCircle, Clock, Download, Eye,
  ArrowUpDown, MoreVertical, Loader2
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import api from "../../api/axios";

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
      progress: 25
    },
    processing: {
      bg: "bg-blue-100",
      text: "text-blue-800",
      icon: Package,
      label: "Processing",
      progress: 50
    },
    shipped: {
      bg: "bg-purple-100",
      text: "text-purple-800",
      icon: Truck,
      label: "Shipped",
      progress: 75
    },
    delivered: {
      bg: "bg-green-100",
      text: "text-green-800",
      icon: CheckCircle,
      label: "Delivered",
      progress: 100
    },
    cancelled: {
      bg: "bg-red-100",
      text: "text-red-800",
      icon: XCircle,
      label: "Cancelled",
      progress: 0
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
const StatusBadge = ({ status, type = "order" }) => {
  const config = type === "order" ? getStatusConfig(status) : getPaymentStatusConfig(status);
  const Icon = config.icon;

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
      <Icon className="w-3.5 h-3.5" />
      {config.label}
    </span>
  );
};

// ---------------------------------------------------------------------------
// OrderCard Component
// ---------------------------------------------------------------------------
const OrderCard = ({ order, onViewDetails, onTrackOrder }) => {
  const navigate = useNavigate();
  const statusConfig = getStatusConfig(order.status);
  const paymentConfig = getPaymentStatusConfig(order.paymentStatus);
  const StatusIcon = statusConfig.icon;
  const PaymentIcon = paymentConfig.icon;

  const handleViewDetails = () => {
    if (onViewDetails) {
      onViewDetails(order._id);
    } else {
      navigate(`dashboard/orders/${order._id}`);
    }
  };

  const handleTrackOrder = () => {
    if (onTrackOrder) {
      onTrackOrder(order._id);
    } else {
      navigate(`dashboard/orders/${order._id}/track`);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 hover:border-pink-200 hover:shadow-lg transition-all duration-300 overflow-hidden">
      {/* Order Header */}
      <div className="bg-gradient-to-r from-gray-50 to-pink-50/50 px-6 py-4 border-b border-gray-100">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center">
              <Package className="w-5 h-5 text-pink-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Order #{order._id.slice(-8).toUpperCase()}</p>
              <div className="flex items-center gap-2 mt-1">
                <Calendar className="w-3.5 h-3.5 text-gray-400" />
                <p className="text-xs text-gray-500">{formatDate(order.createdAt)}</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <StatusBadge status={order.status} type="order" />
            <StatusBadge status={order.paymentStatus} type="payment" />
          </div>
        </div>
      </div>

      {/* Order Items Preview */}
      <div className="px-6 py-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex -space-x-2">
            {order.items?.slice(0, 3).map((item, index) => (
              <div
                key={index}
                className="w-10 h-10 rounded-full border-2 border-white bg-pink-100 overflow-hidden"
                style={{ zIndex: 3 - index }}
              >
                <img
                  src={item.image || "https://via.placeholder.com/40x40?text=Product"}
                  alt={item.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/40x40?text=No+Image";
                  }}
                />
              </div>
            ))}
            {order.items?.length > 3 && (
              <div className="w-10 h-10 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-xs font-medium text-gray-600">
                +{order.items.length - 3}
              </div>
            )}
          </div>
          <div className="flex-1">
            <p className="text-sm text-gray-600">
              {order.items?.length} item{order.items?.length !== 1 ? 's' : ''}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Total Amount</p>
            <p className="text-lg font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              {formatCurrency(order.total)}
            </p>
          </div>
        </div>

        {/* Progress Bar for non-cancelled orders */}
        {order.status !== 'cancelled' && (
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <StatusIcon className={`w-4 h-4 ${statusConfig.text}`} />
                <span className="text-xs font-medium text-gray-700">
                  {statusConfig.label}
                </span>
              </div>
              <span className="text-xs text-gray-500">{statusConfig.progress}%</span>
            </div>
            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  order.status === 'delivered' ? 'bg-green-500' :
                  order.status === 'shipped' ? 'bg-purple-500' :
                  order.status === 'processing' ? 'bg-blue-500' :
                  'bg-yellow-500'
                }`}
                style={{ width: `${statusConfig.progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-100">
          <button
            onClick={handleViewDetails}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-pink-50 text-pink-600 rounded-xl text-sm font-semibold hover:bg-pink-100 transition-colors"
          >
            <Eye className="w-4 h-4" />
            View Details
          </button>
          {order.status !== 'cancelled' && order.status !== 'delivered' && (
            <button
              onClick={handleTrackOrder}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 border-2 border-pink-200 text-pink-600 rounded-xl text-sm font-semibold hover:bg-pink-50 transition-colors"
            >
              <Truck className="w-4 h-4" />
              Track Order
            </button>
          )}
          {order.status === 'delivered' && (
            <button
              onClick={() => navigate(`/products?reorder=${order._id}`)}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl text-sm font-semibold hover:from-pink-600 hover:to-rose-600 transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              Buy Again
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// FilterBar Component
// ---------------------------------------------------------------------------
const FilterBar = ({ 
  searchQuery, 
  onSearchChange, 
  statusFilter, 
  onStatusFilterChange,
  sortBy,
  onSortChange,
  totalOrders 
}) => {
  const [showFilters, setShowFilters] = useState(false);

  const statusOptions = [
    { value: 'all', label: 'All Orders' },
    { value: 'pending', label: 'Pending' },
    { value: 'processing', label: 'Processing' },
    { value: 'shipped', label: 'Shipped' },
    { value: 'delivered', label: 'Delivered' },
    { value: 'cancelled', label: 'Cancelled' }
  ];

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'highest', label: 'Highest Amount' },
    { value: 'lowest', label: 'Lowest Amount' }
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4 mb-6">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Search */}
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by order ID or items..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-pink-400 transition-colors"
          />
        </div>

        {/* Filter Toggle Button (Mobile) */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="lg:hidden inline-flex items-center justify-center gap-2 px-4 py-3 border-2 border-gray-200 rounded-xl font-medium text-gray-700 hover:border-pink-400 transition-colors"
        >
          <Filter className="w-5 h-5" />
          Filters
          <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
        </button>

        {/* Filter Options */}
        <div className={`flex flex-col lg:flex-row gap-4 ${showFilters ? 'flex' : 'hidden lg:flex'}`}>
          {/* Status Filter */}
          <div className="relative min-w-[180px]">
            <select
              value={statusFilter}
              onChange={(e) => onStatusFilterChange(e.target.value)}
              className="w-full appearance-none px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-pink-400 transition-colors bg-white"
            >
              {statusOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>

          {/* Sort By */}
          <div className="relative min-w-[180px]">
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="w-full appearance-none px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-pink-400 transition-colors bg-white"
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ArrowUpDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="mt-4 text-sm text-gray-600">
        Showing <span className="font-semibold text-pink-600">{totalOrders}</span> orders
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// EmptyState Component
// ---------------------------------------------------------------------------
const EmptyState = () => {
  const navigate = useNavigate();

  return (
    <div className="text-center py-16 px-4">
      <div className="w-24 h-24 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <Package className="w-12 h-12 text-pink-600" />
      </div>
      <h3 className="text-2xl font-bold text-gray-900 mb-3">No orders yet</h3>
      <p className="text-gray-600 mb-8 max-w-md mx-auto">
        Looks like you haven't placed any orders yet. Start shopping to see your orders here!
      </p>
      <button
        onClick={() => navigate("/")}
        className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full font-semibold hover:from-pink-600 hover:to-rose-600 transition-all shadow-lg"
      >
        <ShoppingBag className="w-5 h-5" />
        Start Shopping
      </button>
    </div>
  );
};

// ---------------------------------------------------------------------------
// LoadingSkeleton Component
// ---------------------------------------------------------------------------
const LoadingSkeleton = () => (
  <div className="space-y-4">
    {[1, 2, 3].map((i) => (
      <div key={i} className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="animate-pulse">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
            <div className="flex-1">
              <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-24"></div>
            </div>
            <div className="w-20 h-8 bg-gray-200 rounded-full"></div>
          </div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
            <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
            <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
          </div>
          <div className="h-2 bg-gray-200 rounded-full mb-4"></div>
          <div className="flex gap-3">
            <div className="flex-1 h-10 bg-gray-200 rounded-xl"></div>
            <div className="flex-1 h-10 bg-gray-200 rounded-xl"></div>
          </div>
        </div>
      </div>
    ))}
  </div>
);

// ---------------------------------------------------------------------------
// Main Orders Component
// ---------------------------------------------------------------------------
export default function Orders() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  // ---------------------------------------------------------------------------
  // Fetch orders
  // ---------------------------------------------------------------------------
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const response = await api.get("/orders");
        setOrders(response.data.orders || []);
        setError("");
      } catch (err) {
        console.error("Error fetching orders:", err);
        setError(err.response?.data?.message || "Failed to load orders");
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchOrders();
    }
  }, [user]);

  // ---------------------------------------------------------------------------
  // Filter and sort orders
  // ---------------------------------------------------------------------------
  useEffect(() => {
    let result = [...orders];

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(order => 
        order._id.toLowerCase().includes(query) ||
        order.items?.some(item => item.name?.toLowerCase().includes(query))
      );
    }

    // Apply status filter
    if (statusFilter !== "all") {
      result = result.filter(order => order.status === statusFilter);
    }

    // Apply sorting
    result.sort((a, b) => {
      switch (sortBy) {
        case "oldest":
          return new Date(a.createdAt) - new Date(b.createdAt);
        case "highest":
          return (b.total || 0) - (a.total || 0);
        case "lowest":
          return (a.total || 0) - (b.total || 0);
        case "newest":
        default:
          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });

    setFilteredOrders(result);
  }, [orders, searchQuery, statusFilter, sortBy]);

  // ---------------------------------------------------------------------------
  // Handle order actions
  // ---------------------------------------------------------------------------
  const handleViewDetails = (orderId) => {
    navigate(`/dashboard/orders/${orderId}`);
  };

  const handleTrackOrder = (orderId) => {
    navigate(`/dashboard/orders/${orderId}/track`);
  };

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Orders</h1>
          <p className="text-gray-600">
            View and track all your orders in one place
          </p>
        </div>

        {/* Filter Bar */}
        <FilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          sortBy={sortBy}
          onSortChange={setSortBy}
          totalOrders={filteredOrders.length}
        />

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
            <p className="text-red-600 text-sm font-medium flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              {error}
            </p>
          </div>
        )}

        {/* Orders List */}
        {loading ? (
          <LoadingSkeleton />
        ) : filteredOrders.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <OrderCard
                key={order._id}
                order={order}
                onViewDetails={handleViewDetails}
                onTrackOrder={handleTrackOrder}
              />
            ))}
          </div>
        )}

        {/* Order Statistics (Optional) */}
        {!loading && filteredOrders.length > 0 && (
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl p-4 text-center border border-gray-200">
              <p className="text-2xl font-bold text-pink-600">{orders.length}</p>
              <p className="text-xs text-gray-600">Total Orders</p>
            </div>
            <div className="bg-white rounded-xl p-4 text-center border border-gray-200">
              <p className="text-2xl font-bold text-green-600">
                {orders.filter(o => o.status === 'delivered').length}
              </p>
              <p className="text-xs text-gray-600">Delivered</p>
            </div>
            <div className="bg-white rounded-xl p-4 text-center border border-gray-200">
              <p className="text-2xl font-bold text-blue-600">
                {orders.filter(o => o.status === 'processing' || o.status === 'shipped').length}
              </p>
              <p className="text-xs text-gray-600">In Progress</p>
            </div>
            <div className="bg-white rounded-xl p-4 text-center border border-gray-200">
              <p className="text-2xl font-bold text-purple-600">
                ₦{orders.reduce((sum, o) => sum + (o.total || 0), 0).toLocaleString()}
              </p>
              <p className="text-xs text-gray-600">Total Spent</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}