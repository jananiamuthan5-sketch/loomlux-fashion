import React, { createContext, useState, useEffect } from 'react';
import { products } from '../data/products';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // --- Cart State ---
  const [cart, setCart] = useState(() => {
    const localCart = localStorage.getItem('loomlux_cart');
    return localCart ? JSON.parse(localCart) : [];
  });
  const [coupon, setCoupon] = useState(null);
  const [couponDiscount, setCouponDiscount] = useState(0);

  // --- Wishlist State ---
  const [wishlist, setWishlist] = useState(() => {
    const localWishlist = localStorage.getItem('loomlux_wishlist');
    return localWishlist ? JSON.parse(localWishlist) : [];
  });

  // --- User / Auth State ---
  const [user, setUser] = useState(() => {
    const localUser = localStorage.getItem('loomlux_user');
    return localUser ? JSON.parse(localUser) : null;
  });

  // --- Theme State ---
  const [darkMode, setDarkMode] = useState(() => {
    const localTheme = localStorage.getItem('loomlux_theme');
    return localTheme === 'dark';
  });

  // --- Toasts State ---
  const [toasts, setToasts] = useState([]);

  // --- Persistent Storage Sync ---
  useEffect(() => {
    localStorage.setItem('loomlux_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('loomlux_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('loomlux_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('loomlux_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('loomlux_theme', darkMode ? 'dark' : 'light');
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // --- Toast Functions ---
  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // --- Cart Actions ---
  const addToCart = (product, quantity = 1, size = 'M', color = '') => {
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.size === size &&
          item.color?.name === color?.name
      );

      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity += quantity;
        showToast(`Updated quantity of ${product.name} in cart!`, 'info');
        return newCart;
      } else {
        showToast(`${product.name} added to cart!`, 'success');
        return [...prevCart, { product, quantity, size, color }];
      }
    });
  };

  const removeFromCart = (productId, size, colorName) => {
    setCart((prevCart) => {
      const updated = prevCart.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.size === size &&
            item.color?.name === colorName
          )
      );
      showToast("Item removed from cart.", "info");
      return updated;
    });
  };

  const updateQuantity = (productId, size, colorName, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId, size, colorName);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId &&
        item.size === size &&
        item.color?.name === colorName
          ? { ...item, quantity }
          : item
      )
    );
  };

  const applyCoupon = (code) => {
    const upperCode = code.toUpperCase();
    if (upperCode === 'LOOMLUX20') {
      setCoupon('LOOMLUX20');
      setCouponDiscount(20); // 20% off
      showToast("Coupon 'LOOMLUX20' applied successfully! 20% Discount added.", "success");
      return true;
    } else {
      showToast("Invalid Coupon Code.", "error");
      return false;
    }
  };

  const removeCoupon = () => {
    setCoupon(null);
    setCouponDiscount(0);
    showToast("Coupon removed.", "info");
  };

  const clearCart = () => {
    setCart([]);
    setCoupon(null);
    setCouponDiscount(0);
  };

  const cartSubtotal = cart.reduce(
    (sum, item) => sum + (item.product.discountPrice || item.product.price) * item.quantity,
    0
  );

  const cartDiscountAmount = (cartSubtotal * couponDiscount) / 100;
  const shippingFee = cartSubtotal > 150 || cartSubtotal === 0 ? 0 : 15;
  const cartTotal = cartSubtotal - cartDiscountAmount + shippingFee;

  // --- Wishlist Actions ---
  const toggleWishlist = (productId) => {
    const product = products.find((p) => p.id === productId);
    setWishlist((prevWishlist) => {
      if (prevWishlist.includes(productId)) {
        showToast(`${product.name} removed from wishlist.`, 'info');
        return prevWishlist.filter((id) => id !== productId);
      } else {
        showToast(`${product.name} added to wishlist!`, 'success');
        return [...prevWishlist, productId];
      }
    });
  };

  const moveToCart = (productId, size = 'M', color = '') => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;
    
    // Choose first available size / color if defaults are not set
    const selectedSize = product.sizes && product.sizes.length > 0 ? product.sizes[0] : size;
    const selectedColor = product.colors && product.colors.length > 0 ? product.colors[0] : color;

    addToCart(product, 1, selectedSize, selectedColor);
    setWishlist((prev) => prev.filter((id) => id !== productId));
  };

  // --- User / Auth Actions ---
  const login = (email, password) => {
    // Basic mock user
    const mockUser = {
      name: "Sophia Sen",
      email: email,
      phone: "+1 (555) 019-2834",
      addresses: [
        {
          id: 1,
          tag: "Home",
          fullName: "Sophia Sen",
          street: "124 Park Avenue, Suite 4B",
          city: "New York",
          state: "NY",
          zip: "10016",
          phone: "+1 (555) 019-2834",
          isDefault: true
        }
      ],
      orders: [
        {
          id: "LL-839201",
          date: "2026-06-15",
          status: "Delivered",
          items: [
            {
              productName: "Classic Silk Button-Down Shirt",
              quantity: 1,
              price: 79,
              size: "S",
              color: "Ivory White"
            }
          ],
          total: 79,
          paymentMethod: "Credit Card ending in 4242",
          shippingAddress: "124 Park Avenue, Suite 4B, New York, NY 10016"
        }
      ]
    };
    setUser(mockUser);
    showToast("Logged in successfully! Welcome back, Sophia.", "success");
    return true;
  };

  const register = (name, email, password) => {
    const newUser = {
      name: name,
      email: email,
      phone: "",
      addresses: [],
      orders: []
    };
    setUser(newUser);
    showToast(`Account created successfully! Welcome, ${name}.`, "success");
    return true;
  };

  const logout = () => {
    setUser(null);
    clearCart();
    showToast("Logged out successfully.", "info");
  };

  const updateProfile = (updatedData) => {
    setUser((prev) => (prev ? { ...prev, ...updatedData } : null));
    showToast("Profile updated successfully!", "success");
  };

  const addAddress = (address) => {
    setUser((prev) => {
      if (!prev) return null;
      const newAddress = {
        ...address,
        id: Date.now(),
        isDefault: prev.addresses.length === 0 ? true : address.isDefault
      };
      const updatedAddresses = address.isDefault
        ? prev.addresses.map((a) => ({ ...a, isDefault: false })).concat(newAddress)
        : [...prev.addresses, newAddress];
      return { ...prev, addresses: updatedAddresses };
    });
    showToast("Address added successfully!", "success");
  };

  const deleteAddress = (addressId) => {
    setUser((prev) => {
      if (!prev) return null;
      const updatedAddresses = prev.addresses.filter((a) => a.id !== addressId);
      // If deleted default, make the first one default
      if (updatedAddresses.length > 0 && !updatedAddresses.some((a) => a.isDefault)) {
        updatedAddresses[0].isDefault = true;
      }
      return { ...prev, addresses: updatedAddresses };
    });
    showToast("Address removed.", "info");
  };

  const placeOrder = (address, paymentMethod) => {
    if (cart.length === 0) {
      showToast("Your cart is empty.", "error");
      return null;
    }

    const orderId = `LL-${Math.floor(100000 + Math.random() * 900000)}`;
    const formattedAddress = `${address.street}, ${address.city}, ${address.state} ${address.zip}`;
    const newOrder = {
      id: orderId,
      date: new Date().toISOString().split('T')[0],
      status: "Processing",
      items: cart.map((item) => ({
        productName: item.product.name,
        quantity: item.quantity,
        price: item.product.discountPrice || item.product.price,
        size: item.size,
        color: item.color?.name || "Standard"
      })),
      total: parseFloat(cartTotal.toFixed(2)),
      paymentMethod: paymentMethod === 'card' ? 'Credit Card ending in 4242' : paymentMethod.toUpperCase(),
      shippingAddress: formattedAddress
    };

    // Update user orders
    setUser((prev) => {
      if (!prev) {
        // Guest user checkout - we'll just return the order without user profile save
        return null;
      }
      return {
        ...prev,
        orders: [newOrder, ...prev.orders]
      };
    });

    clearCart();
    showToast("Order placed successfully! Thank you for shopping with LoomLux.", "success");
    return newOrder;
  };

  // --- Dark Mode Actions ---
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <AppContext.Provider
      value={{
        // Cart state & methods
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartSubtotal,
        cartTotal,
        shippingFee,
        coupon,
        couponDiscount,
        cartDiscountAmount,
        applyCoupon,
        removeCoupon,
        
        // Wishlist state & methods
        wishlist,
        toggleWishlist,
        moveToCart,

        // Auth state & methods
        user,
        login,
        register,
        logout,
        updateProfile,
        addAddress,
        deleteAddress,
        placeOrder,

        // Theme state & methods
        darkMode,
        toggleDarkMode,

        // Toasts state & methods
        toasts,
        showToast,
        removeToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
