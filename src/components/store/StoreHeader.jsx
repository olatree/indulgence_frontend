// // components/store/StoreHeader.jsx
// import { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import {
//   ShoppingCart,
//   Search,
//   User,
//   Menu,
//   X,
//   Heart,
//   Package,
//   Sparkles
// } from "lucide-react";
// import { useCart } from "../../context/CartContext";
// import { useAuth } from "../../context/AuthContext";

// export default function StoreHeader() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [showUserMenu, setShowUserMenu] = useState(false);
  
//   const { cart, getCartCount } = useCart();
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 0);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const handleSearch = (e) => {
//     e.preventDefault();
//     if (searchQuery.trim()) {
//       navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
//       setSearchQuery("");
//       setIsMenuOpen(false);
//     }
//   };

//   const cartItemsCount = getCartCount();

//   const handleLogout = () => {
//     logout();
//     setShowUserMenu(false);
//     navigate("/");
//   };

//   return (
//     <header
//       className={`sticky top-0 z-50 bg-white transition-shadow ${
//         isScrolled ? "shadow-md" : ""
//       }`}
//     >
//       {/* Top Bar */}
//       <div className="bg-linear-to-r from-pink-600 to-purple-600 text-white py-2">
//         <div className="container mx-auto px-4">
//           <div className="flex justify-between items-center text-sm">
//             <p>✨ Free shipping on orders over $50 + Free samples with every order</p>
//             <div className="flex items-center space-x-4">
//               <Link to="/support" className="hover:underline">
//                 Contact Support
//               </Link>
//               <Link to="/blog" className="hover:underline">
//                 Beauty Tips
//               </Link>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Main Header */}
//       <div className="container mx-auto px-4">
//         <div className="flex items-center justify-between py-4">
//           {/* Logo */}
//           <Link to="/" className="flex items-center space-x-2">
//             <Sparkles className="w-8 h-8 text-pink-600" />
//             <span className="text-2xl font-bold bg-linear-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
//               Indulgence Naturals
//             </span>
//           </Link>

//           {/* Search Bar - Desktop */}
//           {/* <form
//             onSubmit={handleSearch}
//             className="hidden md:flex flex-1 max-w-xl mx-8"
//           >
//             <div className="relative w-full">
//               <input
//                 type="text"
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 placeholder="Search products..."
//                 className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
//               />
//               <button
//                 type="submit"
//                 className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-indigo-600"
//               >
//                 <Search className="w-5 h-5" />
//               </button>
//             </div>
//           </form> */}

//           {/* Actions */}
//           <div className="flex items-center space-x-4">
//             {/* Wishlist - Desktop */}
//             {/* <Link
//               to="/wishlist"
//               className="hidden md:block p-2 text-gray-600 hover:text-indigo-600 transition-colors"
//             >
//               <Heart className="w-6 h-6" />
//             </Link> */}

//             {/* Cart */}
//             <Link
//               to="/cart"
//               className="relative p-2 text-gray-600 hover:text-indigo-600 transition-colors"
//             >
//               <ShoppingCart className="w-6 h-6" />
//               {cartItemsCount > 0 && (
//                 <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
//                   {cartItemsCount}
//                 </span>
//               )}
//             </Link>

//             {/* User Menu - Desktop */}
//             {user ? (
//               <div className="hidden md:block relative">
//                 <button
//                   onClick={() => setShowUserMenu(!showUserMenu)}
//                   className="flex items-center space-x-2 p-2 text-gray-600 hover:text-indigo-600 transition-colors"
//                 >
//                   <User className="w-6 h-6" />
//                   <span className="text-sm font-medium">{user.name}</span>
//                 </button>
                
//                 {showUserMenu && (
//                   <>
//                     <div
//                       className="fixed inset-0 z-10"
//                       onClick={() => setShowUserMenu(false)}
//                     />
//                     <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-20">
//                       <Link
//                         to="/dashboard"
//                         onClick={() => setShowUserMenu(false)}
//                         className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
//                       >
//                         Dashboard
//                       </Link>
//                       <Link
//                         to="/dashboard/orders"
//                         onClick={() => setShowUserMenu(false)}
//                         className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
//                       >
//                         My Orders
//                       </Link>
//                       <Link
//                         to="/dashboard/profile"
//                         onClick={() => setShowUserMenu(false)}
//                         className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
//                       >
//                         Profile
//                       </Link>
//                       {user.role === 'admin' && (
//                         <Link
//                           to="/admin/dashboard"
//                           onClick={() => setShowUserMenu(false)}
//                           className="block px-4 py-2 text-sm text-indigo-700 hover:bg-gray-100 border-t"
//                         >
//                           Admin Panel
//                         </Link>
//                       )}
//                       <button
//                         onClick={handleLogout}
//                         className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 border-t"
//                       >
//                         Logout
//                       </button>
//                     </div>
//                   </>
//                 )}
//               </div>
//             ) : (
//               <Link
//                 to="/login"
//                 className="hidden md:flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
//               >
//                 <User className="w-5 h-5" />
//                 <span>Login</span>
//               </Link>
//             )}

//             {/* Mobile Menu Toggle */}
//             <button
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//               className="md:hidden p-2 text-gray-600"
//             >
//               {isMenuOpen ? (
//                 <X className="w-6 h-6" />
//               ) : (
//                 <Menu className="w-6 h-6" />
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Navigation - Desktop */}
//         <nav className="hidden md:block border-t border-gray-200 py-4">
//           <ul className="flex items-center space-x-8">
//             <li>
//               <Link
//                 to="/shop"
//                 className="text-gray-700 hover:text-indigo-600 font-medium transition-colors"
//               >
//                 All Products
//               </Link>
//             </li>
//             <li>
//               <Link
//                 to="/shop?featured=true"
//                 className="text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
//               >
//                 Featured
//               </Link>
//             </li>
//             <li>
//               <Link
//                 to="/deals"
//                 className="text-red-600 hover:text-red-700 font-medium transition-colors"
//               >
//                 Deals
//               </Link>
//             </li>
//           </ul>
//         </nav>
//       </div>

