import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import EmptyState from '../components/common/EmptyState';
import Loader from '../components/common/Loader';
import { orderService } from '../services/orderService';
import { formatCurrency, formatDate } from '../utils/formatters';

const MyOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setOrders(await orderService.getMyOrders());
      } catch (error) {
        toast.error(String(error));
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) return <Loader text="Loading your orders..." />;
  if (!orders.length) return <div className="container-shell py-12"><EmptyState title="No orders yet" description="Once you place an order, it will appear here with status and totals." /></div>;

  return (
    <div className="container-shell py-12">
      <div className="space-y-5">
        {orders.map((order) => (
          <div key={order._id} className="card-panel p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">Order #{order._id.slice(-6)}</p>
                <p className="mt-2 text-sm text-slate-500">Placed on {formatDate(order.createdAt)}</p>
                <p className="mt-2 text-sm text-slate-500">{order.items.length} items</p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-lg font-bold text-slate-900">{formatCurrency(order.totalPrice)}</p>
                <p className="mt-2 text-sm font-semibold text-emerald-600">{order.status}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyOrdersPage;
