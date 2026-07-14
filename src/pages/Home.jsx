import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FiArrowRight, FiShield, FiRotateCcw, FiScissors, 
  FiAward, FiInstagram, FiChevronLeft, FiChevronRight 
} from 'react-icons/fi';
import { FaQuoteLeft } from 'react-icons/fa';

const testimonials = [
  {
    name: "Elena Rostova",
    role: "Fashion Blogger",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&h=120&q=80",
    quote: "The Varanasi Silk Saree I bought from LoomLux exceeded my expectations. The zari thread work is incredibly fine, and it drapes like a dream. LoomLux is my go-to boutique for elegant heritage wear."
  },
  {
    name: "Aanya Verma",
    role: "Corporate Executive",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&h=120&q=80",
    quote: "I bought the structured Crepe Co-ord set for a board meeting. The tailoring is sharp, and the royal burgundy color looks extremely professional and premium. Perfect mix of power and femininity."
  },
  {
    name: "Gabriella M.",
    role: "Art Curator",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=120&h=120&q=80",
    quote: "LoomLux accessories are pieces of art. The Kundan Choker sits beautifully, and the genuine Saffiano leather bag has become my daily companion. Absolutely stunning quality for the price."
  }
];

const instagramPosts = [
  "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=300&h=300&q=80",
  "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=300&h=300&q=80",
  "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=300&h=300&q=80",
  "https://images.unsplash.com/photo-1609357518652-6cf0416f0cbe?auto=format&fit=crop&w=300&h=300&q=80",
  "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=300&h=300&q=80",
  "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=300&h=300&q=80"
];

const heroSlides = [
  {
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1920&q=80",
    title: "THE COUTURE REVOLUTION",
    subtitle: "Festive Collection 2026",
    desc: "Unveil royal elegance with our handcrafted ethnic wear, woven with gold threads and pure heritage silks."
  },
  {
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1920&q=80",
    title: "MODERN FEMININE SILHOUETTE",
    subtitle: "Tailored Office Wear",
    desc: "Exquisite silk button-downs and structured crepe co-ord sets designed to elevate your everyday power dressing."
  }
];

