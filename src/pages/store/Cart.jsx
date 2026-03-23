// // pages/store/Cart.jsx
// import { useState, useEffect } from "react"; // ← Added useEffect
// import { Link, useNavigate } from "react-router-dom";
// import {
//   Trash2,
//   Minus,
//   Plus,
//   ShoppingBag,
//   ArrowRight,
//   Sparkles,
//   Tag,
//   X,
//   ChevronLeft,
// } from "lucide-react";
// import { useCart } from "../../context/CartContext";
// import { useAuth } from "../../context/AuthContext"; // ← Added this import

// export default function Cart() {
//   const { cart, removeFromCart, updateQuantity, getCartTotal, getCartCount, clearCart } = useCart();
//   const { user } = useAuth(); // ← Now works
//   const navigate = useNavigate();

//   const [couponCode, setCouponCode] = useState("");
//   const [appliedCoupon, setAppliedCoupon] = useState(null);
//   const [couponError, setCouponError] = useState("");
//   const [removingId, setRemovingId] = useState(null);

//   // Dummy coupons for now - hook up to backend later
//   const COUPONS = {
//     WELCOME20: { discount: 20, type: "percent", label: "20% off" },
//     BEAUTY10:  { discount: 10, type: "percent", label: "10% off" },
//     SAVE5:     { discount: 5,  type: "fixed",   label: "$5 off"  },
//   };

//   const subtotal      = getCartTotal();
//   const shippingCost  = subtotal >= 50 ? 0 : 5.99;
//   const couponDiscount = appliedCoupon
//     ? appliedCoupon.type === "percent"
//       ? (subtotal * appliedCoupon.discount) / 100
//       : appliedCoupon.discount
//     : 0;
//   const total = subtotal - couponDiscount + shippingCost;

//   /* ---------- helpers ---------- */
//   const getProductImage = (item) => {
//     const images = item.images || item.product?.images || [];
//     if (!images.length) return "https://via.placeholder.com/100x100?text=No+Image";
//     const first = images[0];
//     return typeof first === "string" ? first : first.url;
//   };

//   const getProductName  = (item) => item.name  || item.product?.name  || "Product";
//   const getProductPrice = (item) => item.price || item.product?.price || 0;
//   const getProductSlug  = (item) => item.slug  || item.product?.slug  || "";
//   const getProductId    = (item) => {
//     const id = item._id || item.product?._id || "";
//     console.log("🔍 Getting product ID:", { item, id }); // Debug helper
//     return id;
//   };
//   const getProductStock = (item) => item.stock || item.product?.stock || 99;

//   // Debug logging
//   useEffect(() => {
//     console.log("=== CART PAGE DEBUG ===");
//     console.log("User logged in:", !!user);
//     console.log("User details:", user);
//     console.log("Cart items:", cart);
//     console.log("Cart structure sample:", cart[0]);
//     console.log("======================");
//   }, [user, cart]);

//   const handleQuantityChange = async (item, type) => {
//     const id    = getProductId(item);
//     const stock = getProductStock(item);
//     const newQty = type === "increase" ? item.quantity + 1 : item.quantity - 1;
    
//     if (newQty < 1 || newQty > stock) {
//       console.log("⚠️ Quantity out of bounds:", { newQty, stock });
//       return;
//     }

//     console.log("📦 Updating quantity:", { id, newQty, user: !!user });

//     try { 
//       await updateQuantity(id, newQty);
//       console.log("✅ Quantity updated successfully");
//     } catch (e) { 
//       console.error("❌ Failed to update quantity:", e);
//       alert(e.message || "Failed to update quantity");
//     }
//   };

//   const handleRemove = async (item) => {
//     const id = getProductId(item);
//     setRemovingId(id);
    
//     console.log("🗑️ Removing item:", { id, user: !!user });
    
//     try { 
//       await removeFromCart(id); 
//       console.log("✅ Item removed successfully");
//     } catch (e) { 
//       console.error("❌ Failed to remove item:", e);
//       alert(e.message || "Failed to remove item");
//     } finally { 
//       setRemovingId(null); 
//     }
//   };

