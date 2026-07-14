import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  FiUser, FiShoppingBag, FiMapPin, FiLock, 
  FiLogOut, FiPlus, FiTrash2, FiTag, FiCalendar 
} from 'react-icons/fi';

const Account = () => {
  const { 
    user, login, register, logout, updateProfile, 
    addAddress, deleteAddress 
  } = useContext(AppContext);

  // Auth View States
  const [authState, setAuthState] = useState('login'); // login | register | forgot
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  // Logged-in view states
  const [activeTab, setActiveTab] = useState('orders'); // orders | profile | addresses | password
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });

  // Address form states
  const [addressFormOpen, setAddressFormOpen] = useState(false);
  const [newAddress, setNewAddress] = useState({
    tag: 'Home',
    fullName: '',
    street: '',
    city: '',
    state: '',
    zip: '',
    phone: '',
    isDefault: false
  });

  const handleLogin = (e) => {
    e.preventDefault();
    if (authEmail && authPassword) {
      const success = login(authEmail, authPassword);
      if (success) {
        setProfileData({
          name: "Sophia Sen",
          email: authEmail,
          phone: "+1 (555) 019-2834"
        });
      }
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (authName && authEmail && authPassword) {
      register(authName, authEmail, authPassword);
      setProfileData({
        name: authName,
        email: authEmail,
        phone: ""
      });
    }
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    setForgotSent(true);
  };

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    updateProfile(profileData);
  };

  const handleAddAddress = (e) => {
    e.preventDefault();
    addAddress(newAddress);
    setNewAddress({
      tag: 'Home',
      fullName: '',
      street: '',
      city: '',
      state: '',
      zip: '',
      phone: '',
      isDefault: false
    });
    setAddressFormOpen(false);
  };

  if (!user) {
    /* Auth Form Screens */
    return (
      <div className="max-w-md mx-auto px-4 py-16 w-full min-h-[60vh] flex flex-col justify-center">
        <div className="bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-850 p-8 rounded-3xl shadow-lg">
          
          {/* Tabs header */}
          <div className="flex border-b border-stone-100 dark:border-stone-800 pb-4 mb-6 gap-6 justify-center text-sm font-semibold uppercase tracking-wider">
            {authState !== 'forgot' ? (
              <>
                <button
                  onClick={() => setAuthState('login')}
                  className={authState === 'login' ? 'text-primary dark:text-secondary' : 'text-stone-400'}
                >
                  Sign In
                </button>
                <span className="text-stone-200">|</span>
                <button
                  onClick={() => setAuthState('register')}
                  className={authState === 'register' ? 'text-primary dark:text-secondary' : 'text-stone-400'}
                >
                  Register
                </button>
              </>
            ) : (
              <span className="text-textDark dark:text-white">Reset Password</span>
            )}
          </div>

          {/* Login Screen */}
          {authState === 'login' && (
            <form onSubmit={handleLogin} className="flex flex-col gap-4.5">
              <div>
                <label className="text-[10px] font-semibold uppercase text-stone-500 block mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  className="w-full bg-stone-50 dark:bg-stone-955 border border-stone-200 dark:border-stone-800 rounded-xl p-3 text-xs dark:text-white focus:outline-none focus:ring-1 focus:ring-secondary"
                  placeholder="sophia@loomlux.com"
                />
              </div>

              <div>
                <label className="text-[10px] font-semibold uppercase text-stone-500 block mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  className="w-full bg-stone-50 dark:bg-stone-955 border border-stone-200 dark:border-stone-800 rounded-xl p-3 text-xs dark:text-white focus:outline-none focus:ring-1 focus:ring-secondary"
                  placeholder="••••••••"
                />
              </div>

              <div className="text-right">
                <button
                  type="button"
                  onClick={() => setAuthState('forgot')}
                  className="text-xs text-secondary hover:underline"
                >
                  Forgot your password?
                </button>
              </div>

              <button
                type="submit"
                className="btn-primary w-full text-xs uppercase tracking-wider py-3.5 mt-2"
              >
                Sign In
              </button>
            </form>
          )}

          {/* Register Screen */}
          {authState === 'register' && (
            <form onSubmit={handleRegister} className="flex flex-col gap-4.5">
              <div>
                <label className="text-[10px] font-semibold uppercase text-stone-500 block mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={authName}
                  onChange={(e) => setAuthName(e.target.value)}
                  className="w-full bg-stone-50 dark:bg-stone-955 border border-stone-200 dark:border-stone-800 rounded-xl p-3 text-xs dark:text-white focus:outline-none focus:ring-1 focus:ring-secondary"
                  placeholder="Sophia Sen"
                />
              </div>

              <div>
                <label className="text-[10px] font-semibold uppercase text-stone-500 block mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  className="w-full bg-stone-50 dark:bg-stone-955 border border-stone-200 dark:border-stone-800 rounded-xl p-3 text-xs dark:text-white focus:outline-none focus:ring-1 focus:ring-secondary"
                  placeholder="sophia@loomlux.com"
                />
              </div>

              <div>
                <label className="text-[10px] font-semibold uppercase text-stone-500 block mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  className="w-full bg-stone-50 dark:bg-stone-955 border border-stone-200 dark:border-stone-800 rounded-xl p-3 text-xs dark:text-white focus:outline-none focus:ring-1 focus:ring-secondary"
                  placeholder="••••••••"
                />
              </div>

              <button
                type="submit"
                className="btn-primary w-full text-xs uppercase tracking-wider py-3.5 mt-2"
              >
                Create Account
              </button>
            </form>
          )}

          {/* Forgot Password Screen */}
          {authState === 'forgot' && (
            <div className="flex flex-col gap-4">
              {forgotSent ? (
                <div className="text-center py-4">
                  <div className="text-emerald-500 text-3xl mb-3 flex justify-center"><FiLock /></div>
                  <h3 className="font-heading font-semibold text-sm text-textDark dark:text-white uppercase tracking-wider mb-2">Reset link sent!</h3>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mb-6 font-light leading-relaxed">
                    Check your email inbox for instructions to reset your account password.
                  </p>
                  <button
                    onClick={() => {
                      setForgotSent(false);
                      setAuthState('login');
                    }}
                    className="text-xs font-semibold text-secondary hover:underline uppercase tracking-wider"
                  >
                    Back to Sign In
                  </button>
                </div>
              ) : (
                <form onSubmit={handleForgotSubmit} className="flex flex-col gap-4">
                  <p className="text-xs text-stone-500 dark:text-stone-400 mb-2 font-light leading-relaxed">
                    Enter the email associated with your LoomLux account. We will transmit a private reset link.
                  </p>
                  <div>
                    <label className="text-[10px] font-semibold uppercase text-stone-500 block mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      className="w-full bg-stone-50 dark:bg-stone-955 border border-stone-200 dark:border-stone-800 rounded-xl p-3 text-xs dark:text-white focus:outline-none focus:ring-1 focus:ring-secondary"
                      placeholder="sophia@loomlux.com"
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-primary w-full text-xs uppercase tracking-wider py-3.5 mt-2"
                  >
                    Send Reset Link
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuthState('login')}
                    className="text-xs text-stone-450 hover:text-primary transition-colors text-center"
                  >
                    Cancel
                  </button>
                </form>
              )}
            </div>
          )}

        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
      {/* Title */}
      <div className="mb-10 text-center md:text-left flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-semibold text-3xl text-textDark dark:text-white uppercase tracking-wider mb-2">
            My Account
          </h1>
          <p className="text-sm text-stone-500 dark:text-stone-400 font-light">
            Welcome back, <strong className="font-medium text-textDark dark:text-white">{user.name}</strong> • Edit profile, review shipping addresses, and track order packages.
          </p>
        </div>
        <button
          onClick={logout}
          className="btn-secondary py-2 px-5 text-xs uppercase tracking-wider flex items-center justify-center gap-2 border-stone-200 hover:border-red-500 hover:bg-red-50 hover:text-red-650"
        >
          <FiLogOut /> Sign Out
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-10 items-start">
        
        {/* Left Side: Account Navigation Side panel */}
        <aside className="w-full lg:w-64 bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-850 p-6 rounded-2xl shadow-sm flex flex-col gap-1.5">
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs uppercase font-bold tracking-wider text-left transition-all ${
              activeTab === 'orders'
                ? 'bg-primary text-white scale-102'
                : 'text-stone-600 dark:text-stone-405 hover:bg-stone-50 dark:hover:bg-stone-950'
            }`}
          >
            <FiShoppingBag className="text-sm" /> Order History
          </button>
          
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs uppercase font-bold tracking-wider text-left transition-all ${
              activeTab === 'profile'
                ? 'bg-primary text-white scale-102'
                : 'text-stone-600 dark:text-stone-405 hover:bg-stone-50 dark:hover:bg-stone-950'
            }`}
          >
            <FiUser className="text-sm" /> Personal Profile
          </button>

          <button
            onClick={() => setActiveTab('addresses')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs uppercase font-bold tracking-wider text-left transition-all ${
              activeTab === 'addresses'
                ? 'bg-primary text-white scale-102'
                : 'text-stone-600 dark:text-stone-405 hover:bg-stone-50 dark:hover:bg-stone-950'
            }`}
          >
            <FiMapPin className="text-sm" /> Saved Addresses
          </button>

          <button
            onClick={() => setActiveTab('password')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs uppercase font-bold tracking-wider text-left transition-all ${
              activeTab === 'password'
                ? 'bg-primary text-white scale-102'
                : 'text-stone-600 dark:text-stone-405 hover:bg-stone-50 dark:hover:bg-stone-950'
            }`}
          >
            <FiLock className="text-sm" /> Reset Password
          </button>
        </aside>

        {/* Right Side: Tab Panel Contents */}
        <div className="flex-grow w-full">
          
          {/* Tab 1: Order History */}
          {activeTab === 'orders' && (
            <div className="flex flex-col gap-6">
              <h2 className="font-heading font-semibold text-lg text-textDark dark:text-white uppercase tracking-wider mb-2">
                Your Past Orders
              </h2>

              {user.orders.length === 0 ? (
                <div className="text-center py-14 bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-850 rounded-2xl shadow-sm">
                  <FiShoppingBag className="text-2xl text-stone-300 mx-auto mb-3" />
                  <p className="text-xs text-stone-500 font-light">No orders placed yet.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-5">
                  {user.orders.map((order) => (
                    <div 
                      key={order.id}
                      className="bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-850 rounded-2xl overflow-hidden shadow-sm"
                    >
                      {/* Order top bar summary */}
                      <div className="bg-stone-50 dark:bg-stone-950/40 p-4 border-b border-stone-150 dark:border-stone-850 flex flex-wrap justify-between items-center gap-3 text-xs">
                        <div className="flex items-center gap-4 flex-wrap">
                          <span>Order: <strong className="font-semibold text-textDark dark:text-white uppercase">{order.id}</strong></span>
                          <span className="flex items-center gap-1 text-stone-500"><FiCalendar /> {order.date}</span>
                          <span className="bg-primary/10 border border-primary/20 text-primary dark:text-secondary text-[10px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full">
                            {order.status}
                          </span>
                        </div>
                        <span className="font-bold text-sm text-textDark dark:text-white">Paid: ${order.total}</span>
                      </div>

                      {/* Order Details items list */}
                      <div className="p-5 flex flex-col sm:flex-row items-start justify-between gap-6">
                        <div className="flex-grow">
                          <h4 className="text-[10px] uppercase font-bold tracking-wider text-stone-400 mb-2">Items Detail</h4>
                          <ul className="space-y-1.5 text-xs text-stone-605 dark:text-stone-300 font-light">
                            {order.items.map((item, idx) => (
                              <li key={idx}>
                                {item.productName} <strong className="font-semibold">x{item.quantity}</strong> ({item.size})
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="w-full sm:w-64 text-xs font-light text-stone-600 dark:text-stone-400 border-t sm:border-t-0 sm:border-l border-stone-100 dark:border-stone-800 pt-4 sm:pt-0 sm:pl-6 leading-relaxed">
                          <div>
                            <strong className="block font-semibold text-textDark dark:text-white mb-0.5">Shipping Address:</strong>
                            <span>{order.shippingAddress}</span>
                          </div>
                          <div className="mt-3">
                            <strong className="block font-semibold text-textDark dark:text-white mb-0.5">Payment Method:</strong>
                            <span>{order.paymentMethod}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tab 2: Personal Profile Form */}
          {activeTab === 'profile' && (
            <div className="bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-850 p-6 sm:p-8 rounded-2xl shadow-sm max-w-2xl">
              <h2 className="font-heading font-semibold text-lg text-textDark dark:text-white uppercase tracking-wider mb-6">
                Personal Profile Details
              </h2>
              
              <form onSubmit={handleUpdateProfile} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold uppercase text-stone-500 block mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      value={profileData.name}
                      onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                      className="w-full bg-stone-50 dark:bg-stone-955 border border-stone-200 dark:border-stone-850 rounded-xl p-3 text-xs dark:text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase text-stone-500 block mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={profileData.phone}
                      onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                      className="w-full bg-stone-50 dark:bg-stone-955 border border-stone-200 dark:border-stone-850 rounded-xl p-3 text-xs dark:text-white focus:outline-none"
                      placeholder="+1 (555) 019-2834"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase text-stone-500 block mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={profileData.email}
                    onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                    className="w-full bg-stone-50 dark:bg-stone-955 border border-stone-200 dark:border-stone-850 rounded-xl p-3 text-xs dark:text-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary text-xs uppercase tracking-wider py-3 px-6 rounded-xl mt-3 w-fit"
                >
                  Save Profile Settings
                </button>
              </form>
            </div>
          )}

          {/* Tab 3: Saved Addresses list */}
          {activeTab === 'addresses' && (
            <div className="flex flex-col gap-6">
              <div className="flex justify-between items-center mb-2">
                <h2 className="font-heading font-semibold text-lg text-textDark dark:text-white uppercase tracking-wider">
                  Saved Boutique Addresses
                </h2>
                <button
                  onClick={() => setAddressFormOpen(!addressFormOpen)}
                  className="btn-secondary py-2 px-4 text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5"
                >
                  <FiPlus /> Add New
                </button>
              </div>

              {/* Address Form Toggle */}
              {addressFormOpen && (
                <form onSubmit={handleAddAddress} className="bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-850 p-6 rounded-2xl shadow-md max-w-xl flex flex-col gap-4">
                  <h3 className="font-heading font-semibold text-sm text-textDark dark:text-white uppercase tracking-wider mb-2">Add New Shipping Destination</h3>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-semibold uppercase text-stone-500 block mb-1">Label Tag</label>
                      <input
                        type="text"
                        required
                        className="w-full bg-stone-50 dark:bg-stone-955 border border-stone-200 dark:border-stone-850 rounded-lg p-2.5 text-xs dark:text-white"
                        placeholder="Home, Office, Boutique"
                        value={newAddress.tag}
                        onChange={(e) => setNewAddress({ ...newAddress, tag: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-semibold uppercase text-stone-500 block mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        className="w-full bg-stone-50 dark:bg-stone-955 border border-stone-200 dark:border-stone-850 rounded-lg p-2.5 text-xs dark:text-white"
                        placeholder="Sophia Sen"
                        value={newAddress.fullName}
                        onChange={(e) => setNewAddress({ ...newAddress, fullName: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold uppercase text-stone-500 block mb-1">Street Address</label>
                    <input
                      type="text"
                      required
                      className="w-full bg-stone-50 dark:bg-stone-955 border border-stone-200 dark:border-stone-850 rounded-lg p-2.5 text-xs dark:text-white"
                      placeholder="124 Park Avenue, Suite 4B"
                      value={newAddress.street}
                      onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="text-[10px] font-semibold uppercase text-stone-500 block mb-1">City</label>
                      <input
                        type="text"
                        required
                        className="w-full bg-stone-50 dark:bg-stone-955 border border-stone-200 dark:border-stone-850 rounded-lg p-2.5 text-xs dark:text-white"
                        placeholder="New York"
                        value={newAddress.city}
                        onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-semibold uppercase text-stone-500 block mb-1">State</label>
                      <input
                        type="text"
                        required
                        className="w-full bg-stone-50 dark:bg-stone-955 border border-stone-200 dark:border-stone-850 rounded-lg p-2.5 text-xs dark:text-white"
                        placeholder="NY"
                        value={newAddress.state}
                        onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-semibold uppercase text-stone-500 block mb-1">Zip Code</label>
                      <input
                        type="text"
                        required
                        className="w-full bg-stone-50 dark:bg-stone-955 border border-stone-200 dark:border-stone-850 rounded-lg p-2.5 text-xs dark:text-white"
                        placeholder="10016"
                        value={newAddress.zip}
                        onChange={(e) => setNewAddress({ ...newAddress, zip: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold uppercase text-stone-500 block mb-1">Contact Phone</label>
                    <input
                      type="tel"
                      required
                      className="w-full bg-stone-50 dark:bg-stone-955 border border-stone-200 dark:border-stone-850 rounded-lg p-2.5 text-xs dark:text-white"
                      placeholder="+1 (555) 019-2834"
                      value={newAddress.phone}
                      onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                    />
                  </div>

                  <label className="flex items-center gap-2 text-xs text-stone-600 dark:text-stone-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newAddress.isDefault}
                      onChange={(e) => setNewAddress({ ...newAddress, isDefault: e.target.checked })}
                      className="accent-secondary"
                    />
                    <span>Set as primary shipping address</span>
                  </label>

                  <div className="flex gap-3 mt-2">
                    <button type="submit" className="btn-primary text-xs py-2 px-5 rounded-lg">Save Destination</button>
                    <button 
                      type="button" 
                      onClick={() => setAddressFormOpen(false)}
                      className="text-xs text-stone-450 hover:underline"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {/* Address List grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {user.addresses.map((address) => (
                  <div 
                    key={address.id}
                    className={`bg-white dark:bg-stone-900 border rounded-2xl p-5 relative shadow-sm ${
                      address.isDefault ? 'border-secondary' : 'border-stone-150 dark:border-stone-850'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-3.5">
                      <span className="text-[10px] uppercase font-bold tracking-widest bg-stone-100 dark:bg-stone-950 px-2.5 py-1 rounded-md text-textDark dark:text-white">
                        {address.tag}
                      </span>
                      {address.isDefault && (
                        <span className="text-[10px] uppercase font-bold tracking-widest bg-secondary/15 text-secondary border border-secondary/20 px-2.5 py-0.5 rounded-full">
                          Primary
                        </span>
                      )}
                    </div>
                    
                    <h3 className="font-heading font-semibold text-sm text-textDark dark:text-white mb-2">{address.fullName}</h3>
                    <div className="text-xs font-light text-stone-600 dark:text-stone-400 leading-relaxed mb-4">
                      <p>{address.street}</p>
                      <p>{address.city}, {address.state} {address.zip}</p>
                      <p className="mt-2 flex items-center gap-1.5"><FiLock className="text-stone-400" /> {address.phone}</p>
                    </div>

                    <button
                      onClick={() => deleteAddress(address.id)}
                      className="absolute bottom-5 right-5 text-stone-400 hover:text-red-500 transition-colors p-1"
                      title="Delete Address"
                    >
                      <FiTrash2 className="text-base" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 4: Reset Password Screen */}
          {activeTab === 'password' && (
            <div className="bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-850 p-6 sm:p-8 rounded-2xl shadow-sm max-w-md">
              <h2 className="font-heading font-semibold text-lg text-textDark dark:text-white uppercase tracking-wider mb-6">
                Change Password
              </h2>
              <form onSubmit={(e) => {
                e.preventDefault();
                alert("Password changed successfully (mock)!");
              }} className="flex flex-col gap-4">
                <div>
                  <label className="text-xs font-semibold uppercase text-stone-500 block mb-1">Current Password</label>
                  <input
                    type="password"
                    required
                    className="w-full bg-stone-50 dark:bg-stone-955 border border-stone-200 dark:border-stone-850 rounded-xl p-3 text-xs dark:text-white focus:outline-none"
                    placeholder="••••••••"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase text-stone-500 block mb-1">New Password</label>
                  <input
                    type="password"
                    required
                    className="w-full bg-stone-50 dark:bg-stone-955 border border-stone-200 dark:border-stone-850 rounded-xl p-3 text-xs dark:text-white focus:outline-none"
                    placeholder="••••••••"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase text-stone-500 block mb-1">Confirm New Password</label>
                  <input
                    type="password"
                    required
                    className="w-full bg-stone-50 dark:bg-stone-955 border border-stone-200 dark:border-stone-850 rounded-xl p-3 text-xs dark:text-white focus:outline-none"
                    placeholder="••••••••"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary text-xs uppercase tracking-wider py-3.5 px-6 rounded-xl mt-3 w-fit"
                >
                  Change Password
                </button>
              </form>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};

export default Account;
