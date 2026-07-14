import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiHeart, FiShoppingBag, FiMinus, FiPlus, FiStar } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const QuickViewModal = ({ product, onClose }) => {
  const { addToCart, wishlist, toggleWishlist } = useContext(AppContext);
  const [selectedImage, setSelectedImage] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedImage(product.images[0]);
      setSelectedSize(product.sizes[0] || 'M');
      setSelectedColor(product.colors[0] || null);
      setQuantity(1);
    }
  }, [product]);

  if (!product) return null;

  const isWishlisted = wishlist.includes(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedColor);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative bg-bgWarm dark:bg-stone-900 rounded-3xl w-full max-w-4xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col md:flex-row border border-stone-100 dark:border-stone-800"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-9 h-9 flex items-center justify-center rounded-full bg-white dark:bg-stone-950 text-textDark dark:text-white shadow hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
            aria-label="Close modal"
          >
            <FiX className="text-xl" />
          </button>

          {/* Left: Product Images */}
          <div className="w-full md:w-1/2 p-6 flex flex-col justify-center bg-white dark:bg-stone-950/40">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-bgWarm">
              <img
                src={selectedImage}
                alt={product.name}
                className="w-full h-full object-cover object-center"
              />
            </div>
            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-2.5 mt-4 overflow-x-auto pb-1 no-scrollbar">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`relative w-16 h-20 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all ${
                      selectedImage === img
                        ? 'border-secondary scale-105'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product details */}
          <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col overflow-y-auto max-h-[90vh] md:max-h-none">
            {/* Brand */}
            <span className="text-xs text-secondary font-bold uppercase tracking-widest mb-1.5">
              {product.brand}
            </span>
            {/* Title */}
            <h2 className="font-heading font-semibold text-xl md:text-2xl text-textDark dark:text-white mb-2 leading-tight">
              {product.name}
            </h2>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex text-secondary text-sm">
                {[...Array(5)].map((_, i) => (
                  <FiStar
                    key={i}
                    className={`fill-current ${
                      i < Math.floor(product.rating) ? 'text-secondary' : 'text-stone-300 dark:text-stone-700'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-stone-500 font-medium">
                {product.rating} ({product.reviewsCount} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-5">
              <span className="font-heading font-semibold text-2xl text-primary dark:text-rose-400">
                ${product.discountPrice || product.price}
              </span>
              {product.discountPrice && (
                <span className="text-sm text-stone-400 line-through">
                  ${product.price}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Colors */}
            {product.colors && product.colors.length > 0 && (
              <div className="mb-5">
                <span className="text-xs uppercase font-bold tracking-wider text-textDark dark:text-white block mb-2.5">
                  Color: {selectedColor?.name}
                </span>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color)}
                      className={`w-7 h-7 rounded-full border-2 transition-all relative flex items-center justify-center ${
                        selectedColor?.name === color.name ? 'border-primary scale-110 shadow-sm' : 'border-transparent hover:scale-105'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    >
                      {selectedColor?.name === color.name && (
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            color.hex === '#FFFFFF' || color.hex === '#FFFDD0' ? 'bg-black' : 'bg-white'
                          }`}
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            {product.sizes && product.sizes.length > 0 && product.sizes[0] !== 'One Size' && (
              <div className="mb-6">
                <span className="text-xs uppercase font-bold tracking-wider text-textDark dark:text-white block mb-2.5">
                  Size: {selectedSize}
                </span>
                <div className="flex gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[40px] h-10 px-3 rounded-lg text-xs font-semibold uppercase transition-all ${
                        selectedSize === size
                          ? 'bg-primary text-white scale-105'
                          : 'bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:border-stone-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Bottom Actions: Qty & Add to Cart */}
            <div className="mt-auto pt-5 border-t border-stone-150 dark:border-stone-800 flex flex-wrap gap-4 items-center">
              {/* Qty Selector */}
              <div className="flex items-center bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-full px-3 py-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 flex items-center justify-center hover:text-primary transition-colors"
                >
                  <FiMinus className="text-sm" />
                </button>
                <span className="w-10 text-center text-sm font-semibold dark:text-white">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 flex items-center justify-center hover:text-primary transition-colors"
                >
                  <FiPlus className="text-sm" />
                </button>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="flex-grow btn-primary flex items-center justify-center gap-2 text-sm py-3 px-6"
              >
                <FiShoppingBag />
                {product.inStock ? 'Add to Cart' : 'Sold Out'}
              </button>

              {/* Wishlist Toggle Button */}
              <button
                onClick={() => toggleWishlist(product.id)}
                className="w-12 h-12 rounded-full border border-stone-200 dark:border-stone-800 flex items-center justify-center hover:border-primary transition-colors bg-white dark:bg-stone-950 dark:text-white"
                aria-label="Add to wishlist"
              >
                <FiHeart className={isWishlisted ? 'fill-primary text-primary' : 'text-stone-600 dark:text-stone-300'} />
              </button>
            </div>

            {/* View Full Details link */}
            <div className="mt-4 text-center">
              <Link
                to={`/product/${product.id}`}
                onClick={onClose}
                className="text-xs font-semibold text-secondary hover:text-secondary-dark tracking-wider uppercase underline transition-colors"
              >
                View Full Product Details
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default QuickViewModal;