const Home = () => {
  const [currentHero, setCurrentHero] = useState(0);
  const [activeCollectionTab, setActiveCollectionTab] = useState("Festive Collection");
  const [activeTrendingCategory, setActiveTrendingCategory] = useState("All");
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const filteredCollectionProducts = products
    .filter((p) => p.collections.includes(activeCollectionTab))
    .slice(0, 4);

  const trendingProducts = products
    .filter((p) => {
      if (activeTrendingCategory === "All") return true;
      if (activeTrendingCategory === "Ethnic") {
        return p.subCategory === "Ethnic Wear" || p.category === "Sarees" || p.category === "Lehengas";
      }
      if (activeTrendingCategory === "Western") {
        return p.subCategory === "Western Wear" || p.category === "Dresses" || p.category === "Co-ord Sets";
      }
      if (activeTrendingCategory === "Accessories") {
        return p.subCategory === "Accessories" || p.category === "Handbags" || p.category === "Jewellery";
      }
      return true;
    })
    .slice(0, 8);

  const handleNextHero = () => {
    setCurrentHero((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
  };

  const handlePrevHero = () => {
    setCurrentHero((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
  };

  return (
    <div className="flex flex-col w-full pb-10">
      
      {/* 1. Hero Carousel */}
      <section className="relative w-full h-[85vh] overflow-hidden bg-stone-900">
        {heroSlides.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              idx === currentHero ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            {/* Background Image with Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-stone-950/80 via-stone-950/45 to-transparent z-10" />
            <img
              src={slide.image}
              alt=""
              className="w-full h-full object-cover object-[center_35%]"
            />
            {/* Slide Content */}
            <div className="absolute inset-0 flex items-center z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-xl text-white">
                <motion.span
                  initial={{ opacity: 0, y: 15 }}
                  animate={idx === currentHero ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-xs uppercase font-extrabold tracking-[0.3em] text-secondary mb-3 block"
                >
                  {slide.subtitle}
                </motion.span>
                <motion.h1
                  initial={{ opacity: 0, y: 25 }}
                  animate={idx === currentHero ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl tracking-wider leading-tight mb-4"
                >
                  {slide.title}
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 25 }}
                  animate={idx === currentHero ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="text-sm sm:text-base text-stone-300 mb-8 font-light leading-relaxed"
                >
                  {slide.desc}
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  animate={idx === currentHero ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="flex gap-4"
                >
                  <Link to="/shop" className="btn-primary flex items-center gap-2">
                    Shop Now <FiArrowRight />
                  </Link>
                  <Link to="/about" className="btn-secondary text-white border-white/40 hover:border-white">
                    Explore Brand
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>
        ))}

        {/* Carousel Nav Arrows */}
        <button
          onClick={handlePrevHero}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-colors"
          aria-label="Previous slide"
        >
          <FiChevronLeft className="text-xl" />
        </button>
        <button
          onClick={handleNextHero}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-colors"
          aria-label="Next slide"
        >
          <FiChevronRight className="text-xl" />
        </button>
      </section>

      {/* 2. Custom Category Circles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="text-center mb-10">
          <span className="text-xs text-secondary font-bold tracking-widest uppercase block mb-1">
            Boutique Essentials
          </span>
          <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-textDark dark:text-white uppercase tracking-wider">
            Explore Categories
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 justify-center">
          {[
            { name: "Sarees", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=250&h=250&q=80" },
            { name: "Kurtis", image: "https://sanwara.com/cdn/shop/files/09-09-202400172_720x.jpg?v=1730713695" },
            { name: "Dresses", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=250&h=250&q=80" },
            { name: "Handbags", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=250&h=250&q=80" },
            { name: "Heels", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=250&h=250&q=80" },
            { name: "Beauty", image: "https://images.unsplash.com/photo-1621797064712-2ed3a36fc009?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
          ].map((cat) => (
            <Link
              key={cat.name}
              to={`/shop?category=${encodeURIComponent(cat.name === 'Beauty' ? 'Makeup' : cat.name)}`}
              className="flex flex-col items-center group text-center"
            >
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-stone-200 dark:border-stone-850 p-1 group-hover:border-secondary transition-all duration-300 bg-white dark:bg-stone-900 shadow-sm hover:shadow-md">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-heading font-medium text-xs sm:text-sm uppercase tracking-wider text-textDark dark:text-stone-300 mt-4 group-hover:text-primary dark:group-hover:text-secondary transition-colors">
                {cat.name}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Featured Collections (Tabbed) */}
      <section className="bg-stone-100 dark:bg-stone-950/40 py-16 w-full transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between border-b border-stone-200 dark:border-stone-800 pb-5 mb-8 gap-4">
            <div>
              <span className="text-xs text-secondary font-bold tracking-widest uppercase block mb-1">
                Luxury Curations
              </span>
              <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-textDark dark:text-white uppercase tracking-wider">
                Featured Collections
              </h2>
            </div>
            
            {/* Collection Tabs */}
            <div className="flex gap-2.5 overflow-x-auto max-w-full pb-1 no-scrollbar">
              {["Festive Collection", "Bridal Collection", "Office Collection", "Summer Collection"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveCollectionTab(tab)}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-full transition-all whitespace-nowrap ${
                    activeCollectionTab === tab
                      ? 'bg-primary text-white scale-105'
                      : 'bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-350 border border-stone-200 dark:border-stone-800 hover:border-stone-400'
                  }`}
                >
                  {tab.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredCollectionProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Banner Promotion */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="relative rounded-[2.5rem] overflow-hidden bg-stone-900 py-20 px-8 sm:px-12 lg:px-16 shadow-xl border border-stone-800">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-30 mix-blend-luminosity" />
          <div className="relative z-10 max-w-xl flex flex-col items-start gap-4">
            <span className="bg-secondary/20 border border-secondary text-secondary text-[10px] font-extrabold tracking-widest px-3 py-1.5 rounded-full uppercase">
              Bespoke Fitting Service
            </span>
            <h2 className="font-heading font-semibold text-3xl sm:text-4xl text-white tracking-wide uppercase leading-tight">
              Perfect Fit, Crafted for Royalty
            </h2>
            <p className="text-sm text-stone-300 font-light leading-relaxed">
              We understand that luxury clothes deserve an immaculate fit. LoomLux offers complimentary sizing adjustments and customized bridal tailoring with our expert house tailors.
            </p>
            <Link to="/contact" className="btn-accent mt-4 flex items-center gap-2">
              Book Tailoring Consult <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Trending Products Grid (Tabbed) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        <div className="text-center mb-8">
          <span className="text-xs text-secondary font-bold tracking-widest uppercase block mb-1">
            Highly Coveted
          </span>
          <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-textDark dark:text-white uppercase tracking-wider mb-5">
            Trending Products
          </h2>
          <div className="flex justify-center gap-3">
            {["All", "Ethnic", "Western", "Accessories"].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTrendingCategory(cat)}
                className={`px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors border-b-2 ${
                  activeTrendingCategory === cat
                    ? 'border-primary dark:border-secondary text-primary dark:text-secondary'
                    : 'border-transparent text-stone-500 hover:text-textDark'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trendingProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>
      </section>

      {/* 6. Why Choose Us (Trust Badges) */}
      <section className="bg-stone-100 dark:bg-stone-950/40 py-16 w-full transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center p-6 bg-white dark:bg-stone-900 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-850">
              <FiAward className="text-3xl text-secondary mb-4" />
              <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-textDark dark:text-white mb-2">
                Premium Fabrics
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400 font-light leading-relaxed">
                Hand-sourced mulberry silks, natural French linens, and high-thread cottons for luxurious feel.
              </p>
            </div>

            <div className="flex flex-col items-center p-6 bg-white dark:bg-stone-900 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-850">
              <FiScissors className="text-3xl text-secondary mb-4" />
              <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-textDark dark:text-white mb-2">
                Complimentary Sizing
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400 font-light leading-relaxed">
                Enjoy customized bespoke adjustments from our house tailors for that flawless contour.
              </p>
            </div>

            <div className="flex flex-col items-center p-6 bg-white dark:bg-stone-900 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-850">
              <FiRotateCcw className="text-3xl text-secondary mb-4" />
              <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-textDark dark:text-white mb-2">
                Elegance Guaranteed
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400 font-light leading-relaxed">
                30-day effortless premium boutique returns on unworn items with tags.
              </p>
            </div>

            <div className="flex flex-col items-center p-6 bg-white dark:bg-stone-900 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-850">
              <FiShield className="text-3xl text-secondary mb-4" />
              <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-textDark dark:text-white mb-2">
                Secured Checkout
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400 font-light leading-relaxed">
                Double encrypted checkout protocols for absolute peace of mind during transactions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Customer Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="text-center mb-10">
          <span className="text-xs text-secondary font-bold tracking-widest uppercase block mb-1">
            Boutique Voices
          </span>
          <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-textDark dark:text-white uppercase tracking-wider">
            Client Testimonials
          </h2>
        </div>
        <div className="max-w-3xl mx-auto relative bg-white dark:bg-stone-900 rounded-3xl p-8 sm:p-12 shadow-md border border-stone-100 dark:border-stone-850">
          <FaQuoteLeft className="text-3xl text-secondary/35 absolute top-6 left-6" />
          <div className="flex flex-col items-center text-center gap-6">
            <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 italic leading-relaxed font-light">
              "{testimonials[testimonialIdx].quote}"
            </p>
            <div className="flex items-center gap-4.5 mt-3">
              <img
                src={testimonials[testimonialIdx].image}
                alt={testimonials[testimonialIdx].name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="text-left">
                <h4 className="font-heading font-semibold text-sm text-textDark dark:text-white">
                  {testimonials[testimonialIdx].name}
                </h4>
                <span className="text-xs text-stone-400 font-medium">
                  {testimonials[testimonialIdx].role}
                </span>
              </div>
            </div>
            
            {/* Slider Dots */}
            <div className="flex gap-2 mt-4">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setTestimonialIdx(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    testimonialIdx === i ? 'bg-secondary w-6' : 'bg-stone-300 dark:bg-stone-700'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Instagram Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full">
        <div className="text-center mb-10">
          <span className="text-xs text-secondary font-bold tracking-widest uppercase block mb-1">
            Insta-Style
          </span>
          <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-textDark dark:text-white uppercase tracking-wider">
            Share Your #LoomLux Look
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {instagramPosts.map((url, i) => (
            <div key={i} className="group relative aspect-square overflow-hidden rounded-2xl shadow-sm bg-bgWarm">
              <img src={url} alt="Instagram fashion post" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <FiInstagram className="text-white text-2xl" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick View Modal Overlay */}
      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </div>
  );
};

export default Home;
