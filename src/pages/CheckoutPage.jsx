import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import EmptyState from '../components/common/EmptyState';
import { useCart } from '../context/CartContext';
import useCartTotals from '../hooks/useCartTotals';
import { orderService } from '../services/orderService';
import { formatCurrency } from '../utils/formatters';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cart, syncCart } = useCart();
  const totals = useCartTotals(cart);
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    line1: '',
    line2: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'India',
    paymentMethod: 'Cash on Delivery',
  });
  const [submitting, setSubmitting] = useState(false);

  if (!cart?.items?.length) {
    return (
      <div className="container-shell py-12">
        <EmptyState title="No items to checkout" description="Add some products to your cart before placing an order." />
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const response = await orderService.createOrder({
        shippingAddress: {
          fullName: form.fullName,
          phone: form.phone,
          line1: form.line1,
          line2: form.line2,
          city: form.city,
          state: form.state,
          postalCode: form.postalCode,
          country: form.country,
        },
        paymentMethod: form.paymentMethod,
      });
      await syncCart();
      toast.success(response.message || 'Order placed successfully.');
      navigate('/my-orders');
    } catch (error) {
      toast.error(String(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container-shell py-12">
      <div className="grid gap-8 lg:grid-cols-[1fr,380px]">
        <form onSubmit={handleSubmit} className="glass-panel p-8">
          <h1 className="text-3xl font-bold text-slate-950">Checkout</h1>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <input className="input-field" placeholder="Full name" value={form.fullName} onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))} />
            <input className="input-field" placeholder="Phone" value={form.phone} onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))} />
            <input className="input-field md:col-span-2" placeholder="Address line 1" value={form.line1} onChange={(e) => setForm((prev) => ({ ...prev, line1: e.target.value }))} />
            <input className="input-field md:col-span-2" placeholder="Address line 2" value={form.line2} onChange={(e) => setForm((prev) => ({ ...prev, line2: e.target.value }))} />
            <input className="input-field" placeholder="City" value={form.city} onChange={(e) => setForm((prev) => ({ ...prev, city: e.target.value }))} />
            <input className="input-field" placeholder="State" value={form.state} onChange={(e) => setForm((prev) => ({ ...prev, state: e.target.value }))} />
            <input className="input-field" placeholder="Postal code" value={form.postalCode} onChange={(e) => setForm((prev) => ({ ...prev, postalCode: e.target.value }))} />
            <input className="input-field" placeholder="Country" value={form.country} onChange={(e) => setForm((prev) => ({ ...prev, country: e.target.value }))} />
            <select className="input-field md:col-span-2" value={form.paymentMethod} onChange={(e) => setForm((prev) => ({ ...prev, paymentMethod: e.target.value }))}>
              <option>Cash on Delivery</option>
              <option>Card on Delivery</option>
              <option>UPI on Delivery</option>
            </select>
          </div>
          <button disabled={submitting} className="button-primary mt-8 w-full">{submitting ? 'Placing order...' : 'Place order'}</button>
        </form>

        <aside className="card-panel h-fit p-6">
          <h2 className="text-2xl font-bold text-slate-950">Summary</h2>
          <div className="mt-6 space-y-4">
            {cart.items.map((item) => (
              <div key={item.product._id} className="flex items-center justify-between gap-3 text-sm text-slate-600">
                <span>{item.product.name} x {item.quantity}</span>
                <span>{formatCurrency(item.quantity * item.price)}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 space-y-3 border-t border-slate-200 pt-4 text-sm text-slate-600">
            <div className="flex justify-between"><span>Subtotal</span><span>{formatCurrency(totals.subtotal)}</span></div>
            <div className="flex justify-between"><span>Tax</span><span>{formatCurrency(totals.tax)}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>{formatCurrency(totals.shipping)}</span></div>
            <div className="flex justify-between text-base font-bold text-slate-900"><span>Total</span><span>{formatCurrency(totals.total)}</span></div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default CheckoutPage;
