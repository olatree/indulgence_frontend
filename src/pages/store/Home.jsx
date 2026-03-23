// // pages/store/Home.jsx
// import { Link } from "react-router-dom";
// import { ArrowRight, Truck, Shield, HeadphonesIcon, Star } from "lucide-react";
// import { useState, useEffect } from "react";
// import api from "../../api/axios";
// import ProductCard from "../../components/store/ProductCard";

// export default function Home() {
//   const [featuredProducts, setFeaturedProducts] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchFeaturedProducts();
//     fetchCategories();
//   }, []);

//   const fetchFeaturedProducts = async () => {
//     try {
//       const res = await api.get("/products?featured=true&limit=8&status=active");
//       const data = res.data.success ? res.data.data : res.data;
//       setFeaturedProducts(Array.isArray(data) ? data : []);
//     } catch (error) {
//       console.error("Error fetching featured products:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchCategories = async () => {
//     try {
//       const res = await api.get("/categories?limit=6");
//       const data = res.data.categories || res.data.data || res.data;
//       setCategories(Array.isArray(data) ? data.slice(0, 6) : []);
//     } catch (error) {
//       console.error("Error fetching categories:", error);
//     }
//   };

//   return (
//     <div>
//       {/* Hero Section */}
//       <section className="relative bg-linear-to-r from-indigo-600 to-purple-600 text-white overflow-hidden">
//         <div className="absolute inset-0 bg-black opacity-10"></div>
//         <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
//           <div className="max-w-3xl">
//             <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
//               Welcome to ShopName
//             </h1>
//             <p className="text-lg md:text-xl mb-8 text-gray-100">
//               Discover amazing products at unbeatable prices. Shop now and enjoy free shipping on orders over $50!
//             </p>
//             <div className="flex flex-col sm:flex-row gap-4">
//               <Link
//                 to="/shop"
//                 className="inline-flex items-center justify-center space-x-2 bg-white text-indigo-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
//               >
//                 <span>Shop Now</span>
//                 <ArrowRight className="w-5 h-5" />
//               </Link>
//               <Link
//                 to="/shop?featured=true"
//                 className="inline-flex items-center justify-center space-x-2 border-2 border-white text-white px-8 py-3 rounded-lg font-medium hover:bg-white hover:text-indigo-600 transition-colors"
//               >
//                 <span>View Featured</span>
//               </Link>
//             </div>
//           </div>
//         </div>
        
//         {/* Decorative Elements */}
//         <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-32 -mt-32"></div>
//         <div className="absolute bottom-0 left-0 w-96 h-96 bg-white opacity-5 rounded-full -ml-48 -mb-48"></div>
//       </section>

//       {/* Features Section */}
//       <section className="py-12 md:py-16 bg-gray-50">
//         <div className="container mx-auto px-4">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             <div className="text-center group">
//               <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-full mb-4 group-hover:bg-indigo-200 transition-colors">
//                 <Truck className="w-8 h-8 text-indigo-600" />
//               </div>
//               <h3 className="font-bold text-lg mb-2 text-gray-900">Free Shipping</h3>
//               <p className="text-gray-600">On orders over $50</p>
//             </div>
//             <div className="text-center group">
//               <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-full mb-4 group-hover:bg-indigo-200 transition-colors">
//                 <Shield className="w-8 h-8 text-indigo-600" />
//               </div>
//               <h3 className="font-bold text-lg mb-2 text-gray-900">Secure Payment</h3>
//               <p className="text-gray-600">100% secure transactions</p>
//             </div>
//             <div className="text-center group">
//               <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-full mb-4 group-hover:bg-indigo-200 transition-colors">
//                 <HeadphonesIcon className="w-8 h-8 text-indigo-600" />
//               </div>
//               <h3 className="font-bold text-lg mb-2 text-gray-900">24/7 Support</h3>
//               <p className="text-gray-600">Dedicated customer service</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Categories Section */}
//       {categories.length > 0 && (
//         <section className="py-12 md:py-16 bg-white">
//           <div className="container mx-auto px-4">
//             <div className="text-center mb-10">
//               <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
//                 Shop by Category
//               </h2>
//               <p className="text-gray-600">Browse our popular categories</p>
//             </div>

//             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
//               {categories.map((category) => (
//                 <Link
//                   key={category._id}
//                   to={`/shop?category=${category._id}`}
//                   className="group bg-gray-50 rounded-lg p-6 text-center hover:bg-indigo-50 hover:shadow-lg transition-all"
//                 >
//                   <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-indigo-200 transition-colors">
//                     <span className="text-2xl">📦</span>
//                   </div>
//                   <h3 className="font-medium text-gray-900 group-hover:text-indigo-600 transition-colors">
//                     {category.name}
//                   </h3>
//                 </Link>
//               ))}
//             </div>
//           </div>
//         </section>
//       )}