//   const handleApplyCoupon = () => {
//     const code  = couponCode.trim().toUpperCase();
//     const found = COUPONS[code];
//     if (found) {
//       setAppliedCoupon({ ...found, code });
//       setCouponError("");
//     } else {
//       setCouponError("Invalid coupon code. Try WELCOME20 or BEAUTY10");
//       setAppliedCoupon(null);
//     }
//   };

//   const handleRemoveCoupon = () => {
//     setAppliedCoupon(null);
//     setCouponCode("");
//     setCouponError("");
//   };

//   /* ---------- Empty state ---------- */
//   if (cart.length === 0) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 flex items-center justify-center px-4">
//         <div className="text-center max-w-md mx-auto">
//           <div className="relative mb-8">
//             <div className="w-32 h-32 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center mx-auto">
//               <ShoppingBag className="w-16 h-16 text-pink-400" />
//             </div>
//             <div className="absolute -top-2 -right-2 w-10 h-10 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full flex items-center justify-center shadow-lg">
//               <Sparkles className="w-5 h-5 text-white" />
//             </div>
//           </div>

//           <h2 className="text-3xl font-bold text-gray-900 mb-3">
//             Your bag is empty
//           </h2>
//           <p className="text-gray-600 mb-8">
//             Looks like you haven't added any beauty products yet. Discover your new favourites!
//           </p>

//           <Link
//             to="/shop"
//             className="inline-flex items-center space-x-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white px-8 py-4 rounded-full font-semibold hover:from-pink-600 hover:to-rose-600 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
//           >
//             <span>Start Shopping</span>
//             <ArrowRight className="w-5 h-5" />
//           </Link>

//           <div className="mt-6">
//             <Link to="/" className="text-pink-600 hover:text-pink-700 text-sm font-medium">
//               ← Back to Home
//             </Link>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   /* ---------- Cart with items ---------- */
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50">
//       <style>{`
//         @keyframes slideIn {
//           from { opacity: 0; transform: translateY(16px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }
//         .cart-item { animation: slideIn 0.3s ease forwards; }
//         @keyframes fadeOut {
//           from { opacity: 1; transform: scale(1); }
//           to   { opacity: 0; transform: scale(0.95); }
//         }
//         .removing { animation: fadeOut 0.3s ease forwards; }
//       `}</style>

//       <div className="container mx-auto px-4 py-8 max-w-7xl">
//         {/* Header */}
//         <div className="mb-8">
//           <button
//             onClick={() => navigate(-1)}
//             className="flex items-center space-x-2 text-gray-600 hover:text-pink-600 mb-4 group"
//           >
//             <ChevronLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
//             <span className="text-sm font-medium">Continue Shopping</span>
//           </button>

//           <div className="flex items-center space-x-3">
//             <h1 className="text-3xl font-bold text-gray-900">My Beauty Bag</h1>
//             <span className="bg-gradient-to-r from-pink-500 to-rose-500 text-white text-sm font-bold px-3 py-1 rounded-full shadow">
//               {getCartCount()} {getCartCount() === 1 ? "item" : "items"}
//             </span>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

//           {/* ── Cart Items ── */}
//           <div className="lg:col-span-2 space-y-4">

//             {/* Free shipping progress bar */}
//             <div className="bg-white rounded-2xl p-5 shadow-sm border border-pink-100">
//               {shippingCost === 0 ? (
//                 <div className="flex items-center space-x-2 text-green-600">
//                   <Sparkles className="w-5 h-5" />
//                   <span className="font-semibold text-sm">
//                     🎉 You've unlocked FREE shipping!
//                   </span>
//                 </div>
//               ) : (
//                 <div>
//                   <div className="flex items-center justify-between mb-2">
//                     <span className="text-sm text-gray-700 font-medium">
//                       Add{" "}
//                       <span className="text-pink-600 font-bold">
//                         ${(50 - subtotal).toFixed(2)}
//                       </span>{" "}
//                       more for FREE shipping
//                     </span>
//                     <Truck className="w-5 h-5 text-pink-400" />
//                   </div>
//                   <div className="w-full bg-pink-100 rounded-full h-2">
//                     <div
//                       className="bg-gradient-to-r from-pink-400 to-rose-500 h-2 rounded-full transition-all duration-500"
//                       style={{ width: `${Math.min((subtotal / 50) * 100, 100)}%` }}
//                     />
//                   </div>
//                 </div>
//               )}
//             </div>

