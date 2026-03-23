// context/CartContext.jsx
import { createContext, useContext, useState, useEffect, useCallback } from "react";
import api from "../api/axios";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  // Load cart on mount / user change
  useEffect(() => {
    console.log("🔄 Cart effect triggered. User:", user ? user.email : "Guest");
    
    if (user) {
      // User is logged in - merge guest cart then fetch from backend
      mergeAndFetchCart();
    } else {
      // Guest - load from localStorage
      const savedCart = localStorage.getItem("guestCart");
      const guestCart = savedCart ? JSON.parse(savedCart) : [];
      console.log("👻 Loading guest cart from localStorage:", guestCart.length, "items");
      setCart(guestCart);
    }
  }, [user]);

  // Save guest cart to localStorage whenever it changes
  useEffect(() => {
    if (!user && cart.length >= 0) {
      console.log("💾 Saving guest cart to localStorage:", cart.length, "items");
      localStorage.setItem("guestCart", JSON.stringify(cart));
    }
  }, [cart, user]);

  // Fetch cart from backend (logged in users)
  const fetchCart = useCallback(async () => {
    if (!user) {
      console.log("⚠️ fetchCart called but user is not logged in");
      return;
    }

    try {
      setLoading(true);
      console.log("📥 Fetching cart from backend...");
      
      const res = await api.get("/cart");
      const cartData = res.data.data || res.data.cart || [];
      
      console.log("✅ Cart fetched:", cartData.length, "items");
      console.log("Cart data:", cartData);
      
      setCart(Array.isArray(cartData) ? cartData : []);
    } catch (error) {
      console.error("❌ Error fetching cart:", error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  }, [user]);

  // Merge guest cart into user cart on login then fetch
  const mergeAndFetchCart = async () => {
    try {
      const guestCart = localStorage.getItem("guestCart");
      const guestItems = guestCart ? JSON.parse(guestCart) : [];

      console.log("🔀 Merging guest cart:", guestItems.length, "items");

      if (guestItems.length > 0) {
        // Send guest cart to backend to merge
        await api.post("/cart/merge", {
          items: guestItems.map((item) => ({
            productId: item._id,
            quantity: item.quantity,
          })),
        });
        console.log("✅ Guest cart merged successfully");
        
        // Clear guest cart after merge
        localStorage.removeItem("guestCart");
      }

      await fetchCart();
    } catch (error) {
      console.error("❌ Error merging cart:", error.response?.data || error.message);
      await fetchCart();
    }
  };

  // Add to cart
  const addToCart = async (product, quantity = 1) => {
    console.log("➕ Adding to cart:", { product: product.name, quantity, user: !!user });

    if (user) {
      // Logged in - save to backend
      try {
        const res = await api.post("/cart", {
          productId: product._id,
          quantity,
        });
        const updatedCart = res.data.data || res.data.cart;
        console.log("✅ Added to cart (backend):", updatedCart.length, "items");
        setCart(Array.isArray(updatedCart) ? updatedCart : []);
      } catch (error) {
        console.error("❌ Error adding to cart:", error.response?.data || error.message);
        const message = error.response?.data?.message || "Failed to add to cart";
        throw new Error(message);
      }
    } else {
      // Guest - save to localStorage
      console.log("👻 Adding to guest cart");
      setCart((prevCart) => {
        const existingItem = prevCart.find((item) => item._id === product._id);

        if (existingItem) {
          // Check stock
          const newQuantity = existingItem.quantity + quantity;
          if (newQuantity > product.stock) {
            throw new Error(`Only ${product.stock} items available`);
          }
          return prevCart.map((item) =>
            item._id === product._id
              ? { ...item, quantity: newQuantity }
              : item
          );
        }

        return [...prevCart, { ...product, quantity }];
      });
    }
  };

  // Remove from cart
  const removeFromCart = async (productId) => {
    console.log("🗑️ Removing from cart:", { productId, user: !!user });

    if (user) {
      // Logged in - call backend first, then update UI
      try {
        const res = await api.delete(`/cart/${productId}`);
        const updatedCart = res.data.data || res.data.cart;
        console.log("✅ Removed from cart (backend):", updatedCart.length, "items");
        setCart(Array.isArray(updatedCart) ? updatedCart : []);
      } catch (error) {
        console.error("❌ Error removing from cart:", error.response?.data || error.message);
        throw error;
      }
    } else {
      // Guest - update localStorage
      console.log("👻 Removing from guest cart");
      setCart((prevCart) => prevCart.filter((item) => item._id !== productId));
    }
  };

  // Update quantity
  const updateQuantity = async (productId, quantity) => {
    console.log("🔄 Updating quantity:", { productId, quantity, user: !!user });

    if (quantity <= 0) {
      console.log("⚠️ Quantity is 0, removing item instead");
      return removeFromCart(productId);
    }

    if (user) {
      // Logged in - call backend first, then update UI
      try {
        const res = await api.put(`/cart/${productId}`, { quantity });
        const updatedCart = res.data.data || res.data.cart;
        console.log("✅ Quantity updated (backend):", updatedCart.length, "items");
        setCart(Array.isArray(updatedCart) ? updatedCart : []);
      } catch (error) {
        console.error("❌ Error updating quantity:", error.response?.data || error.message);
        throw error;
      }
    } else {
      // Guest - update localStorage
      console.log("👻 Updating guest cart quantity");
      setCart((prevCart) =>
        prevCart.map((item) =>
          item._id === productId ? { ...item, quantity } : item
        )
      );
    }
  };

  // Clear cart
  const clearCart = async () => {
    console.log("🧹 Clearing cart:", { user: !!user });

    if (user) {
      try {
        await api.delete("/cart");
        console.log("✅ Cart cleared (backend)");
        setCart([]);
      } catch (error) {
        console.error("❌ Error clearing cart:", error.response?.data || error.message);
      }
    } else {
      console.log("👻 Clearing guest cart");
      setCart([]);
      localStorage.removeItem("guestCart");
    }
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      const price = item.price || item.product?.price || 0;
      return total + price * item.quantity;
    }, 0);
  };

  const getCartCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartCount,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
