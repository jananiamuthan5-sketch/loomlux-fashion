import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { products } from '../data/products';
import { Link } from 'react-router-dom';
import { FiTrash2, FiShoppingBag, FiHeart } from 'react-icons/fi';

const Wishlist = () => {
  const { wishlist, toggleWishlist, moveToCart } = useContext(AppContext);

  // Match items in wishlist with their details
  const wishlistedItems = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full min-h-[60vh]">
      {/* Title */}
      <div className="mb-10 text-center">
        <h1 className="font-heading font-semibold text-3xl text-textDark dark:text-white uppercase tracking-wider mb-2">
          Your Wishlist
        </h1>
        <p className="text-sm text-stone-500 dark:text-stone-400 font-light">
          Your private collection of LoomLux favorites, saved for your next luxury styling selection.
        </p>
      </div>

      {wishlistedItems.length === 0 ? (
        /* Empty State */
        <div className="text-center py-20 bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-850 rounded-3xl max-w-2xl mx-auto shadow-sm">
          <div className="w-16 h-16 bg-stone-50 dark:bg-stone-950 text-stone-400 rounded-full flex items-center justify-center mx-auto mb-6">
            <FiHeart className="text-2xl" />
          </div>
          <h2 className="font-heading font-semibold text-lg text-textDark dark:text-white uppercase tracking-wider mb-2.5">
            Your Wishlist Is Empty
          </h2>
          <p className="text-sm text-stone-500 dark:text-stone-400 mb-8 max-w-md mx-auto font-light leading-relaxed">
            Explore our curated collections of Sarees, Kurtis, dresses, and designer accessories to add items to your wishlist.
          </p>
          <Link to="/shop" className="btn-primary py-3 px-8 text-xs uppercase tracking-wider">
            Explore Collection
          </Link>
        </div>
      ) : (
        /* Saved items grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {wishlistedItems.map((item) => {
            const finalPrice = item.discountPrice || item.price;
            return (
              <div 
                key={item.id}
                className="group relative flex flex-col w-full card-premium bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800"
              >
                {/* Trash trigger (Remove) */}
                <button
                  onClick={() => toggleWishlist(item.id)}
                  className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-white/80 dark:bg-stone-950/80 backdrop-blur-sm text-stone-650 hover:text-red-500 shadow-sm hover:scale-105 transition-all"
                  aria-label="Remove item"
                >
                  <FiTrash2 className="text-base" />
                </button>

                {/* Discount Badge */}
                {item.discountBadge && (
                  <div className="absolute top-4 left-4 z-10">
                    <span className="bg-primary text-white text-[9px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full">
                      {item.discountBadge}
                    </span>
                  </div>
                )}

                {/* Image */}
                <Link to={`/product/${item.id}`} className="block relative aspect-[3/4] overflow-hidden bg-bgWarm">
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="w-full h-full object-cover object-center transform scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </Link>

                {/* Details */}
                <div className="flex flex-col flex-grow p-4 bg-white dark:bg-stone-900">
                  <span className="text-[10px] text-secondary font-bold uppercase tracking-widest mb-1">
                    {item.brand}
                  </span>
                  <Link to={`/product/${item.id}`} className="hover:text-primary transition-colors mb-2">
                    <h3 className="font-heading font-medium text-sm text-textDark dark:text-stone-200 line-clamp-1">
                      {item.name}
                    </h3>
                  </Link>

                  {/* Price */}
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="font-heading font-semibold text-base text-primary dark:text-rose-450">
                      ${finalPrice}
                    </span>
                    {item.discountPrice && (
                      <span className="text-xs text-stone-400 line-through">
                        ${item.price}
                      </span>
                    )}
                  </div>

                  {/* Move to Cart button */}
                  <button
                    onClick={() => moveToCart(item.id)}
                    className="mt-auto w-full btn-primary text-[10px] tracking-widest uppercase py-2.5 flex items-center justify-center gap-2 rounded-xl"
                  >
                    <FiShoppingBag className="text-xs" /> Move To Cart
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
