import React, { useState, useEffect, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider, AppContext } from './context/AppContext';

// Layout components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ToastContainer from './components/Toast';

// Pages
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Wishlist from './pages/Wishlist';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Account from './pages/Account';
import About from './pages/About';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

// Icon for scroll to top
import { FiChevronUp } from 'react-icons/fi';

// ScrollToTop navigation helper
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

// Scroll to top button component
const ScrollToTopButton = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    visible && (
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-secondary hover:bg-secondary-dark text-textDark dark:text-white flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-105"
        aria-label="Scroll to top"
      >
        <FiChevronUp className="text-xl" />
      </button>
    )
  );
};

function AppContentWrapper() {
  const { darkMode } = useContext(AppContext);

  return (
    <Router>
      <ScrollToTop />
      <div className={`min-h-screen flex flex-col bg-bgWarm dark:bg-stone-950 text-textDark dark:text-white transition-colors duration-300`}>
        {/* Navigation Header */}
        <Navbar />

        {/* Main Section */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/account" element={<Account />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        {/* Footer Block */}
        <Footer />

        {/* Extra widgets */}
        <ScrollToTopButton />
        <ToastContainer />
      </div>
    </Router>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContentWrapper />
    </AppProvider>
  );
}

export default App;
