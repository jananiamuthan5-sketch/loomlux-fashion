import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { useNavigate, Link } from 'react-router-dom';
import { FiCheckCircle, FiShoppingBag, FiTruck, FiCreditCard } from 'react-icons/fi';

const Checkout = () => {
  const { 
    cart, cartSubtotal, cartTotal, shippingFee, 
    coupon, couponDiscount, cartDiscountAmount, 
    user, placeOrder 
  } = useContext(AppContext);
  
  const navigate = useNavigate();

  // Redirect if cart is empty and order is not placed yet
  useEffect(() => {
    if (cart.length === 0 && !orderSuccessDetails) {
      navigate('/shop');
    }
  }, [cart, navigate]);

  // Form State
  const [formData, setFormData] = useState({
    firstName: user?.name.split(' ')[0] || '',
    lastName: user?.name.split(' ')[1] || '',
    street: user?.addresses[0]?.street || '',
    city: user?.addresses[0]?.city || '',
    state: user?.addresses[0]?.state || '',
    zip: user?.addresses[0]?.zip || '',
    phone: user?.phone || '',
    email: user?.email || '',
  });

  const [paymentMethod, setPaymentMethod] = useState('card');
  const [orderSuccessDetails, setOrderSuccessDetails] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    // Complete validation check
    const address = {
      fullName: `${formData.firstName} ${formData.lastName}`,
      street: formData.street,
      city: formData.city,
      state: formData.state,
      zip: formData.zip,
      phone: formData.phone
    };

    const newOrder = placeOrder(address, paymentMethod);
    if (newOrder) {
      setOrderSuccessDetails(newOrder);
    }
  };

  if (orderSuccessDetails) {
    /* Order Success Splash Page */
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="w-20 h-20 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm border border-emerald-100 dark:border-emerald-900">
          <FiCheckCircle className="text-4xl animate-bounce" />
        </div>
        <h1 className="font-heading font-bold text-3xl text-textDark dark:text-white uppercase tracking-wider mb-3">
          Order Placed Successfully!
        </h1>
        <p className="text-sm text-stone-500 dark:text-stone-400 mb-2 font-light">
          Thank you for choosing LoomLux. Your order has been registered and is now processing.
        </p>
        <span className="inline-block bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-xs font-semibold px-4.5 py-2.5 rounded-full text-primary dark:text-secondary uppercase tracking-widest mb-10">
          Order ID: {orderSuccessDetails.id}
        </span>

        {/* Order Details box */}
        <div className="bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-850 p-6 sm:p-8 rounded-3xl text-left max-w-xl mx-auto mb-10 shadow-sm">
          <h2 className="font-heading font-semibold text-sm uppercase tracking-wider text-textDark dark:text-white border-b border-stone-100 dark:border-stone-800 pb-3.5 mb-4">
            Delivery Summary
          </h2>
          <div className="flex flex-col gap-3 text-xs text-stone-605 dark:text-stone-400 leading-relaxed font-light mb-6">
            <div>
              <span className="block font-semibold text-textDark dark:text-white">Shipping Address</span>
              <span>{orderSuccessDetails.shippingAddress}</span>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-2">
              <div>
                <span className="block font-semibold text-textDark dark:text-white">Payment Method</span>
                <span>{orderSuccessDetails.paymentMethod}</span>
              </div>
              <div>
                <span className="block font-semibold text-textDark dark:text-white">Order Date</span>
                <span>{orderSuccessDetails.date}</span>
              </div>
            </div>
          </div>

          <h3 className="font-heading font-semibold text-xs uppercase tracking-wider text-textDark dark:text-white mb-3">
            Items Ordered
          </h3>
          <ul className="divide-y divide-stone-100 dark:divide-stone-800 border-t border-b border-stone-100 dark:border-stone-800 py-2.5 mb-4 text-xs">
            {orderSuccessDetails.items.map((item, idx) => (
              <li key={idx} className="flex justify-between py-2 font-light">
                <span>{item.productName} <strong className="font-semibold">x{item.quantity}</strong> ({item.size})</span>
                <span className="font-semibold text-textDark dark:text-white">${item.price * item.quantity}</span>
              </li>
            ))}
          </ul>

          <div className="flex justify-between font-bold text-sm text-textDark dark:text-white pt-2">
            <span>Grand Total Paid</span>
            <span className="text-base text-primary dark:text-rose-400">${orderSuccessDetails.total}</span>
          </div>
        </div>

        <div className="flex justify-center gap-4">
          <Link to="/shop" className="btn-primary py-3 px-8 text-xs uppercase tracking-wider">
            Continue Shopping
          </Link>
          <Link to="/account" className="btn-secondary py-3 px-8 text-xs uppercase tracking-wider border-stone-800 hover:bg-stone-800 text-stone-850 dark:text-white dark:border-stone-700">
            View Order History
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
      {/* Title */}
      <div className="mb-10 text-center lg:text-left">
        <h1 className="font-heading font-semibold text-3xl text-textDark dark:text-white uppercase tracking-wider mb-2">
          Secure Checkout
        </h1>
        <nav className="text-xs text-stone-400 uppercase tracking-widest flex items-center gap-1.5 justify-center lg:justify-start">
          <Link to="/cart" className="hover:underline">Cart</Link>
          <span>/</span>
          <span className="text-secondary font-semibold">Checkout</span>
        </nav>
      </div>

      <form onSubmit={handleSubmitOrder} className="flex flex-col lg:flex-row gap-10 items-start">
        
        {/* Left: Shipping and Payment Info */}
        <div className="w-full lg:w-2/3 flex flex-col gap-6">
          
          {/* Shipping Form */}
          <div className="bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-850 p-6 sm:p-8 rounded-3xl shadow-sm">
            <h2 className="font-heading font-semibold text-base text-textDark dark:text-white uppercase tracking-wider mb-6 flex items-center gap-2">
              <FiTruck className="text-secondary" /> Shipping Address
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4.5 mb-4">
              <div>
                <label className="text-xs font-semibold uppercase text-stone-500 block mb-1">First Name</label>
                <input
                  type="text"
                  required
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-xl p-3 text-xs dark:text-white focus:outline-none focus:ring-1 focus:ring-secondary"
                  placeholder="Sophia"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase text-stone-500 block mb-1">Last Name</label>
                <input
                  type="text"
                  required
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-xl p-3 text-xs dark:text-white focus:outline-none focus:ring-1 focus:ring-secondary"
                  placeholder="Sen"
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="text-xs font-semibold uppercase text-stone-500 block mb-1">Street Address</label>
              <input
                type="text"
                required
                name="street"
                value={formData.street}
                onChange={handleInputChange}
                className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-xl p-3 text-xs dark:text-white focus:outline-none focus:ring-1 focus:ring-secondary"
                placeholder="124 Park Avenue, Suite 4B"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4.5 mb-4">
              <div>
                <label className="text-xs font-semibold uppercase text-stone-500 block mb-1">City</label>
                <input
                  type="text"
                  required
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-xl p-3 text-xs dark:text-white focus:outline-none focus:ring-1 focus:ring-secondary"
                  placeholder="New York"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase text-stone-500 block mb-1">State / Province</label>
                <input
                  type="text"
                  required
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-xl p-3 text-xs dark:text-white focus:outline-none focus:ring-1 focus:ring-secondary"
                  placeholder="NY"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase text-stone-500 block mb-1">Postal Code</label>
                <input
                  type="text"
                  required
                  name="zip"
                  value={formData.zip}
                  onChange={handleInputChange}
                  className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-xl p-3 text-xs dark:text-white focus:outline-none focus:ring-1 focus:ring-secondary"
                  placeholder="10016"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4.5">
              <div>
                <label className="text-xs font-semibold uppercase text-stone-500 block mb-1">Phone Number</label>
                <input
                  type="tel"
                  required
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-xl p-3 text-xs dark:text-white focus:outline-none focus:ring-1 focus:ring-secondary"
                  placeholder="+1 (555) 019-2834"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase text-stone-500 block mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-xl p-3 text-xs dark:text-white focus:outline-none focus:ring-1 focus:ring-secondary"
                  placeholder="sophia@loomlux.com"
                />
              </div>
            </div>
          </div>

          {/* Payment Form */}
          <div className="bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-850 p-6 sm:p-8 rounded-3xl shadow-sm">
            <h2 className="font-heading font-semibold text-base text-textDark dark:text-white uppercase tracking-wider mb-6 flex items-center gap-2">
              <FiCreditCard className="text-secondary" /> Payment Method
            </h2>

            <div className="flex flex-col gap-4">
              {/* Card option */}
              <label 
                className={`flex items-center justify-between border rounded-2xl p-4 cursor-pointer transition-all ${
                  paymentMethod === 'card' 
                    ? 'border-primary bg-primary/5 dark:border-secondary dark:bg-stone-950' 
                    : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 hover:border-stone-400'
                }`}
              >
                <div className="flex items-center gap-3 text-xs font-semibold text-textDark dark:text-white uppercase tracking-wider">
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={() => setPaymentMethod('card')}
                    className="accent-secondary"
                  />
                  <span>Credit / Debit Card</span>
                </div>
                <div className="flex gap-2">
                  <span className="bg-stone-105 dark:bg-stone-950 text-[9px] font-bold text-stone-500 px-2 py-0.5 rounded">VISA</span>
                  <span className="bg-stone-105 dark:bg-stone-950 text-[9px] font-bold text-stone-500 px-2 py-0.5 rounded">MC</span>
                </div>
              </label>

              {/* UPI option */}
              <label 
                className={`flex items-center justify-between border rounded-2xl p-4 cursor-pointer transition-all ${
                  paymentMethod === 'upi' 
                    ? 'border-primary bg-primary/5 dark:border-secondary dark:bg-stone-950' 
                    : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 hover:border-stone-400'
                }`}
              >
                <div className="flex items-center gap-3 text-xs font-semibold text-textDark dark:text-white uppercase tracking-wider">
                  <input
                    type="radio"
                    name="payment"
                    value="upi"
                    checked={paymentMethod === 'upi'}
                    onChange={() => setPaymentMethod('upi')}
                    className="accent-secondary"
                  />
                  <span>UPI Payment (Instant)</span>
                </div>
                <span className="text-[10px] text-stone-400 uppercase">GPay / PhonePe</span>
              </label>

              {/* COD option */}
              <label 
                className={`flex items-center justify-between border rounded-2xl p-4 cursor-pointer transition-all ${
                  paymentMethod === 'cod' 
                    ? 'border-primary bg-primary/5 dark:border-secondary dark:bg-stone-950' 
                    : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 hover:border-stone-400'
                }`}
              >
                <div className="flex items-center gap-3 text-xs font-semibold text-textDark dark:text-white uppercase tracking-wider">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                    className="accent-secondary"
                  />
                  <span>Cash on Delivery (COD)</span>
                </div>
                <span className="text-[10px] text-stone-400 uppercase">+$3 COD Charge</span>
              </label>
            </div>

            {paymentMethod === 'card' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4.5 mt-6 pt-6 border-t border-stone-100 dark:border-stone-850">
                <div className="sm:col-span-3">
                  <label className="text-[10px] font-semibold uppercase text-stone-400 block mb-1">Card Number</label>
                  <input
                    type="text"
                    required
                    placeholder="•••• •••• •••• 4242"
                    className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-xl p-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-secondary dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-semibold uppercase text-stone-400 block mb-1">Expiration Date</label>
                  <input
                    type="text"
                    required
                    placeholder="MM/YY"
                    className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-xl p-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-secondary dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-semibold uppercase text-stone-400 block mb-1">CVV</label>
                  <input
                    type="password"
                    required
                    placeholder="•••"
                    className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-xl p-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-secondary dark:text-white"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Order Summary Panel */}
        <div className="w-full lg:w-1/3 flex flex-col gap-6 sticky top-24">
          
          <div className="bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-850 p-6 rounded-3xl shadow-sm">
            <h2 className="font-heading font-semibold text-sm uppercase tracking-wider text-textDark dark:text-white border-b border-stone-100 dark:border-stone-800 pb-3.5 mb-4">
              Your Order
            </h2>

            {/* List of items */}
            <ul className="divide-y divide-stone-100 dark:divide-stone-850 mb-5">
              {cart.map((item, idx) => {
                const finalPrice = item.product.discountPrice || item.product.price;
                return (
                  <li key={idx} className="flex justify-between items-center py-3.5 text-xs font-light">
                    <div className="flex flex-col">
                      <span className="font-semibold text-textDark dark:text-white line-clamp-1">{item.product.name}</span>
                      <span className="text-[10px] text-stone-400">Qty: {item.quantity} | Size: {item.size}</span>
                    </div>
                    <span className="font-semibold text-textDark dark:text-white">${finalPrice * item.quantity}</span>
                  </li>
                );
              })}
            </ul>

            {/* Breakdown costs */}
            <div className="flex flex-col gap-3 text-xs text-stone-605 dark:text-stone-400 border-t border-stone-100 dark:border-stone-800 pt-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-textDark dark:text-white">${cartSubtotal}</span>
              </div>
              {coupon && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-405 font-medium">
                  <span>Discount ({couponDiscount}%)</span>
                  <span>-${cartDiscountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-semibold text-textDark dark:text-white">
                  {shippingFee === 0 ? 'FREE' : `$${shippingFee}`}
                </span>
              </div>
              {paymentMethod === 'cod' && (
                <div className="flex justify-between text-stone-600 dark:text-stone-350">
                  <span>COD Charge</span>
                  <span className="font-semibold text-textDark dark:text-white">+$3.00</span>
                </div>
              )}
              
              <div className="border-t border-stone-100 dark:border-stone-800 pt-4 mt-2 flex justify-between text-sm text-textDark dark:text-white font-bold">
                <span>Total Amount</span>
                <span className="text-base text-primary dark:text-rose-455">
                  ${(cartTotal + (paymentMethod === 'cod' ? 3 : 0)).toFixed(2)}
                </span>
              </div>
            </div>

            {/* Place Order CTA */}
            <button
              type="submit"
              className="w-full btn-primary text-xs uppercase tracking-wider py-4 mt-6 flex items-center justify-center gap-2"
            >
              Place Order Now
            </button>
          </div>
          
        </div>

      </form>
    </div>
  );
};

export default Checkout;
