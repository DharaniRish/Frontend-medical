import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import Loader from '../components/common/Loader';
import { userService } from '../services/userService';
import { formatDate } from '../utils/formatters';

const AdminUsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      setUsers(await userService.getUsers());
    } catch (error) {
      toast.error(String(error));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const toggleAdmin = async (user) => {
    try {
      await userService.updateUser(user._id, {
        name: user.name,
        email: user.email,
        phone: user.phone,
        isAdmin: !user.isAdmin,
      });
      toast.success('User updated successfully.');
      fetchUsers();
    } catch (error) {
      toast.error(String(error));
    }
  };

  const removeUser = async (id) => {
    try {
      await userService.deleteUser(id);
      toast.success('User deleted successfully.');
      fetchUsers();
    } catch (error) {
      toast.error(String(error));
    }
  };

  if (loading) return <Loader text="Loading users..." />;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-700">User management</p>
        <h1 className="mt-2 text-4xl font-bold text-slate-950">Manage customers and admins</h1>
      </div>
      <div className="card-panel p-6">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="text-slate-500">
              <tr>
                <th className="pb-3">Name</th>
                <th className="pb-3">Email</th>
                <th className="pb-3">Phone</th>
                <th className="pb-3">Joined</th>
                <th className="pb-3">Role</th>
                <th className="pb-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id} className="border-t border-slate-100">
                  <td className="py-4 font-medium text-slate-900">{user.name}</td>
                  <td className="py-4 text-slate-600">{user.email}</td>
                  <td className="py-4 text-slate-600">{user.phone || '-'}</td>
                  <td className="py-4 text-slate-600">{formatDate(user.createdAt)}</td>
                  <td className="py-4 text-slate-600">{user.isAdmin ? 'Admin' : 'Customer'}</td>
                  <td className="py-4">
                    <div className="flex gap-3">
                      <button onClick={() => toggleAdmin(user)} className="text-sm font-semibold text-sky-700">Toggle role</button>
                      <button onClick={() => removeUser(user._id)} className="text-sm font-semibold text-rose-600">Delete</button>
                    </div>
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

export default AdminUsersPage;
