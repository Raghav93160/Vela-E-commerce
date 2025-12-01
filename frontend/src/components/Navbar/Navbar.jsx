import { useEffect, useState } from 'react';
import { CiHeart, CiSearch, CiShoppingCart } from "react-icons/ci";
import { FaCrown, FaFire, FaGem, FaGift, FaHeart, FaShoppingBag, FaSignOutAlt, FaStar, FaSun, FaTag, FaTrash, FaTruck, FaUserCircle } from "react-icons/fa";
import { MdAccountCircle, MdClose, MdMenu } from "react-icons/md";
import { Link } from 'react-router-dom'; // ✅ Fixed import

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartItems, setCartItems] = useState(3);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('Hot Sellers');
  const [isSearchVisible, setIsSearchVisible] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.dropdown-content') && !event.target.closest('.dropdown-trigger')) {
        setIsAccountOpen(false);
        setIsCartOpen(false);
      }
    };
    
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const navItems = [
    { name: 'Gifting', href: '#', icon: FaGift },
    { name: 'Hot Sellers', href: '#', icon: FaFire, isHot: true },
    { name: 'Everyday', href: '#', icon: FaSun },
    { name: 'Brands', href: '#', icon: FaCrown },
    { name: 'TopShelf', href: '#', icon: FaStar },
  ];

  // Categories from the image - professional arrangement
  const categories = [
    { name: "What's New", href: '#', isNew: true },
    { name: "Makeup", href: '/makeup' },
    { name: "Skincare", href: '/skincare' },
    { name: "Hair", href: '/hair' },
    { name: "Fragrance", href: '/fragrance' },
    { name: "Men", href: '/men' },
    { name: "Bath & Body", href: '#' },
    { name: "Tools & Appliances", href: '#' },
    { name: "Mom & Baby", href: '#' },
    { name: "Wellness", href: '#' },
    { name: "Minis", href: '#' },
    { name: "Homegrown", href: '#' },
    { name: "Gifts", href: '#' }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      alert(`Searching for: ${searchQuery}`);
      setSearchQuery('');
      setIsSearchVisible(false);
    }
  };

  const cartProducts = [
    {
      id: 1,
      name: 'Luxury Anti-Aging Cream',
      price: 89.99,
      image: '🫙',
      quantity: 1
    },
    {
      id: 2,
      name: 'Vitamin C Brightening Serum',
      price: 45.50,
      image: '💧',
      quantity: 2
    }
  ];

  const totalCartPrice = cartProducts.reduce((total, product) => total + (product.price * product.quantity), 0);

  return (
    <>
      {/* Premium Announcement Bar */}
      <div className="bg-gradient-to-r from-gray-900 to-purple-900 text-white py-2.5">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-1.5 sm:space-y-0 sm:space-x-6 text-xs sm:text-sm font-medium">
            <div className="flex items-center space-x-1.5">
              <FaTruck className="text-pink-400 text-xs sm:text-sm" />
              <span className="text-xs sm:text-sm">Free Shipping Worldwide</span>
            </div>
            <div className="hidden md:flex items-center space-x-1.5">
              <div className="w-1 h-1 bg-pink-400 rounded-full"></div>
              <span className="text-xs sm:text-sm">Premium Quality Guaranteed</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <div className="w-1 h-1 bg-pink-400 rounded-full"></div>
              <span className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-2 py-0.5 rounded-full text-xs font-bold">
                SUMMER SALE
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Premium Navigation */}
      <nav className={`bg-white/95 backdrop-blur-lg transition-all duration-500 sticky top-0 z-50 border-b border-gray-100 ${
        isScrolled ? 'shadow-2xl py-2' : 'shadow-sm py-3'
      }`}>
        <div className="container mx-auto px-4">
          {/* Main Navigation Row */}
          <div className="flex items-center justify-center">
            <Link to="/" className="flex items-center justify-center">
 <div className="flex items-center justify-center">
  <img 
    src="/images/LOGO/vela logo white.png" 
    alt="Vela Beauty Logo" 
    className="w-32 h-32"
  />
