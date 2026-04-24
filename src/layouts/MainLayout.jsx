import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu, ShieldCheck, ShoppingBag, UserRound, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import Footer from '../components/layout/Footer';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'testimonial', path: '/products' },
  { label: 'Categories', path: '/categories' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

const MainLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const { itemsCount } = useCart();

  const accountLinks = useMemo(() => {
    if (!user) {
      return [
        { label: 'Login', path: '/login' },
        { label: 'Register', path: '/register' },
      ];
    }

    return [
      { label: 'Profile', path: '/profile' },
      { label: 'Orders', path: '/my-orders' },
      ...(user.isAdmin ? [{ label: 'Admin', path: '/admin' }] : []),
    ];
  }, [user]);

  return (
    <div className="app-shell px-20">
      <header className="sticky top-0 z-50 border-b border-white/60 bg-white/70 backdrop-blur-xl">
        <div className="container-shell flex h-20 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-emerald-500 text-white shadow-lg shadow-sky-200">
              <ShieldCheck size={20} />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-700">Medical Shop</p>
              <p className="text-xs text-slate-500">Premium pharmacy essentials</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-medium transition ${isActive ? 'bg-black text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link to="/cart" className="relative rounded-full border border-slate-200 bg-white p-3 text-slate-700 transition hover:-translate-y-0.5 hover:border-sky-200 hover:text-sky-700">
              <ShoppingBag size={18} />
              {itemsCount > 0 ? (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-500 px-1 text-[10px] font-bold text-white">
                  {itemsCount}
                </span>
              ) : null}
            </Link>

            {accountLinks.map((item) => (
              <Link key={item.path} to={item.path} className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900">
                {item.label}
              </Link>
            ))}

            {user ? (
              <button onClick={logout} className="button-secondary">Logout</button>
            ) : null}
          </div>

          <button onClick={() => setMobileOpen((prev) => !prev)} className="rounded-full border border-slate-200 bg-white p-3 text-slate-700 lg:hidden">
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {mobileOpen ? (
          <div className="border-t border-slate-200 bg-white/95 lg:hidden">
            <div className="container-shell flex flex-col gap-2 py-4">
              {[...navItems, ...accountLinks].map((item) => (
                <NavLink key={item.path} to={item.path} onClick={() => setMobileOpen(false)} className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100">
                  {item.label}
                </NavLink>
              ))}
              <Link to="/cart" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100">
                <ShoppingBag size={16} /> Cart ({itemsCount})
              </Link>
              {user ? (
                <button onClick={() => { logout(); setMobileOpen(false); }} className="button-secondary w-full">Logout</button>
              ) : null}
            </div>
          </div>
        ) : null}
      </header>

      <main>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default MainLayout;
