import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { cartService } from '../services/cartService';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(false);

  const syncCart = async () => {
    if (!user?.token) {
      setCart({ items: [], total: 0 });
      return;
    }

    setLoading(true);
    try {
      const data = await cartService.getCart();
      setCart(data);
    } catch (_error) {
      setCart({ items: [], total: 0 });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    syncCart();
  }, [user?.token]);

  const addToCart = async (productId, quantity = 1) => {
    const response = await cartService.addItem({ productId, quantity });
    setCart(response.data);
    toast.success(response.message || 'Added to cart.');
  };

  const updateCartItem = async (productId, quantity) => {
    const response = await cartService.updateItem(productId, { quantity });
    setCart(response.data);
    toast.success(response.message || 'Cart updated.');
  };

  const removeCartItem = async (productId) => {
    const response = await cartService.removeItem(productId);
    setCart(response.data);
    toast.success(response.message || 'Item removed.');
  };

  const clearCart = async () => {
    const response = await cartService.clearCart();
    setCart(response.data);
    toast.success(response.message || 'Cart cleared.');
  };

  const value = useMemo(
    () => ({
      cart,
      loading,
      itemsCount: cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0,
      syncCart,
      addToCart,
      updateCartItem,
      removeCartItem,
      clearCart,
    }),
    [cart, loading]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => useContext(CartContext);
