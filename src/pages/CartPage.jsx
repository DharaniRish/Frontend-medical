import { Link, useNavigate } from 'react-router-dom';
import useCartTotals from '../hooks/useCartTotals';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/formatters';
import EmptyState from '../components/common/EmptyState';

const CartPage = () => {
  const navigate = useNavigate();
  const { cart, updateCartItem, removeCartItem, clearCart } = useCart();
  const totals = useCartTotals(cart);

  if (!cart?.items?.length) {
    return (
      <div className="container-shell py-12">
        <EmptyState title="Your cart is empty" description="Explore medicines, devices, and wellness essentials to start building your order." action={<Link to="/products" className="button-primary">Browse products</Link>} />
      </div>
    );
  }

  return (
    <div className="container-shell py-12">
      <div className="grid gap-8 lg:grid-cols-[1fr,380px]">
        <div className="space-y-4">
          {cart.items.map((item) => (
            <div key={item.product._id} className="card-panel flex flex-col gap-5 p-5 sm:flex-row sm:items-center">
              <img src={item.product.image} alt={item.product.name} className="h-28 w-full rounded-2xl object-cover sm:w-28" />
              <div className="min-w-0 flex-1">
                <h3 className="text-lg font-semibold text-slate-900">{item.product.name}</h3>
                <p className="mt-1 text-sm text-slate-500">{item.product.brand}</p>
                <p className="mt-3 text-sm font-semibold text-slate-900">{formatCurrency(item.price)}</p>
              </div>
              <div className="flex items-center gap-3">
                <select className="input-field min-w-24" value={item.quantity} onChange={(e) => updateCartItem(item.product._id, Number(e.target.value))}>
                  {Array.from({ length: Math.min(item.product.stock, 10) }, (_, index) => index + 1).map((qty) => <option key={qty} value={qty}>{qty}</option>)}
                </select>
                <button onClick={() => removeCartItem(item.product._id)} className="button-secondary">Remove</button>
              </div>
            </div>
          ))}
        </div>

        <aside className="glass-panel h-fit p-6">
          <h2 className="text-2xl font-bold text-slate-950">Order summary</h2>
          <div className="mt-6 space-y-4 text-sm text-slate-600">
            <div className="flex justify-between"><span>Subtotal</span><span>{formatCurrency(totals.subtotal)}</span></div>
            <div className="flex justify-between"><span>Tax</span><span>{formatCurrency(totals.tax)}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>{formatCurrency(totals.shipping)}</span></div>
            <div className="flex justify-between border-t border-slate-200 pt-4 text-base font-bold text-slate-900"><span>Total</span><span>{formatCurrency(totals.total)}</span></div>
          </div>
          <button onClick={() => navigate('/checkout')} className="button-primary mt-6 w-full">Proceed to checkout</button>
          <button onClick={clearCart} className="button-secondary mt-3 w-full">Clear cart</button>
        </aside>
      </div>
    </div>
  );
};

export default CartPage;
