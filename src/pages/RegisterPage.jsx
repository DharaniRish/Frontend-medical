import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register, loading } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      navigate('/');
    } catch (error) {
      toast.error(String(error));
    }
  };

  return (
    <div className="container-shell py-12">
      <div className="mx-auto max-w-xl glass-panel p-8 sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-700">Create account</p>
        <h1 className="mt-3 text-4xl font-bold text-slate-950">Start shopping with confidence</h1>
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <input className="input-field" placeholder="Full name" value={form.name} onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))} />
          <input className="input-field" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))} />
          <input className="input-field" placeholder="Phone" value={form.phone} onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))} />
          <input className="input-field" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))} />
          <button disabled={loading} className="button-primary w-full">{loading ? 'Creating account...' : 'Register'}</button>
        </form>
        <p className="mt-6 text-sm text-slate-500">Already have an account? <Link className="font-semibold text-sky-700" to="/login">Login</Link></p>
      </div>
    </div>
  );
};

export default RegisterPage;
