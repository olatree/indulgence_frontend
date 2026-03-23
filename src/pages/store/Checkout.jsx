import { useState, useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { usePaystackPayment } from "react-paystack";
import {
  ChevronLeft, ChevronRight, Check, CreditCard,
  Truck, ShoppingBag, Sparkles, Lock, Plus,
  Home, Briefcase, MapPin,
} from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import api from "../../api/axios";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
const getProductId = (item) => {
  if (item.product?._id) return item.product._id;
  if (item.product && typeof item.product === "string") return item.product;
  if (item._id && !item.product) return item._id;
  if (item.productId) return item.productId;
  return null;
};

const getProductImage = (item) => {
  const images = item.images || item.product?.images || [];
  if (!images.length) return "https://via.placeholder.com/80x80?text=No+Image";
  const first = images[0];
  return typeof first === "string" ? first : first.url;
};

const getProductName  = (item) => item.name  || item.product?.name  || "Product";
const getProductPrice = (item) => item.price || item.product?.price || 0;
const getProductStock = (item) => item.stock || item.product?.stock || 0;

// ---------------------------------------------------------------------------
// AddressSelector
// ---------------------------------------------------------------------------
const AddressSelector = ({ addresses, selectedAddress, onSelectAddress, onAddNewAddress }) => {
  const icon = (type) => {
    if (type === "home") return <Home className="w-4 h-4" />;
    if (type === "work") return <Briefcase className="w-4 h-4" />;
    return <MapPin className="w-4 h-4" />;
  };

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Saved Addresses</h3>
        <button onClick={onAddNewAddress} className="text-sm text-pink-600 hover:text-pink-700 font-medium flex items-center gap-1">
          <Plus className="w-4 h-4" /> Add New Address
        </button>
      </div>

      {addresses.length === 0 ? (
        <div className="text-center py-8 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
          <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-600 mb-3">No saved addresses yet</p>
          <button onClick={onAddNewAddress} className="inline-flex items-center gap-2 px-4 py-2 bg-pink-500 text-white rounded-full text-sm font-semibold hover:bg-pink-600 transition-colors">
            <Plus className="w-4 h-4" /> Add Your First Address
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {addresses.map((addr) => (
            <button key={addr._id} onClick={() => onSelectAddress(addr)}
              className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                selectedAddress?._id === addr._id
                  ? "border-pink-500 bg-pink-50 shadow-md"
                  : "border-gray-200 hover:border-pink-300 hover:bg-pink-50/50"
              }`}>
              <div className="flex items-start gap-3">
                <div className={`mt-1 ${selectedAddress?._id === addr._id ? "text-pink-600" : "text-gray-500"}`}>
                  {icon(addr.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-gray-900">{addr.firstName} {addr.lastName}</span>
                    {addr.isDefault && <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Default</span>}
                    {addr.type && <span className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full capitalize">{addr.type}</span>}
                  </div>
                  <p className="text-sm text-gray-600">{addr.address}</p>
                  <p className="text-sm text-gray-600">{addr.city}, {addr.state} {addr.zipCode}</p>
                  <p className="text-sm text-gray-600">{addr.country}</p>
                  <p className="text-sm text-gray-500 mt-1">{addr.phone}</p>
                </div>
                {selectedAddress?._id === addr._id && <Check className="w-5 h-5 text-pink-600" />}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// ---------------------------------------------------------------------------
// ShippingForm
// ---------------------------------------------------------------------------
const ShippingForm = ({ shippingData, onShippingChange, isSaving, onSaveAddressToggle }) => {
  const handleChange = (e) => onShippingChange(e.target.name, e.target.value);

  const field = (label, name, type = "text", placeholder = "", extra = {}) => (
    <div className={extra.full ? "sm:col-span-2" : ""}>
      <label className="block text-sm font-semibold text-gray-700 mb-1">{label} *</label>
      <input type={type} name={name} value={shippingData[name]} onChange={handleChange}
        placeholder={placeholder} required
        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-pink-400 transition-colors" />
    </div>
  );

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <Truck className="w-5 h-5 text-pink-500" /> Shipping Information
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {field("First Name",    "firstName", "text",  "Jane")}
        {field("Last Name",     "lastName",  "text",  "Doe")}
        {field("Email Address", "email",     "email", "jane@example.com")}
        {field("Phone Number",  "phone",     "tel",   "+234 800 000 0000")}
        {field("Street Address","address",   "text",  "12 Lagos Street", { full: true })}
        {field("City",          "city",      "text",  "Lagos")}
        {field("State",         "state",     "text",  "Lagos")}
        {field("Zip Code",      "zipCode",   "text",  "100001")}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Country *</label>
          <select name="country" value={shippingData.country} onChange={handleChange} required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-pink-400 transition-colors">
            <option value="NG">Nigeria</option>
            <option value="US">United States</option>
            <option value="UK">United Kingdom</option>
            <option value="CA">Canada</option>
            <option value="AU">Australia</option>
          </select>
        </div>
      </div>

      {onSaveAddressToggle && (
        <div className="mt-6 p-4 bg-pink-50 rounded-xl border-2 border-pink-100">
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={isSaving} onChange={(e) => onSaveAddressToggle(e.target.checked)}
              className="w-5 h-5 text-pink-600 rounded border-pink-300 focus:ring-pink-400" />
            <div>
              <span className="font-medium text-gray-900">Save this address to my profile</span>
              <p className="text-sm text-gray-600">For faster checkout next time</p>
            </div>
          </label>
        </div>
      )}
    </div>
  );
};

// ---------------------------------------------------------------------------
// PaymentForm — Paystack only (+ COD)
// ---------------------------------------------------------------------------
const PaymentForm = ({ paymentMethod, onPaymentMethodChange }) => (
  <div>
    <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
      <CreditCard className="w-5 h-5 text-pink-500" /> Payment Method
    </h2>

    <div className="grid grid-cols-2 gap-4 mb-6">
      <button type="button" onClick={() => onPaymentMethodChange("paystack")}
        className={`p-4 rounded-2xl border-2 flex items-center justify-center gap-2 font-semibold transition-all ${
          paymentMethod === "paystack"
            ? "border-pink-500 bg-pink-50 text-pink-600"
            : "border-gray-200 text-gray-600 hover:border-pink-300"
        }`}>
        <CreditCard className="w-5 h-5" />
        <span>Pay with Paystack</span>
      </button>

      <button type="button" onClick={() => onPaymentMethodChange("cod")}
        className={`p-4 rounded-2xl border-2 flex items-center justify-center gap-2 font-semibold transition-all ${
          paymentMethod === "cod"
            ? "border-pink-500 bg-pink-50 text-pink-600"
            : "border-gray-200 text-gray-600 hover:border-pink-300"
        }`}>
        <ShoppingBag className="w-5 h-5" />
        <span>Cash on Delivery</span>
      </button>
    </div>

    {paymentMethod === "paystack" && (
      <div className="bg-green-50 border-2 border-green-100 rounded-2xl p-5">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
            <Lock className="w-4 h-4 text-white" />
          </div>
          <span className="font-semibold text-gray-900">Secured by Paystack</span>
        </div>
        <p className="text-sm text-gray-600">
          Pay securely with your debit card, bank transfer, or USSD. You'll be prompted to complete payment when you place your order.
        </p>
        <div className="flex items-center gap-2 mt-3 text-xs text-gray-500">
          <Check className="w-3 h-3 text-green-500" /> Card &nbsp;
          <Check className="w-3 h-3 text-green-500" /> Bank Transfer &nbsp;
          <Check className="w-3 h-3 text-green-500" /> USSD
        </div>
      </div>
    )}

    {paymentMethod === "cod" && (
      <div className="bg-pink-50 border-2 border-pink-200 rounded-2xl p-6 text-center">
        <ShoppingBag className="w-12 h-12 text-pink-400 mx-auto mb-3" />
        <h3 className="font-bold text-gray-900 mb-2">Cash on Delivery</h3>
        <p className="text-gray-600 text-sm">Pay with cash when your order arrives at your doorstep.</p>
      </div>
    )}
  </div>
);

// ---------------------------------------------------------------------------
// ReviewOrder
// ---------------------------------------------------------------------------
const ReviewOrder = ({ shippingData, paymentMethod, cart, onEditStep, getCartCount }) => (
  <div>
    <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
      <ShoppingBag className="w-5 h-5 text-pink-500" /> Review Your Order
    </h2>

    <div className="bg-pink-50 rounded-2xl p-5 border border-pink-100 mb-4">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-gray-900">Shipping To</h3>
        <button onClick={() => onEditStep(1)} className="text-xs text-pink-600 hover:text-pink-700 font-medium">Edit</button>
      </div>
      <p className="text-gray-700 text-sm">{shippingData.firstName} {shippingData.lastName}</p>
      <p className="text-gray-600 text-sm">{shippingData.address}</p>
      <p className="text-gray-600 text-sm">{shippingData.city}, {shippingData.state} {shippingData.zipCode}</p>
      <p className="text-gray-600 text-sm">{shippingData.country}</p>
      <p className="text-gray-600 text-sm">{shippingData.phone}</p>
      <p className="text-gray-600 text-sm">{shippingData.email}</p>
    </div>

    <div className="bg-purple-50 rounded-2xl p-5 border border-purple-100 mb-4">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-gray-900">Payment</h3>
        <button onClick={() => onEditStep(2)} className="text-xs text-pink-600 hover:text-pink-700 font-medium">Edit</button>
      </div>
      <div className="flex items-center gap-2">
        {paymentMethod === "paystack"
          ? <><CreditCard className="w-4 h-4 text-purple-600" /><span className="text-gray-700 text-sm">Paystack (Card / Bank / USSD)</span></>
          : <><ShoppingBag className="w-4 h-4 text-purple-600" /><span className="text-gray-700 text-sm">Cash on Delivery</span></>
        }
      </div>
    </div>

    <div>
      <h3 className="font-semibold text-gray-900 mb-3">Items ({getCartCount()})</h3>
      <div className="space-y-3">
        {cart.map((item, index) => {
          const itemId = getProductId(item) || index;
          return (
            <div key={itemId} className="flex items-center gap-3 bg-white rounded-xl p-3 border border-gray-100">
              <img src={getProductImage(item)} alt={getProductName(item)}
                className="w-14 h-14 rounded-lg object-cover bg-pink-50"
                onError={(e) => { e.target.src = "https://via.placeholder.com/80x80?text=No+Image"; }} />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 text-sm line-clamp-1">{getProductName(item)}</p>
                <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
              </div>
              <span className="font-bold text-gray-900 text-sm">
                ₦{(getProductPrice(item) * item.quantity).toLocaleString()}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  </div>
);

// ---------------------------------------------------------------------------
// StepIndicator (outside main component to avoid remount bug)
// ---------------------------------------------------------------------------
const STEPS = [
  { number: 1, label: "Shipping", icon: Truck },
  { number: 2, label: "Payment", icon: CreditCard },
  { number: 3, label: "Review",  icon: ShoppingBag },
];

const StepIndicator = ({ currentStep }) => (
  <div className="flex items-center justify-center mb-10">
    {STEPS.map((step, index) => (
      <div key={step.number} className="flex items-center">
        <div className="flex flex-col items-center">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all ${
            currentStep > step.number
              ? "bg-gradient-to-r from-green-400 to-green-500 text-white shadow-lg"
              : currentStep === step.number
              ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg scale-110"
              : "bg-gray-100 text-gray-400"
          }`}>
            {currentStep > step.number ? <Check className="w-5 h-5" /> : <step.icon className="w-5 h-5" />}
          </div>
          <span className={`text-xs font-medium mt-2 ${currentStep === step.number ? "text-pink-600" : "text-gray-500"}`}>
            {step.label}
          </span>
        </div>
        {index < STEPS.length - 1 && (
          <div className={`w-24 h-1 mx-2 mb-5 rounded-full transition-all ${
            currentStep > step.number ? "bg-gradient-to-r from-green-400 to-green-500" : "bg-gray-200"
          }`} />
        )}
      </div>
    ))}
  </div>
);

// ---------------------------------------------------------------------------
// Main Checkout component
// ---------------------------------------------------------------------------
export default function Checkout() {
  const { cart, getCartTotal, getCartCount, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [currentStep,     setCurrentStep]     = useState(1);
  const [loading,         setLoading]         = useState(false);
  const [error,           setError]           = useState("");
  const [savedAddresses,  setSavedAddresses]  = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [saveAddress,     setSaveAddress]     = useState(false);
  const [addressType,     setAddressType]     = useState("home");
  const [pendingOrderId,  setPendingOrderId]  = useState(null); // order created before Paystack

  const [shippingData, setShippingData] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    address: "", city: "", state: "", zipCode: "", country: "NG",
  });

  const [paymentMethod, setPaymentMethod] = useState("paystack");

  // Price calculations
  const subtotal     = getCartTotal();
  const shippingCost = subtotal >= 50000 ? 0 : 1500; // ₦1500 shipping, free over ₦50k
  const total        = subtotal + shippingCost;

  // ---------------------------------------------------------------------------
  // Load saved addresses
  // ---------------------------------------------------------------------------
  useEffect(() => {
    const load = async () => {
      if (!user) { setShowAddressForm(true); return; }
      try {
        setLoading(true);
        const res = await api.get("/addresses");
        setSavedAddresses(res.data.addresses || []);
        const def = res.data.addresses?.find((a) => a.isDefault);
        if (def) {
          setSelectedAddress(def);
          setShippingData({
            firstName: def.firstName, lastName: def.lastName,
            email: def.email || user.email, phone: def.phone,
            address: def.address, city: def.city, state: def.state,
            zipCode: def.zipCode, country: def.country,
          });
          setShowAddressForm(false);
        } else {
          setShowAddressForm(true);
        }
      } catch {
        setShowAddressForm(true);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user]);

  // Pre-fill email/name from user profile
  useEffect(() => {
    if (user && !selectedAddress) {
      setShippingData((prev) => ({
        ...prev,
        email:     user.email || "",
        firstName: user.name?.split(" ")[0] || prev.firstName,
        lastName:  user.name?.split(" ")[1] || prev.lastName,
      }));
    }
  }, [user, selectedAddress]);

  // ---------------------------------------------------------------------------
  // Paystack config — amount is in KOBO (multiply naira × 100)
  // ---------------------------------------------------------------------------
  const paystackConfig = {
    reference:  `order_${Date.now()}`,
    email:      shippingData.email || user?.email || "",
    amount:     Math.round(total * 100), // kobo
    publicKey:  import.meta.env.VITE_PAYSTACK_PUBLIC_KEY,
    currency:   "NGN",
    metadata: {
      custom_fields: [
        { display_name: "Customer Name",  variable_name: "customer_name",  value: `${shippingData.firstName} ${shippingData.lastName}` },
        { display_name: "Phone Number",   variable_name: "phone_number",   value: shippingData.phone },
      ],
    },
  };

  const initializePaystackPayment = usePaystackPayment(paystackConfig);

  // ---------------------------------------------------------------------------
  // Handlers
  // ---------------------------------------------------------------------------
  const handleShippingChange    = useCallback((name, value) => setShippingData((p) => ({ ...p, [name]: value })), []);
  const handlePaymentMethodChange = useCallback((m) => setPaymentMethod(m), []);
  const handleEditStep          = useCallback((s) => { setCurrentStep(s); window.scrollTo(0, 0); }, []);

  const handleSelectAddress = useCallback((address) => {
    setSelectedAddress(address);
    setShippingData({
      firstName: address.firstName, lastName: address.lastName,
      email: address.email || user?.email, phone: address.phone,
      address: address.address, city: address.city, state: address.state,
      zipCode: address.zipCode, country: address.country,
    });
    setShowAddressForm(false);
  }, [user]);

  const handleAddNewAddress = useCallback(() => {
    setSelectedAddress(null);
    setShippingData({
      firstName: user?.name?.split(" ")[0] || "", lastName: user?.name?.split(" ")[1] || "",
      email: user?.email || "", phone: "", address: "", city: "", state: "", zipCode: "", country: "NG",
    });
    setShowAddressForm(true);
  }, [user]);

  // ---------------------------------------------------------------------------
  // Validation
  // ---------------------------------------------------------------------------
  const validateShipping = useCallback(() => {
    const { firstName, lastName, email, phone, address, city, state, zipCode } = shippingData;
    if (!firstName || !lastName || !email || !phone || !address || !city || !state || !zipCode) {
      setError("Please fill in all required fields"); return false;
    }
    if (!/\S+@\S+\.\S+/.test(email)) { setError("Please enter a valid email address"); return false; }
    setError(""); return true;
  }, [shippingData]);

  const validateCart = useCallback(() => {
    if (!cart || cart.length === 0) { setError("Your cart is empty"); return false; }
    for (const item of cart) {
      if (!getProductId(item)) { setError("Invalid product in cart. Please try adding items again."); return false; }
      if (getProductStock(item) < item.quantity) {
        setError(`"${getProductName(item)}" has insufficient stock. Available: ${getProductStock(item)}`);
        return false;
      }
    }
    return true;
  }, [cart]);

  const handleNextStep = useCallback(() => {
    if (currentStep === 1) {
      if (!showAddressForm && selectedAddress) { setCurrentStep((p) => p + 1); window.scrollTo(0, 0); return; }
      if (!validateShipping()) return;
    }
    setCurrentStep((p) => p + 1);
    window.scrollTo(0, 0);
  }, [currentStep, validateShipping, showAddressForm, selectedAddress]);

  const handlePrevStep = useCallback(() => {
    setCurrentStep((p) => p - 1); setError(""); window.scrollTo(0, 0);
  }, []);

  // ---------------------------------------------------------------------------
  // Create the order document in DB (called before Paystack popup)
  // ---------------------------------------------------------------------------
  const createOrder = useCallback(async () => {
    const orderItems = cart
      .map((item) => {
        const productId = getProductId(item);
        if (!productId) return null;
        return { product: productId, quantity: item.quantity, price: getProductPrice(item), name: getProductName(item) };
      })
      .filter(Boolean);

    if (orderItems.length === 0) throw new Error("No valid items in cart");

    const orderData = {
      items: orderItems,
      shippingAddress: { ...shippingData },
      paymentMethod,
      subtotal,
      shippingCost,
      total,
    };

    const res = await api.post("/orders", orderData);
    return res.data.data || res.data.order || res.data;
  }, [cart, shippingData, paymentMethod, subtotal, shippingCost, total]);

  // ---------------------------------------------------------------------------
  // Save address helper
  // ---------------------------------------------------------------------------
  const maybeSaveAddress = useCallback(async () => {
    if (user && saveAddress && !selectedAddress) {
      try {
        await api.post("/addresses", { ...shippingData, type: addressType, isDefault: savedAddresses.length === 0 });
      } catch (err) {
        console.error("Failed to save address:", err);
      }
    }
  }, [user, saveAddress, selectedAddress, shippingData, addressType, savedAddresses.length]);

  // ---------------------------------------------------------------------------
  // Place order — handles both Paystack and COD
  // ---------------------------------------------------------------------------
  const handlePlaceOrder = useCallback(async () => {
    if (!validateCart()) return;
    setLoading(true);
    setError("");

    try {
      await maybeSaveAddress();
      const order = await createOrder();

      if (paymentMethod === "cod") {
        // COD: order is done, go straight to success
        await clearCart();
        navigate(`/order-success/${order._id}`);
        return;
      }

      // Paystack: save order ID then open popup
      setPendingOrderId(order._id);
      setLoading(false); // stop spinner so popup can show

      initializePaystackPayment({
        onSuccess: async (transaction) => {
          try {
            setLoading(true);
            // Verify payment on backend
            await api.post(`/orders/${order._id}/verify-payment`, {
              reference: transaction.reference,
            });
            await clearCart();
            navigate(`/order-success/${order._id}`);
          } catch (err) {
            console.error("Payment verification error:", err);
            setError("Payment received but verification failed. Please contact support with reference: " + transaction.reference);
            setLoading(false);
          }
        },
        onClose: () => {
          // User closed the Paystack popup without paying
          setError("Payment was cancelled. Your order has been saved — complete payment to confirm it.");
          setPendingOrderId(null);
        },
      });
    } catch (err) {
      console.error("Order error:", err);
      setError(err.response?.data?.message || "Failed to place order. Please try again.");
      setLoading(false);
    }
  }, [validateCart, maybeSaveAddress, createOrder, paymentMethod, clearCart, navigate, initializePaystackPayment]);

  // ---------------------------------------------------------------------------
  // Loading screen (fetching addresses)
  // ---------------------------------------------------------------------------
  if (loading && currentStep === 1 && !showAddressForm) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-pink-200 border-t-pink-600 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading your saved addresses...</p>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <button onClick={() => navigate("/cart")}
          className="flex items-center space-x-2 text-gray-600 hover:text-pink-600 mb-8 group">
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-medium">Back to Cart</span>
        </button>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
          <p className="text-gray-600 mt-1">Complete your order</p>
        </div>

        <StepIndicator currentStep={currentStep} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ── Left: step form ── */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 lg:p-8">
              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                  <p className="text-red-600 text-sm font-medium">{error}</p>
                </div>
              )}

              {currentStep === 1 && (
                <>
                  {user && savedAddresses.length > 0 && !showAddressForm && (
                    <AddressSelector addresses={savedAddresses} selectedAddress={selectedAddress}
                      onSelectAddress={handleSelectAddress} onAddNewAddress={handleAddNewAddress} />
                  )}
                  {(showAddressForm || !user || savedAddresses.length === 0) && (
                    <>
                      <ShippingForm shippingData={shippingData} onShippingChange={handleShippingChange}
                        isSaving={saveAddress} onSaveAddressToggle={user ? setSaveAddress : null} />
                      {user && saveAddress && (
                        <div className="mt-4">
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Address Type</label>
                          <div className="flex gap-3">
                            {["home", "work", "other"].map((type) => (
                              <button key={type} type="button" onClick={() => setAddressType(type)}
                                className={`px-4 py-2 rounded-full border-2 text-sm font-medium capitalize transition-all ${
                                  addressType === type
                                    ? "border-pink-500 bg-pink-50 text-pink-600"
                                    : "border-gray-200 text-gray-600 hover:border-pink-300"
                                }`}>
                                {type}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </>
              )}

              {currentStep === 2 && (
                <PaymentForm paymentMethod={paymentMethod} onPaymentMethodChange={handlePaymentMethodChange} />
              )}

              {currentStep === 3 && (
                <ReviewOrder shippingData={shippingData} paymentMethod={paymentMethod}
                  cart={cart} onEditStep={handleEditStep} getCartCount={getCartCount} />
              )}

              {/* Navigation buttons */}
              <div className="flex gap-4 mt-8 pt-6 border-t border-gray-100">
                {currentStep > 1 && (
                  <button onClick={handlePrevStep}
                    className="flex-1 py-4 border-2 border-pink-200 text-pink-600 rounded-full font-semibold hover:bg-pink-50 transition-all flex items-center justify-center gap-2">
                    <ChevronLeft className="w-5 h-5" /> Back
                  </button>
                )}
                {currentStep < 3 ? (
                  <button onClick={handleNextStep}
                    className="flex-1 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full font-semibold hover:from-pink-600 hover:to-rose-600 transition-all shadow-lg flex items-center justify-center gap-2">
                    Continue <ChevronRight className="w-5 h-5" />
                  </button>
                ) : (
                  <button onClick={handlePlaceOrder} disabled={loading}
                    className="flex-1 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full font-semibold hover:from-pink-600 hover:to-rose-600 transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed">
                    {loading ? (
                      <><div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> Processing...</>
                    ) : (
                      <><Lock className="w-5 h-5" /> {paymentMethod === "paystack" ? "Pay with Paystack" : "Place Order"}</>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* ── Right: order summary ── */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-pink-500" /> Order Summary
              </h3>

              <div className="space-y-3 mb-4 max-h-48 overflow-y-auto">
                {cart.map((item, index) => {
                  const itemId = getProductId(item) || index;
                  return (
                    <div key={itemId} className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-lg overflow-hidden bg-pink-50 shrink-0">
                        <img src={getProductImage(item)} alt={getProductName(item)}
                          className="w-full h-full object-cover"
                          onError={(e) => { e.target.src = "https://via.placeholder.com/40x40?text=No+Image"; }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-gray-900 line-clamp-1">{getProductName(item)}</p>
                        <p className="text-xs text-gray-500">x{item.quantity}</p>
                      </div>
                      <span className="text-xs font-bold text-gray-900">
                        ₦{(getProductPrice(item) * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-2 text-sm border-t border-gray-100 pt-4">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₦{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  {shippingCost === 0
                    ? <span className="text-green-600 font-semibold">FREE ✨</span>
                    : <span>₦{shippingCost.toLocaleString()}</span>
                  }
                </div>
                <div className="flex justify-between font-bold text-gray-900 text-base pt-2 border-t border-dashed border-pink-100">
                  <span>Total</span>
                  <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                    ₦{total.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 text-xs text-gray-500 bg-gray-50 rounded-xl p-3">
                <Lock className="w-3 h-3 text-green-600" />
                <span>Secured by Paystack — 256-bit SSL</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}