//             {/* Items list */}
//             {cart.map((item, index) => {
//               const id       = getProductId(item);
//               const price    = getProductPrice(item);
//               const stock    = getProductStock(item);
//               const name     = getProductName(item);
//               const slug     = getProductSlug(item);
//               const image    = getProductImage(item);
//               const hasCompare = (item.comparePrice || item.product?.comparePrice) &&
//                                   (item.comparePrice || item.product?.comparePrice) > price;
//               const comparePrice = item.comparePrice || item.product?.comparePrice;

//               return (
//                 <div
//                   key={id}
//                   style={{ animationDelay: `${index * 60}ms` }}
//                   className={`cart-item bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:border-pink-200 hover:shadow-md transition-all ${
//                     removingId === id ? "removing" : ""
//                   }`}
//                 >
//                   <div className="flex gap-4">
//                     {/* Image */}
//                     <Link to={`/product/${slug}`} className="shrink-0 group">
//                       <div className="w-24 h-24 rounded-xl overflow-hidden bg-gradient-to-br from-pink-50 to-purple-50">
//                         <img
//                           src={image}
//                           alt={name}
//                           className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
//                         />
//                       </div>
//                     </Link>

//                     {/* Details */}
//                     <div className="flex-1 min-w-0">
//                       <div className="flex items-start justify-between gap-2">
//                         <div>
//                           {(item.category?.name || item.product?.category?.name) && (
//                             <p className="text-xs font-medium text-pink-600 uppercase tracking-wide mb-1">
//                               {item.category?.name || item.product?.category?.name}
//                             </p>
//                           )}
//                           <Link
//                             to={`/product/${slug}`}
//                             className="font-semibold text-gray-900 hover:text-pink-600 transition-colors line-clamp-2"
//                           >
//                             {name}
//                           </Link>
//                         </div>

//                         {/* Remove button */}
//                         <button
//                           onClick={() => handleRemove(item)}
//                           className="shrink-0 p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
//                           title="Remove item"
//                         >
//                           <Trash2 className="w-4 h-4" />
//                         </button>
//                       </div>

//                       {/* Price row */}
//                       <div className="flex items-center gap-2 mt-2 mb-3">
//                         <span className="text-lg font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
//                           ${price.toFixed(2)}
//                         </span>
//                         {hasCompare && (
//                           <span className="text-sm text-gray-400 line-through">
//                             ${comparePrice.toFixed(2)}
//                           </span>
//                         )}
//                       </div>

//                       {/* Qty + line total */}
//                       <div className="flex items-center justify-between flex-wrap gap-2">
//                         {/* Quantity control */}
//                         <div className="flex items-center border-2 border-gray-200 rounded-full hover:border-pink-300 transition-colors">
//                           <button
//                             onClick={() => handleQuantityChange(item, "decrease")}
//                             disabled={item.quantity <= 1}
//                             className="p-2 hover:bg-pink-50 rounded-l-full disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
//                           >
//                             <Minus className="w-4 h-4 text-gray-600" />
//                           </button>
//                           <span className="px-4 text-sm font-bold text-gray-900 min-w-[2rem] text-center">
//                             {item.quantity}
//                           </span>
//                           <button
//                             onClick={() => handleQuantityChange(item, "increase")}
//                             disabled={item.quantity >= stock}
//                             className="p-2 hover:bg-pink-50 rounded-r-full disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
//                           >
//                             <Plus className="w-4 h-4 text-gray-600" />
//                           </button>
//                         </div>

//                         {/* Line total */}
//                         <span className="text-sm font-bold text-gray-900">
//                           ${(price * item.quantity).toFixed(2)}
//                         </span>
//                       </div>

//                       {/* Low stock warning */}
//                       {stock <= 5 && (
//                         <p className="text-xs text-orange-500 font-medium mt-2">
//                           ⚠️ Only {stock} left in stock
//                         </p>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}

