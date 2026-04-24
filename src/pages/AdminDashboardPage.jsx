import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import StatCard from '../components/admin/StatCard';
import Loader from '../components/common/Loader';
import { userService } from '../services/userService';
import { formatCurrency, formatDate } from '../utils/formatters';

const AdminDashboardPage = () => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        setSummary(await userService.getDashboardSummary());
      } catch (error) {
        toast.error(String(error));
      } finally {
        setLoading(false);
      }
    };

    fetchSummary();
  }, []);

  if (loading) return <Loader text="Loading dashboard..." />;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-700">Overview</p>
        <h1 className="mt-2 text-4xl font-bold text-slate-950">Business performance</h1>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Revenue" value={formatCurrency(summary.totalRevenue)} />
        <StatCard label="Orders" value={summary.ordersCount} />
        <StatCard label="Products" value={summary.productsCount} />
        <StatCard label="Users" value={summary.usersCount} />
      </div>
      <div className="card-panel p-6">
        <h2 className="text-2xl font-bold text-slate-950">Recent orders</h2>
        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="text-slate-500">
              <tr>
                <th className="pb-3">Order</th>
                <th className="pb-3">Customer</th>
                <th className="pb-3">Date</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {summary.recentOrders.map((order) => (
                <tr key={order._id} className="border-t border-slate-100">
                  <td className="py-4 font-medium text-slate-900">#{order._id.slice(-6)}</td>
                  <td className="py-4 text-slate-600">{order.user?.name}</td>
                  <td className="py-4 text-slate-600">{formatDate(order.createdAt)}</td>
                  <td className="py-4 text-emerald-600">{order.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
