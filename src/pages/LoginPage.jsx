import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, loading } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(form);
      navigate(location.state?.from?.pathname || '/');
    } catch (error) {
      toast.error(String(error));
    }
  };

  return (
    <div className="container-shell py-12">
      <div className="mx-auto max-w-xl glass-panel p-8 sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-700">Welcome back</p>
        <h1 className="mt-3 text-4xl font-bold text-slate-950">Login to your account</h1>
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <input className="input-field" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))} />
          <input className="input-field" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))} />
          <button disabled={loading} className="button-primary w-full">{loading ? 'Logging in...' : 'Login'}</button>
        </form>
        <p className="mt-6 text-sm text-slate-500">New here? <Link className="font-semibold text-sky-700" to="/register">Create an account</Link></p>
        <div className="mt-8 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
          Demo accounts: `admin@medicalshop.com / admin123` and `user@medicalshop.com / user123`
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
