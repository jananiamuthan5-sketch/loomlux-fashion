import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { 
  FiSearch, FiHeart, FiShoppingBag, FiUser, 
  FiMenu, FiX, FiSun, FiMoon, FiChevronDown 
} from 'react-icons/fi';
import { categories } from '../data/products';

const Navbar = () => {
  const { cart, wishlist, user, darkMode, toggleDarkMode } = useContext(AppContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoriesDropdownOpen, setCategoriesDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      {/* Promotional Marquee Banner */}
      <div className="bg-primary text-white text-[11px] font-medium tracking-widest py-2 overflow-hidden border-b border-primary-dark">
        <div className="flex animate-marquee whitespace-nowrap gap-20">
          <span>FREE SHIPPING ON ORDERS OVER $150 • USE CODE 'LOOMLUX20' FOR 20% OFF ALL ITEMS</span>
          <span>FREE SHIPPING ON ORDERS OVER $150 • USE CODE 'LOOMLUX20' FOR 20% OFF ALL ITEMS</span>
          <span>FREE SHIPPING ON ORDERS OVER $150 • USE CODE 'LOOMLUX20' FOR 20% OFF ALL ITEMS</span>
        </div>
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 w-full glass shadow-sm border-b border-stone-100/50 dark:border-stone-850/50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Left: Mobile Menu Trigger & Logo */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 text-textDark dark:text-white hover:text-primary transition-colors"
                aria-label="Open menu"
              >
                <FiMenu className="text-2xl" />
              </button>

              <Link to="/" className="flex items-center">
                <span className="font-heading font-bold text-2xl sm:text-3xl tracking-widest text-primary dark:text-white">
                  LOOM<span className="text-secondary">LUX</span>
                </span>
              </Link>
            </div>

            {/* Center: Desktop Navigation links */}
            <nav className="hidden lg:flex items-center gap-8">
              <NavLink 
                to="/" 
                className={({ isActive }) => 
                  `text-sm font-semibold tracking-wider uppercase transition-all hover:text-secondary ${
                    isActive ? 'text-primary dark:text-secondary border-b border-secondary pb-1' : 'text-textDark dark:text-stone-300'
                  }`
                }
              >
                Home
              </NavLink>

              <NavLink 
                to="/shop" 
                className={({ isActive }) => 
                  `text-sm font-semibold tracking-wider uppercase transition-all hover:text-secondary ${
                    isActive ? 'text-primary dark:text-secondary border-b border-secondary pb-1' : 'text-textDark dark:text-stone-300'
                  }`
                }
              >
                Shop
              </NavLink>

              {/* Categories Hover Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setCategoriesDropdownOpen(true)}
                onMouseLeave={() => setCategoriesDropdownOpen(false)}
              >
                <button className="flex items-center gap-1 text-sm font-semibold tracking-wider uppercase text-textDark dark:text-stone-300 hover:text-secondary transition-colors pb-1">
                  Categories <FiChevronDown className={`transition-transform duration-200 ${categoriesDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                {categoriesDropdownOpen && (
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-[600px] bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-850 p-6 rounded-2xl shadow-xl grid grid-cols-4 gap-6 z-50 mt-1">
                    {Object.entries(categories).map(([mainCat, subCats]) => (
                      <div key={mainCat}>
                        <span className="font-heading font-semibold text-xs tracking-wider text-secondary uppercase block mb-3 border-b border-stone-100 dark:border-stone-800 pb-1.5">
                          {mainCat}
                        </span>
                        <ul className="space-y-2">
                          {subCats.map((sub) => (
                            <li key={sub}>
                              <Link 
                                to={`/shop?category=${encodeURIComponent(sub)}`}
                                className="text-xs text-stone-600 dark:text-stone-300 hover:text-primary dark:hover:text-secondary transition-colors"
                              >
                                {sub}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <NavLink 
                to="/about" 
                className={({ isActive }) => 
                  `text-sm font-semibold tracking-wider uppercase transition-all hover:text-secondary ${
                    isActive ? 'text-primary dark:text-secondary border-b border-secondary pb-1' : 'text-textDark dark:text-stone-300'
                  }`
                }
              >
                About
              </NavLink>

              <NavLink 
                to="/contact" 
                className={({ isActive }) => 
                  `text-sm font-semibold tracking-wider uppercase transition-all hover:text-secondary ${
                    isActive ? 'text-primary dark:text-secondary border-b border-secondary pb-1' : 'text-textDark dark:text-stone-300'
                  }`
                }
              >
                Contact
              </NavLink>
            </nav>

            {/* Right: Actions (Search, Dark mode, Wishlist, Cart, Account) */}
            <div className="flex items-center gap-2 sm:gap-4">
              {/* Search Toggle */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2.5 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800 text-textDark dark:text-white transition-colors"
                aria-label="Search"
              >
                <FiSearch className="text-xl" />
              </button>

              {/* Dark/Light Mode */}
              <button
                onClick={toggleDarkMode}
                className="p-2.5 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800 text-textDark dark:text-white transition-colors"
                aria-label="Toggle theme"
              >
                {darkMode ? <FiSun className="text-xl text-yellow-400" /> : <FiMoon className="text-xl" />}
              </button>

              {/* Wishlist */}
              <Link
                to="/wishlist"
                className="p-2.5 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800 text-textDark dark:text-white relative transition-colors"
                aria-label="Wishlist"
              >
                <FiHeart className="text-xl" />
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-1 bg-secondary text-textDark text-[9px] font-extrabold w-4.5 h-4.5 rounded-full flex items-center justify-center animate-pulse">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                className="p-2.5 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800 text-textDark dark:text-white relative transition-colors"
                aria-label="Shopping Cart"
              >
                <FiShoppingBag className="text-xl" />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 bg-primary text-white text-[9px] font-extrabold w-4.5 h-4.5 rounded-full flex items-center justify-center animate-bounce">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* User Account */}
              <Link
                to="/account"
                className="p-2.5 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800 text-textDark dark:text-white transition-colors"
                aria-label="User Account"
              >
                <FiUser className="text-xl" />
              </Link>
            </div>
          </div>
        </div>

        {/* Search Overlay Drawer */}
        {searchOpen && (
          <div className="absolute top-full left-0 w-full bg-white dark:bg-stone-900 border-b border-stone-200 dark:border-stone-800 py-5 px-4 shadow-xl z-50">
            <div className="max-w-3xl mx-auto">
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="text"
                  placeholder="Search products, collections, categories..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-stone-100 dark:bg-stone-950 text-textDark dark:text-white border border-stone-200 dark:border-stone-800 rounded-full px-6 py-3.5 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all"
                  autoFocus
                />
                <button
                  type="submit"
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-stone-500 hover:text-primary transition-colors"
                >
                  <FiSearch className="text-xl" />
                </button>
              </form>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Menu Drawer (Sidebar overlay) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Menu Panel */}
          <div className="relative flex flex-col w-full max-w-xs bg-bgWarm dark:bg-stone-950 p-6 shadow-2xl z-10 border-r border-stone-100 dark:border-stone-850">
            <div className="flex items-center justify-between mb-8">
              <span className="font-heading font-bold text-xl tracking-widest text-primary dark:text-white">
                LOOM<span className="text-secondary">LUX</span>
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-stone-100 dark:bg-stone-900 text-textDark dark:text-white"
              >
                <FiX className="text-xl" />
              </button>
            </div>

            <nav className="flex flex-col gap-4">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold uppercase tracking-wider text-textDark dark:text-stone-200 hover:text-primary py-2 border-b border-stone-100 dark:border-stone-900"
              >
                Home
              </Link>
              <Link
                to="/shop"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold uppercase tracking-wider text-textDark dark:text-stone-200 hover:text-primary py-2 border-b border-stone-100 dark:border-stone-900"
              >
                Shop
              </Link>

              {/* Mobile Categories Group */}
              <div className="py-2 border-b border-stone-100 dark:border-stone-900">
                <span className="text-xs uppercase font-bold text-secondary tracking-widest block mb-2">
                  Categories
                </span>
                <div className="pl-3 flex flex-wrap gap-2">
                  {Object.values(categories).flat().slice(0, 8).map((cat) => (
                    <Link
                      key={cat}
                      to={`/shop?category=${encodeURIComponent(cat)}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-xs text-stone-600 dark:text-stone-400 bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-800 rounded-full px-3 py-1 hover:border-secondary hover:text-secondary transition-colors"
                    >
                      {cat}
                    </Link>
                  ))}
                  <Link
                    to="/shop"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-xs text-primary font-semibold underline px-3 py-1"
                  >
                    View All
                  </Link>
                </div>
              </div>

              <Link
                to="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold uppercase tracking-wider text-textDark dark:text-stone-200 hover:text-primary py-2 border-b border-stone-100 dark:border-stone-900"
              >
                About
              </Link>
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold uppercase tracking-wider text-textDark dark:text-stone-200 hover:text-primary py-2 border-b border-stone-100 dark:border-stone-900"
              >
                Contact
              </Link>
            </nav>

            <div className="mt-auto pt-6 border-t border-stone-100 dark:border-stone-900 flex items-center justify-between">
              <span className="text-xs text-stone-500 dark:text-stone-400">Theme</span>
              <button
                onClick={toggleDarkMode}
                className="flex items-center gap-2 bg-stone-100 dark:bg-stone-900 px-4 py-2 rounded-full text-xs font-semibold text-textDark dark:text-white"
              >
                {darkMode ? (
                  <>
                    <FiSun className="text-yellow-400" /> Light Mode
                  </>
                ) : (
                  <>
                    <FiMoon /> Dark Mode
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
