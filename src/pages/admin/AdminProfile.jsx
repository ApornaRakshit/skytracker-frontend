import { useState } from 'react';
import { Save, CheckCircle2, AlertCircle } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function AdminProfile() {
  const { admin } = useAuth();
  const [email, setEmail] = useState(admin?.email || '');
  const [name, setName] = useState(admin?.name || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });
  const [saving, setSaving] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus({ type: '', message: '' });
    try {
      const res = await api.put('/admin/system/profile', { name, email, currentPassword, newPassword });
      setStatus({ type: 'success', message: res.data.message || 'Profile updated' });
      setCurrentPassword('');
      setNewPassword('');
    } catch (err) {
      setStatus({ type: 'error', message: err.response?.data?.message || 'Update failed' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#202124]">Admin Profile</h2>
        <p className="text-sm text-[#667085] mt-1">Update your display name and password.</p>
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

      <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl p-6 shadow-xs space-y-4">
        <div>
          <label className="block text-sm font-medium text-[#202124] mb-1.5">Email *</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#ED1725] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#202124] mb-1.5">Full Name *</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#ED1725] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#202124] mb-1.5">Current Password (only if changing)</label>
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#ED1725] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#202124] mb-1.5">New Password</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#ED1725] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={saving}
        className="inline-flex items-center gap-2 bg-[#ED1725] hover:bg-[#CB1220] text-white px-5 py-2.5 rounded-lg text-sm font-medium disabled:opacity-50"
      >
        <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Profile'}
      </button>
    </form>
  );
}