</div>
</Link>

            {/* Navigation Items - Left of Search */}
            <div className="hidden lg:flex items-center space-x-0.5 xl:space-x-1 mx-4 xl:mx-8">
              {navItems.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <Link
                    key={index}
                    to={item.href}
                    onClick={() => setActiveCategory(item.name)}
                    className={`flex items-center space-x-1.5 px-3 py-2 xl:px-4 xl:py-2.5 rounded-xl font-semibold transition-all duration-300 text-xs xl:text-sm whitespace-nowrap ${
                      activeCategory === item.name
                        ? 'bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg'
                        : 'text-gray-700 hover:text-purple-600 hover:bg-purple-50'
                    }`}
                  >
                    <IconComponent size={12} className={activeCategory === item.name ? 'text-white' : 'text-purple-500'} />
                    <span>{item.name}</span>
                    {item.isHot && (
                      <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white text-[10px] px-1 py-0.5 rounded-full ml-0.5 animate-pulse">
                        HOT
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Premium Search Bar - Desktop */}
            <div className="hidden lg:flex flex-1 max-w-md xl:max-w-lg">
              <form onSubmit={handleSearch} className="relative w-full">
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Discover luxury beauty..."
                    className="w-full py-3 xl:py-3.5 pl-12 xl:pl-14 pr-6 rounded-2xl border-2 border-gray-200 focus:outline-none focus:border-purple-300 focus:ring-4 focus:ring-purple-50 transition-all duration-300 bg-white shadow-lg text-gray-700 placeholder-gray-400 text-sm"
                  />
                  <div className="absolute left-4 xl:left-5 top-3 xl:top-3.5 text-purple-500">
                    <CiSearch size={18} className="xl:text-xl" />
                  </div>
                  <button
                    type="submit"
                    className="absolute right-2 top-1.5 xl:top-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white p-2 xl:p-2.5 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    <CiSearch size={14} className="text-white xl:text-base" />
                  </button>
                </div>
              </form>
            </div>

            {/* Premium User Actions */}
            <div className="flex items-center space-x-0.5 sm:space-x-1">
              {/* Search Toggle - Mobile */}
              <button 
                className="lg:hidden p-2.5 sm:p-3 text-gray-600 hover:text-purple-600 transition-all duration-300 hover:bg-purple-50 rounded-2xl"
                onClick={() => setIsSearchVisible(!isSearchVisible)}
              >
                <CiSearch size={20} className="sm:text-xl" />
              </button>

              {/* Premium Account */}
              <div className="relative dropdown-trigger">
                <button 
                  className="p-2.5 sm:p-3 text-gray-600 hover:text-purple-600 transition-all duration-300 hover:bg-purple-50 rounded-2xl relative group dropdown-trigger"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsAccountOpen(!isAccountOpen);
                    setIsCartOpen(false);
                  }}
                >
                  <MdAccountCircle size={20} className="sm:text-xl" />
                  <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-emerald-400 rounded-full border-2 border-white shadow-lg"></span>
                </button>
                
                {isAccountOpen && (
                  <div className="dropdown-content absolute top-full right-0 mt-2 w-72 sm:w-80 bg-white rounded-2xl sm:rounded-3xl shadow-2xl z-50 border border-gray-200 overflow-hidden">
                    <div className="p-4 sm:p-6 bg-gradient-to-r from-purple-50 to-pink-50 border-b border-gray-100">
                      <div className="flex items-center space-x-3 sm:space-x-4">
                        <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-purple-600 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                          <span className="text-white font-bold text-base sm:text-lg">U</span>
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 text-base sm:text-lg">Welcome Back!</p>
                          <p className="text-xs sm:text-sm text-gray-600 mt-0.5">Access your beauty profile</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-3 sm:p-4 space-y-1.5 sm:space-y-2">
                      <button className="w-full flex items-center space-x-3 sm:space-x-4 px-3 sm:px-4 py-2.5 sm:py-3.5 hover:bg-purple-50 rounded-xl transition-all duration-300 group">
                        <FaUserCircle className="text-purple-500 text-lg sm:text-xl group-hover:scale-110 transition-transform" />
                        <span className="font-semibold text-gray-700 text-sm sm:text-base">My Profile</span>
                      </button>
                      <button className="w-full flex items-center space-x-3 sm:space-x-4 px-3 sm:px-4 py-2.5 sm:py-3.5 hover:bg-purple-50 rounded-xl transition-all duration-300 group">
                        <FaShoppingBag className="text-pink-500 text-lg sm:text-xl group-hover:scale-110 transition-transform" />
                        <span className="font-semibold text-gray-700 text-sm sm:text-base">Order History</span>
                      </button>
                      <button className="w-full flex items-center space-x-3 sm:space-x-4 px-3 sm:px-4 py-2.5 sm:py-3.5 hover:bg-purple-50 rounded-xl transition-all duration-300 group">
                        <FaHeart className="text-red-400 text-lg sm:text-xl group-hover:scale-110 transition-transform" />
                        <span className="font-semibold text-gray-700 text-sm sm:text-base">Wishlist</span>
                      </button>
                      <div className="border-t border-gray-100 pt-2 sm:pt-3 mt-1.5 sm:mt-2">
                        <button className="w-full flex items-center space-x-3 sm:space-x-4 px-3 sm:px-4 py-2.5 sm:py-3.5 hover:bg-red-50 rounded-xl transition-all duration-300 group text-red-500">
                          <FaSignOutAlt className="text-lg sm:text-xl group-hover:scale-110 transition-transform" />
                          <span className="font-semibold text-sm sm:text-base">Sign Out</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Premium Wishlist */}
              <button className="p-2.5 sm:p-3 text-gray-600 hover:text-purple-600 transition-all duration-300 hover:bg-purple-50 rounded-2xl relative group">
                <CiHeart size={20} className="sm:text-xl" />
                <span className="absolute -top-0.5 -right-0.5 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-[10px] rounded-full h-5 w-5 sm:h-6 sm:w-6 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-lg font-bold">
                  2
                </span>
              </button>

              {/* Premium Cart */}
              <div className="relative dropdown-trigger">
                <button 
                  className="p-2.5 sm:p-3 text-gray-600 hover:text-purple-600 transition-all duration-300 hover:bg-purple-50 rounded-2xl relative group dropdown-trigger"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsCartOpen(!isCartOpen);
                    setIsAccountOpen(false);
                  }}
                >
                  <CiShoppingCart size={20} className="sm:text-xl" />
                  <span className="absolute -top-0.5 -right-0.5 bg-gradient-to-r from-purple-600 to-pink-500 text-white text-[10px] rounded-full h-5 w-5 sm:h-6 sm:w-6 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-xl font-bold">
                    {cartItems}
                  </span>
                </button>
                
                {isCartOpen && (
                  <div className="dropdown-content absolute top-full right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl sm:rounded-3xl shadow-2xl z-50 border border-gray-200 overflow-hidden">
                    <div className="p-4 sm:p-6 bg-gradient-to-r from-purple-50 to-pink-50 border-b border-gray-100">
                      <div className="flex justify-between items-center">
                        <h3 className="font-bold text-lg sm:text-xl text-gray-900">Your Cart</h3>
                        <span className="text-purple-600 font-bold text-base sm:text-lg">{cartItems} items</span>
                      </div>
                    </div>
                    <div className="max-h-64 sm:max-h-80 overflow-y-auto">
                      {cartProducts.map((product) => (
                        <div key={product.id} className="p-3 sm:p-4 border-b border-gray-100 hover:bg-gray-50 transition-all duration-300 group">
                          <div className="flex items-center space-x-3 sm:space-x-4">
                            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl flex items-center justify-center text-xl sm:text-2xl shadow-lg group-hover:scale-105 transition-transform">
                              {product.image}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-semibold text-gray-900 text-xs sm:text-sm truncate">{product.name}</p>
                              <p className="text-purple-600 font-bold text-sm sm:text-base mt-0.5">${product.price.toFixed(2)}</p>
                              <div className="flex items-center space-x-1.5 sm:space-x-2 mt-0.5">
                                <span className="text-xs text-gray-500 bg-gray-100 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">Qty: {product.quantity}</span>
                              </div>
                            </div>
                            <button className="text-gray-400 hover:text-red-500 p-1.5 sm:p-2 rounded-xl hover:bg-red-50 transition-all duration-300">
                              <FaTrash size={12} className="sm:text-sm" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="p-4 sm:p-6 bg-gray-50">
                      <div className="flex justify-between items-center mb-3 sm:mb-4">
                        <span className="font-semibold text-gray-700 text-base sm:text-lg">Total:</span>
                        <span className="text-xl sm:text-2xl font-bold text-purple-600">${totalCartPrice.toFixed(2)}</span>
                      </div>
                      <button className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 sm:py-4 rounded-2xl font-bold hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] mb-2 sm:mb-3 shadow-lg text-sm sm:text-base">
                        Secure Checkout
                      </button>
                      <button className="w-full border-2 border-gray-300 text-gray-700 py-2 sm:py-3 rounded-2xl font-semibold hover:border-purple-400 hover:bg-white transition-all duration-300 text-sm sm:text-base">
                        View Cart Details
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Premium Mobile Menu Toggle */}
              <button
                className="lg:hidden p-2.5 sm:p-3 text-gray-600 hover:text-purple-600 transition-all duration-300 hover:bg-purple-50 rounded-2xl"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <MdClose size={20} className="sm:text-xl" /> : <MdMenu size={20} className="sm:text-xl" />}
              </button>
            </div>
          </div>

          {/* Mobile Search Bar */}
          {isSearchVisible && (
            <div className="lg:hidden mt-3">
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search luxury beauty products..."
                  className="w-full py-3 pl-10 pr-10 rounded-2xl border-2 border-gray-200 focus:outline-none focus:border-purple-300 bg-white shadow-lg text-gray-700 text-sm"
                />
                <div className="absolute left-3 top-3 text-purple-500">
                  <CiSearch size={18} />
                </div>
                <button
                  type="button"
                  onClick={() => setIsSearchVisible(false)}
                  className="absolute right-3 top-3 text-gray-400 hover:text-purple-600"
                >
                  <MdClose size={18} />
                </button>
              </form>
            </div>
          )}

          {/* Premium Categories Bar - Centered */}
          <div className="hidden lg:block border-t border-gray-100 mt-3 sm:mt-4 pt-3 sm:pt-4">
            <div className="flex justify-center">
              <div className="flex items-center space-x-4 sm:space-x-6 lg:space-x-8 flex-wrap justify-center gap-y-2">
                {categories.map((category, index) => (
                  <Link
                    key={index}
                    to={category.href}
                    className="flex items-center space-x-1.5 whitespace-nowrap text-xs sm:text-sm font-semibold text-gray-700 hover:text-purple-600 transition-all duration-300 relative group"
                  >
                    <span className="relative">
                      {category.name}
                      {category.isNew && (
                        <span className="absolute -top-1.5 -right-3.5 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-[8px] sm:text-[10px] px-1 py-0.5 rounded-full">
                          NEW
                        </span>
                      )}
                    </span>
                    <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-pink-500 transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Premium Mobile Menu */}
          <div className={`lg:hidden transition-all duration-500 overflow-hidden ${
            isMobileMenuOpen ? 'max-h-[600px] sm:max-h-[700px] opacity-100 mt-3' : 'max-h-0 opacity-0'
          }`}>
            <div className="border-t border-gray-100 pt-3 sm:pt-4">
              {/* Navigation Items in Mobile Menu */}
              <div className="mb-4 sm:mb-6">
                <h3 className="font-bold text-gray-900 text-base sm:text-lg mb-3 sm:mb-4 px-2">Shop Navigation</h3>
                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  {navItems.map((item, index) => {
                    const IconComponent = item.icon;
                    return (
                      <Link
                        key={index}   
                        to={item.href}
                        onClick={() => {
                          setActiveCategory(item.name);
                          setIsMobileMenuOpen(false);
                        }}
                        className={`flex items-center space-x-2 p-3 sm:p-4 rounded-2xl text-center transition-all duration-300 text-xs sm:text-sm border ${
                          activeCategory === item.name
                            ? 'bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg border-transparent'
                            : 'bg-white text-gray-700 hover:text-purple-600 hover:border-purple-200 border-gray-200'
                        }`}
                      >
                        <IconComponent size={14} className={activeCategory === item.name ? 'text-white' : 'text-purple-500'} />
                        <span className="font-semibold">{item.name}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Categories in Mobile Menu */}
              <div className="mb-4 sm:mb-6">
                <h3 className="font-bold text-gray-900 text-base sm:text-lg mb-3 sm:mb-4 px-2">Shop Categories</h3>
                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  {categories.slice(0, 8).map((category, index) => (
                    <Link
                      key={index}
                      to={category.href}
                      className="flex items-center justify-between p-3 sm:p-4 bg-gradient-to-r from-gray-50 to-purple-50 rounded-2xl transition-all duration-300 group hover:from-purple-50 hover:to-pink-50 border border-gray-200 hover:border-purple-200"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <span className="font-semibold text-gray-700 group-hover:text-purple-600 text-xs sm:text-sm">
                        {category.name}
                      </span>
                      {category.isNew && (
                        <span className="bg-green-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">NEW</span>
                      )}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Premium Mobile Features */}
              <div className="pt-3 sm:pt-4 border-t border-gray-100">
                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  <button className="flex items-center space-x-2 p-3 sm:p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl hover:from-amber-100 hover:to-orange-100 transition-all duration-300 border border-amber-200">
                    <FaGem className="text-amber-500 text-base sm:text-lg" />
                    <span className="font-semibold text-amber-700 text-xs sm:text-sm">Rewards</span>
                  </button>
                  <button className="flex items-center space-x-2 p-3 sm:p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl hover:from-green-100 hover:to-emerald-100 transition-all duration-300 border border-green-200">
                    <FaTag className="text-green-500 text-base sm:text-lg" />
                    <span className="font-semibold text-green-700 text-xs sm:text-sm">Exclusive Deals</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Premium Overlay for dropdowns */}
      {(isAccountOpen || isCartOpen) && (
        <div 
          className="fixed inset-0 bg-black/20 z-40 backdrop-blur-sm"
          onClick={() => {
            setIsAccountOpen(false);
            setIsCartOpen(false);
          }}
        ></div>
      )}
    </>
  );
};

export default Navbar;