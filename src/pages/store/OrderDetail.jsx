import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft, Package, Truck, CheckCircle, XCircle, 
  AlertCircle, Clock, MapPin, CreditCard, ShoppingBag,
  Calendar, User, Phone, Mail, Home, Briefcase,
  Download, Printer, Share2, ChevronRight, HelpCircle,
  MessageCircle, RefreshCw, Star
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import api from "../../api/axios";

// ---------------------------------------------------------------------------
// Helper functions
// ---------------------------------------------------------------------------
const formatDate = (dateString) => {
  const options = { 
    year: 'numeric', 
    month: 'long', 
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
      progress: 25,
      description: "Your order has been received and is waiting to be processed."
    },
    processing: {
      bg: "bg-blue-100",
      text: "text-blue-800",
      icon: Package,
      label: "Processing",
      color: "blue",
      progress: 50,
      description: "Your order is being prepared for shipment."
    },
    shipped: {
      bg: "bg-purple-100",
      text: "text-purple-800",
      icon: Truck,
      label: "Shipped",
      color: "purple",
      progress: 75,
      description: "Your order has been shipped and is on its way."
    },
    delivered: {
      bg: "bg-green-100",
      text: "text-green-800",
      icon: CheckCircle,
      label: "Delivered",
      color: "green",
      progress: 100,
      description: "Your order has been delivered successfully."
    },
    cancelled: {
      bg: "bg-red-100",
      text: "text-red-800",
      icon: XCircle,
      label: "Cancelled",
      color: "red",
      progress: 0,
      description: "This order has been cancelled."
    }
  };
  return config[status] || config.pending;
};

const getPaymentStatusConfig = (status) => {
  return status === 'paid' 
    ? { 
        bg: "bg-green-100", 
        text: "text-green-800", 
        icon: CheckCircle, 
        label: "Paid",
        description: "Payment has been successfully processed."
      }
    : { 
        bg: "bg-yellow-100", 
        text: "text-yellow-800", 
        icon: AlertCircle, 
        label: "Pending",
        description: "Payment is pending. Complete payment to confirm your order."
      };
};

// ---------------------------------------------------------------------------
// StatusBadge Component
// ---------------------------------------------------------------------------
const StatusBadge = ({ status, type = "order", size = "md" }) => {
  const config = type === "order" ? getStatusConfig(status) : getPaymentStatusConfig(status);
  const Icon = config.icon;
  
  const sizeClasses = {
    sm: "px-2 py-1 text-xs",
    md: "px-3 py-1.5 text-sm",
    lg: "px-4 py-2 text-base"
  };

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full font-medium ${sizeClasses[size]} ${config.bg} ${config.text}`}>
      <Icon className={`${size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'}`} />
      {config.label}
    </span>
  );
};

