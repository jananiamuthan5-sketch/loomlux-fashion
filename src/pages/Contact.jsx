import React, { useState } from 'react';
import { 
  FiMail, FiPhone, FiMapPin, FiClock, 
  FiInstagram, FiFacebook, FiTwitter, FiYoutube, FiCheckCircle 
} from 'react-icons/fi';

const Contact = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setFormSubmitted(true);
      setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
      setTimeout(() => setFormSubmitted(false), 6000);
    }
  };

  return (
    <div className="w-full pb-10">
      
      {/* 1. Header banner */}
      <section className="relative h-[35vh] bg-stone-900 overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-black/55 z-10" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1609357518652-6cf0416f0cbe?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-40 mix-blend-luminosity" />
        <div className="relative z-20 text-center max-w-2xl px-4 text-white">
          <span className="text-xs uppercase font-extrabold tracking-[0.3em] text-secondary mb-3 block">
            Boutique Support
          </span>
          <h1 className="font-heading font-bold text-3xl sm:text-4xl uppercase tracking-wider mb-2">
            Contact LoomLux
          </h1>
          <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
            Reach out to our private boutique concierge for orders, bespoke custom tailoring, and general inquiries.
          </p>
        </div>
      </section>

      {/* 2. Main details grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left 5 Cols: Contact Details */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div>
            <span className="text-xs text-secondary font-bold tracking-widest uppercase block mb-1">
              Connect With Us
            </span>
            <h2 className="font-heading font-semibold text-2xl text-textDark dark:text-white uppercase tracking-wider">
              Get in Touch
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-2 font-light leading-relaxed">
              We look forward to welcoming you to our boutiques or assisting you online.
            </p>
          </div>

          <div className="flex flex-col gap-6 text-sm text-stone-605 dark:text-stone-300 font-light">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-850 flex items-center justify-center flex-shrink-0 text-secondary">
                <FiMapPin />
              </div>
              <div>
                <strong className="block font-semibold text-textDark dark:text-white mb-0.5 uppercase tracking-wide text-xs">Flagship Boutique Address</strong>
                <span>740 Luxury Avenue, Suite 100, New York, NY 10016</span>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-850 flex items-center justify-center flex-shrink-0 text-secondary">
                <FiPhone />
              </div>
              <div>
                <strong className="block font-semibold text-textDark dark:text-white mb-0.5 uppercase tracking-wide text-xs">Telephone</strong>
                <span>+1 (800) LOOM-LUX</span>
                <span className="text-stone-400 block text-xs mt-0.5">Toll-free customer line</span>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-850 flex items-center justify-center flex-shrink-0 text-secondary">
                <FiMail />
              </div>
              <div>
                <strong className="block font-semibold text-textDark dark:text-white mb-0.5 uppercase tracking-wide text-xs">Email Concierge</strong>
                <span>customercare@loomlux.com</span>
                <span className="text-stone-400 block text-xs mt-0.5">Response within 24 hours</span>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-850 flex items-center justify-center flex-shrink-0 text-secondary">
                <FiClock />
              </div>
              <div>
                <strong className="block font-semibold text-textDark dark:text-white mb-0.5 uppercase tracking-wide text-xs">Business Hours</strong>
                <span>Monday - Saturday: 10:00 AM - 8:00 PM EST</span>
                <span>Sunday: 11:00 AM - 6:00 PM EST</span>
              </div>
            </div>
          </div>

          <div className="border-t border-stone-200 dark:border-stone-800 pt-6">
            <h4 className="font-heading font-semibold text-xs text-textDark dark:text-white uppercase tracking-wider mb-4">Follow LoomLux</h4>
            <div className="flex gap-4.5">
              <a href="#" className="w-9 h-9 rounded-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:bg-secondary hover:text-stone-900 flex items-center justify-center transition-all duration-300 text-stone-750 dark:text-stone-300">
                <FiInstagram />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:bg-secondary hover:text-stone-900 flex items-center justify-center transition-all duration-300 text-stone-750 dark:text-stone-300">
                <FiFacebook />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:bg-secondary hover:text-stone-900 flex items-center justify-center transition-all duration-300 text-stone-750 dark:text-stone-300">
                <FiTwitter />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:bg-secondary hover:text-stone-900 flex items-center justify-center transition-all duration-300 text-stone-750 dark:text-stone-300">
                <FiYoutube />
              </a>
            </div>
          </div>
        </div>

        {/* Right 7 Cols: Contact Form */}
        <div className="lg:col-span-7 bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-850 p-6 sm:p-8 rounded-3xl shadow-sm">
          <h2 className="font-heading font-semibold text-lg text-textDark dark:text-white uppercase tracking-wider mb-6">
            Boutique Correspondence
          </h2>

          {formSubmitted ? (
            <div className="flex items-center gap-3.5 text-emerald-600 bg-emerald-950/20 border border-emerald-800/40 rounded-2xl p-5 text-sm font-semibold">
              <FiCheckCircle className="text-2xl flex-shrink-0" />
              <div>
                <span className="block text-textDark dark:text-white">Message Transmitted!</span>
                <span className="font-light text-stone-500 dark:text-stone-400 text-xs mt-0.5 block">Thank you for writing. Our boutique concierge will respond within 24 hours.</span>
              </div>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="flex flex-col gap-4.5">
              <div>
                <label className="text-xs font-semibold uppercase text-stone-500 block mb-1">Your Full Name</label>
                <input
                  type="text"
                  required
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full bg-stone-50 dark:bg-stone-955 border border-stone-200 dark:border-stone-800 rounded-xl p-3 text-xs dark:text-white focus:outline-none focus:ring-1 focus:ring-secondary"
                  placeholder="e.g. Sophia Sen"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4.5">
                <div>
                  <label className="text-xs font-semibold uppercase text-stone-500 block mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-stone-50 dark:bg-stone-955 border border-stone-200 dark:border-stone-800 rounded-xl p-3 text-xs dark:text-white focus:outline-none focus:ring-1 focus:ring-secondary"
                    placeholder="sophia@loomlux.com"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase text-stone-500 block mb-1">Subject</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full bg-stone-50 dark:bg-stone-955 border border-stone-200 dark:border-stone-800 rounded-xl p-3 text-xs dark:text-white focus:outline-none focus:ring-1 focus:ring-secondary"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Custom Fitting">Custom Fitting/Tailoring</option>
                    <option value="Order Support">Order & Shipment Support</option>
                    <option value="Wholesale">Wholesale & Partnership</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase text-stone-500 block mb-1">Your Message</label>
                <textarea
                  required
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="6"
                  className="w-full bg-stone-50 dark:bg-stone-955 border border-stone-200 dark:border-stone-800 rounded-xl p-3 text-xs dark:text-white focus:outline-none focus:ring-1 focus:ring-secondary"
                  placeholder="Please write details about custom tailoring requirements or general questions..."
                />
              </div>

              <button
                type="submit"
                className="btn-primary text-xs uppercase tracking-wider py-4 mt-2"
              >
                Transmit Correspondence
              </button>
            </form>
          )}
        </div>
      </section>

      {/* 3. Google Maps Placeholder */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 w-full">
        <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-textDark dark:text-white mb-6 text-center md:text-left">
          Visit Our NYC Showroom
        </h3>
        <div className="relative rounded-3xl overflow-hidden bg-stone-900 border border-stone-800 p-24 text-center shadow-lg">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-25 mix-blend-luminosity" />
          <div className="relative z-10 max-w-md mx-auto flex flex-col items-center gap-3 text-white">
            <FiMapPin className="text-3xl text-secondary animate-bounce" />
            <h4 className="font-heading font-semibold text-lg uppercase tracking-wider">LoomLux New York</h4>
            <p className="text-xs text-stone-300 font-light leading-relaxed">
              740 Luxury Avenue, Suite 100, Manhattan, NY 10016
            </p>
            <span className="text-[10px] bg-secondary text-stone-900 font-bold px-3 py-1 rounded-full uppercase tracking-wider mt-2">
              Google Maps Interactive (Demo)
            </span>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Contact;
