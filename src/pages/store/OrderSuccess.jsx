import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  CheckCircle, Package, Truck, Calendar, MapPin,
  CreditCard, ShoppingBag, ChevronRight, Home,
  Download, Printer, Share2, ArrowLeft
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

const getStatusBadge = (status) => {
  const statusConfig = {
    pending: { bg: "bg-yellow-100", text: "text-yellow-800", label: "Pending" },
    processing: { bg: "bg-blue-100", text: "text-blue-800", label: "Processing" },
    shipped: { bg: "bg-purple-100", text: "text-purple-800", label: "Shipped" },
    delivered: { bg: "bg-green-100", text: "text-green-800", label: "Delivered" },
    cancelled: { bg: "bg-red-100", text: "text-red-800", label: "Cancelled" },
  };
  
  const config = statusConfig[status] || statusConfig.pending;
  
  return (
    <span className={`${config.bg} ${config.text} text-xs font-semibold px-3 py-1 rounded-full`}>
      {config.label}
    </span>
  );
};

const getPaymentStatusBadge = (status) => {
  return status === 'paid' 
    ? <span className="bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">Paid</span>
    : <span className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-3 py-1 rounded-full">Pending</span>;
};

// ---------------------------------------------------------------------------
// OrderSuccess Component
// ---------------------------------------------------------------------------
export default function OrderSuccess() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ---------------------------------------------------------------------------
  // Fetch order details
  // ---------------------------------------------------------------------------
  useEffect(() => {
    const fetchOrder = async () => {
      if (!orderId) {
        setError("No order ID provided");
        setLoading(false);
        return;
      }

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

    fetchOrder();
  }, [orderId]);

  // ---------------------------------------------------------------------------
  // Handle print
  // ---------------------------------------------------------------------------
  const handlePrint = () => {
    window.print();
  };

  // ---------------------------------------------------------------------------
  // Loading state
  // ---------------------------------------------------------------------------
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-green-200 border-t-green-600 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading your order details...</p>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Error state
  // ---------------------------------------------------------------------------
  if (error || !order) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Package className="w-10 h-10 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Oops! Something went wrong</h2>
          <p className="text-gray-600 mb-8">{error || "Order not found"}</p>
          <div className="space-y-3">
            <button
              onClick={() => navigate("/orders")}
              className="w-full py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full font-semibold hover:from-pink-600 hover:to-rose-600 transition-all shadow-lg"
            >
              View My Orders
            </button>
            <button
              onClick={() => navigate("/")}
              className="w-full py-3 border-2 border-pink-200 text-pink-600 rounded-full font-semibold hover:bg-pink-50 transition-all"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Main render
  // ---------------------------------------------------------------------------
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Back button */}
        <button
          onClick={() => navigate("/orders")}
          className="flex items-center space-x-2 text-gray-600 hover:text-pink-600 mb-8 group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-medium">Back to My Orders</span>
        </button>

        {/* Success header */}
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Order Confirmed! 🎉
          </h1>
          <p className="text-gray-600 text-lg">
            Thank you for your purchase. Your order has been received.
          </p>
          <div className="inline-flex items-center gap-3 mt-4 bg-green-50 px-4 py-2 rounded-full">
            <Package className="w-4 h-4 text-green-600" />
            <span className="text-sm font-medium text-gray-700">
              Order #{order._id.slice(-8).toUpperCase()}
            </span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-3 justify-center mb-10">
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-gray-200 rounded-full text-sm font-semibold text-gray-700 hover:border-pink-300 hover:bg-pink-50 transition-all"
          >
            <Printer className="w-4 h-4" />
            Print Receipt
          </button>
          <button
            onClick={() => {
              // Share functionality
              if (navigator.share) {
                navigator.share({
                  title: 'My Order',
                  text: `Check out my order #${order._id.slice(-8).toUpperCase()}`,
                  url: window.location.href,
                });
              }
            }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-gray-200 rounded-full text-sm font-semibold text-gray-700 hover:border-pink-300 hover:bg-pink-50 transition-all"
          >
            <Share2 className="w-4 h-4" />
            Share
          </button>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full text-sm font-semibold hover:from-pink-600 hover:to-rose-600 transition-all shadow-lg"
          >
            Continue Shopping
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Main content */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden mb-8">
          {/* Order status bar */}
          <div className="bg-gradient-to-r from-pink-500 to-rose-500 px-6 py-4 text-white">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5" />
                <span className="text-sm font-medium">
                  Ordered on {formatDate(order.createdAt)}
                </span>
              </div>
              <div className="flex items-center gap-3">
                {getStatusBadge(order.status)}
                {getPaymentStatusBadge(order.paymentStatus)}
              </div>
            </div>
          </div>

          {/* Order details */}
          <div className="p-6 lg:p-8">
            {/* Shipping and Payment Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-pink-50 rounded-2xl p-5 border border-pink-100">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="w-5 h-5 text-pink-600" />
                  <h3 className="font-semibold text-gray-900">Shipping Address</h3>
                </div>
                <p className="text-gray-700 font-medium">
                  {order.shippingAddress.firstName} {order.shippingAddress.lastName}
                </p>
                <p className="text-gray-600 text-sm">{order.shippingAddress.address}</p>
                <p className="text-gray-600 text-sm">
                  {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}
                </p>
                <p className="text-gray-600 text-sm">{order.shippingAddress.country}</p>
                <p className="text-gray-600 text-sm mt-2">{order.shippingAddress.phone}</p>
                <p className="text-gray-600 text-sm">{order.shippingAddress.email}</p>
              </div>

              <div className="bg-purple-50 rounded-2xl p-5 border border-purple-100">
                <div className="flex items-center gap-2 mb-3">
                  <CreditCard className="w-5 h-5 text-purple-600" />
                  <h3 className="font-semibold text-gray-900">Payment Method</h3>
                </div>
                <div className="flex items-center gap-2">
                  {order.paymentMethod === "paystack" ? (
                    <>
                      <div className="w-8 h-8 bg-purple-200 rounded-full flex items-center justify-center">
                        <CreditCard className="w-4 h-4 text-purple-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Paystack</p>
                        <p className="text-xs text-gray-500">Secured payment</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="w-8 h-8 bg-purple-200 rounded-full flex items-center justify-center">
                        <ShoppingBag className="w-4 h-4 text-purple-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Cash on Delivery</p>
                        <p className="text-xs text-gray-500">Pay when you receive</p>
                      </div>
                    </>
                  )}
                </div>
                
                {order.paymentMethod === "paystack" && order.paymentResult && (
                  <div className="mt-3 pt-3 border-t border-purple-200">
                    <p className="text-xs text-gray-600">
                      Transaction Ref: {order.paymentResult.id}
                    </p>
                    <p className="text-xs text-green-600 mt-1">
                      ✓ Payment verified on {formatDate(order.paymentResult.update_time)}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Order Items */}
            <div className="mb-8">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-pink-500" />
                Order Items ({order.items?.length || 0})
              </h3>
              
              <div className="space-y-4">
                {order.items?.map((item, index) => (
                  <div key={index} className="flex items-center gap-4 bg-gray-50 rounded-xl p-4">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-white shrink-0">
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
                      <p className="font-semibold text-gray-900 mb-1">{item.name}</p>
                      <div className="flex items-center gap-3 text-sm">
                        <span className="text-gray-600">Qty: {item.quantity}</span>
                        <span className="text-gray-400">•</span>
                        <span className="text-gray-600">₦{item.price?.toLocaleString()} each</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-900">
                        ₦{(item.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-gradient-to-br from-gray-50 to-pink-50 rounded-2xl p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Order Summary</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₦{order.subtotal?.toLocaleString() || 0}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  {order.shippingCost === 0 ? (
                    <span className="text-green-600 font-semibold">FREE</span>
                  ) : (
                    <span>₦{order.shippingCost?.toLocaleString()}</span>
                  )}
                </div>
                <div className="flex justify-between font-bold text-gray-900 text-lg pt-2 border-t border-dashed border-pink-200">
                  <span>Total</span>
                  <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                    ₦{order.total?.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Order Timeline */}
            <div className="mt-8 pt-6 border-t border-gray-100">
              <h3 className="font-semibold text-gray-900 mb-6 flex items-center gap-2">
                <Truck className="w-5 h-5 text-pink-500" />
                Order Timeline
              </h3>
              
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="relative">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-3 h-3 text-white" />
                    </div>
                    {order.status !== 'cancelled' && (
                      <div className="absolute top-6 left-3 w-0.5 h-12 bg-gray-200 -translate-x-1/2" />
                    )}
                  </div>
                  <div className="flex-1 pb-4">
                    <p className="font-medium text-gray-900">Order Placed</p>
                    <p className="text-sm text-gray-600">{formatDate(order.createdAt)}</p>
                  </div>
                </div>

                {order.status !== 'cancelled' && (
                  <>
                    <div className="flex gap-3">
                      <div className={`relative ${
                        order.status === 'processing' || order.status === 'shipped' || order.status === 'delivered'
                          ? 'text-green-600'
                          : 'text-gray-400'
                      }`}>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                          order.status === 'processing' || order.status === 'shipped' || order.status === 'delivered'
                            ? 'bg-green-500 text-white'
                            : 'bg-gray-200 text-gray-500'
                        }`}>
                          <Package className="w-3 h-3" />
                        </div>
                        {(order.status === 'shipped' || order.status === 'delivered') && (
                          <div className="absolute top-6 left-3 w-0.5 h-12 bg-gray-200 -translate-x-1/2" />
                        )}
                      </div>
                      <div className="flex-1 pb-4">
                        <p className={`font-medium ${
                          order.status === 'processing' || order.status === 'shipped' || order.status === 'delivered'
                            ? 'text-gray-900'
                            : 'text-gray-500'
                        }`}>
                          Processing
                        </p>
                        <p className="text-sm text-gray-600">
                          {order.status === 'processing' 
                            ? 'Your order is being prepared'
                            : order.status === 'shipped' || order.status === 'delivered'
                            ? 'Order has been processed'
                            : 'Pending'}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                        order.status === 'shipped' || order.status === 'delivered'
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-200 text-gray-500'
                      }`}>
                        <Truck className="w-3 h-3" />
                      </div>
                      <div className="flex-1 pb-4">
                        <p className={`font-medium ${
                          order.status === 'shipped' || order.status === 'delivered'
                            ? 'text-gray-900'
                            : 'text-gray-500'
                        }`}>
                          Shipped
                        </p>
                        <p className="text-sm text-gray-600">
                          {order.status === 'shipped' || order.status === 'delivered'
                            ? 'Your order is on the way'
                            : 'Not yet shipped'}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                        order.status === 'delivered'
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-200 text-gray-500'
                      }`}>
                        <CheckCircle className="w-3 h-3" />
                      </div>
                      <div className="flex-1">
                        <p className={`font-medium ${
                          order.status === 'delivered'
                            ? 'text-gray-900'
                            : 'text-gray-500'
                        }`}>
                          Delivered
                        </p>
                        <p className="text-sm text-gray-600">
                          {order.status === 'delivered'
                            ? 'Order delivered successfully'
                            : 'Awaiting delivery'}
                        </p>
                      </div>
                    </div>
                  </>
                )}

                {order.status === 'cancelled' && (
                  <div className="flex gap-3">
                    <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                      <Package className="w-3 h-3 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-red-600">Order Cancelled</p>
                      <p className="text-sm text-gray-600">
                        {order.cancellationReason || 'Cancelled by customer'}
                      </p>
                      {order.cancelledAt && (
                        <p className="text-xs text-gray-500 mt-1">
                          Cancelled on {formatDate(order.cancelledAt)}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Need Help Section */}
            <div className="mt-8 pt-6 border-t border-gray-100 text-center">
              <p className="text-gray-600 mb-4">Need help with your order?</p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-700 hover:bg-pink-100 hover:text-pink-600 transition-colors"
                >
                  Contact Support
                </Link>
                <Link
                  to={`/orders/${order._id}/track`}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-700 hover:bg-pink-100 hover:text-pink-600 transition-colors"
                >
                  Track Order
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Recommended products section (optional) */}
        <div className="mt-12">
          <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">
            You might also like
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-xl p-3 text-center hover:shadow-lg transition-shadow">
                <div className="w-full h-24 bg-pink-50 rounded-lg mb-2"></div>
                <p className="text-xs font-medium text-gray-900">Sample Product</p>
                <p className="text-xs text-pink-600">₦5,000</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}