//       {/* Featured Products Section */}
//       <section className="py-12 md:py-16 bg-gray-50">
//         <div className="container mx-auto px-4">
//           <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10">
//             <div>
//               <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
//                 Featured Products
//               </h2>
//               <p className="text-gray-600">Hand-picked products just for you</p>
//             </div>
//             <Link
//               to="/shop?featured=true"
//               className="mt-4 md:mt-0 text-indigo-600 hover:text-indigo-700 font-medium flex items-center space-x-1 group"
//             >
//               <span>View All Featured</span>
//               <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
//             </Link>
//           </div>

//           {loading ? (
//             <div className="text-center py-12">
//               <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
//               <p className="text-gray-600 mt-4">Loading products...</p>
//             </div>
//           ) : featuredProducts.length === 0 ? (
//             <div className="text-center py-12 bg-white rounded-lg shadow">
//               <p className="text-gray-600 text-lg">No featured products available</p>
//               <Link
//                 to="/shop"
//                 className="mt-4 inline-block text-indigo-600 hover:text-indigo-700 font-medium"
//               >
//                 Browse all products
//               </Link>
//             </div>
//           ) : (
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//               {featuredProducts.map((product) => (
//                 <ProductCard key={product._id} product={product} />
//               ))}
//             </div>
//           )}
//         </div>
//       </section>

//       {/* Promotional Banner */}
//       <section className="py-12 md:py-16 bg-linear-to-r from-orange-500 to-red-600 text-white">
//         <div className="container mx-auto px-4">
//           <div className="flex flex-col md:flex-row items-center justify-between">
//             <div className="mb-6 md:mb-0">
//               <h2 className="text-3xl md:text-4xl font-bold mb-2">
//                 Special Offer
//               </h2>
//               <p className="text-lg md:text-xl text-orange-100">
//                 Get 20% off on your first order. Use code: <span className="font-bold">WELCOME20</span>
//               </p>
//             </div>
//             <Link
//               to="/shop"
//               className="bg-white text-orange-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors whitespace-nowrap"
//             >
//               Shop Now
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* Testimonials Section */}
//       <section className="py-12 md:py-16 bg-white">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-10">
//             <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
//               What Our Customers Say
//             </h2>
//             <p className="text-gray-600">Trusted by thousands of happy customers</p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {/* Testimonial 1 */}
//             <div className="bg-gray-50 rounded-lg p-6 shadow hover:shadow-lg transition-shadow">
//               <div className="flex items-center mb-4">
//                 {[...Array(5)].map((_, i) => (
//                   <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
//                 ))}
//               </div>
//               <p className="text-gray-700 mb-4">
//                 "Amazing quality and fast shipping! I'm very satisfied with my purchase. Will definitely shop here again."
//               </p>
//               <div className="flex items-center">
//                 <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
//                   JD
//                 </div>
//                 <div className="ml-3">
//                   <p className="font-medium text-gray-900">John Doe</p>
//                   <p className="text-sm text-gray-600">Verified Buyer</p>
//                 </div>
//               </div>
//             </div>

//             {/* Testimonial 2 */}
//             <div className="bg-gray-50 rounded-lg p-6 shadow hover:shadow-lg transition-shadow">
//               <div className="flex items-center mb-4">
//                 {[...Array(5)].map((_, i) => (
//                   <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
//                 ))}
//               </div>
//               <p className="text-gray-700 mb-4">
//                 "Great customer service and the products are exactly as described. Highly recommend this store!"
//               </p>
//               <div className="flex items-center">
//                 <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
//                   JS
//                 </div>
//                 <div className="ml-3">
//                   <p className="font-medium text-gray-900">Jane Smith</p>
//                   <p className="text-sm text-gray-600">Verified Buyer</p>
//                 </div>
//               </div>
//             </div>