//             {/* Clear cart */}
//             <div className="flex justify-end pt-2">
//               <button
//                 onClick={clearCart}
//                 className="text-sm text-gray-500 hover:text-red-500 font-medium flex items-center space-x-1 transition-colors"
//               >
//                 <X className="w-4 h-4" />
//                 <span>Clear all items</span>
//               </button>
//             </div>
//           </div>

//           {/* ── Order Summary ── */}
//           <div className="lg:col-span-1">
//             <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
//               <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
//                 <ShoppingBag className="w-5 h-5 text-pink-500" />
//                 <span>Order Summary</span>
//               </h2>

//               {/* Coupon Code */}
//               <div className="mb-6">
//                 <label className="text-sm font-semibold text-gray-700 mb-2 block">
//                   Promo Code
//                 </label>

//                 {appliedCoupon ? (
//                   <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-xl px-4 py-3">
//                     <div className="flex items-center space-x-2">
//                       <Tag className="w-4 h-4 text-green-600" />
//                       <span className="text-sm font-semibold text-green-700">
//                         {appliedCoupon.code}
//                       </span>
//                       <span className="text-xs text-green-600 bg-green-100 px-2 py-0.5 rounded-full">
//                         {appliedCoupon.label}
//                       </span>
//                     </div>
//                     <button
//                       onClick={handleRemoveCoupon}
//                       className="text-gray-400 hover:text-red-500 transition-colors"
//                     >
//                       <X className="w-4 h-4" />
//                     </button>
//                   </div>
//                 ) : (
//                   <div className="flex gap-2">
//                     <input
//                       type="text"
//                       value={couponCode}
//                       onChange={(e) => {
//                         setCouponCode(e.target.value);
//                         setCouponError("");
//                       }}
//                       onKeyDown={(e) => e.key === "Enter" && handleApplyCoupon()}
//                       placeholder="Enter code"
//                       className="flex-1 px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-pink-400 transition-colors"
//                     />
//                     <button
//                       onClick={handleApplyCoupon}
//                       className="px-4 py-2.5 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl text-sm font-semibold hover:from-pink-600 hover:to-rose-600 transition-all shadow hover:shadow-md"
//                     >
//                       Apply
//                     </button>
//                   </div>
//                 )}

//                 {couponError && (
//                   <p className="text-xs text-red-500 mt-2">{couponError}</p>
//                 )}
//               </div>

//               {/* Price breakdown */}
//               <div className="space-y-3 mb-6 text-sm">
//                 <div className="flex justify-between text-gray-600">
//                   <span>Subtotal ({getCartCount()} items)</span>
//                   <span className="font-medium text-gray-900">${subtotal.toFixed(2)}</span>
//                 </div>

//                 {appliedCoupon && (
//                   <div className="flex justify-between text-green-600">
//                     <span className="flex items-center gap-1">
//                       <Tag className="w-3 h-3" />
//                       Discount ({appliedCoupon.code})
//                     </span>
//                     <span className="font-semibold">-${couponDiscount.toFixed(2)}</span>
//                   </div>
//                 )}

//                 <div className="flex justify-between text-gray-600">
//                   <span>Shipping</span>
//                   {shippingCost === 0 ? (
//                     <span className="font-semibold text-green-600">FREE ✨</span>
//                   ) : (
//                     <span className="font-medium text-gray-900">${shippingCost.toFixed(2)}</span>
//                   )}
//                 </div>

//                 <div className="border-t-2 border-dashed border-pink-100 pt-3 flex justify-between">
//                   <span className="font-bold text-gray-900 text-base">Total</span>
//                   <div className="text-right">
//                     <span className="font-bold text-xl bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
//                       ${total.toFixed(2)}
//                     </span>
//                     <p className="text-xs text-gray-500">incl. taxes</p>
//                   </div>
//                 </div>
//               </div>

//               {/* Checkout Button */}
//               <button
//                 onClick={() => navigate("/checkout")}
//                 className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white py-4 rounded-full font-bold text-base hover:from-pink-600 hover:to-rose-600 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center space-x-2"
//               >
//                 <span>Proceed to Checkout</span>
//                 <ArrowRight className="w-5 h-5" />
//               </button>