//       {/* Mobile Menu */}
//       {isMenuOpen && (
//         <div className="md:hidden border-t border-gray-200 bg-white">
//           {/* Mobile Search */}
//           <div className="p-4 border-b border-gray-200">
//             <form onSubmit={handleSearch}>
//               <div className="relative">
//                 <input
//                   type="text"
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   placeholder="Search products..."
//                   className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
//                 />
//                 <button
//                   type="submit"
//                   className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400"
//                 >
//                   <Search className="w-5 h-5" />
//                 </button>
//               </div>
//             </form>
//           </div>

//           {/* Mobile Navigation */}
//           <nav className="p-4">
//             <ul className="space-y-4">
//               <li>
//                 <Link
//                   to="/shop"
//                   className="block text-gray-700 hover:text-indigo-600 font-medium"
//                   onClick={() => setIsMenuOpen(false)}
//                 >
//                   All Products
//                 </Link>
//               </li>
//               <li>
//                 <Link
//                   to="/shop?featured=true"
//                   className="block text-indigo-600 hover:text-indigo-700 font-medium"
//                   onClick={() => setIsMenuOpen(false)}
//                 >
//                   Featured
//                 </Link>
//               </li>
//               <li>
//                 <Link
//                   to="/deals"
//                   className="block text-red-600 hover:text-red-700 font-medium"
//                   onClick={() => setIsMenuOpen(false)}
//                 >
//                   Deals
//                 </Link>
//               </li>
//               <li>
//                 <Link
//                   to="/wishlist"
//                   className="block text-gray-700 hover:text-indigo-600 font-medium"
//                   onClick={() => setIsMenuOpen(false)}
//                 >
//                   Wishlist
//                 </Link>
//               </li>
//             </ul>

