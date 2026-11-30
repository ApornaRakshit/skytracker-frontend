import { useEffect, useState } from 'react';
import { Plus, Trash2, Compass } from 'lucide-react';
import api from '../../services/api';

export default function NavigationManager() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ label: '', url: '', menu_location: 'footer', target: '_self' });

  const load = async () => {
    const res = await api.get('/admin/settings/navigation');
    setItems(res.data.items || []);
  };

  useEffect(() => {
    load().catch(() => {});
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.label.trim() || !form.url.trim()) return;
    await api.post('/admin/settings/navigation', { ...form, sort_order: items.length });
    setForm({ label: '', url: '', menu_location: 'footer', target: '_self' });
    load();
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this navigation item?')) return;
    await api.delete(`/admin/settings/navigation/${id}`);
    load();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#202124]">Navigation Manager</h2>
        <p className="text-sm text-[#667085] mt-1">Manage header and footer navigation links.</p>
      </div>

      <form
        onSubmit={handleAdd}
        className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl p-6 shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end"
      >
        <div>
          <label className="block text-sm font-medium text-[#202124] mb-1.5">Label *</label>
          <input
            type="text"
            required
            value={form.label}
            onChange={(e) => setForm({ ...form, label: e.target.value })}
            placeholder="e.g. About Us"
            className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#ED1725] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#202124] mb-1.5">URL *</label>
          <input
            type="text"
            required
            value={form.url}
            onChange={(e) => setForm({ ...form, url: e.target.value })}
            placeholder="/about or https://..."
            className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#ED1725] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#202124] mb-1.5">Location</label>
          <select
            value={form.menu_location}
            onChange={(e) => setForm({ ...form, menu_location: e.target.value })}
            className="w-full bg-[#FFFFFF] border border-[#E5E7EB] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
          >
            <option value="footer">Footer</option>
            <option value="header">Header</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-[#202124] mb-1.5">Target</label>
          <select
            value={form.target}
            onChange={(e) => setForm({ ...form, target: e.target.value })}
            className="w-full bg-[#FFFFFF] border border-[#E5E7EB] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
          >
            <option value="_self">Same Tab</option>
            <option value="_blank">New Tab</option>
          </select>
        </div>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 bg-[#ED1725] hover:bg-[#CB1220] text-white px-4 py-2.5 rounded-lg text-sm font-medium"
        >
          <Plus className="w-4 h-4" /> Add Link
        </button>
      </form>

      <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl shadow-xs divide-y divide-[#E5E7EB]">
        {items.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#667085]">No navigation items configured yet.</div>
        ) : (
          items.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <Compass className="w-4 h-4 text-[#ED1725]" />
                <div>
                  <div className="text-sm font-semibold text-[#202124]">{item.label}</div>
                  <div className="text-xs text-[#667085]">
                    {item.url} • {item.menu_location} • {item.target}
                  </div>
                </div>
              </div>
              <button onClick={() => handleDelete(item.id)} className="p-1.5 text-[#DC2626] hover:bg-red-50 rounded-lg">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
