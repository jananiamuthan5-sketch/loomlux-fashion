import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import { FiFilter, FiSliders, FiX, FiSearch } from 'react-icons/fi';

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  
  // States
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [loading, setLoading] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Filters State
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const [priceRange, setPriceRange] = useState(1000); // Max price limit
  const [selectedColor, setSelectedColor] = useState('All');
  const [selectedSize, setSelectedSize] = useState('All');
  const [selectedRating, setSelectedRating] = useState('All');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [sortBy, setSortBy] = useState('featured');

  // Colors mapping for filter list
  const availableColors = ['All', 'Royal Burgundy', 'Luxury Gold', 'Oatmeal Beige', 'Classic Onyx', 'Blush Pink', 'Sage Green'];
  const availableSizes = ['All', 'XS', 'S', 'M', 'L', 'XL', 'One Size'];
  
  // Sync URL search parameters
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) {
      setSelectedCategory(cat);
    }
    const search = searchParams.get('search');
    if (search) {
      setSearchQuery(search);
    }
  }, [searchParams]);

  // Apply filters and sorting
  useEffect(() => {
    setLoading(true);
    // Simulate loading delay for premium feeling
    const timer = setTimeout(() => {
      let result = [...products];

      // 1. Search Query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        result = result.filter(
          (p) =>
            p.name.toLowerCase().includes(query) ||
            p.brand.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query)
        );
      }

      // 2. Category
      if (selectedCategory !== 'All') {
        result = result.filter((p) => p.category === selectedCategory || p.subCategory === selectedCategory);
      }

      // 3. Price Limit
      result = result.filter((p) => {
        const productPrice = p.discountPrice || p.price;
        return productPrice <= priceRange;
      });

      // 4. Color Filter
      if (selectedColor !== 'All') {
        result = result.filter((p) => p.colors.some((c) => c.name === selectedColor));
      }

      // 5. Size Filter
      if (selectedSize !== 'All') {
        result = result.filter((p) => p.sizes.includes(selectedSize));
      }

      // 6. Rating Filter
      if (selectedRating !== 'All') {
        result = result.filter((p) => p.rating >= parseFloat(selectedRating));
      }

      // 7. Sort
      if (sortBy === 'price-low') {
        result.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
      } else if (sortBy === 'price-high') {
        result.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
      } else if (sortBy === 'rating') {
        result.sort((a, b) => b.rating - a.rating);
      }

      setFilteredProducts(result);
      setLoading(false);
    }, 450);

    return () => clearTimeout(timer);
  }, [searchQuery, selectedCategory, priceRange, selectedColor, selectedSize, selectedRating, sortBy]);

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setPriceRange(1000);
    setSelectedColor('All');
    setSelectedSize('All');
    setSelectedRating('All');
    setSearchQuery('');
    setSortBy('featured');
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
      {/* Title */}
      <div className="mb-10 text-center md:text-left">
        <h1 className="font-heading font-semibold text-3xl text-textDark dark:text-white uppercase tracking-wider mb-2">
          LoomLux Collection
        </h1>
        <p className="text-sm text-stone-500 dark:text-stone-400 font-light">
          Browse through our premium curations of luxury clothing, accessories, footwear, and beauty.
        </p>
      </div>

      {/* Main layout */}
      <div className="flex gap-8 items-start">
        
        {/* Left Sidebar (Desktop Filters) */}
        <aside className="hidden lg:block w-64 flex-shrink-0 bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-850 p-6 rounded-2xl sticky top-24 max-h-[85vh] overflow-y-auto no-scrollbar shadow-sm">
          <div className="flex items-center justify-between border-b border-stone-100 dark:border-stone-800 pb-4 mb-5">
            <h2 className="font-heading font-semibold text-sm uppercase tracking-wider text-textDark dark:text-white flex items-center gap-2">
              <FiFilter className="text-secondary" /> Filters
            </h2>
            <button
              onClick={handleResetFilters}
              className="text-[11px] font-semibold text-secondary hover:underline uppercase tracking-wider"
            >
              Reset
            </button>
          </div>

          {/* Search Sub-filter */}
          <div className="mb-6">
            <h3 className="text-xs uppercase font-bold tracking-wider mb-2 text-textDark dark:text-white">Search</h3>
            <div className="relative">
              <input
                type="text"
                placeholder="Keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-stone-100 dark:bg-stone-950 border border-stone-205 dark:border-stone-800 rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-secondary focus:outline-none dark:text-white"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400"
                >
                  <FiX className="text-xs" />
                </button>
              )}
            </div>
          </div>

          {/* Category Filter */}
          <div className="mb-6">
            <h3 className="text-xs uppercase font-bold tracking-wider mb-3 text-textDark dark:text-white">Category</h3>
            <div className="flex flex-col gap-2 max-h-40 overflow-y-auto pr-1 no-scrollbar text-xs">
              <button
                onClick={() => setSelectedCategory('All')}
                className={`text-left py-1 hover:text-primary transition-colors ${
                  selectedCategory === 'All' ? 'text-primary dark:text-secondary font-semibold' : 'text-stone-600 dark:text-stone-400'
                }`}
              >
                All Categories
              </button>
              {Object.values(categories).flat().map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-left py-1 hover:text-primary transition-colors ${
                    selectedCategory === cat ? 'text-primary dark:text-secondary font-semibold' : 'text-stone-600 dark:text-stone-400'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs uppercase font-bold tracking-wider text-textDark dark:text-white">Max Price</h3>
              <span className="text-xs font-semibold text-primary dark:text-secondary">${priceRange}</span>
            </div>
            <input
              type="range"
              min="30"
              max="1000"
              step="10"
              value={priceRange}
              onChange={(e) => setPriceRange(parseInt(e.target.value))}
              className="w-full accent-secondary"
            />
          </div>

          {/* Color Filter */}
          <div className="mb-6">
            <h3 className="text-xs uppercase font-bold tracking-wider mb-3 text-textDark dark:text-white">Color</h3>
            <div className="flex flex-wrap gap-2">
              {availableColors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`px-3 py-1.5 rounded-full text-[10px] font-semibold border transition-all ${
                    selectedColor === color
                      ? 'bg-primary border-primary text-white'
                      : 'bg-stone-50 dark:bg-stone-950 border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:border-stone-450'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Size Filter */}
          <div className="mb-6">
            <h3 className="text-xs uppercase font-bold tracking-wider mb-3 text-textDark dark:text-white">Size</h3>
            <div className="flex flex-wrap gap-2">
              {availableSizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-9 h-9 rounded-lg text-xs font-semibold flex items-center justify-center border transition-all ${
                    selectedSize === size
                      ? 'bg-primary border-primary text-white'
                      : 'bg-stone-50 dark:bg-stone-950 border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:border-stone-450'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Rating Filter */}
          <div className="mb-4">
            <h3 className="text-xs uppercase font-bold tracking-wider mb-2 text-textDark dark:text-white">Min Rating</h3>
            <div className="flex flex-col gap-2 text-xs">
              {['All', '4.8', '4.5', '4.0'].map((rate) => (
                <button
                  key={rate}
                  onClick={() => setSelectedRating(rate)}
                  className={`text-left py-1 hover:text-primary transition-colors ${
                    selectedRating === rate ? 'text-primary dark:text-secondary font-semibold' : 'text-stone-600 dark:text-stone-400'
                  }`}
                >
                  {rate === 'All' ? 'All Ratings' : `${rate} Stars & Above`}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Content Area: Shop Grid & Top bar */}
        <div className="flex-grow w-full">
          {/* Shop Control bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-850 px-6 py-4 rounded-2xl mb-8 gap-4 shadow-sm">
            <span className="text-xs text-stone-500 dark:text-stone-400">
              Showing <span className="font-semibold text-textDark dark:text-white">{filteredProducts.length}</span> luxury items
            </span>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
              {/* Mobile Filter Trigger */}
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden flex items-center gap-2 px-4 py-2 border border-stone-200 dark:border-stone-800 rounded-lg text-xs font-semibold hover:border-secondary transition-colors text-textDark dark:text-white bg-bgWarm dark:bg-stone-950"
              >
                <FiSliders /> Filters
              </button>

              {/* Sort By Dropdown */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-stone-400 hidden sm:inline">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-lg px-3 py-2 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-secondary dark:text-white"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Rating</option>
                </select>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          {loading ? (
            /* Loading Skeleton Grid */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse bg-white dark:bg-stone-900 rounded-2xl border border-stone-150 dark:border-stone-850 p-4">
                  <div className="aspect-[3/4] bg-stone-200 dark:bg-stone-800 rounded-xl mb-4" />
                  <div className="h-4 bg-stone-200 dark:bg-stone-800 w-1/3 rounded mb-2.5" />
                  <div className="h-5 bg-stone-200 dark:bg-stone-800 w-3/4 rounded mb-2" />
                  <div className="h-4 bg-stone-200 dark:bg-stone-800 w-1/4 rounded mb-4" />
                  <div className="h-9 bg-stone-200 dark:bg-stone-800 rounded-full" />
                </div>
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            /* Empty State */
            <div className="text-center py-20 bg-white dark:bg-stone-900 rounded-3xl border border-stone-150 dark:border-stone-850 shadow-sm">
              <h3 className="font-heading font-medium text-lg text-textDark dark:text-white uppercase tracking-wider mb-2">
                No Products Match
              </h3>
              <p className="text-sm text-stone-500 dark:text-stone-400 mb-6 font-light max-w-md mx-auto">
                We couldn't find any products matching your current filters. Try resetting the filters or searching for something else.
              </p>
              <button
                onClick={handleResetFilters}
                className="btn-primary text-xs py-2.5 px-6"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            /* Main Product Cards Grid */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Drawer Filters */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileFiltersOpen(false)}
          />

          {/* Filter Panel Drawer */}
          <div className="relative flex flex-col w-full max-w-xs bg-bgWarm dark:bg-stone-950 p-6 shadow-2xl z-10 border-l border-stone-150 dark:border-stone-850 overflow-y-auto ml-auto">
            <div className="flex items-center justify-between border-b border-stone-100 dark:border-stone-850 pb-4 mb-5">
              <h2 className="font-heading font-semibold text-sm uppercase tracking-wider text-textDark dark:text-white flex items-center gap-2">
                <FiFilter /> Filters
              </h2>
              <button
                onClick={() => {
                  handleResetFilters();
                  setMobileFiltersOpen(false);
                }}
                className="text-[11px] font-semibold text-secondary hover:underline uppercase tracking-wider"
              >
                Reset All
              </button>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="w-8 h-8 rounded-full bg-stone-100 dark:bg-stone-900 flex items-center justify-center text-textDark dark:text-white"
              >
                <FiX />
              </button>
            </div>

            {/* Keyword Search */}
            <div className="mb-6">
              <h3 className="text-xs uppercase font-bold tracking-wider mb-2 text-textDark dark:text-white">Search</h3>
              <input
                type="text"
                placeholder="Keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-lg px-3 py-2 text-xs dark:text-white focus:outline-none"
              />
            </div>

            {/* Categories */}
            <div className="mb-6">
              <h3 className="text-xs uppercase font-bold tracking-wider mb-2.5 text-textDark dark:text-white">Category</h3>
              <div className="flex flex-col gap-2 max-h-36 overflow-y-auto text-xs">
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setMobileFiltersOpen(false);
                  }}
                  className={`text-left py-0.5 ${selectedCategory === 'All' ? 'text-primary dark:text-secondary font-bold' : 'text-stone-600 dark:text-stone-400'}`}
                >
                  All Categories
                </button>
                {Object.values(categories).flat().map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setMobileFiltersOpen(false);
                    }}
                    className={`text-left py-0.5 ${selectedCategory === cat ? 'text-primary dark:text-secondary font-bold' : 'text-stone-600 dark:text-stone-400'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Limit */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs uppercase font-bold tracking-wider text-textDark dark:text-white">Max Price</h3>
                <span className="text-xs font-semibold text-primary dark:text-secondary">${priceRange}</span>
              </div>
              <input
                type="range"
                min="30"
                max="1000"
                step="10"
                value={priceRange}
                onChange={(e) => setPriceRange(parseInt(e.target.value))}
                className="w-full accent-secondary"
              />
            </div>

            {/* Color Filter */}
            <div className="mb-6">
              <h3 className="text-xs uppercase font-bold tracking-wider mb-3 text-textDark dark:text-white">Color</h3>
              <div className="flex flex-wrap gap-1.5">
                {availableColors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-3 py-1 rounded-full text-[10px] font-semibold border ${
                      selectedColor === color
                        ? 'bg-primary border-primary text-white'
                        : 'bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Filter */}
            <div className="mb-6">
              <h3 className="text-xs uppercase font-bold tracking-wider mb-3 text-textDark dark:text-white">Size</h3>
              <div className="flex flex-wrap gap-1.5">
                {availableSizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-8 h-8 rounded-lg text-[11px] font-semibold flex items-center justify-center border ${
                      selectedSize === size
                        ? 'bg-primary border-primary text-white'
                        : 'bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* View Results Button */}
            <button
              onClick={() => setMobileFiltersOpen(false)}
              className="btn-primary w-full text-xs py-3 mt-auto"
            >
              View {filteredProducts.length} Results
            </button>
          </div>
        </div>
      )}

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

export default Shop;
