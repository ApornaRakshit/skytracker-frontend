import { useEffect, useState } from 'react';
import { UserPlus, Trash2, Shield, CheckCircle2, AlertCircle } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function Users() {
  const { admin: currentAdmin } = useAuth();
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'editor' });
  const [status, setStatus] = useState({ type: '', message: '' });

  const loadUsers = async () => {
    const res = await api.get('/admin/users');
    setUsers(res.data.users || []);
  };

  useEffect(() => {
    loadUsers().catch(() => {});
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });
    try {
      await api.post('/admin/users', form);
      setForm({ name: '', email: '', password: '', role: 'editor' });
      setStatus({ type: 'success', message: 'Admin user created successfully.' });
      loadUsers();
    } catch (err) {
      setStatus({ type: 'error', message: err.response?.data?.message || 'Failed to create user' });
    }
  };

  const toggleStatus = async (u) => {
    try {
      await api.patch(`/admin/users/${u.id}/status`, { is_active: !u.is_active });
      loadUsers();
    } catch (err) {
      setStatus({ type: 'error', message: err.response?.data?.message || 'Action failed' });
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this admin user?')) return;
    try {
      await api.delete(`/admin/users/${id}`);
      loadUsers();
    } catch (err) {
      setStatus({ type: 'error', message: err.response?.data?.message || 'Delete failed' });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#202124]">Admin Users</h2>
        <p className="text-sm text-[#667085] mt-1">Manage administrator and editor accounts.</p>
      </div>

      {status.message && (
        <div
          className={`flex items-center gap-2 p-3.5 rounded-xl text-sm border ${
            status.type === 'success'
              ? 'bg-green-50 border-green-200 text-[#16A34A]'
              : 'bg-red-50 border-red-200 text-[#DC2626]'
          }`}
        >
          {status.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
          {status.message}
        </div>
      )}

      <form
        onSubmit={handleCreate}
        className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl p-6 shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end"
      >
        <div>
          <label className="block text-sm font-medium text-[#202124] mb-1.5">Name *</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Full name"
            className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#202124] mb-1.5">Email *</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="admin@skytrackerbd.com"
            className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#202124] mb-1.5">Password *</label>
          <input
            type="password"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="••••••••"
            className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#202124] mb-1.5">Role</label>
          <select
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            className="w-full bg-[#FFFFFF] border border-[#E5E7EB] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
          >
            <option value="editor">Editor</option>
            <option value="admin">Admin</option>
            <option value="super_admin">Super Admin</option>
          </select>
        </div>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 bg-[#22C55E] hover:bg-[#16A34A] text-white px-4 py-2.5 rounded-lg text-sm font-medium"
        >
          <UserPlus className="w-4 h-4" /> Add User
        </button>
      </form>

      <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl shadow-xs divide-y divide-[#E5E7EB]">
        {users.map((u) => (
          <div key={u.id} className="flex flex-wrap items-center justify-between p-4 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#22C55E]/10 text-[#22C55E] flex items-center justify-center">
                <Shield className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-semibold text-[#202124]">
                  {u.name} {u.id === currentAdmin?.id && <span className="text-xs text-[#22C55E]">(You)</span>}
                </div>
                <div className="text-xs text-[#667085]">{u.email} • {u.role}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => toggleStatus(u)}
                disabled={u.id === currentAdmin?.id}
                className={`text-xs font-medium px-2.5 py-1 rounded-full border disabled:opacity-50 ${
                  u.is_active
                    ? 'bg-green-50 border-green-200 text-[#16A34A]'
                    : 'bg-gray-100 border-gray-200 text-[#667085]'
                }`}
              >
                {u.is_active ? 'Active' : 'Inactive'}
              </button>
              {u.id !== currentAdmin?.id && (
                <button onClick={() => handleDelete(u.id)} className="p-1.5 text-[#DC2626] hover:bg-red-50 rounded-lg">
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
