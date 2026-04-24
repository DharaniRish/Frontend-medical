import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { formatDate } from '../utils/formatters';

const ProfilePage = () => {
  const { user, updateProfile, refreshProfile, loading } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });

  useEffect(() => {
    if (user) {
      setForm({ name: user.name || '', email: user.email || '', phone: user.phone || '', password: '' });
    }
  }, [user]);

  useEffect(() => {
    refreshProfile().catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateProfile(form);
      setForm((prev) => ({ ...prev, password: '' }));
    } catch (error) {
      toast.error(String(error));
    }
  };

  return (
    <div className="container-shell py-12">
      <div className="grid gap-8 lg:grid-cols-[340px,1fr]">
        <aside className="card-panel p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-700">Profile</p>
          <h1 className="mt-3 text-2xl font-bold text-slate-950">{user?.name}</h1>
          <p className="mt-2 text-sm text-slate-500">{user?.email}</p>
          <p className="mt-6 text-sm text-slate-500">Member since {user?.createdAt ? formatDate(user.createdAt) : 'recently'}</p>
          <Link to="/my-orders" className="button-secondary mt-8 w-full">View my orders</Link>
        </aside>
        <form onSubmit={handleSubmit} className="glass-panel p-8">
          <h2 className="text-3xl font-bold text-slate-950">Update account details</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <input className="input-field" placeholder="Full name" value={form.name} onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))} />
            <input className="input-field" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))} />
            <input className="input-field md:col-span-2" placeholder="Phone" value={form.phone} onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))} />
            <input className="input-field md:col-span-2" type="password" placeholder="New password (optional)" value={form.password} onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))} />
          </div>
          <button disabled={loading} className="button-primary mt-8">{loading ? 'Saving...' : 'Save changes'}</button>
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;