//             {/* Testimonial 3 */}
//             <div className="bg-gray-50 rounded-lg p-6 shadow hover:shadow-lg transition-shadow">
//               <div className="flex items-center mb-4">
//                 {[...Array(5)].map((_, i) => (
//                   <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
//                 ))}
//               </div>
//               <p className="text-gray-700 mb-4">
//                 "Best online shopping experience I've had. The quality exceeded my expectations!"
//               </p>
//               <div className="flex items-center">
//                 <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white font-bold">
//                   MB
//                 </div>
//                 <div className="ml-3">
//                   <p className="font-medium text-gray-900">Mike Brown</p>
//                   <p className="text-sm text-gray-600">Verified Buyer</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Newsletter Section */}
//       <section className="py-12 md:py-16 bg-gray-900 text-white">
//         <div className="container mx-auto px-4">
//           <div className="max-w-2xl mx-auto text-center">
//             <h2 className="text-3xl md:text-4xl font-bold mb-4">
//               Subscribe to Our Newsletter
//             </h2>
//             <p className="text-gray-300 mb-8">
//               Get the latest updates on new products and exclusive offers
//             </p>
//             <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
//               <input
//                 type="email"
//                 placeholder="Enter your email"
//                 className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//               />
//               <button
//                 type="submit"
//                 className="px-8 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors whitespace-nowrap"
//               >
//                 Subscribe
//               </button>
//             </form>
//             <p className="text-sm text-gray-400 mt-4">
//               We respect your privacy. Unsubscribe at any time.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Final CTA Section */}
//       <section className="bg-indigo-600 text-white py-12 md:py-16">
//         <div className="container mx-auto px-4 text-center">
//           <h2 className="text-3xl md:text-4xl font-bold mb-4">
//             Start Shopping Today
//           </h2>
//           <p className="text-lg md:text-xl mb-8 text-indigo-100">
//             Join thousands of satisfied customers worldwide
//           </p>
//           <div className="flex flex-col sm:flex-row gap-4 justify-center">
//             <Link
//               to="/shop"
//               className="inline-flex items-center justify-center space-x-2 bg-white text-indigo-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
//             >
//               <span>Browse Products</span>
//               <ArrowRight className="w-5 h-5" />
//             </Link>
//             <Link
//               to="/register"
//               className="inline-flex items-center justify-center space-x-2 border-2 border-white text-white px-8 py-3 rounded-lg font-medium hover:bg-white hover:text-indigo-600 transition-colors"
//             >
//               <span>Create Account</span>
//             </Link>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }



// // pages/store/Home.jsx
// import { Link } from "react-router-dom";
// import { ArrowRight, Sparkles, Heart, Star, ShoppingBag, Award, Truck } from "lucide-react";
// import { useState, useEffect } from "react";
// import api from "../../api/axios";
// import ProductCard from "../../components/store/ProductCard";

// export default function Home() {
//   const [featuredProducts, setFeaturedProducts] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchFeaturedProducts();
//     fetchCategories();
//   }, []);

//   const fetchFeaturedProducts = async () => {
//     try {
//       const res = await api.get("/products?featured=true&limit=8&status=active");
//       const data = res.data.success ? res.data.data : res.data;
//       console.log(data);
//       setFeaturedProducts(Array.isArray(data) ? data : []);
//     } catch (error) {
//       console.error("Error fetching featured products:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchCategories = async () => {
//     try {
//       const res = await api.get("/categories?limit=6");
//       const data = res.data.categories || res.data.data || res.data;
//       setCategories(Array.isArray(data) ? data.slice(0, 4) : []);
//     } catch (error) {
//       console.error("Error fetching categories:", error);
//     }
//   };

//   return (
//     <div>
//       {/* Hero Section - Elegant Beauty Theme */}
//       <section className="relative bg-linear-to-br from-pink-50 via-rose-50 to-purple-50 overflow-hidden">
//         <div className="absolute inset-0">
//           <div className="absolute top-20 right-20 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-blob"></div>
//           <div className="absolute top-40 left-20 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-blob animation-delay-2000"></div>
//           <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-rose-200 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-blob animation-delay-4000"></div>
//         </div>
        
//         <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
//           <div className="max-w-3xl mx-auto text-center">
//             <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full mb-6 shadow-sm">
//               <Sparkles className="w-4 h-4 text-pink-500" />
//               <span className="text-sm font-medium text-gray-700">Premium Beauty Products</span>
//             </div>
            
//             <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-linear-to-r from-pink-600 via-rose-600 to-purple-600 bg-clip-text text-transparent">
//               Discover Your Natural Glow
//             </h1>
            
//             <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
//               Luxurious skincare and makeup essentials crafted with the finest ingredients. 
//               Elevate your beauty routine with our curated collection.
//             </p>
            
