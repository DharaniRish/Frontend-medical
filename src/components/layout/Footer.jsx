import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="mt-20 border-t border-white/60 bg-white/70 backdrop-blur-xl">
    <div className="container-shell grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-4">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-700">Medical Shop</p>
        <p className="mt-4 text-sm leading-7 text-slate-600">
          Thoughtfully curated medicines and wellness essentials delivered with clarity, trust, and care.
        </p>
      </div>
      <div>
        <h3 className="text-sm font-semibold text-slate-900">Explore</h3>
        <div className="mt-4 space-y-3 text-sm text-slate-600">
          <Link to="/products" className="block hover:text-sky-700">All Products</Link>
          <Link to="/categories" className="block hover:text-sky-700">Categories</Link>
          <Link to="/about" className="block hover:text-sky-700">About</Link>
        </div>
      </div>
      <div>
        <h3 className="text-sm font-semibold text-slate-900">Support</h3>
        <div className="mt-4 space-y-3 text-sm text-slate-600">
          <Link to="/contact" className="block hover:text-sky-700">Contact Us</Link>
          <Link to="/profile" className="block hover:text-sky-700">My Profile</Link>
          <Link to="/my-orders" className="block hover:text-sky-700">My Orders</Link>
        </div>
      </div>
      <div>
        <h3 className="text-sm font-semibold text-slate-900">Care Line</h3>
        <div className="mt-4 space-y-3 text-sm text-slate-600">
          <p>support@medicalshop.com</p>
          <p>+91 90000 11111</p>
          <p>Mon - Sat, 8:00 AM to 8:00 PM</p>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
