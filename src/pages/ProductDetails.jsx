import React, { useContext, useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import { 
  FiHeart, FiShoppingBag, FiMinus, FiPlus, 
  FiStar, FiCheck, FiTruck, FiRefreshCw, FiScissors 
} from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, wishlist, toggleWishlist } = useContext(AppContext);

  // States
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description'); // description | specs | reviews
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Image Zoom Hover state
  const [zoomStyle, setZoomStyle] = useState({ display: 'none' });

  // Mock Review Writing
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewContent, setReviewContent] = useState('');
  const [customReviews, setCustomReviews] = useState([]);

  useEffect(() => {
    const foundProduct = products.find((p) => p.id === parseInt(id));
    if (foundProduct) {
      setProduct(foundProduct);
      setSelectedImage(foundProduct.images[0]);
      setSelectedSize(foundProduct.sizes[0] || 'M');
      setSelectedColor(foundProduct.colors[0] || null);
      setQuantity(1);
      setActiveTab('description');
      setCustomReviews([]); // Reset reviews for new product
      // Scroll to top on page load
      window.scrollTo(0, 0);
    } else {
      // Product not found, redirect to 404
      navigate('/not-found');
    }
  }, [id, navigate]);

  if (!product) return null;

  const isWishlisted = wishlist.includes(product.id);
  const allReviews = [...product.reviews, ...customReviews];
  
  // Calculate average rating
  const averageRating = (
    allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length
  ).toFixed(1);

  // Find similar products in same category (excluding current)
  const similarProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedColor);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedSize, selectedColor);
    navigate('/checkout');
  };

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.target.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;
    setZoomStyle({
      display: 'block',
      backgroundImage: `url(${selectedImage})`,
      backgroundPosition: `${x}% ${y}%`,
      backgroundSize: '200%'
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: 'none' });
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (reviewName.trim() && reviewContent.trim()) {
      const newReview = {
        name: reviewName,
        rating: reviewRating,
        date: new Date().toISOString().split('T')[0],
        title: reviewTitle || "Highly Recommended",
        content: reviewContent
      };
      setCustomReviews([newReview, ...customReviews]);
      setReviewName('');
      setReviewTitle('');
      setReviewContent('');
      setReviewRating(5);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
      {/* Breadcrumbs */}
      <nav className="text-xs text-stone-500 mb-8 flex items-center gap-1.5 uppercase tracking-wider">
        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-primary transition-colors">Shop</Link>
        <span>/</span>
        <Link to={`/shop?category=${product.category}`} className="hover:text-primary transition-colors">{product.category}</Link>
        <span>/</span>
        <span className="text-stone-850 dark:text-white font-medium line-clamp-1">{product.name}</span>
      </nav>

      {/* Main product area */}
      <div className="flex flex-col lg:flex-row gap-12 mb-16">
        {/* Left: Product Images & Gallery */}
        <div className="w-full lg:w-1/2 flex flex-col md:flex-row gap-5">
          {/* Thumbnails list (vertical on desktop, horizontal on mobile) */}
          {product.images.length > 1 && (
            <div className="flex md:flex-col gap-3 order-2 md:order-1 overflow-x-auto md:overflow-x-visible pb-1 no-scrollbar">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`relative w-16 h-20 md:w-20 md:h-24 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                    selectedImage === img
                      ? 'border-secondary scale-105 shadow-sm'
                      : 'border-transparent opacity-80 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Main Zoomable Image */}
          <div className="flex-grow order-1 md:order-2">
            <div 
              className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-bgWarm cursor-zoom-in border border-stone-100 dark:border-stone-850"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <img
                src={selectedImage}
                alt={product.name}
                className="w-full h-full object-cover object-center"
              />
              {/* Zoom overlay lens container */}
              <div 
                className="absolute inset-0 pointer-events-none hidden lg:block bg-no-repeat"
                style={zoomStyle}
              />
            </div>
          </div>
        </div>

        {/* Right: Product Selection and Details */}
        <div className="w-full lg:w-1/2 flex flex-col">
          {/* Brand */}
          <span className="text-xs text-secondary font-bold uppercase tracking-widest mb-1.5">
            {product.brand}
          </span>
          {/* Title */}
          <h1 className="font-heading font-semibold text-2xl sm:text-3xl text-textDark dark:text-white leading-tight mb-2.5">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-5">
            <div className="flex text-secondary text-sm">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  className={`fill-current ${
                    i < Math.floor(parseFloat(averageRating)) ? 'text-secondary' : 'text-stone-300 dark:text-stone-700'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-stone-500 font-medium">
              {averageRating} Stars ({allReviews.length} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3.5 mb-6">
            <span className="font-heading font-semibold text-3xl text-primary dark:text-rose-400">
              ${product.discountPrice || product.price}
            </span>
            {product.discountPrice && (
              <span className="text-sm text-stone-400 line-through">
                ${product.price}
              </span>
            )}
            {product.discountBadge && (
              <span className="bg-primary text-white text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full">
                {product.discountBadge}
              </span>
            )}
          </div>

          {/* Short description */}
          <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed mb-6 font-light">
            {product.description}
          </p>

          {/* Product Options: Colors */}
          {product.colors && product.colors.length > 0 && (
            <div className="mb-5">
              <span className="text-xs uppercase font-bold tracking-wider text-textDark dark:text-white block mb-2.5">
                Select Color: <span className="font-medium text-stone-500">{selectedColor?.name}</span>
              </span>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color)}
                    className={`w-8 h-8 rounded-full border-2 transition-all flex items-center justify-center ${
                      selectedColor?.name === color.name ? 'border-primary scale-110 shadow-sm' : 'border-transparent hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  >
                    {selectedColor?.name === color.name && (
                      <span className={`w-2 h-2 rounded-full ${
                        color.hex === '#FFFFFF' || color.hex === '#FFFDD0' ? 'bg-black' : 'bg-white'
                      }`} />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Product Options: Sizes */}
          {product.sizes && product.sizes.length > 0 && product.sizes[0] !== 'One Size' && (
            <div className="mb-6">
              <span className="text-xs uppercase font-bold tracking-wider text-textDark dark:text-white block mb-2.5">
                Select Size: <span className="font-medium text-stone-500">{selectedSize}</span>
              </span>
              <div className="flex gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[45px] h-11 px-3 rounded-lg text-xs font-semibold uppercase transition-all ${
                      selectedSize === size
                        ? 'bg-primary text-white scale-105'
                        : 'bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:border-stone-405'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Actions: Qty + Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8 pt-5 border-t border-stone-150 dark:border-stone-800">
            {/* Qty controller */}
            <div className="flex items-center justify-between bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-full px-3.5 py-1.5 w-full sm:w-32">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 flex items-center justify-center hover:text-primary"
              >
                <FiMinus />
              </button>
              <span className="text-sm font-semibold w-10 text-center dark:text-white">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 flex items-center justify-center hover:text-primary"
              >
                <FiPlus />
              </button>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="flex-grow btn-primary flex items-center justify-center gap-2 py-3.5 px-6 uppercase text-xs tracking-wider"
            >
              <FiShoppingBag /> Add To Cart
            </button>

            {/* Buy Now */}
            <button
              onClick={handleBuyNow}
              disabled={!product.inStock}
              className="flex-grow btn-secondary flex items-center justify-center gap-2 py-3.5 px-6 uppercase text-xs tracking-wider border-stone-800 hover:bg-stone-800 text-stone-850 dark:text-white dark:border-stone-700 dark:hover:bg-stone-800"
            >
              Buy It Now
            </button>

            {/* Wishlist Toggle */}
            <button
              onClick={() => toggleWishlist(product.id)}
              className="w-12 h-12 rounded-full border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 flex items-center justify-center hover:border-primary transition-colors text-stone-600 dark:text-stone-300"
              aria-label="Add to wishlist"
            >
              <FiHeart className={isWishlisted ? 'fill-primary text-primary' : ''} />
            </button>
          </div>

          {/* Trust points list */}
          <div className="flex flex-col gap-3 py-5 border-t border-b border-stone-150 dark:border-stone-800 text-xs text-stone-600 dark:text-stone-400 font-light">
            <span className="flex items-center gap-2"><FiTruck className="text-secondary text-sm" /> Complimentary Shipping on orders over $150</span>
            <span className="flex items-center gap-2"><FiRefreshCw className="text-secondary text-sm" /> 30-Day complimentary boutique return pickups</span>
            <span className="flex items-center gap-2"><FiScissors className="text-secondary text-sm" /> Sizing adjustments available by house tailors</span>
          </div>
        </div>
      </div>

      {/* Tab details (Specifications, reviews) */}
      <section className="mb-16">
        <div className="flex border-b border-stone-200 dark:border-stone-800 gap-6">
          {['description', 'specs', 'reviews'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-sm font-semibold uppercase tracking-wider border-b-2 transition-all ${
                activeTab === tab
                  ? 'border-primary text-primary dark:border-secondary dark:text-secondary'
                  : 'border-transparent text-stone-400 hover:text-textDark'
              }`}
            >
              {tab === 'specs' ? 'Specifications' : tab === 'reviews' ? `Reviews (${allReviews.length})` : 'Description'}
            </button>
          ))}
        </div>

        <div className="py-8">
          {/* Tab 1: Detailed description */}
          {activeTab === 'description' && (
            <div className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed font-light space-y-4 max-w-3xl">
              <p>
                Indulge in pure sartorial luxury. This elegant piece from the house of LoomLux showcases true artisanal dedication, using only hand-selected threads, premium fabrics, and structural tailoring meant to embrace and flatter the feminine form.
              </p>
              <p>
                Each pattern is created individually, ensuring standard-setting consistency, comfort, and unmatched luxury brand aesthetics. Perfect for styling across multiple seasons and special events.
              </p>
            </div>
          )}

          {/* Tab 2: Specifications list */}
          {activeTab === 'specs' && (
            <div className="max-w-2xl bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-850 rounded-2xl overflow-hidden shadow-sm">
              <table className="w-full text-left border-collapse text-xs md:text-sm">
                <tbody>
                  {product.details.map((detail, idx) => (
                    <tr 
                      key={detail.key}
                      className={idx % 2 === 0 ? 'bg-stone-50 dark:bg-stone-950/20' : 'bg-white dark:bg-stone-900'}
                    >
                      <td className="p-3.5 font-semibold text-textDark dark:text-white border-b border-stone-100 dark:border-stone-800 w-1/3">
                        {detail.key}
                      </td>
                      <td className="p-3.5 text-stone-600 dark:text-stone-300 border-b border-stone-100 dark:border-stone-800">
                        {detail.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Tab 3: Customer reviews & Write review form */}
          {activeTab === 'reviews' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              {/* Left side: Review writing form */}
              <div className="lg:col-span-1 bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-850 p-6 rounded-2xl shadow-sm h-fit">
                <h3 className="font-heading font-semibold text-base text-textDark dark:text-white uppercase tracking-wider mb-4">
                  Write A Review
                </h3>
                <form onSubmit={handleReviewSubmit} className="flex flex-col gap-4">
                  <div>
                    <label className="text-xs font-semibold uppercase text-stone-500 block mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      value={reviewName}
                      onChange={(e) => setReviewName(e.target.value)}
                      className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-lg p-2.5 text-xs dark:text-white focus:outline-none focus:ring-1 focus:ring-secondary"
                      placeholder="e.g. Maya Sen"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold uppercase text-stone-500 block mb-1">Rating</label>
                    <select
                      value={reviewRating}
                      onChange={(e) => setReviewRating(parseInt(e.target.value))}
                      className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-lg p-2.5 text-xs dark:text-white focus:outline-none"
                    >
                      <option value="5">5 Stars (Excellent)</option>
                      <option value="4">4 Stars (Very Good)</option>
                      <option value="3">3 Stars (Average)</option>
                      <option value="2">2 Stars (Poor)</option>
                      <option value="1">1 Star (Very Poor)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold uppercase text-stone-500 block mb-1">Review Title</label>
                    <input
                      type="text"
                      value={reviewTitle}
                      onChange={(e) => setReviewTitle(e.target.value)}
                      className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-lg p-2.5 text-xs dark:text-white focus:outline-none focus:ring-1 focus:ring-secondary"
                      placeholder="e.g. Magnificent drapes!"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold uppercase text-stone-500 block mb-1">Review Content</label>
                    <textarea
                      required
                      rows="4"
                      value={reviewContent}
                      onChange={(e) => setReviewContent(e.target.value)}
                      className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-lg p-2.5 text-xs dark:text-white focus:outline-none focus:ring-1 focus:ring-secondary"
                      placeholder="Share your thoughts about product quality, fit, and elegance..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-primary w-full text-xs py-3 mt-2"
                  >
                    Submit Review
                  </button>
                </form>
              </div>

              {/* Right side: Reviews list */}
              <div className="lg:col-span-2 flex flex-col gap-6">
                {allReviews.map((review, idx) => (
                  <div 
                    key={idx}
                    className="bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-850 p-6 rounded-2xl shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-4 mb-3">
                      <div>
                        <h4 className="font-heading font-semibold text-sm text-textDark dark:text-white mb-0.5">
                          {review.title}
                        </h4>
                        <span className="text-[11px] text-stone-400 font-medium">
                          By {review.name} on {review.date}
                        </span>
                      </div>

                      {/* Stars */}
                      <div className="flex text-secondary text-xs">
                        {[...Array(5)].map((_, i) => (
                          <FaStar
                            key={i}
                            className={i < review.rating ? 'text-secondary' : 'text-stone-200 dark:text-stone-800'}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs md:text-sm text-stone-600 dark:text-stone-350 leading-relaxed font-light">
                      {review.content}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Similar products grid */}
      {similarProducts.length > 0 && (
        <section className="border-t border-stone-200 dark:border-stone-850 pt-16">
          <h2 className="font-heading font-semibold text-xl text-textDark dark:text-white uppercase tracking-wider mb-8 text-center md:text-left">
            Similar Boutique Recommendations
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {similarProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        </section>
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

export default ProductDetails;
