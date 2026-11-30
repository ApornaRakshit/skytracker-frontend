import { useEffect, useState } from 'react';
import { Plus, Trash2, Eye, EyeOff, ArrowUp, ArrowDown, Upload } from 'lucide-react';
import api from '../../services/api';
import { getMediaUrl } from '../../utils/mediaUrl';

export default function Clients() {
  const [clients, setClients] = useState([]);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [logoFile, setLogoFile] = useState(null);
  const [saving, setSaving] = useState(false);

  const loadClients = async () => {
    const res = await api.get('/admin/clients');
    setClients(res.data.clients || []);
  };

  useEffect(() => {
    loadClients().catch(() => {});
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append('name', name.trim());
      fd.append('category', category.trim());
      fd.append('sort_order', String(clients.length));
      if (logoFile) fd.append('logo', logoFile);

      await api.post('/admin/clients', fd, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setName('');
      setCategory('');
      setLogoFile(null);
      loadClients();
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (client) => {
    await api.put(`/admin/clients/${client.id}`, {
      ...client,
      is_active: client.is_active ? 0 : 1
    });
    loadClients();
  };

  const move = async (index, dir) => {
    const target = index + dir;
    if (target < 0 || target >= clients.length) return;
    const copy = [...clients];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    setClients(copy);
    await api.put('/admin/clients/reorder', { orderedIds: copy.map((c) => c.id) });
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this client?')) return;
    await api.delete(`/admin/clients/${id}`);
    loadClients();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#202124]">Clients Manager</h2>
        <p className="text-sm text-[#667085] mt-1">Add client logos, reorder them, or toggle visibility on the public Clients page.</p>
      </div>

      <form onSubmit={handleAdd} className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl p-6 shadow-xs grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <div>
          <label className="block text-sm font-medium text-[#202124] mb-1.5">Client Name *</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Biman Bangladesh"
            className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#ED1725] rounded-lg px-3.5 py-2.5 text-[#202124] text-sm outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#202124] mb-1.5">Category</label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="e.g. Aviation"
            className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#ED1725] rounded-lg px-3.5 py-2.5 text-[#202124] text-sm outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#202124] mb-1.5">Logo Image</label>
          <label className="flex items-center gap-2 cursor-pointer bg-[#FFFFFF] hover:bg-[#F5F6F8] border border-[#E5E7EB] rounded-lg px-3.5 py-2.5 text-[#667085] text-sm truncate">
            <Upload className="w-4 h-4 shrink-0" />
            <span className="truncate">{logoFile ? logoFile.name : 'Choose logo...'}</span>
            <input type="file" accept="image/*" className="hidden" onChange={(e) => setLogoFile(e.target.files?.[0] || null)} />
          </label>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="flex items-center justify-center gap-2 bg-[#ED1725] hover:bg-[#CB1220] text-white px-4 py-2.5 rounded-lg text-sm font-medium"
        >
          <Plus className="w-4 h-4" /> {saving ? 'Adding...' : 'Add Client'}
        </button>
      </form>

      <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl shadow-xs divide-y divide-[#E5E7EB]">
        {clients.length === 0 ? (
          <div className="p-8 text-center text-[#667085] text-sm">No clients added yet.</div>
        ) : (
          clients.map((c, idx) => (
            <div key={c.id} className="flex items-center justify-between p-4 gap-4 hover:bg-[#F5F6F8]/60">
              <div className="flex items-center gap-4">
                <div className="w-16 h-12 bg-[#F5F6F8] rounded-lg border border-[#E5E7EB] flex items-center justify-center overflow-hidden p-1.5">
                  {c.logo_path ? (
                    <img src={getMediaUrl(c.logo_path)} alt={c.name} className="max-h-full max-w-full object-contain" />
                  ) : (
                    <span className="text-xs text-[#98A2B3]">No Logo</span>
                  )}
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#202124]">{c.name}</div>
                  {c.category && <div className="text-xs text-[#667085]">{c.category}</div>}
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button onClick={() => move(idx, -1)} className="p-1.5 text-[#667085] hover:text-[#202124] rounded hover:bg-[#F5F6F8]" title="Move Up">
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button onClick={() => move(idx, 1)} className="p-1.5 text-[#667085] hover:text-[#202124] rounded hover:bg-[#F5F6F8]" title="Move Down">
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  onClick={() => toggleActive(c)}
                  className={`p-1.5 rounded hover:bg-[#F5F6F8] ${c.is_active ? 'text-[#16A34A]' : 'text-[#98A2B3]'}`}
                  title={c.is_active ? 'Visible' : 'Hidden'}
                >
                  {c.is_active ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
                <button onClick={() => handleDelete(c.id)} className="p-1.5 text-[#DC2626] hover:bg-red-50 rounded">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
