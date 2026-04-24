import { useMemo } from 'react';

const useCartTotals = (cart) => {
  return useMemo(() => {
    const subtotal = cart?.items?.reduce((sum, item) => sum + item.quantity * item.price, 0) || 0;
    const tax = subtotal * 0.05;
    const shipping = subtotal > 999 || subtotal === 0 ? 0 : 49;
    const total = subtotal + tax + shipping;

    return { subtotal, tax, shipping, total };
  }, [cart]);
};

export default useCartTotals;