//             {/* Mobile User Actions */}
//             <div className="mt-6 pt-6 border-t border-gray-200">
//               {user ? (
//                 <div className="space-y-4">
//                   <p className="text-sm text-gray-600">
//                     Signed in as <span className="font-medium">{user.name}</span>
//                   </p>
//                   <Link
//                     to="/dashboard"
//                     className="block text-gray-700 hover:text-indigo-600"
//                     onClick={() => setIsMenuOpen(false)}
//                   >
//                     Dashboard
//                   </Link>
//                   <Link
//                     to="/dashboard/orders"
//                     className="block text-gray-700 hover:text-indigo-600"
//                     onClick={() => setIsMenuOpen(false)}
//                   >
//                     My Orders
//                   </Link>
//                   <Link
//                     to="/dashboard/profile"
//                     className="block text-gray-700 hover:text-indigo-600"
//                     onClick={() => setIsMenuOpen(false)}
//                   >
//                     Profile
//                   </Link>
//                   {user.role === 'admin' && (
//                     <Link
//                       to="/admin/dashboard"
//                       className="block text-indigo-600 hover:text-indigo-700"
//                       onClick={() => setIsMenuOpen(false)}
//                     >
//                       Admin Panel
//                     </Link>
//                   )}
//                   <button
//                     onClick={() => {
//                       handleLogout();
//                       setIsMenuOpen(false);
//                     }}
//                     className="block text-red-600 hover:text-red-700"
//                   >
//                     Logout
//                   </button>
//                 </div>
//               ) : (
//                 <Link
//                   to="/login"
//                   className="block w-full text-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
//                   onClick={() => setIsMenuOpen(false)}
//                 >
//                   Login / Sign Up
//                 </Link>
//               )}
//             </div>
//           </nav>
//         </div>
//       )}
//     </header>
//   );
// }


// components/store/StoreHeader.jsx
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  Search,
  User,
  Menu,
  X,
  Heart,
  Package,
  Sparkles,
  ChevronDown
} from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

