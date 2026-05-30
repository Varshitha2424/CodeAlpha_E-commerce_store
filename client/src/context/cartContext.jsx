import { createContext, useContext, useState } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { isLoggedIn } = useAuth();
  const [cartItems,   setCartItems]   = useState([]);
  const [cartLoading, setCartLoading] = useState(false);

  // Fetch cart from backend — call this manually when needed
  const fetchCart = async () => {
    if (!isLoggedIn) {
      setCartItems([]);
      return;
    }
    setCartLoading(true);
    try {
      const res = await api.get('/cart');
      setCartItems(res.data);
    } catch {
      setCartItems([]);
    } finally {
      setCartLoading(false);
    }
  };

  // Add item to cart then refresh
  const addToCart = async (productId, qty = 1) => {
    if (!isLoggedIn) return;
    try {
      await api.post('/cart', { product_id: productId, quantity: qty });
      await fetchCart();
    } catch (err) {
      console.error('Add to cart failed:', err.response?.data?.message);
    }
  };

  // Remove item then refresh
  const removeFromCart = async (cartItemId) => {
    try {
      await api.delete(`/cart/${cartItemId}`);
      await fetchCart();
    } catch (err) {
      console.error('Remove from cart failed:', err.response?.data?.message);
    }
  };

  // Update quantity then refresh
  const updateQuantity = async (cartItemId, qty) => {
    try {
      await api.put(`/cart/${cartItemId}`, { quantity: qty });
      await fetchCart();
    } catch (err) {
      console.error('Update quantity failed:', err.response?.data?.message);
    }
  };

  // Clear cart locally after order placed
  const clearCart = () => setCartItems([]);

  // Derived totals
  const totalItems = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = cartItems.reduce(
    (sum, i) => sum + parseFloat(i.price) * i.quantity, 0
  );

  return (
    <CartContext.Provider value={{
      cartItems,
      cartLoading,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      fetchCart,
      totalItems,
      totalPrice,
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);