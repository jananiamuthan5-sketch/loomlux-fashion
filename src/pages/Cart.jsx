import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Link, useNavigate } from 'react-router-dom';
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag, FiTag, FiX } from 'react-icons/fi';

const Cart = () => {
  const { 
    cart, updateQuantity, removeFromCart, 
    cartSubtotal, cartTotal, shippingFee,
    coupon, couponDiscount, cartDiscountAmount, 
    applyCoupon, removeCoupon 
  } = useContext(AppContext);

  const [couponCode, setCouponCode] = useState('');
  const navigate = useNavigate();

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponCode.trim()) {
      applyCoupon(couponCode.trim());
      setCouponCode('');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full min-h-[60vh]">
      {/* Title */}
      <div className="mb-10 text-center">
        <h1 className="font-heading font-semibold text-3xl text-textDark dark:text-white uppercase tracking-wider mb-2">
          Your Shopping Cart
        </h1>
        <p className="text-sm text-stone-500 dark:text-stone-400 font-light">
          Review your items, apply promotional loyalty codes, and proceed to premium shipping checkout.
        </p>
      </div>

      {cart.length === 0 ? (
        /* Empty State */
        <div className="text-center py-20 bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-850 rounded-3xl max-w-2xl mx-auto shadow-sm">
          <div className="w-16 h-16 bg-stone-50 dark:bg-stone-950 text-stone-400 rounded-full flex items-center justify-center mx-auto mb-6">
            <FiShoppingBag className="text-xl" />
          </div>
          <h2 className="font-heading font-semibold text-lg text-textDark dark:text-white uppercase tracking-wider mb-2.5">
            Your Cart Is Empty
          </h2>
          <p className="text-sm text-stone-500 dark:text-stone-400 mb-8 max-w-md mx-auto font-light leading-relaxed">
            You haven't added any luxury items to your cart yet. Visit our shop catalog to begin.
          </p>
          <Link to="/shop" className="btn-primary py-3 px-8 text-xs uppercase tracking-wider">
            Shop Collections
          </Link>
        </div>
      ) : (
        /* Cart Page Content */
        <div className="flex flex-col lg:flex-row gap-10 items-start">
          
          {/* Left: Cart Items List */}
          <div className="w-full lg:w-2/3 flex flex-col gap-5">
            <div className="bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-850 rounded-2xl overflow-hidden shadow-sm">
              <div className="hidden md:grid grid-cols-12 gap-4 bg-stone-50 dark:bg-stone-950/40 p-4 border-b border-stone-150 dark:border-stone-850 text-xs uppercase font-bold tracking-wider text-stone-500">
                <span className="col-span-6">Product details</span>
                <span className="col-span-2 text-center">Price</span>
                <span className="col-span-2 text-center">Quantity</span>
                <span className="col-span-2 text-right">Total</span>
              </div>

              {/* Items mapping */}
              <div className="divide-y divide-stone-100 dark:divide-stone-850">
                {cart.map((item, idx) => {
                  const finalPrice = item.product.discountPrice || item.product.price;
                  const itemTotal = finalPrice * item.quantity;
                  
                  return (
                    <div 
                      key={`${item.product.id}-${item.size}-${item.color?.name || ''}`} 
                      className="grid grid-cols-12 gap-4 items-center p-4 md:p-6"
                    >
                      {/* Product details info */}
                      <div className="col-span-12 md:col-span-6 flex gap-4">
                        <div className="w-20 h-24 rounded-lg overflow-hidden bg-bgWarm flex-shrink-0">
                          <img 
                            src={item.product.images[0]} 
                            alt={item.product.name} 
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[10px] text-secondary font-bold uppercase tracking-widest mb-0.5">
                            {item.product.brand}
                          </span>
                          <Link 
                            to={`/product/${item.product.id}`} 
                            className="font-heading font-medium text-sm text-textDark dark:text-stone-200 hover:text-primary transition-colors"
                          >
                            {item.product.name}
                          </Link>
                          
                          {/* Selected parameters */}
                          <div className="flex items-center gap-4 mt-2 text-xs text-stone-500 dark:text-stone-400">
                            <span>Size: <strong className="font-semibold text-textDark dark:text-white uppercase">{item.size}</strong></span>
                            {item.color && (
                              <span className="flex items-center gap-1.5">
                                Color: 
                                <span 
                                  className="w-3.5 h-3.5 rounded-full border border-stone-200" 
                                  style={{ backgroundColor: item.color.hex }}
                                  title={item.color.name}
                                />
                                <strong className="font-semibold text-textDark dark:text-white">{item.color.name}</strong>
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Unit Price */}
                      <div className="col-span-4 md:col-span-2 text-left md:text-center">
                        <span className="text-xs text-stone-400 uppercase font-semibold md:hidden block mb-1">Price</span>
                        <span className="text-sm font-semibold text-textDark dark:text-white">${finalPrice}</span>
                      </div>

                      {/* Quantity Controller */}
                      <div className="col-span-5 md:col-span-2 flex justify-start md:justify-center">
                        <div>
                          <span className="text-xs text-stone-400 uppercase font-semibold md:hidden block mb-1">Qty</span>
                          <div className="flex items-center bg-stone-55 dark:bg-stone-950 border border-stone-200 dark:border-stone-850 rounded-full px-2 py-0.5">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.size, item.color?.name, item.quantity - 1)}
                              className="w-6 h-6 flex items-center justify-center text-stone-500 hover:text-primary"
                            >
                              <FiMinus className="text-xs" />
                            </button>
                            <span className="text-xs font-semibold w-8 text-center dark:text-white">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.size, item.color?.name, item.quantity + 1)}
                              className="w-6 h-6 flex items-center justify-center text-stone-500 hover:text-primary"
                            >
                              <FiPlus className="text-xs" />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Total and Trash */}
                      <div className="col-span-3 md:col-span-2 flex flex-col items-end md:items-center justify-center">
                        <span className="text-xs text-stone-400 uppercase font-semibold md:hidden block mb-1">Total</span>
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-bold text-primary dark:text-rose-455">${itemTotal}</span>
                          <button
                            onClick={() => removeFromCart(item.product.id, item.size, item.color?.name)}
                            className="text-stone-450 hover:text-red-500 transition-colors p-1"
                            aria-label="Remove item"
                          >
                            <FiTrash2 className="text-sm" />
                          </button>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>
            
            <Link to="/shop" className="text-xs font-semibold uppercase tracking-wider text-secondary hover:text-secondary-dark underline mt-2 block">
              &larr; Continue Shopping
            </Link>
          </div>

          {/* Right: Order Summary Panel */}
          <div className="w-full lg:w-1/3 flex flex-col gap-6 sticky top-24">
            
            {/* Promo Coupon Form */}
            <div className="bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-850 p-6 rounded-2xl shadow-sm">
              <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-textDark dark:text-white mb-3 flex items-center gap-2">
                <FiTag className="text-secondary" /> Coupon Discount
              </h3>
              
              {coupon ? (
                <div className="flex items-center justify-between bg-primary/10 border border-primary/20 text-primary dark:text-secondary rounded-xl p-3.5 text-xs font-semibold">
                  <span className="flex items-center gap-1.5"><FiTag /> Code: {coupon} ({couponDiscount}% OFF)</span>
                  <button onClick={removeCoupon} className="hover:text-red-500" title="Remove coupon">
                    <FiX className="text-base" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter Coupon (e.g. LOOMLUX20)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-850 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-secondary focus:outline-none dark:text-white uppercase"
                  />
                  <button
                    type="submit"
                    className="btn-primary text-xs py-2 px-4 rounded-xl"
                  >
                    Apply
                  </button>
                </form>
              )}
            </div>

            {/* Calculations Breakdown */}
            <div className="bg-white dark:bg-stone-900 border border-stone-155 dark:border-stone-850 p-6 rounded-2xl shadow-sm">
              <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-textDark dark:text-white border-b border-stone-100 dark:border-stone-800 pb-3 mb-4">
                Order Summary
              </h3>

              <div className="flex flex-col gap-3.5 text-xs text-stone-605 dark:text-stone-400">
                <div className="flex justify-between">
                  <span>Cart Subtotal</span>
                  <span className="font-semibold text-textDark dark:text-white">${cartSubtotal}</span>
                </div>
                {coupon && (
                  <div className="flex justify-between text-emerald-600 dark:text-emerald-405 font-medium">
                    <span>Coupon Discount ({couponDiscount}%)</span>
                    <span>-${cartDiscountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Standard Shipping</span>
                  <span className="font-semibold text-textDark dark:text-white">
                    {shippingFee === 0 ? 'FREE' : `$${shippingFee}`}
                  </span>
                </div>
                {shippingFee > 0 && (
                  <span className="text-[10px] text-stone-400 block -mt-1">
                    Free shipping is applied on orders over $150
                  </span>
                )}
                
                <div className="border-t border-stone-100 dark:border-stone-800 pt-4 mt-2 flex justify-between text-sm text-textDark dark:text-white font-bold">
                  <span>Grand Total</span>
                  <span className="text-base text-primary dark:text-rose-405">${cartTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout link */}
              <button
                onClick={() => navigate('/checkout')}
                className="w-full btn-primary text-xs uppercase tracking-wider py-4 mt-6 flex items-center justify-center gap-2"
              >
                Proceed To Checkout
              </button>
            </div>
            
          </div>

        </div>
      )}
    </div>
  );
};

export default Cart;