//             <div className="flex flex-col sm:flex-row gap-4 justify-center">
//               <Link
//                 to="/shop"
//                 className="inline-flex items-center justify-center space-x-2 bg-linear-to-r from-pink-500 to-rose-500 text-white px-8 py-4 rounded-full font-medium hover:from-pink-600 hover:to-rose-600 transition-all shadow-lg hover:shadow-xl"
//               >
//                 <span>Shop Collection</span>
//                 <ArrowRight className="w-5 h-5" />
//               </Link>
//               <Link
//                 to="/shop?featured=true"
//                 className="inline-flex items-center justify-center space-x-2 bg-white text-pink-600 px-8 py-4 rounded-full font-medium hover:bg-gray-50 transition-colors shadow-lg"
//               >
//                 <Sparkles className="w-5 h-5" />
//                 <span>Bestsellers</span>
//               </Link>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Features Section - Beauty Focused */}
//       <section className="py-12 md:py-16 bg-white">
//         <div className="container mx-auto px-4">
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//             <div className="text-center group">
//               <div className="inline-flex items-center justify-center w-16 h-16 bg-pink-100 rounded-full mb-4 group-hover:bg-pink-200 transition-all group-hover:scale-110">
//                 <Sparkles className="w-8 h-8 text-pink-600" />
//               </div>
//               <h3 className="font-semibold text-lg mb-2 text-gray-900">Natural Ingredients</h3>
//               <p className="text-gray-600 text-sm">Pure & organic formulas</p>
//             </div>
            
//             <div className="text-center group">
//               <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4 group-hover:bg-purple-200 transition-all group-hover:scale-110">
//                 <Award className="w-8 h-8 text-purple-600" />
//               </div>
//               <h3 className="font-semibold text-lg mb-2 text-gray-900">Cruelty-Free</h3>
//               <p className="text-gray-600 text-sm">Never tested on animals</p>
//             </div>
            
//             <div className="text-center group">
//               <div className="inline-flex items-center justify-center w-16 h-16 bg-rose-100 rounded-full mb-4 group-hover:bg-rose-200 transition-all group-hover:scale-110">
//                 <Truck className="w-8 h-8 text-rose-600" />
//               </div>
//               <h3 className="font-semibold text-lg mb-2 text-gray-900">Free Shipping</h3>
//               <p className="text-gray-600 text-sm">On orders over $50</p>
//             </div>
            
//             <div className="text-center group">
//               <div className="inline-flex items-center justify-center w-16 h-16 bg-pink-100 rounded-full mb-4 group-hover:bg-pink-200 transition-all group-hover:scale-110">
//                 <Heart className="w-8 h-8 text-pink-600" />
//               </div>
//               <h3 className="font-semibold text-lg mb-2 text-gray-900">Expert Care</h3>
//               <p className="text-gray-600 text-sm">Beauty consultations</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Categories Section - Beauty Categories */}
//       {categories.length > 0 && (
//         <section className="py-12 md:py-16 bg-linear-to-br from-pink-50 to-purple-50">
//           <div className="container mx-auto px-4">
//             <div className="text-center mb-10">
//               <h2 className="text-3xl md:text-4xl font-bold bg-linear-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-3">
//                 Shop by Category
//               </h2>
//               <p className="text-gray-600">Explore our beauty essentials</p>
//             </div>

//             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
//               {categories.map((category) => (
//                 <Link
//                   key={category._id}
//                   to={`/shop?category=${category._id}`}
//                   className="group bg-white rounded-2xl p-6 text-center hover:shadow-xl transition-all transform hover:-translate-y-1"
//                 >
//                   <div className="w-16 h-16 bg-linear-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
//                     <span className="text-2xl">💄</span>
//                   </div>
//                   <h3 className="font-medium text-gray-900 group-hover:text-pink-600 transition-colors">
//                     {category.name}
//                   </h3>
//                 </Link>
//               ))}
//             </div>
//           </div>
//         </section>
//       )}

//       {/* Featured Products Section */}
//       <section className="py-12 md:py-16 bg-white">
//         <div className="container mx-auto px-4">
//           <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10">
//             <div>
//               <h2 className="text-3xl md:text-4xl font-bold bg-linear-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-2">
//                 Bestselling Beauty
//               </h2>
//               <p className="text-gray-600">Our most-loved products this season</p>
//             </div>
//             <Link
//               to="/shop?featured=true"
//               className="mt-4 md:mt-0 text-pink-600 hover:text-pink-700 font-medium flex items-center space-x-1 group"
//             >
//               <span>View All</span>
//               <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
//             </Link>
//           </div>

//           {loading ? (
//             <div className="text-center py-12">
//               <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
//               <p className="text-gray-600 mt-4">Loading beauty products...</p>
//             </div>
//           ) : featuredProducts.length === 0 ? (
//             <div className="text-center py-12 bg-pink-50 rounded-2xl">
//               <Sparkles className="w-16 h-16 text-pink-300 mx-auto mb-4" />
//               <p className="text-gray-600 text-lg">No featured products available</p>
//               <Link
//                 to="/shop"
//                 className="mt-4 inline-block text-pink-600 hover:text-pink-700 font-medium"
//               >
//                 Browse all products
//               </Link>
//             </div>
//           ) : (
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//               {featuredProducts.map((product) => (
//                 <ProductCard key={product._id} product={product} />
//               ))}
//             </div>
//           )}
//         </div>
//       </section>

