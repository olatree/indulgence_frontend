// components/store/ProductListItem.jsx
import { Link } from "react-router-dom";
import { ShoppingCart, Heart, Star, Sparkles } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useState } from "react";

export default function ProductListItem({ product }) {
  const { addToCart } = useCart();
  const [isAdding, setIsAdding] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  // const handleAddToCart = (e) => {
  //   e.preventDefault();
  //   e.stopPropagation();
    
  //   if (product.stock === 0) return;
    
  //   setIsAdding(true);
  //   addToCart(product, 1);
    
  //   setTimeout(() => {
  //     setIsAdding(false);
  //   }, 1500);
  // };

  const handleAddToCart = async (e) => {
  e.preventDefault();
  e.stopPropagation();

  if (product.stock === 0) return;

  setIsAdding(true);

  try {
    await addToCart(product, 1);
  } catch (error) {
    alert(error.message || "Failed to add to cart");
  } finally {
    setTimeout(() => setIsAdding(false), 1500);
  }
};

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  const getProductImage = () => {
    if (!product.images || product.images.length === 0) {
      return "https://via.placeholder.com/400x400?text=No+Image";
    }
    const firstImage = product.images[0];
    return typeof firstImage === "string" ? firstImage : firstImage.url;
  };

  const hasDiscount = product.comparePrice && product.comparePrice > product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : 0;

  const rating = 4.5;
  const reviewCount = 24;

  return (
    <Link
      to={`/product/${product.slug}`}
      className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden group transform hover:-translate-y-1"
    >
      {/* Image Container */}
      <div className="relative aspect-4/3 overflow-hidden bg-linear-to-br from-pink-50 to-purple-50">
        <img
          src={getProductImage()}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
          {hasDiscount && (
            <span className="bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
              -{discountPercent}% OFF
            </span>
          )}
          {product.featured && (
            <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1 w-fit">
              <Sparkles className="w-3 h-3" />
              Featured
            </span>
          )}
          {product.stock === 0 && (
            <span className="bg-gray-800 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
              Sold Out
            </span>
          )}
          {product.stock > 0 && product.stock <= 5 && (
            <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
              Low Stock
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white z-10 transform hover:scale-110"
        >
          <Heart 
            className={`w-5 h-5 transition-colors ${
              isWishlisted 
                ? 'text-pink-500 fill-pink-500' 
                : 'text-gray-600 hover:text-pink-500'
            }`} 
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Category */}
        {product.category && (
          <p className="text-xs font-medium text-pink-600 mb-2 uppercase tracking-wide">
            {product.category.name}
          </p>
        )}

        {/* Product Name */}
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-pink-600 transition-colors min-h-[3.5rem]">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(rating)
                    ? 'text-pink-500 fill-pink-500'
                    : i < rating
                    ? 'text-pink-500 fill-pink-500 opacity-50'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-600 ml-2">({reviewCount})</span>
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm line-clamp-3 mb-4 min-h-[3.75rem]">
          {product.description}
        </p>

        {/* Tags */}
        {product.tags && product.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {product.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="text-xs bg-purple-50 text-purple-600 px-2 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Price & Stock */}
        <div className="mb-4">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              ${product.price.toFixed(2)}
            </span>
            {hasDiscount && (
              <span className="text-sm text-gray-500 line-through">
                ${product.comparePrice.toFixed(2)}
              </span>
            )}
          </div>
          {product.stock > 0 && product.stock <= 10 && (
            <p className="text-xs text-orange-600 font-medium mt-1">
              Only {product.stock} left in stock
            </p>
          )}
          {product.stock === 0 && (
            <p className="text-xs text-gray-500 font-medium mt-1">
              Out of stock
            </p>
          )}
        </div>

        {/* Add to Cart Button - Full Width */}
        {product.stock > 0 && (
          <button
            onClick={handleAddToCart}
            disabled={isAdding}
            className="w-full py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full font-medium hover:from-pink-600 hover:to-rose-600 transition-all flex items-center justify-center space-x-2 disabled:from-green-500 disabled:to-green-600 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            {isAdding ? (
              <>
                <span className="animate-pulse">✓</span>
                <span>Added to Cart!</span>
              </>
            ) : (
              <>
                <ShoppingCart className="w-5 h-5" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        )}
      </div>
    </Link>
  );
}