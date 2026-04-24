import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <div className="container-shell flex min-h-[70vh] items-center justify-center py-16">
    <div className="glass-panel max-w-xl p-10 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-700">404</p>
      <h1 className="mt-3 text-4xl font-bold text-slate-950">Page not found</h1>
      <p className="mt-4 text-sm leading-7 text-slate-600">The page you’re looking for doesn’t exist or may have been moved.</p>
      <Link to="/" className="button-primary mt-8">Return home</Link>
    </div>
  </div>
);

export default NotFoundPage;