//       {/* Beauty Benefits Banner */}
//       <section className="py-12 md:py-16 bg-linear-to-r from-pink-500 via-rose-500 to-purple-600 text-white">
//         <div className="container mx-auto px-4">
//           <div className="max-w-4xl mx-auto text-center">
//             <Sparkles className="w-12 h-12 mx-auto mb-4 animate-pulse" />
//             <h2 className="text-3xl md:text-4xl font-bold mb-4">
//               Join Our Beauty Community
//             </h2>
//             <p className="text-lg md:text-xl mb-8 text-pink-100">
//               Get exclusive access to new launches, beauty tips, and special offers
//             </p>
//             <Link
//               to="/register"
//               className="inline-flex items-center space-x-2 bg-white text-pink-600 px-8 py-4 rounded-full font-medium hover:bg-pink-50 transition-colors shadow-lg"
//             >
//               <span>Create Account</span>
//               <ArrowRight className="w-5 h-5" />
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* Skincare Routine Section */}
//       <section className="py-12 md:py-16 bg-linear-to-br from-purple-50 to-pink-50">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-10">
//             <h2 className="text-3xl md:text-4xl font-bold bg-linear-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-3">
//               Build Your Perfect Routine
//             </h2>
//             <p className="text-gray-600">Curated skincare steps for glowing skin</p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//             {/* Step 1 */}
//             <div className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
//               <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                 <span className="text-pink-600 font-bold">1</span>
//               </div>
//               <h3 className="font-semibold text-lg mb-2">Cleanse</h3>
//               <p className="text-gray-600 text-sm mb-4">Remove impurities and makeup</p>
//               <Link to="/shop?category=cleansers" className="text-pink-600 text-sm font-medium hover:text-pink-700">
//                 Shop Cleansers →
//               </Link>
//             </div>

//             {/* Step 2 */}
//             <div className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
//               <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                 <span className="text-purple-600 font-bold">2</span>
//               </div>
//               <h3 className="font-semibold text-lg mb-2">Tone</h3>
//               <p className="text-gray-600 text-sm mb-4">Balance and prep your skin</p>
//               <Link to="/shop?category=toners" className="text-purple-600 text-sm font-medium hover:text-purple-700">
//                 Shop Toners →
//               </Link>
//             </div>

//             {/* Step 3 */}
//             <div className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
//               <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                 <span className="text-rose-600 font-bold">3</span>
//               </div>
//               <h3 className="font-semibold text-lg mb-2">Treat</h3>
//               <p className="text-gray-600 text-sm mb-4">Target specific concerns</p>
//               <Link to="/shop?category=serums" className="text-rose-600 text-sm font-medium hover:text-rose-700">
//                 Shop Serums →
//               </Link>
//             </div>

//             {/* Step 4 */}
//             <div className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
//               <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                 <span className="text-pink-600 font-bold">4</span>
//               </div>
//               <h3 className="font-semibold text-lg mb-2">Moisturize</h3>
//               <p className="text-gray-600 text-sm mb-4">Lock in hydration</p>
//               <Link to="/shop?category=moisturizers" className="text-pink-600 text-sm font-medium hover:text-pink-700">
//                 Shop Moisturizers →
//               </Link>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Testimonials Section */}
//       <section className="py-12 md:py-16 bg-white">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-10">
//             <h2 className="text-3xl md:text-4xl font-bold bg-linear-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-3">
//               Beauty Stories
//             </h2>
//             <p className="text-gray-600">Real results from our community</p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {/* Testimonial 1 */}
//             <div className="bg-linear-to-br from-pink-50 to-rose-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
//               <div className="flex items-center mb-4">
//                 {[...Array(5)].map((_, i) => (
//                   <Star key={i} className="w-5 h-5 text-pink-500 fill-pink-500" />
//                 ))}
//               </div>
//               <p className="text-gray-700 mb-4 italic">
//                 "This skincare routine transformed my skin! My complexion has never looked better. Absolutely love these products!"
//               </p>
//               <div className="flex items-center">
//                 <div className="w-12 h-12 bg-linear-to-br from-pink-400 to-rose-400 rounded-full flex items-center justify-center text-white font-bold">
//                   SA
//                 </div>
//                 <div className="ml-3">
//                   <p className="font-semibold text-gray-900">Sarah Anderson</p>
//                   <p className="text-sm text-gray-600">Verified Customer</p>
//                 </div>
//               </div>
//             </div>