export default function StoreHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showUserMenu, setShowUserMenu] = useState(false);
  
  const { cart, getCartCount } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery("");
      setIsMenuOpen(false);
    }
  };

  const cartItemsCount = getCartCount();

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    navigate("/");
  };

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-shadow ${
        isScrolled ? "shadow-md" : ""
      }`}
    >
      {/* Top Bar - Responsive */}
      <div className="bg-gradient-to-r from-pink-600 to-purple-600 text-white">
        <div className="container mx-auto px-4">
          <div className="py-2">
            {/* Desktop Top Bar */}
            <div className="hidden md:flex justify-between items-center text-sm">
              <p className="flex items-center space-x-1">
                <Sparkles className="w-4 h-4" />
                <span>Free shipping on orders over $50 + Free samples with every order</span>
              </p>
              <div className="flex items-center space-x-4">
                <Link to="/support" className="hover:underline transition-colors">
                  Contact Support
                </Link>
                <Link to="/blog" className="hover:underline transition-colors">
                  Beauty Tips
                </Link>
              </div>
            </div>

            {/* Mobile Top Bar - Simplified */}
            <div className="md:hidden text-center">
              <p className="text-xs flex items-center justify-center space-x-1">
                <Sparkles className="w-3 h-3" />
                <span>Free shipping on orders $50+</span>
              </p>
              <div className="flex items-center justify-center space-x-3 mt-1">
                <Link to="/support" className="text-xs hover:underline">
                  Support
                </Link>
                <span className="text-white/50">•</span>
                <Link to="/blog" className="text-xs hover:underline">
                  Beauty Tips
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 flex-shrink-0">
            <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-pink-600" />
            <span className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent whitespace-nowrap">
              Indulgence Naturals
            </span>
          </Link>

          {/* Search Bar - Desktop */}
          {/* <form
            onSubmit={handleSearch}
            className="hidden md:flex flex-1 max-w-xl mx-4 lg:mx-8"
          >
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-pink-600"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>
          </form> */}

          {/* Actions */}
          <div className="flex items-center space-x-1 sm:space-x-3">
            {/* Cart */}
            <Link
              to="/cart"
              className="relative p-2 text-gray-600 hover:text-pink-600 transition-colors"
            >
              <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center">
                  {cartItemsCount > 9 ? '9+' : cartItemsCount}
                </span>
              )}
            </Link>

            {/* User Menu - Desktop */}
            {user ? (
              <div className="hidden md:block relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 p-2 text-gray-600 hover:text-pink-600 transition-colors"
                >
                  <User className="w-5 h-5" />
                  <span className="text-sm font-medium hidden lg:inline">{user.name.split(' ')[0]}</span>
                  <ChevronDown className="w-4 h-4 hidden lg:block" />
                </button>
                
                {showUserMenu && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setShowUserMenu(false)}
                    />
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-20 border border-gray-100">
                      <Link
                        to="/dashboard"
                        onClick={() => setShowUserMenu(false)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        Dashboard
                      </Link>
                      <Link
                        to="/dashboard/orders"
                        onClick={() => setShowUserMenu(false)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        My Orders
                      </Link>
                      <Link
                        to="/dashboard/profile"
                        onClick={() => setShowUserMenu(false)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        Profile
                      </Link>
                      {user.role === 'admin' && (
                        <Link
                          to="/admin/dashboard"
                          onClick={() => setShowUserMenu(false)}
                          className="block px-4 py-2 text-sm text-pink-600 hover:bg-gray-50 border-t mt-1"
                        >
                          Admin Panel
                        </Link>
                      )}
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50 border-t mt-1"
                      >
                        Logout
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden md:flex items-center space-x-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-indigo-600 text-white rounded-lg hover:bg-pink-700 transition-colors"
              >
                <User className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="text-sm">Login</span>
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-600 hover:text-pink-600 transition-colors"
            >
              {isMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Navigation - Desktop */}
        <nav className="hidden md:block border-t border-gray-200 py-3">
          <ul className="flex items-center space-x-8">
            <li>
              <Link
                to="/shop"
                className="text-gray-700 hover:text-pink-600 font-medium transition-colors"
              >
                All Products
              </Link>
            </li>
            <li>
              <Link
                to="/shop?featured=true"
                className="text-pink-600 hover:text-pink-700 font-medium transition-colors"
              >
                Featured
              </Link>
            </li>
            <li>
              <Link
                to="/deals"
                className="text-red-600 hover:text-red-700 font-medium transition-colors"
              >
                Deals
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white shadow-lg">
          {/* Mobile Search */}
          <div className="p-4 border-b border-gray-200">
            <form onSubmit={handleSearch}>
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-pink-600"
                >
                  <Search className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>

          {/* Mobile Navigation */}
          <nav className="p-4">
            <ul className="space-y-3">
              <li>
                <Link
                  to="/shop"
                  className="block py-2 text-gray-700 hover:text-pink-600 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?featured=true"
                  className="block py-2 text-pink-600 hover:text-pink-700 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Featured
                </Link>
              </li>
              <li>
                <Link
                  to="/deals"
                  className="block py-2 text-red-600 hover:text-red-700 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Deals
                </Link>
              </li>
              <li>
                <Link
                  to="/wishlist"
                  className="block py-2 text-gray-700 hover:text-pink-600 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Wishlist
                </Link>
              </li>
            </ul>

            {/* Mobile User Actions */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              {user ? (
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <User className="w-4 h-4" />
                    <span>Signed in as <span className="font-medium">{user.name}</span></span>
                  </div>
                  <Link
                    to="/dashboard"
                    className="block py-2 text-gray-700 hover:text-pink-600"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <Link
                    to="/dashboard/orders"
                    className="block py-2 text-gray-700 hover:text-pink-600"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    My Orders
                  </Link>
                  <Link
                    to="/dashboard/profile"
                    className="block py-2 text-gray-700 hover:text-pink-600"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Profile
                  </Link>
                  {user.role === 'admin' && (
                    <Link
                      to="/admin/dashboard"
                      className="block py-2 text-pink-600 hover:text-pink-700 font-medium"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Admin Panel
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsMenuOpen(false);
                    }}
                    className="block w-full text-left py-2 text-red-600 hover:text-red-700 font-medium"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="block w-full text-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-pink-700 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Login / Sign Up
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}