//               {/* Continue shopping */}
//               <Link
//                 to="/shop"
//                 className="w-full mt-3 flex items-center justify-center space-x-2 border-2 border-pink-200 text-pink-600 py-3 rounded-full font-semibold hover:bg-pink-50 transition-all text-sm"
//               >
//                 <ChevronLeft className="w-4 h-4" />
//                 <span>Continue Shopping</span>
//               </Link>

//               {/* Trust badges */}
//               <div className="mt-6 pt-6 border-t border-gray-100 grid grid-cols-3 gap-3">
//                 {[
//                   { emoji: "🔒", label: "Secure Payment" },
//                   { emoji: "🚚", label: "Fast Delivery" },
//                   { emoji: "💝", label: "Easy Returns" },
//                 ].map((badge) => (
//                   <div key={badge.label} className="text-center">
//                     <div className="text-xl mb-1">{badge.emoji}</div>
//                     <p className="text-xs text-gray-500 font-medium leading-tight">{badge.label}</p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }

// // Truck icon needed for the free shipping bar
// function Truck({ className }) {
//   return (
//     <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//       <path strokeLinecap="round" strokeLinejoin="round" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
//       <path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
//     </svg>
//   );
// }

// pages/store/Cart.jsx
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Trash2,
  Minus,
  Plus,
  ShoppingBag,
  ArrowRight,
  Sparkles,
  Tag,
  X,
  ChevronLeft,
} from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, getCartTotal, getCartCount, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState("");
  const [removingId, setRemovingId] = useState(null);

  // Dummy coupons for now - hook up to backend later
  const COUPONS = {
    WELCOME20: { discount: 20, type: "percent", label: "20% off" },
    BEAUTY10:  { discount: 10, type: "percent", label: "10% off" },
    SAVE5:     { discount: 5,  type: "fixed",   label: "$5 off"  },
  };

  const subtotal      = getCartTotal();
  const shippingCost  = subtotal >= 50 ? 0 : 5.99;
  const couponDiscount = appliedCoupon
    ? appliedCoupon.type === "percent"
      ? (subtotal * appliedCoupon.discount) / 100
      : appliedCoupon.discount
    : 0;
  const total = subtotal - couponDiscount + shippingCost;

  /* ---------- FIXED: Product ID extraction ---------- */
  const getProductId = (item) => {
    // Case 1: item has product field (populated from backend)
    if (item.product && item.product._id) {
      return item.product._id;
    }
    // Case 2: item has product field as string (not populated)
    if (item.product && typeof item.product === 'string') {
      return item.product;
    }
    // Case 3: item itself has _id (direct cart item)
    if (item._id && !item.product) {
      // This is a cart item ID, not product ID - need to check
      console.warn("⚠️ Found cart item ID instead of product ID:", item._id);
      return null;
    }
    // Case 4: item has productId field (from guest cart)
    if (item.productId) {
      return item.productId;
    }
    return null;
  };

  /* ---------- Helper functions (unchanged but more robust) ---------- */
  const getProductImage = (item) => {
    const images = item.images || item.product?.images || [];
    if (!images.length) return "https://via.placeholder.com/100x100?text=No+Image";
    const first = images[0];
    return typeof first === "string" ? first : first.url;
  };

  const getProductName = (item) => {
    return item.name || item.product?.name || "Product";
  };

  const getProductPrice = (item) => {
    return item.price || item.product?.price || 0;
  };

  const getProductSlug = (item) => {
    return item.slug || item.product?.slug || "";
  };

  const getProductStock = (item) => {
    return item.stock || item.product?.stock || 99;
  };

  const getComparePrice = (item) => {
    return item.comparePrice || item.product?.comparePrice;
  };

  // Debug logging
  useEffect(() => {
    console.log("=== CART PAGE DEBUG ===");
    console.log("User logged in:", !!user);
    console.log("Cart items:", cart);
    cart.forEach((item, index) => {
      console.log(`Item ${index}:`, {
        item,
        productId: getProductId(item),
        name: getProductName(item),
        price: getProductPrice(item),
      });
    });
    console.log("======================");
  }, [user, cart]);

  /* ---------- FIXED: Quantity change handler ---------- */
  const handleQuantityChange = async (item, type) => {
    const id = getProductId(item);
    
    // Validate we have a valid product ID
    if (!id) {
      console.error("❌ No valid product ID found for item:", item);
      alert("Cannot update quantity: Invalid product ID");
      return;
    }

    const stock = getProductStock(item);
    const newQty = type === "increase" ? item.quantity + 1 : item.quantity - 1;
    
    if (newQty < 1) {
      console.log("⚠️ Quantity cannot be less than 1");
      return;
    }
    
    if (newQty > stock) {
      console.log("⚠️ Quantity exceeds stock:", { newQty, stock });
      alert(`Only ${stock} items available in stock`);
      return;
    }

    console.log("📦 Updating quantity:", { id, newQty, currentQty: item.quantity, user: !!user });

    try { 
      await updateQuantity(id, newQty);
      console.log("✅ Quantity updated successfully");
    } catch (e) { 
      console.error("❌ Failed to update quantity:", e);
      alert(e.message || "Failed to update quantity");
    }
  };

  /* ---------- FIXED: Remove handler ---------- */
  const handleRemove = async (item) => {
    const id = getProductId(item);
    
    // Validate we have a valid product ID
    if (!id) {
      console.error("❌ No valid product ID found for item:", item);
      alert("Cannot remove item: Invalid product ID");
      return;
    }

    setRemovingId(id);
    
    console.log("🗑️ Removing item:", { id, item, user: !!user });
    
    try { 
      await removeFromCart(id); 
      console.log("✅ Item removed successfully");
    } catch (e) { 
      console.error("❌ Failed to remove item:", e);
      alert(e.message || "Failed to remove item");
    } finally { 
      setRemovingId(null); 
    }
  };

  const handleApplyCoupon = () => {
    const code = couponCode.trim().toUpperCase();
    const found = COUPONS[code];
    if (found) {
      setAppliedCoupon({ ...found, code });
      setCouponError("");
    } else {
      setCouponError("Invalid coupon code. Try WELCOME20 or BEAUTY10");
      setAppliedCoupon(null);
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode("");
    setCouponError("");
  };

  /* ---------- Empty state ---------- */
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 flex items-center justify-center px-4">
        <div className="text-center max-w-md mx-auto">
          <div className="relative mb-8">
            <div className="w-32 h-32 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center mx-auto">
              <ShoppingBag className="w-16 h-16 text-pink-400" />
            </div>
            <div className="absolute -top-2 -right-2 w-10 h-10 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full flex items-center justify-center shadow-lg">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            Your bag is empty
          </h2>
          <p className="text-gray-600 mb-8">
            Looks like you haven't added any beauty products yet. Discover your new favourites!
          </p>

          <Link
            to="/shop"
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white px-8 py-4 rounded-full font-semibold hover:from-pink-600 hover:to-rose-600 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <span>Start Shopping</span>
            <ArrowRight className="w-5 h-5" />
          </Link>

          <div className="mt-6">
            <Link to="/" className="text-pink-600 hover:text-pink-700 text-sm font-medium">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  /* ---------- Cart with items ---------- */
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50">
      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .cart-item { animation: slideIn 0.3s ease forwards; }
        @keyframes fadeOut {
          from { opacity: 1; transform: scale(1); }
          to   { opacity: 0; transform: scale(0.95); }
        }
        .removing { animation: fadeOut 0.3s ease forwards; }
      `}</style>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-gray-600 hover:text-pink-600 mb-4 group"
          >
            <ChevronLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
            <span className="text-sm font-medium">Continue Shopping</span>
          </button>

          <div className="flex items-center space-x-3">
            <h1 className="text-3xl font-bold text-gray-900">My Beauty Bag</h1>
            <span className="bg-gradient-to-r from-pink-500 to-rose-500 text-white text-sm font-bold px-3 py-1 rounded-full shadow">
              {getCartCount()} {getCartCount() === 1 ? "item" : "items"}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* ── Cart Items ── */}
          <div className="lg:col-span-2 space-y-4">

            {/* Free shipping progress bar */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-pink-100">
              {shippingCost === 0 ? (
                <div className="flex items-center space-x-2 text-green-600">
                  <Sparkles className="w-5 h-5" />
                  <span className="font-semibold text-sm">
                    🎉 You've unlocked FREE shipping!
                  </span>
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-700 font-medium">
                      Add{" "}
                      <span className="text-pink-600 font-bold">
                        ${(50 - subtotal).toFixed(2)}
                      </span>{" "}
                      more for FREE shipping
                    </span>
                    <Truck className="w-5 h-5 text-pink-400" />
                  </div>
                  <div className="w-full bg-pink-100 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-pink-400 to-rose-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min((subtotal / 50) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Items list */}
            {cart.map((item, index) => {
              const id = getProductId(item);
              
              // Skip rendering if no valid ID (shouldn't happen, but just in case)
              if (!id) {
                console.warn("⚠️ Skipping item with no valid ID:", item);
                return null;
              }
              
              const price = getProductPrice(item);
              const stock = getProductStock(item);
              const name = getProductName(item);
              const slug = getProductSlug(item);
              const image = getProductImage(item);
              const comparePrice = getComparePrice(item);
              const hasCompare = comparePrice && comparePrice > price;

              return (
                <div
                  key={id}
                  style={{ animationDelay: `${index * 60}ms` }}
                  className={`cart-item bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:border-pink-200 hover:shadow-md transition-all ${
                    removingId === id ? "removing" : ""
                  }`}
                >
                  <div className="flex gap-4">
                    {/* Image */}
                    <Link to={`/product/${slug}`} className="shrink-0 group">
                      <div className="w-24 h-24 rounded-xl overflow-hidden bg-gradient-to-br from-pink-50 to-purple-50">
                        <img
                          src={image}
                          alt={name}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                          onError={(e) => {
                            e.target.src = "https://via.placeholder.com/100x100?text=No+Image";
                          }}
                        />
                      </div>
                    </Link>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          {(item.category?.name || item.product?.category?.name) && (
                            <p className="text-xs font-medium text-pink-600 uppercase tracking-wide mb-1">
                              {item.category?.name || item.product?.category?.name}
                            </p>
                          )}
                          <Link
                            to={`/product/${slug}`}
                            className="font-semibold text-gray-900 hover:text-pink-600 transition-colors line-clamp-2"
                          >
                            {name}
                          </Link>
                        </div>

                        {/* Remove button */}
                        <button
                          onClick={() => handleRemove(item)}
                          disabled={removingId === id}
                          className={`shrink-0 p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all ${
                            removingId === id ? "opacity-50 cursor-not-allowed" : ""
                          }`}
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Price row */}
                      <div className="flex items-center gap-2 mt-2 mb-3">
                        <span className="text-lg font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                          ${price.toFixed(2)}
                        </span>
                        {hasCompare && (
                          <span className="text-sm text-gray-400 line-through">
                            ${comparePrice.toFixed(2)}
                          </span>
                        )}
                      </div>

                      {/* Qty + line total */}
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        {/* Quantity control */}
                        <div className="flex items-center border-2 border-gray-200 rounded-full hover:border-pink-300 transition-colors">
                          <button
                            onClick={() => handleQuantityChange(item, "decrease")}
                            disabled={item.quantity <= 1 || removingId === id}
                            className="p-2 hover:bg-pink-50 rounded-l-full disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                            title="Decrease quantity"
                          >
                            <Minus className="w-4 h-4 text-gray-600" />
                          </button>
                          <span className="px-4 text-sm font-bold text-gray-900 min-w-[2rem] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => handleQuantityChange(item, "increase")}
                            disabled={item.quantity >= stock || removingId === id}
                            className="p-2 hover:bg-pink-50 rounded-r-full disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                            title="Increase quantity"
                          >
                            <Plus className="w-4 h-4 text-gray-600" />
                          </button>
                        </div>

                        {/* Line total */}
                        <span className="text-sm font-bold text-gray-900">
                          ${(price * item.quantity).toFixed(2)}
                        </span>
                      </div>

                      {/* Low stock warning */}
                      {stock <= 5 && stock > 0 && (
                        <p className="text-xs text-orange-500 font-medium mt-2">
                          ⚠️ Only {stock} left in stock
                        </p>
                      )}
                      {stock === 0 && (
                        <p className="text-xs text-red-500 font-medium mt-2">
                          ❌ Out of stock
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Clear cart */}
            <div className="flex justify-end pt-2">
              <button
                onClick={clearCart}
                className="text-sm text-gray-500 hover:text-red-500 font-medium flex items-center space-x-1 transition-colors"
              >
                <X className="w-4 h-4" />
                <span>Clear all items</span>
              </button>
            </div>
          </div>

          {/* ── Order Summary ── */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                <ShoppingBag className="w-5 h-5 text-pink-500" />
                <span>Order Summary</span>
              </h2>

              {/* Coupon Code */}
              <div className="mb-6">
                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                  Promo Code
                </label>

                {appliedCoupon ? (
                  <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-xl px-4 py-3">
                    <div className="flex items-center space-x-2">
                      <Tag className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-semibold text-green-700">
                        {appliedCoupon.code}
                      </span>
                      <span className="text-xs text-green-600 bg-green-100 px-2 py-0.5 rounded-full">
                        {appliedCoupon.label}
                      </span>
                    </div>
                    <button
                      onClick={handleRemoveCoupon}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => {
                        setCouponCode(e.target.value);
                        setCouponError("");
                      }}
                      onKeyDown={(e) => e.key === "Enter" && handleApplyCoupon()}
                      placeholder="Enter code"
                      className="flex-1 px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-pink-400 transition-colors"
                    />
                    <button
                      onClick={handleApplyCoupon}
                      className="px-4 py-2.5 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl text-sm font-semibold hover:from-pink-600 hover:to-rose-600 transition-all shadow hover:shadow-md"
                    >
                      Apply
                    </button>
                  </div>
                )}

                {couponError && (
                  <p className="text-xs text-red-500 mt-2">{couponError}</p>
                )}
              </div>

              {/* Price breakdown */}
              <div className="space-y-3 mb-6 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({getCartCount()} items)</span>
                  <span className="font-medium text-gray-900">${subtotal.toFixed(2)}</span>
                </div>

                {appliedCoupon && (
                  <div className="flex justify-between text-green-600">
                    <span className="flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      Discount ({appliedCoupon.code})
                    </span>
                    <span className="font-semibold">-${couponDiscount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  {shippingCost === 0 ? (
                    <span className="font-semibold text-green-600">FREE ✨</span>
                  ) : (
                    <span className="font-medium text-gray-900">${shippingCost.toFixed(2)}</span>
                  )}
                </div>

                <div className="border-t-2 border-dashed border-pink-100 pt-3 flex justify-between">
                  <span className="font-bold text-gray-900 text-base">Total</span>
                  <div className="text-right">
                    <span className="font-bold text-xl bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                      ${total.toFixed(2)}
                    </span>
                    <p className="text-xs text-gray-500">incl. taxes</p>
                  </div>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={() => navigate("/checkout")}
                className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white py-4 rounded-full font-bold text-base hover:from-pink-600 hover:to-rose-600 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              {/* Continue shopping */}
              <Link
                to="/shop"
                className="w-full mt-3 flex items-center justify-center space-x-2 border-2 border-pink-200 text-pink-600 py-3 rounded-full font-semibold hover:bg-pink-50 transition-all text-sm"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Continue Shopping</span>
              </Link>

              {/* Trust badges */}
              <div className="mt-6 pt-6 border-t border-gray-100 grid grid-cols-3 gap-3">
                {[
                  { emoji: "🔒", label: "Secure Payment" },
                  { emoji: "🚚", label: "Fast Delivery" },
                  { emoji: "💝", label: "Easy Returns" },
                ].map((badge) => (
                  <div key={badge.label} className="text-center">
                    <div className="text-xl mb-1">{badge.emoji}</div>
                    <p className="text-xs text-gray-500 font-medium leading-tight">{badge.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

// Truck icon needed for the free shipping bar
function Truck({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
    </svg>
  );
}