// ---------------------------------------------------------------------------
// TimelineStep Component
// ---------------------------------------------------------------------------
const TimelineStep = ({ status, isActive, isCompleted, isLast, title, description, date, icon: Icon }) => {
  return (
    <div className="relative flex gap-4 pb-8">
      {/* Icon */}
      <div className="relative">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
          isCompleted ? 'bg-green-500' :
          isActive ? 'bg-pink-500' :
          'bg-gray-200'
        }`}>
          {isCompleted ? (
            <CheckCircle className="w-5 h-5 text-white" />
          ) : (
            <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-500'}`} />
          )}
        </div>
        {!isLast && (
          <div className={`absolute top-10 left-5 w-0.5 h-12 -translate-x-1/2 ${
            isCompleted ? 'bg-green-500' : 'bg-gray-200'
          }`} />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
          <h4 className={`font-semibold ${
            isCompleted ? 'text-green-600' :
            isActive ? 'text-pink-600' :
            'text-gray-500'
          }`}>
            {title}
          </h4>
          {date && (
            <span className="text-xs text-gray-500">{formatDate(date)}</span>
          )}
        </div>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// OrderTimeline Component
// ---------------------------------------------------------------------------
const OrderTimeline = ({ order }) => {
  const steps = [
    {
      key: 'placed',
      title: 'Order Placed',
      description: 'Your order has been received',
      icon: ShoppingBag,
      date: order.createdAt,
      status: 'completed'
    },
    {
      key: 'processing',
      title: 'Processing',
      description: 'Your order is being prepared',
      icon: Package,
      date: order.processedAt,
      status: order.status === 'processing' || order.status === 'shipped' || order.status === 'delivered' ? 'completed' : 
             order.status === 'pending' ? 'pending' : 'upcoming'
    },
    {
      key: 'shipped',
      title: 'Shipped',
      description: 'Your order is on the way',
      icon: Truck,
      date: order.shippedAt,
      status: order.status === 'shipped' || order.status === 'delivered' ? 'completed' : 
             order.status === 'processing' ? 'active' : 'upcoming'
    },
    {
      key: 'delivered',
      title: 'Delivered',
      description: 'Order has been delivered',
      icon: CheckCircle,
      date: order.deliveredAt,
      status: order.status === 'delivered' ? 'completed' : 
             order.status === 'shipped' ? 'active' : 'upcoming'
    }
  ];

  if (order.status === 'cancelled') {
    return (
      <div className="flex gap-4">
        <div className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center">
          <XCircle className="w-5 h-5 text-white" />
        </div>
        <div>
          <h4 className="font-semibold text-red-600">Order Cancelled</h4>
          <p className="text-sm text-gray-600">{order.cancellationReason || 'Order was cancelled'}</p>
          {order.cancelledAt && (
            <p className="text-xs text-gray-500 mt-1">Cancelled on {formatDate(order.cancelledAt)}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      {steps.map((step, index) => (
        <TimelineStep
          key={step.key}
          title={step.title}
          description={step.description}
          icon={step.icon}
          date={step.date}
          isCompleted={step.status === 'completed'}
          isActive={step.status === 'active'}
          isLast={index === steps.length - 1}
        />
      ))}
    </div>
  );
};

// ---------------------------------------------------------------------------
// OrderItem Component
// ---------------------------------------------------------------------------
const OrderItem = ({ item, showReviewButton = false }) => {
  const navigate = useNavigate();

  return (
    <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
      <div className="w-20 h-20 rounded-lg overflow-hidden bg-white shrink-0">
        <img
          src={item.image || "https://via.placeholder.com/80x80?text=Product"}
          alt={item.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/80x80?text=No+Image";
          }}
        />
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
          <div>
            <h4 className="font-semibold text-gray-900 mb-1">{item.name}</h4>
            <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
          </div>
          <div className="text-right">
            <p className="font-bold text-gray-900">{formatCurrency(item.price * item.quantity)}</p>
            <p className="text-xs text-gray-500">{formatCurrency(item.price)} each</p>
          </div>
        </div>

        {showReviewButton && (
          <button
            onClick={() => navigate(`/products/${item.product}/review`)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-medium text-gray-700 hover:border-pink-300 hover:text-pink-600 transition-colors"
          >
            <Star className="w-3.5 h-3.5" />
            Write a Review
          </button>
        )}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// AddressDisplay Component
// ---------------------------------------------------------------------------
const AddressDisplay = ({ address, type = "shipping" }) => {
  const getIcon = () => {
    if (address.type === "home") return <Home className="w-5 h-5" />;
    if (address.type === "work") return <Briefcase className="w-5 h-5" />;
    return <MapPin className="w-5 h-5" />;
  };

  return (
    <div className="bg-pink-50 rounded-2xl p-5 border border-pink-100">
      <div className="flex items-center gap-2 mb-3">
        {getIcon()}
        <h3 className="font-semibold text-gray-900">
          {type === "shipping" ? "Shipping Address" : "Billing Address"}
        </h3>
        {address.isDefault && (
          <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Default</span>
        )}
      </div>
      
      <div className="space-y-1">
        <p className="font-medium text-gray-900">
          {address.firstName} {address.lastName}
        </p>
        <p className="text-sm text-gray-600">{address.address}</p>
        <p className="text-sm text-gray-600">
          {address.city}, {address.state} {address.zipCode}
        </p>
        <p className="text-sm text-gray-600">{address.country}</p>
        
        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-pink-200">
          <Phone className="w-4 h-4 text-pink-500" />
          <p className="text-sm text-gray-600">{address.phone}</p>
        </div>
        
        {address.email && (
          <div className="flex items-center gap-2 mt-1">
            <Mail className="w-4 h-4 text-pink-500" />
            <p className="text-sm text-gray-600">{address.email}</p>
          </div>
        )}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// PaymentInfo Component
// ---------------------------------------------------------------------------
const PaymentInfo = ({ order }) => {
  const paymentConfig = getPaymentStatusConfig(order.paymentStatus);
  const PaymentIcon = paymentConfig.icon;

  return (
    <div className="bg-purple-50 rounded-2xl p-5 border border-purple-100">
      <div className="flex items-center gap-2 mb-3">
        <CreditCard className="w-5 h-5 text-purple-600" />
        <h3 className="font-semibold text-gray-900">Payment Information</h3>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Method</span>
          <div className="flex items-center gap-2">
            {order.paymentMethod === "paystack" ? (
              <>
                <CreditCard className="w-4 h-4 text-purple-600" />
                <span className="font-medium text-gray-900">Paystack</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4 text-purple-600" />
                <span className="font-medium text-gray-900">Cash on Delivery</span>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Status</span>
          <StatusBadge status={order.paymentStatus} type="payment" size="sm" />
        </div>

        {order.paymentMethod === "paystack" && order.paymentResult && (
          <div className="mt-3 pt-3 border-t border-purple-200 space-y-2">
            <p className="text-xs text-gray-600">
              <span className="font-medium">Transaction ID:</span> {order.paymentResult.id}
            </p>
            <p className="text-xs text-gray-600">
              <span className="font-medium">Reference:</span> {order.paymentResult.reference}
            </p>
            {order.paymentResult.update_time && (
              <p className="text-xs text-green-600">
                ✓ Paid on {formatDate(order.paymentResult.update_time)}
              </p>
            )}
          </div>
        )}

        <div className="mt-3 p-3 bg-white rounded-xl">
          <p className="text-sm text-gray-600 mb-1">Payment Description</p>
          <p className="text-xs text-gray-500">{paymentConfig.description}</p>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// OrderSummary Component
// ---------------------------------------------------------------------------
const OrderSummary = ({ order }) => {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-pink-50 rounded-2xl p-6">
      <h3 className="font-semibold text-gray-900 mb-4">Order Summary</h3>
      
      <div className="space-y-3">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span>{formatCurrency(order.subtotal)}</span>
        </div>
        
        <div className="flex justify-between text-gray-600">
          <span>Shipping</span>
          {order.shippingCost === 0 ? (
            <span className="text-green-600 font-semibold">FREE</span>
          ) : (
            <span>{formatCurrency(order.shippingCost)}</span>
          )}
        </div>

        {order.discount && order.discount > 0 && (
          <div className="flex justify-between text-green-600">
            <span>Discount</span>
            <span>-{formatCurrency(order.discount)}</span>
          </div>
        )}

        {order.tax && order.tax > 0 && (
          <div className="flex justify-between text-gray-600">
            <span>Tax</span>
            <span>{formatCurrency(order.tax)}</span>
          </div>
        )}

        <div className="flex justify-between font-bold text-gray-900 text-lg pt-3 border-t border-dashed border-pink-200">
          <span>Total</span>
          <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
            {formatCurrency(order.total)}
          </span>
        </div>

        {order.paymentMethod === "cod" && order.paymentStatus === "pending" && (
          <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-xl">
            <p className="text-xs text-yellow-800 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4" />
              Please have exact cash ready upon delivery.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// ActionButtons Component
// ---------------------------------------------------------------------------
const ActionButtons = ({ order, onCancelOrder, cancelling }) => {
  const navigate = useNavigate();

  const handleTrackOrder = () => {
    navigate(`/orders/${order._id}/track`);
  };

  const handleReorder = () => {
    // Implementation for reordering
    const items = order.items.map(item => ({
      productId: item.product,
      quantity: item.quantity
    }));
    // Add to cart logic here
    navigate('/cart');
  };

  const handleContactSupport = () => {
    navigate('/contact', { 
      state: { 
        subject: `Help with order #${order._id.slice(-8).toUpperCase()}`,
        orderId: order._id 
      } 
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadInvoice = async () => {
    try {
      const response = await api.get(`/orders/${order._id}/invoice`, {
        responseType: 'blob'
      });
      
      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `invoice-${order._id.slice(-8)}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error('Error downloading invoice:', error);
    }
  };

  return (
    <div className="flex flex-wrap gap-3">
      {order.status === 'pending' && (
        <button
          onClick={onCancelOrder}
          disabled={cancelling}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-red-500 text-white rounded-xl text-sm font-semibold hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {cancelling ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              Cancelling...
            </>
          ) : (
            <>
              <XCircle className="w-4 h-4" />
              Cancel Order
            </>
          )}
        </button>
      )}

      {(order.status === 'shipped' || order.status === 'processing') && (
        <button
          onClick={handleTrackOrder}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-purple-500 text-white rounded-xl text-sm font-semibold hover:bg-purple-600 transition-colors"
        >
          <Truck className="w-4 h-4" />
          Track Order
        </button>
      )}

      {order.status === 'delivered' && (
        <button
          onClick={handleReorder}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl text-sm font-semibold hover:from-pink-600 hover:to-rose-600 transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Reorder
        </button>
      )}

      <button
        onClick={handleContactSupport}
        className="inline-flex items-center gap-2 px-4 py-2.5 border-2 border-pink-200 text-pink-600 rounded-xl text-sm font-semibold hover:bg-pink-50 transition-colors"
      >
        <MessageCircle className="w-4 h-4" />
        Contact Support
      </button>

      <button
        onClick={handlePrint}
        className="inline-flex items-center gap-2 px-4 py-2.5 border-2 border-gray-200 text-gray-700 rounded-xl text-sm font-semibold hover:border-pink-300 hover:bg-pink-50 transition-colors"
      >
        <Printer className="w-4 h-4" />
        Print
      </button>

      <button
        onClick={handleDownloadInvoice}
        className="inline-flex items-center gap-2 px-4 py-2.5 border-2 border-gray-200 text-gray-700 rounded-xl text-sm font-semibold hover:border-pink-300 hover:bg-pink-50 transition-colors"
      >
        <Download className="w-4 h-4" />
        Invoice
      </button>
    </div>
  );
};

// ---------------------------------------------------------------------------
// LoadingSkeleton Component
// ---------------------------------------------------------------------------
const LoadingSkeleton = () => (
  <div className="min-h-screen bg-gray-50 py-8">
    <div className="container mx-auto px-4 max-w-5xl">
      <div className="animate-pulse">
        {/* Back button skeleton */}
        <div className="w-32 h-8 bg-gray-200 rounded mb-6"></div>

        {/* Header skeleton */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <div className="h-8 w-48 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 w-32 bg-gray-200 rounded"></div>
            </div>
            <div className="w-24 h-8 bg-gray-200 rounded-full"></div>
          </div>

          {/* Content skeleton */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="h-64 bg-gray-200 rounded-2xl"></div>
              <div className="h-96 bg-gray-200 rounded-2xl"></div>
            </div>
            <div className="space-y-6">
              <div className="h-48 bg-gray-200 rounded-2xl"></div>
              <div className="h-48 bg-gray-200 rounded-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ---------------------------------------------------------------------------
// Main OrderDetails Component
// ---------------------------------------------------------------------------
export default function OrderDetails() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancelling, setCancelling] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelReason, setCancelReason] = useState("");

  // ---------------------------------------------------------------------------
  // Fetch order details
  // ---------------------------------------------------------------------------
  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/orders/${orderId}`);
        setOrder(response.data.data || response.data.order || response.data);
        setError("");
      } catch (err) {
        console.error("Error fetching order:", err);
        setError(err.response?.data?.message || "Failed to load order details");
      } finally {
        setLoading(false);
      }
    };

    if (orderId) {
      fetchOrder();
    }
  }, [orderId]);

  // ---------------------------------------------------------------------------
  // Handle cancel order
  // ---------------------------------------------------------------------------
  const handleCancelOrder = async () => {
    try {
      setCancelling(true);
      await api.put(`/orders/${orderId}/cancel`, {
        reason: cancelReason || "Cancelled by customer"
      });
      
      // Refresh order data
      const response = await api.get(`/orders/${orderId}`);
      setOrder(response.data.data || response.data.order || response.data);
      
      setShowCancelModal(false);
      setCancelReason("");
    } catch (err) {
      console.error("Error cancelling order:", err);
      alert(err.response?.data?.message || "Failed to cancel order");
    } finally {
      setCancelling(false);
    }
  };

  // ---------------------------------------------------------------------------
  // Loading state
  // ---------------------------------------------------------------------------
  if (loading) {
    return <LoadingSkeleton />;
  }

  // ---------------------------------------------------------------------------
  // Error state
  // ---------------------------------------------------------------------------
  if (error || !order) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="w-10 h-10 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Order Not Found</h2>
          <p className="text-gray-600 mb-8">{error || "The order you're looking for doesn't exist or has been removed."}</p>
          <button
            onClick={() => navigate("/orders")}
            className="px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full font-semibold hover:from-pink-600 hover:to-rose-600 transition-all shadow-lg"
          >
            Back to My Orders
          </button>
        </div>
      </div>
    );
  }

  const statusConfig = getStatusConfig(order.status);

  // ---------------------------------------------------------------------------
  // Main render
  // ---------------------------------------------------------------------------
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Back button */}
        <button
          onClick={() => navigate("/dashboard/orders")}
          className="flex items-center gap-2 text-gray-600 hover:text-pink-600 mb-6 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-medium">Back to Orders</span>
        </button>

        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-bold text-gray-900">
                  Order #{order._id.slice(-8).toUpperCase()}
                </h1>
                <StatusBadge status={order.status} />
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  Placed on {formatDate(order.createdAt)}
                </span>
                <span className="flex items-center gap-1.5">
                  <Package className="w-4 h-4" />
                  {order.items?.length} items
                </span>
              </div>
            </div>
            
            <ActionButtons 
              order={order}
              onCancelOrder={() => setShowCancelModal(true)}
              cancelling={cancelling}
            />
          </div>
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column - Timeline and Items */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Timeline */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
                <Clock className="w-5 h-5 text-pink-500" />
                Order Timeline
              </h2>
              <OrderTimeline order={order} />
            </div>

            {/* Order Items */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-pink-500" />
                Order Items
              </h2>
              
              <div className="space-y-3">
                {order.items?.map((item, index) => (
                  <OrderItem 
                    key={index} 
                    item={item} 
                    showReviewButton={order.status === 'delivered'}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right column - Address, Payment, Summary */}
          <div className="space-y-6">
            {/* Shipping Address */}
            <AddressDisplay address={order.shippingAddress} type="shipping" />

            {/* Payment Information */}
            <PaymentInfo order={order} />

            {/* Order Summary */}
            <OrderSummary order={order} />

            {/* Need Help */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center shrink-0">
                  <HelpCircle className="w-4 h-4 text-pink-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Need Help?</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Having issues with your order? Our support team is here to help.
                  </p>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1 text-sm text-pink-600 hover:text-pink-700 font-medium"
                  >
                    Contact Support
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cancel Order Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Cancel Order</h3>
            <p className="text-gray-600 mb-4">
              Are you sure you want to cancel this order? This action cannot be undone.
            </p>
            
            <label className="block mb-4">
              <span className="text-sm font-medium text-gray-700 mb-1 block">
                Reason for cancellation (optional)
              </span>
              <textarea
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                placeholder="Tell us why you're cancelling..."
                rows="3"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-pink-400 transition-colors"
              />
            </label>

            <div className="flex gap-3">
              <button
                onClick={handleCancelOrder}
                disabled={cancelling}
                className="flex-1 py-3 bg-red-500 text-white rounded-xl font-semibold hover:bg-red-600 transition-colors disabled:opacity-50"
              >
                {cancelling ? "Cancelling..." : "Yes, Cancel Order"}
              </button>
              <button
                onClick={() => setShowCancelModal(false)}
                className="flex-1 py-3 border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:border-pink-300 hover:bg-pink-50 transition-colors"
              >
                Keep Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}