import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, LogOut, Search, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { isAuthenticated, user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="bg-white border-b-4 border-black sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <span className="bg-[#FFE600] border-2 border-black px-3.5 py-1.5 text-2xl font-black text-black tracking-wider shadow-[3px_3px_0px_#000] -rotate-1 group-hover:rotate-0 transition-transform">
              NOVATHREADS
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6 font-bold text-black">
            <Link
              to="/products"
              className="px-3 py-1.5 border-2 border-transparent hover:border-black hover:bg-[#FFE600] rounded-md transition-all"
            >
              Shop All
            </Link>
            <Link
              to="/products?category=Men"
              className="px-3 py-1.5 border-2 border-transparent hover:border-black hover:bg-[#38D9A9] rounded-md transition-all"
            >
              Men
            </Link>
            <Link
              to="/products?category=Women"
              className="px-3 py-1.5 border-2 border-transparent hover:border-black hover:bg-[#FF6EA7] rounded-md transition-all"
            >
              Women
            </Link>
            <Link
              to="/products?category=Sale"
              className="px-3 py-1.5 border-2 border-black bg-[#FF9F1C] text-black rounded-md shadow-[2px_2px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] transition-all flex items-center space-x-1"
            >
              <Sparkles size={16} />
              <span>Sale</span>
            </Link>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="pl-10 pr-4 py-2 border-2 border-black rounded-lg bg-[#FEF9EF] text-black placeholder-gray-500 font-medium focus:outline-none focus:shadow-[3px_3px_0px_#000] w-64 transition-all"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-black" size={18} />
            </div>
          </form>

          {/* Right side icons */}
          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated ? (
              <div className="flex items-center space-x-3">
                <span className="text-sm font-black bg-[#A78BFA] border-2 border-black px-2.5 py-1 rounded shadow-[2px_2px_0px_#000]">
                  {user?.firstName}
                </span>
                <button
                  onClick={handleLogout}
                  className="p-2 border-2 border-black rounded-lg bg-white hover:bg-[#FF6EA7] text-black shadow-[2px_2px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
                  title="Logout"
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="flex items-center space-x-1.5 px-3 py-2 border-2 border-black rounded-lg bg-white hover:bg-[#38D9A9] text-black font-bold shadow-[2px_2px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
              >
                <User size={18} />
                <span>Login</span>
              </Link>
            )}

            <Link
              to="/cart"
              className="relative p-2.5 border-2 border-black rounded-lg bg-[#FFE600] text-black font-bold shadow-[3px_3px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#000] transition-all flex items-center justify-center"
            >
              <ShoppingCart size={20} />
              {cart.totalItems > 0 && (
                <span className="absolute -top-2.5 -right-2.5 bg-[#FF6EA7] text-black text-xs font-black rounded-full h-6 w-6 flex items-center justify-center border-2 border-black shadow-[1px_1px_0px_#000]">
                  {cart.totalItems}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 border-2 border-black rounded-lg bg-[#FFE600] text-black shadow-[2px_2px_0px_#000]"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t-3 border-black">
          <div className="px-4 py-4 space-y-3">
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="mb-3">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full pl-10 pr-4 py-2 border-2 border-black rounded-lg bg-[#FEF9EF] text-black font-medium focus:outline-none focus:shadow-[3px_3px_0px_#000]"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-black" size={18} />
              </div>
            </form>

            <Link
              to="/products"
              className="block font-bold text-black px-3 py-2 border-2 border-black rounded-lg bg-[#FEF9EF] shadow-[2px_2px_0px_#000]"
              onClick={() => setIsMenuOpen(false)}
            >
              Shop All
            </Link>
            <Link
              to="/products?category=Men"
              className="block font-bold text-black px-3 py-2 border-2 border-black rounded-lg bg-[#38D9A9] shadow-[2px_2px_0px_#000]"
              onClick={() => setIsMenuOpen(false)}
            >
              Men
            </Link>
            <Link
              to="/products?category=Women"
              className="block font-bold text-black px-3 py-2 border-2 border-black rounded-lg bg-[#FF6EA7] shadow-[2px_2px_0px_#000]"
              onClick={() => setIsMenuOpen(false)}
            >
              Women
            </Link>
            <Link
              to="/products?category=Sale"
              className="block font-bold text-black px-3 py-2 border-2 border-black rounded-lg bg-[#FF9F1C] shadow-[2px_2px_0px_#000]"
              onClick={() => setIsMenuOpen(false)}
            >
              Sale
            </Link>
            <div className="border-t-2 border-black pt-3">
              {isAuthenticated ? (
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm">Hello, {user?.firstName}</span>
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsMenuOpen(false);
                    }}
                    className="px-3 py-1 border-2 border-black bg-[#FF6EA7] font-bold rounded shadow-[2px_2px_0px_#000]"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="block text-center font-bold text-black px-3 py-2 border-2 border-black rounded-lg bg-[#FFE600] shadow-[2px_2px_0px_#000]"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Login / Register
                </Link>
              )}
            </div>
            <Link
              to="/cart"
              className="flex items-center justify-between font-black text-black px-4 py-2.5 border-2 border-black rounded-lg bg-[#FFE600] shadow-[3px_3px_0px_#000]"
              onClick={() => setIsMenuOpen(false)}
            >
              <span>View Cart</span>
              <span className="bg-black text-white text-xs rounded-full h-6 w-6 flex items-center justify-center font-bold">
                {cart.totalItems}
              </span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