//             {/* Testimonial 2 */}
//             <div className="bg-linear-to-br from-purple-50 to-pink-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
//               <div className="flex items-center mb-4">
//                 {[...Array(5)].map((_, i) => (
//                   <Star key={i} className="w-5 h-5 text-purple-500 fill-purple-500" />
//                 ))}
//               </div>
//               <p className="text-gray-700 mb-4 italic">
//                 "Natural, effective, and luxurious! These are the only beauty products I trust. My skin feels amazing!"
//               </p>
//               <div className="flex items-center">
//                 <div className="w-12 h-12 bg-linear-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white font-bold">
//                   EM
//                 </div>
//                 <div className="ml-3">
//                   <p className="font-semibold text-gray-900">Emma Martinez</p>
//                   <p className="text-sm text-gray-600">Verified Customer</p>
//                 </div>
//               </div>
//             </div>

//             {/* Testimonial 3 */}
//             <div className="bg-linear-to-br from-rose-50 to-purple-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
//               <div className="flex items-center mb-4">
//                 {[...Array(5)].map((_, i) => (
//                   <Star key={i} className="w-5 h-5 text-rose-500 fill-rose-500" />
//                 ))}
//               </div>
//               <p className="text-gray-700 mb-4 italic">
//                 "The quality is outstanding! My makeup looks flawless and lasts all day. Worth every penny!"
//               </p>
//               <div className="flex items-center">
//                 <div className="w-12 h-12 bg-linear-to-br from-rose-400 to-purple-400 rounded-full flex items-center justify-center text-white font-bold">
//                   OJ
//                 </div>
//                 <div className="ml-3">
//                   <p className="font-semibold text-gray-900">Olivia Johnson</p>
//                   <p className="text-sm text-gray-600">Verified Customer</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Newsletter Section */}
//       <section className="py-12 md:py-16 bg-linear-to-r from-pink-600 via-rose-600 to-purple-600 text-white">
//         <div className="container mx-auto px-4">
//           <div className="max-w-2xl mx-auto text-center">
//             <Sparkles className="w-12 h-12 mx-auto mb-4" />
//             <h2 className="text-3xl md:text-4xl font-bold mb-4">
//               Get Beauty Insider Updates
//             </h2>
//             <p className="text-pink-100 mb-8 text-lg">
//               Subscribe for exclusive launches, beauty tips, and 10% off your first order
//             </p>
//             <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
//               <input
//                 type="email"
//                 placeholder="Enter your email"
//                 className="flex-1 px-6 py-4 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
//               />
//               <button
//                 type="submit"
//                 className="px-8 py-4 bg-white text-pink-600 rounded-full font-medium hover:bg-pink-50 transition-colors whitespace-nowrap shadow-lg"
//               >
//                 Subscribe
//               </button>
//             </form>
//             <p className="text-sm text-pink-200 mt-4">
//               ✨ Join 10,000+ beauty lovers • Unsubscribe anytime
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Instagram/Social Section */}
//       <section className="py-12 md:py-16 bg-white">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-10">
//             <h2 className="text-3xl md:text-4xl font-bold bg-linear-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-3">
//               #ShopNameBeauty
//             </h2>
//             <p className="text-gray-600">Share your beauty moments with us</p>
//           </div>
          
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//             {[1, 2, 3, 4].map((i) => (
//               <div key={i} className="aspect-square bg-linear-to-br from-pink-100 to-purple-100 rounded-2xl flex items-center justify-center group cursor-pointer overflow-hidden relative">
//                 <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity"></div>
//                 <Heart className="w-12 h-12 text-pink-300 group-hover:text-pink-500 group-hover:scale-110 transition-all" />
//               </div>
//             ))}
//           </div>
          
//           <div className="text-center mt-8">
//             <a 
//               href="#" 
//               className="inline-flex items-center space-x-2 text-pink-600 hover:text-pink-700 font-medium"
//             >
//               <span>Follow us on Instagram</span>
//               <ArrowRight className="w-5 h-5" />
//             </a>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }




// pages/store/Home.jsx
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Heart, Star, Award, Truck } from "lucide-react";
import { useState, useEffect } from "react";
import api from "../../api/axios";
import ProductCard from "../../components/store/ProductCard";

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts();
    fetchCategories();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const res = await api.get("/products?featured=true&limit=8&status=active");
      const data = res.data.success ? res.data.data : res.data;
      setFeaturedProducts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching featured products:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await api.get("/categories?limit=6");
      const data = res.data.categories || res.data.data || res.data;
      setCategories(Array.isArray(data) ? data.slice(0, 6) : []);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  return (
    <div>
      {/* Add inline styles for animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float 6s ease-in-out infinite;
          animation-delay: 2s;
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>

      {/* Hero Section - Elegant Beauty Theme */}
      <section className="relative bg-linear-to-br from-pink-50 via-rose-50 to-purple-50 overflow-hidden">
        {/* Decorative Blobs */}
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-72 h-72 bg-pink-200 rounded-full opacity-40 blur-3xl animate-float"></div>
          <div className="absolute top-40 left-20 w-72 h-72 bg-purple-200 rounded-full opacity-40 blur-3xl animate-float-delayed"></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-rose-200 rounded-full opacity-40 blur-3xl animate-float"></div>
        </div>
        
        <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full mb-6 shadow-sm">
              <Sparkles className="w-4 h-4 text-pink-500" />
              <span className="text-sm font-medium text-gray-700">Premium Beauty Products</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="bg-linear-to-r from-pink-600 via-rose-600 to-purple-600 bg-clip-text text-transparent">
                Discover Your Natural Glow
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
              Luxurious skincare and makeup essentials crafted with the finest ingredients. 
              Elevate your beauty routine with our curated collection.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center space-x-2 bg-linear-to-r from-pink-500 to-rose-500 text-white px-8 py-4 rounded-full font-medium hover:from-pink-600 hover:to-rose-600 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <span>Shop Collection</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/shop?featured=true"
                className="inline-flex items-center justify-center space-x-2 bg-white text-pink-600 px-8 py-4 rounded-full font-medium hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <Sparkles className="w-5 h-5" />
                <span>Bestsellers</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Beauty Focused */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-pink-100 rounded-full mb-4 transition-all transform group-hover:bg-pink-200 group-hover:scale-110">
                <Sparkles className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2 text-gray-900">Natural Ingredients</h3>
              <p className="text-gray-600 text-sm">Pure & organic formulas</p>
            </div>
            
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4 transition-all transform group-hover:bg-purple-200 group-hover:scale-110">
                <Award className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2 text-gray-900">Cruelty-Free</h3>
              <p className="text-gray-600 text-sm">Never tested on animals</p>
            </div>
            
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-rose-100 rounded-full mb-4 transition-all transform group-hover:bg-rose-200 group-hover:scale-110">
                <Truck className="w-8 h-8 text-rose-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2 text-gray-900">Free Shipping</h3>
              <p className="text-gray-600 text-sm">On orders over $50</p>
            </div>
            
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-pink-100 rounded-full mb-4 transition-all transform group-hover:bg-pink-200 group-hover:scale-110">
                <Heart className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2 text-gray-900">Expert Care</h3>
              <p className="text-gray-600 text-sm">Beauty consultations</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section - Beauty Categories */}
      {categories.length > 0 && (
        <section className="py-12 md:py-16 bg-linear-to-br from-pink-50 to-purple-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-3">
                <span className="bg-linear-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                  Shop by Category
                </span>
              </h2>
              <p className="text-gray-600">Explore our beauty essentials</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((category) => (
                <Link
                  key={category._id}
                  to={`/shop?category=${category._id}`}
                  className="group bg-white rounded-2xl p-6 text-center hover:shadow-xl transition-all transform hover:-translate-y-1"
                >
                  <div className="w-16 h-16 bg-linear-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-3 transform transition-transform group-hover:scale-110">
                    <span className="text-2xl">💄</span>
                  </div>
                  <h3 className="font-medium text-gray-900 group-hover:text-pink-600 transition-colors">
                    {category.name}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Products Section */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">
                <span className="bg-linear-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                  Bestselling Beauty
                </span>
              </h2>
              <p className="text-gray-600">Our most-loved products this season</p>
            </div>
            <Link
              to="/shop?featured=true"
              className="mt-4 md:mt-0 text-pink-600 hover:text-pink-700 font-medium flex items-center space-x-1 group"
            >
              <span>View All</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
              <p className="text-gray-600 mt-4">Loading beauty products...</p>
            </div>
          ) : featuredProducts.length === 0 ? (
            <div className="text-center py-12 bg-pink-50 rounded-2xl">
              <Sparkles className="w-16 h-16 text-pink-300 mx-auto mb-4" />
              <p className="text-gray-600 text-lg">No featured products available</p>
              <Link
                to="/shop"
                className="mt-4 inline-block text-pink-600 hover:text-pink-700 font-medium"
              >
                Browse all products
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Beauty Benefits Banner */}
      <section className="py-12 md:py-16 bg-linear-to-r from-pink-500 via-rose-500 to-purple-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Sparkles className="w-12 h-12 mx-auto mb-4 animate-pulse-slow" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Join Our Beauty Community
            </h2>
            <p className="text-lg md:text-xl mb-8 text-pink-100">
              Get exclusive access to new launches, beauty tips, and special offers
            </p>
            <Link
              to="/register"
              className="inline-flex items-center space-x-2 bg-white text-pink-600 px-8 py-4 rounded-full font-medium hover:bg-pink-50 transition-all shadow-lg transform hover:scale-105"
            >
              <span>Create Account</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Skincare Routine Section */}
      <section className="py-12 md:py-16 bg-linear-to-br from-purple-50 to-pink-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              <span className="bg-linear-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                Build Your Perfect Routine
              </span>
            </h2>
            <p className="text-gray-600">Curated skincare steps for glowing skin</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Step 1 */}
            <div className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-pink-600 font-bold">1</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">Cleanse</h3>
              <p className="text-gray-600 text-sm mb-4">Remove impurities and makeup</p>
              <Link to="/shop" className="text-pink-600 text-sm font-medium hover:text-pink-700">
                Shop Cleansers →
              </Link>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-purple-600 font-bold">2</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">Tone</h3>
              <p className="text-gray-600 text-sm mb-4">Balance and prep your skin</p>
              <Link to="/shop" className="text-purple-600 text-sm font-medium hover:text-purple-700">
                Shop Toners →
              </Link>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-rose-600 font-bold">3</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">Treat</h3>
              <p className="text-gray-600 text-sm mb-4">Target specific concerns</p>
              <Link to="/shop" className="text-rose-600 text-sm font-medium hover:text-rose-700">
                Shop Serums →
              </Link>
            </div>

            {/* Step 4 */}
            <div className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-pink-600 font-bold">4</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">Moisturize</h3>
              <p className="text-gray-600 text-sm mb-4">Lock in hydration</p>
              <Link to="/shop" className="text-pink-600 text-sm font-medium hover:text-pink-700">
                Shop Moisturizers →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              <span className="bg-linear-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                Beauty Stories
              </span>
            </h2>
            <p className="text-gray-600">Real results from our community</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-linear-to-br from-pink-50 to-rose-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-pink-500 fill-pink-500" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "This skincare routine transformed my skin! My complexion has never looked better. Absolutely love these products!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-linear-to-br from-pink-400 to-rose-400 rounded-full flex items-center justify-center text-white font-bold">
                  SA
                </div>
                <div className="ml-3">
                  <p className="font-semibold text-gray-900">Sarah Anderson</p>
                  <p className="text-sm text-gray-600">Verified Customer</p>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-linear-to-br from-purple-50 to-pink-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-purple-500 fill-purple-500" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "Natural, effective, and luxurious! These are the only beauty products I trust. My skin feels amazing!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-linear-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white font-bold">
                  EM
                </div>
                <div className="ml-3">
                  <p className="font-semibold text-gray-900">Emma Martinez</p>
                  <p className="text-sm text-gray-600">Verified Customer</p>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-linear-to-br from-rose-50 to-purple-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-rose-500 fill-rose-500" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "The quality is outstanding! My makeup looks flawless and lasts all day. Worth every penny!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-linear-to-br from-rose-400 to-purple-400 rounded-full flex items-center justify-center text-white font-bold">
                  OJ
                </div>
                <div className="ml-3">
                  <p className="font-semibold text-gray-900">Olivia Johnson</p>
                  <p className="text-sm text-gray-600">Verified Customer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-12 md:py-16 bg-linear-to-r from-pink-600 via-rose-600 to-purple-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <Sparkles className="w-12 h-12 mx-auto mb-4 animate-pulse-slow" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Get Beauty Insider Updates
            </h2>
            <p className="text-pink-100 mb-8 text-lg">
              Subscribe for exclusive launches, beauty tips, and 10% off your first order
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-white text-pink-600 rounded-full font-medium hover:bg-pink-50 transition-all shadow-lg transform hover:scale-105"
              >
                Subscribe
              </button>
            </form>
            <p className="text-sm text-pink-200 mt-4">
              ✨ Join 10,000+ beauty lovers • Unsubscribe anytime
            </p>
          </div>
        </div>
      </section>

      {/* Instagram/Social Section */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              <span className="bg-linear-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                #GlowBeauty
              </span>
            </h2>
            <p className="text-gray-600">Share your beauty moments with us</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square bg-linear-to-br from-pink-100 to-purple-100 rounded-2xl flex items-center justify-center group cursor-pointer overflow-hidden relative">
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity"></div>
                <Heart className="w-12 h-12 text-pink-300 group-hover:text-pink-500 transform transition-all group-hover:scale-110" />
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <a 
              href="#" 
              className="inline-flex items-center space-x-2 text-pink-600 hover:text-pink-700 font-medium"
            >
              <span>Follow us on Instagram</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}