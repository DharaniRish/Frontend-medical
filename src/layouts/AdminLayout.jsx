import { Link, NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, Users, ArrowLeft } from 'lucide-react';

const links = [
  { label: 'Dashboard', path: '/admin', icon: LayoutDashboard },
  { label: 'Products', path: '/admin/products', icon: Package },
  { label: 'Orders', path: '/admin/orders', icon: ShoppingCart },
  { label: 'Users', path: '/admin/users', icon: Users },
];

const AdminLayout = () => {
  return (
    <div className="container-shell py-8">
      <div className="grid gap-6 lg:grid-cols-[280px,1fr]">
        <aside className="glass-panel p-5">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-700">Admin Control</p>
          <h1 className="mt-3 text-2xl font-bold text-slate-900">Operations Dashboard</h1>
          <div className="mt-6 space-y-2">
            {links.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/admin'}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${isActive ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`
                  }
                >
                  <Icon size={18} />
                  {item.label}
                </NavLink>
              );
            })}
          </div>
          <Link to="/" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-sky-700">
            <ArrowLeft size={16} /> Back to storefront
          </Link>
        </aside>
        <section className="min-w-0">
          <Outlet />
        </section>
      </div>
    </div>
  );
};

export default AdminLayout;
