// pages/store/ProductDetail.jsx
import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ShoppingCart,
  Heart,
  Star,
  Minus,
  Plus,
  Truck,
  Shield,
  Award,
  ChevronLeft,
  Check,
  Sparkles,
  Share2,
} from "lucide-react";
import api from "../../api/axios";
import { useCart } from "../../context/CartContext";
import ProductCard from "../../components/store/ProductCard";

export default function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  useEffect(() => {
    fetchProduct();
    window.scrollTo(0, 0);
  }, [slug]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch product by slug
      const res = await api.get(`/products?slug=${slug}&status=active`);
      console.log("product selected:", res.data);
      
      let productData = null;
      if (res.data.success && res.data.data) {
      productData = Array.isArray(res.data.data) 
        ? res.data.data.find(p => p.slug === slug) 
        : res.data.data;
    } else if (Array.isArray(res.data)) {
      productData = res.data.find(p => p.slug === slug);
    }

      if (!productData) {
        setError("Product not found");
        setLoading(false);
        return;
      }

      setProduct(productData);

      // Fetch related products (same category)
      if (productData.category) {
        fetchRelatedProducts(productData.category._id || productData.category, productData._id);
      }
    } catch (error) {
      console.error("Error fetching product:", error);
      setError("Failed to load product");
    } finally {
      setLoading(false);
    }
  };

  const fetchRelatedProducts = async (categoryId, currentProductId) => {
    try {
      const res = await api.get(
        `/products?category=${categoryId}&status=active&limit=4`
      );
      
      let products = [];
      if (res.data.success && res.data.data) {
        products = res.data.data;
        // console.log(products);
        
      } else if (Array.isArray(res.data)) {
        products = res.data;
      }

      // Filter out current product
      const filtered = products.filter((p) => p._id !== currentProductId);
      setRelatedProducts(filtered.slice(0, 4));
    } catch (error) {
      console.error("Error fetching related products:", error);
    }
  };

  const handleQuantityChange = (type) => {
    if (type === "increase" && quantity < product.stock) {
      setQuantity(quantity + 1);
    } else if (type === "decrease" && quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAddToCart = () => {
    setIsAddingToCart(true);
    addToCart(product, quantity);
    
    setTimeout(() => {
      setIsAddingToCart(false);
    }, 1500);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate("/cart");
  };

  const getProductImages = () => {
    if (!product.images || product.images.length === 0) {
      return ["https://via.placeholder.com/600x600?text=No+Image"];
    }
    return product.images.map((img) =>
      typeof img === "string" ? img : img.url
    );
  };

  const hasDiscount =
    product?.comparePrice && product.comparePrice > product.price;
  const discountPercent = hasDiscount
    ? Math.round(
        ((product.comparePrice - product.price) / product.comparePrice) * 100
      )
    : 0;

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600 mb-4"></div>
          <p className="text-gray-600">Loading product...</p>
        </div>
      </div>
    );
  }

  // Error State
  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            {error || "Product not found"}
          </h2>
          <Link
            to="/shop"
            className="text-pink-600 hover:text-pink-700 font-medium"
          >
            ← Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const images = getProductImages();

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
          <Link to="/" className="hover:text-pink-600">
            Home
          </Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-pink-600">
            Shop
          </Link>
          {product.category && (
            <>
              <span>/</span>
              <Link
                to={`/shop?category=${product.category._id}`}
                className="hover:text-pink-600"
              >
                {product.category.name}
              </Link>
            </>
          )}
          <span>/</span>
          <span className="text-gray-900 font-medium">{product.name}</span>
        </div>

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-gray-600 hover:text-pink-600 mb-6 group"
        >
          <ChevronLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
          <span>Back</span>
        </button>

        {/* Product Detail */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 lg:p-10">
            {/* Images Section */}
            <div>
              {/* Main Image */}
              <div className="relative aspect-square bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl overflow-hidden mb-4 group">
                <img
                  src={images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {hasDiscount && (
                    <span className="bg-gradient-to-r from-pink-500 to-rose-500 text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg">
                      -{discountPercent}% OFF
                    </span>
                  )}
                  {product.featured && (
                    <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg flex items-center gap-1 w-fit">
                      <Sparkles className="w-4 h-4" />
                      Featured
                    </span>
                  )}
                </div>

                {/* Share Button */}
                <button className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-white transition-all">
                  <Share2 className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {/* Thumbnail Images */}
              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                  {images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                        selectedImage === index
                          ? "border-pink-500 shadow-lg scale-105"
                          : "border-gray-200 hover:border-pink-300"
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${product.name} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info Section */}
            <div className="flex flex-col">
              {/* Category */}
              {product.category && (
                <Link
                  to={`/shop?category=${product.category._id}`}
                  className="text-sm font-medium text-pink-600 hover:text-pink-700 uppercase tracking-wide mb-2"
                >
                  {product.category.name}
                </Link>
              )}

              {/* Product Name */}
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center mb-6">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-pink-500 fill-pink-500"
                    />
                  ))}
                </div>
                <span className="text-gray-600 ml-3">4.5 (24 reviews)</span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                    ${product.price.toFixed(2)}
                  </span>
                  {hasDiscount && (
                    <span className="text-2xl text-gray-500 line-through">
                      ${product.comparePrice.toFixed(2)}
                    </span>
                  )}
                </div>
                {hasDiscount && (
                  <p className="text-green-600 font-medium mt-1">
                    You save ${(product.comparePrice - product.price).toFixed(2)} (
                    {discountPercent}%)
                  </p>
                )}
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
                <p className="text-gray-700 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Tags */}
              {product.tags && product.tags.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-2">Features</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="bg-purple-50 text-purple-600 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Stock Status */}
              <div className="mb-6">
                {product.stock > 0 ? (
                  <div className="flex items-center space-x-2">
                    <Check className="w-5 h-5 text-green-600" />
                    <span className="text-green-600 font-medium">
                      In Stock ({product.stock} available)
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <span className="text-red-600 font-medium">Out of Stock</span>
                  </div>
                )}
              </div>

              {/* Quantity Selector */}
              {product.stock > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Quantity</h3>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center border-2 border-gray-300 rounded-full">
                      <button
                        onClick={() => handleQuantityChange("decrease")}
                        disabled={quantity <= 1}
                        className="p-3 hover:bg-gray-100 rounded-l-full disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <Minus className="w-5 h-5 text-gray-600" />
                      </button>
                      <span className="px-6 py-3 font-semibold text-gray-900 min-w-[4rem] text-center">
                        {quantity}
                      </span>
                      <button
                        onClick={() => handleQuantityChange("increase")}
                        disabled={quantity >= product.stock}
                        className="p-3 hover:bg-gray-100 rounded-r-full disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <Plus className="w-5 h-5 text-gray-600" />
                      </button>
                    </div>
                    {product.stock <= 10 && (
                      <span className="text-orange-600 text-sm font-medium">
                        Only {product.stock} left!
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                {product.stock > 0 ? (
                  <>
                    <button
                      onClick={handleAddToCart}
                      disabled={isAddingToCart}
                      className="flex-1 flex items-center justify-center space-x-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white px-8 py-4 rounded-full font-medium hover:from-pink-600 hover:to-rose-600 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 disabled:from-green-500 disabled:to-green-600"
                    >
                      {isAddingToCart ? (
                        <>
                          <Check className="w-5 h-5" />
                          <span>Added to Cart!</span>
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-5 h-5" />
                          <span>Add to Cart</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={handleBuyNow}
                      className="flex-1 flex items-center justify-center space-x-2 bg-purple-600 text-white px-8 py-4 rounded-full font-medium hover:bg-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
                    >
                      <span>Buy Now</span>
                    </button>
                  </>
                ) : (
                  <button
                    disabled
                    className="flex-1 bg-gray-300 text-gray-600 px-8 py-4 rounded-full font-medium cursor-not-allowed"
                  >
                    Out of Stock
                  </button>
                )}

                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className="flex items-center justify-center bg-white border-2 border-pink-300 text-pink-600 px-6 py-4 rounded-full font-medium hover:bg-pink-50 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      isWishlisted ? "fill-pink-600" : ""
                    }`}
                  />
                </button>
              </div>

              {/* Additional Info */}
              <div className="border-t border-gray-200 pt-6 space-y-4">
                <div className="flex items-start space-x-3">
                  <Truck className="w-6 h-6 text-pink-600 shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">Free Shipping</p>
                    <p className="text-sm text-gray-600">
                      On orders over $50. Delivery in 3-5 business days.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Shield className="w-6 h-6 text-purple-600 shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">
                      Secure Payment
                    </p>
                    <p className="text-sm text-gray-600">
                      100% secure transactions with SSL encryption.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Award className="w-6 h-6 text-rose-600 shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">
                      Quality Guaranteed
                    </p>
                    <p className="text-sm text-gray-600">
                      Premium ingredients and cruelty-free products.
                    </p>
                  </div>
                </div>
              </div>

              {/* SKU */}
              {product.sku && (
                <div className="mt-6 text-sm text-gray-600">
                  SKU: <span className="font-medium">{product.sku}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="bg-white rounded-2xl shadow-lg mt-8 p-6 lg:p-10">
          <div className="border-b border-gray-200 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 pb-4">
              Product Details
            </h2>
          </div>

          <div className="space-y-6">
            {/* Ingredients */}
            <div>
              <h3 className="font-semibold text-lg text-gray-900 mb-3">
                Key Ingredients
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Our premium formula contains carefully selected natural
                ingredients including hyaluronic acid, vitamin C, and botanical
                extracts that nourish and protect your skin.
              </p>
            </div>

            {/* How to Use */}
            <div>
              <h3 className="font-semibold text-lg text-gray-900 mb-3">
                How to Use
              </h3>
              <ol className="list-decimal list-inside space-y-2 text-gray-700">
                <li>Cleanse your face thoroughly</li>
                <li>Apply a small amount to your fingertips</li>
                <li>Gently massage into skin using upward motions</li>
                <li>Use morning and evening for best results</li>
              </ol>
            </div>

            {/* Benefits */}
            <div>
              <h3 className="font-semibold text-lg text-gray-900 mb-3">
                Benefits
              </h3>
              <ul className="space-y-2">
                {[
                  "Deeply hydrates and moisturizes",
                  "Reduces fine lines and wrinkles",
                  "Brightens and evens skin tone",
                  "Protects against environmental damage",
                  "Suitable for all skin types",
                ].map((benefit, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <Check className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl lg:text-3xl font-bold">
                <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                  You May Also Like
                </span>
              </h2>
              <Link
                to="/shop"
                className="text-pink-600 hover:text-pink-700 font-medium"
              >
                View All →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct._id} product={relatedProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}