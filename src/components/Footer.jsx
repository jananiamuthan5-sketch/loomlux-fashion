import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FiInstagram, FiFacebook, FiTwitter, FiYoutube, 
  FiMail, FiPhone, FiMapPin, FiArrowRight, FiCheckCircle 
} from 'react-icons/fi';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-stone-900 text-stone-300 border-t border-stone-850 pt-16 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          
          {/* Column 1: Brand Info */}
          <div className="flex flex-col gap-5">
            <Link to="/" className="inline-block">
              <span className="font-heading font-bold text-2xl tracking-widest text-white">
                LOOM<span className="text-secondary">LUX</span>
              </span>
            </Link>
            <p className="text-sm text-stone-400 leading-relaxed font-light">
              LoomLux is a premier luxury fashion brand offering an exquisite curation of traditional heritage ethnic wear and high-street modern western garments. Hand-selected fabrics, impeccable tailoring.
            </p>
            <div className="flex gap-4.5 mt-2">
              <a href="#" className="w-9 h-9 rounded-full bg-stone-850 hover:bg-secondary hover:text-stone-900 flex items-center justify-center transition-all duration-300" aria-label="Instagram">
                <FiInstagram className="text-base" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-stone-850 hover:bg-secondary hover:text-stone-900 flex items-center justify-center transition-all duration-300" aria-label="Facebook">
                <FiFacebook className="text-base" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-stone-850 hover:bg-secondary hover:text-stone-900 flex items-center justify-center transition-all duration-300" aria-label="Twitter">
                <FiTwitter className="text-base" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-stone-850 hover:bg-secondary hover:text-stone-900 flex items-center justify-center transition-all duration-300" aria-label="Youtube">
                <FiYoutube className="text-base" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Shop Links */}
          <div>
            <h4 className="font-heading font-semibold text-white uppercase text-xs tracking-widest mb-6 border-b border-stone-800 pb-2.5">
              Shop Collections
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li>
                <Link to="/shop?category=Sarees" className="hover:text-secondary hover:underline transition-colors font-light">
                  Royal Sarees
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Lehengas" className="hover:text-secondary hover:underline transition-colors font-light">
                  Bridal Lehengas
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Dresses" className="hover:text-secondary hover:underline transition-colors font-light">
                  Western Dresses
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Co-ord Sets" className="hover:text-secondary hover:underline transition-colors font-light">
                  Crepe Co-ords
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Handbags" className="hover:text-secondary hover:underline transition-colors font-light">
                  Luxury Handbags
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Heels" className="hover:text-secondary hover:underline transition-colors font-light">
                  Designer Footwear
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Care & Policies */}
          <div>
            <h4 className="font-heading font-semibold text-white uppercase text-xs tracking-widest mb-6 border-b border-stone-800 pb-2.5">
              Customer Support
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a href="#" className="hover:text-secondary hover:underline transition-colors font-light">Order Tracking</a>
              </li>
              <li>
                <a href="#" className="hover:text-secondary hover:underline transition-colors font-light">Shipping & Deliveries</a>
              </li>
              <li>
                <a href="#" className="hover:text-secondary hover:underline transition-colors font-light">Returns & Exchanges</a>
              </li>
              <li>
                <a href="#" className="hover:text-secondary hover:underline transition-colors font-light">Frequently Asked Questions</a>
              </li>
              <li>
                <a href="#" className="hover:text-secondary hover:underline transition-colors font-light">Terms & Conditions</a>
              </li>
              <li>
                <a href="#" className="hover:text-secondary hover:underline transition-colors font-light">Privacy Policy</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter Signup */}
          <div className="flex flex-col gap-5">
            <h4 className="font-heading font-semibold text-white uppercase text-xs tracking-widest border-b border-stone-800 pb-2.5 mb-1">
              Join The Club
            </h4>
            <p className="text-sm text-stone-400 leading-relaxed font-light">
              Subscribe to receive updates on exclusive private sales, seasonal lookbooks, and boutique arrivals.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2 text-emerald-400 bg-emerald-950/40 border border-emerald-800 rounded-xl p-3.5 text-xs font-semibold">
                <FiCheckCircle className="text-lg flex-shrink-0" />
                Thank you for subscribing!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="relative flex flex-col gap-2">
                <input
                  type="email"
                  required
                  placeholder="Your Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-stone-950 text-white placeholder-stone-600 border border-stone-800 rounded-xl px-4 py-3 text-xs w-full focus:outline-none focus:border-secondary transition-colors"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 w-10 h-10 rounded-lg bg-stone-850 hover:bg-secondary hover:text-stone-900 flex items-center justify-center transition-colors text-white"
                  aria-label="Subscribe"
                >
                  <FiArrowRight className="text-base" />
                </button>
              </form>
            )}

            <div className="flex flex-col gap-2.5 mt-1.5 text-xs text-stone-400 font-light">
              <span className="flex items-center gap-2"><FiPhone className="text-stone-500" /> +1 (800) LOOM-LUX</span>
              <span className="flex items-center gap-2"><FiMail className="text-stone-500" /> customercare@loomlux.com</span>
              <span className="flex items-center gap-2"><FiMapPin className="text-stone-500" /> 740 Luxury Avenue, Suite 100</span>
            </div>
          </div>

        </div>

        {/* Footer Bottom Block */}
        <div className="border-t border-stone-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-stone-500 font-light">
            &copy; {new Date().getFullYear()} LoomLux Inc. All rights reserved. Made for luxury fashion lovers.
          </p>
          <div className="flex items-center gap-3">
            <span className="text-[10px] text-stone-600 uppercase tracking-widest font-semibold mr-1">Accepted Payments</span>
            <span className="bg-stone-950 px-2.5 py-1 text-[10px] font-bold text-stone-500 tracking-wider rounded">VISA</span>
            <span className="bg-stone-950 px-2.5 py-1 text-[10px] font-bold text-stone-500 tracking-wider rounded">AMEX</span>
            <span className="bg-stone-950 px-2.5 py-1 text-[10px] font-bold text-stone-500 tracking-wider rounded">APPLE PAY</span>
            <span className="bg-stone-950 px-2.5 py-1 text-[10px] font-bold text-stone-500 tracking-wider rounded">PAYPAL</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
