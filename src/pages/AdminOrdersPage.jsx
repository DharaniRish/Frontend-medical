import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import Loader from '../components/common/Loader';
import { orderService } from '../services/orderService';
import { formatCurrency, formatDate } from '../utils/formatters';

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      setOrders(await orderService.getAllOrders());
    } catch (error) {
      toast.error(String(error));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchOrders(); }, []);

  const handleStatusChange = async (id, status, isPaid) => {
    try {
      await orderService.updateOrderStatus(id, { status, isPaid });
      toast.success('Order updated successfully.');
      fetchOrders();
    } catch (error) {
      toast.error(String(error));
    }
  };

  if (loading) return <Loader text="Loading orders..." />;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-700">Order management</p>
        <h1 className="mt-2 text-4xl font-bold text-slate-950">Track and update fulfillment</h1>
      </div>
      <div className="card-panel p-6">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="text-slate-500">
              <tr>
                <th className="pb-3">Order</th>
                <th className="pb-3">Customer</th>
                <th className="pb-3">Date</th>
                <th className="pb-3">Total</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Paid</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id} className="border-t border-slate-100 align-top">
                  <td className="py-4 font-medium text-slate-900">#{order._id.slice(-6)}</td>
                  <td className="py-4 text-slate-600">{order.user?.name}<div className="text-xs text-slate-400">{order.user?.email}</div></td>
                  <td className="py-4 text-slate-600">{formatDate(order.createdAt)}</td>
                  <td className="py-4 text-slate-600">{formatCurrency(order.totalPrice)}</td>
                  <td className="py-4">
                    <select className="input-field min-w-36" value={order.status} onChange={(e) => handleStatusChange(order._id, e.target.value, order.isPaid)}>
                      {['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map((status) => <option key={status}>{status}</option>)}
                    </select>
                  </td>
                  <td className="py-4">
                    <button onClick={() => handleStatusChange(order._id, order.status, !order.isPaid)} className={`rounded-full px-4 py-2 text-xs font-semibold ${order.isPaid ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                      {order.isPaid ? 'Paid' : 'Mark Paid'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminOrdersPage;
