import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { FiHeart, FiEye, FiShoppingBag } from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const ProductCard = ({ product, onQuickView }) => {
  const { wishlist, toggleWishlist, addToCart } = useContext(AppContext);
  const [hovered, setHovered] = useState(false);

  const isWishlisted = wishlist.includes(product.id);
  const mainImage = product.images[0];
  const hoverImage = product.images[1] || product.images[0];

  return (
    <div 
      className="group relative flex flex-col w-full card-premium bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Product Badges (Discount, Sold out) */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        {product.discountBadge && (
          <span className="bg-primary text-white text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full shadow-sm">
            {product.discountBadge}
          </span>
        )}
        {!product.inStock && (
          <span className="bg-stone-800 text-white text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full shadow-sm">
            Sold Out
          </span>
        )}
      </div>

      {/* Wishlist Button */}
      <button
        onClick={() => toggleWishlist(product.id)}
        className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-white/80 dark:bg-stone-950/80 backdrop-blur-sm text-textDark dark:text-white shadow-sm hover:bg-white dark:hover:bg-stone-950 hover:scale-110 transition-all duration-300"
        aria-label="Add to wishlist"
      >
        <FiHeart 
          className={`text-lg transition-colors ${
            isWishlisted ? 'fill-primary text-primary' : 'text-stone-700 dark:text-stone-300'
          }`} 
        />
      </button>

      {/* Image Area */}
      <Link to={`/product/${product.id}`} className="block relative aspect-[3/4] overflow-hidden bg-bgWarm">
        <img
          src={hovered ? hoverImage : mainImage}
          alt={product.name}
          className="w-full h-full object-cover object-center transform scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />

        {/* Quick View Button Hover Overlay */}
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            onClick={(e) => {
              e.preventDefault();
              onQuickView(product);
            }}
            className="translate-y-4 group-hover:translate-y-0 bg-white dark:bg-stone-900 text-textDark dark:text-white hover:bg-primary hover:text-white dark:hover:bg-primary px-5 py-2.5 rounded-full flex items-center gap-2 text-xs font-semibold tracking-wider uppercase shadow-lg transition-all duration-300"
          >
            <FiEye /> Quick View
          </button>
        </div>
      </Link>

      {/* Product Details */}
      <div className="flex flex-col flex-grow p-4 bg-white dark:bg-stone-900">
        <span className="text-[10px] text-secondary font-semibold uppercase tracking-widest mb-1 block">
          {product.brand}
        </span>
        <Link to={`/product/${product.id}`} className="hover:text-primary transition-colors mb-1.5">
          <h3 className="font-heading font-medium text-sm md:text-base text-textDark dark:text-stone-200 line-clamp-1">
            {product.name}
          </h3>
        </Link>
        
        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex text-secondary text-xs">
            {[...Array(5)].map((_, i) => (
              <FaStar 
                key={i} 
                className={i < Math.floor(product.rating) ? 'text-secondary' : 'text-stone-200 dark:text-stone-800'} 
              />
            ))}
          </div>
          <span className="text-[11px] text-textDark/60 dark:text-stone-400 font-medium">({product.reviewsCount})</span>
        </div>

        {/* Price and Add to Cart Section */}
        <div className="mt-auto flex items-center justify-between gap-2 pt-2 border-t border-stone-50 dark:border-stone-800">
          <div className="flex items-baseline gap-2">
            <span className="font-heading font-semibold text-base text-primary dark:text-rose-400">
              ${product.discountPrice || product.price}
            </span>
            {product.discountPrice && (
              <span className="text-xs text-stone-400 line-through">
                ${product.price}
              </span>
            )}
          </div>
          
          <button
            onClick={() => product.inStock && addToCart(product, 1)}
            disabled={!product.inStock}
            className={`w-9 h-9 flex items-center justify-center rounded-full transition-all duration-300 ${
              product.inStock
                ? 'bg-stone-100 hover:bg-primary dark:bg-stone-800 dark:hover:bg-primary text-textDark dark:text-white hover:text-white hover:scale-105'
                : 'bg-stone-50 text-stone-300 dark:bg-stone-900 dark:text-stone-700 cursor-not-allowed'
            }`}
            aria-label="Add to cart"
          >
            <FiShoppingBag className="text-base" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
