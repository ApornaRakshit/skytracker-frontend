import { useEffect, useState } from 'react';
import { Plus, Trash2, Eye, EyeOff, ArrowUp, ArrowDown, Upload, Save } from 'lucide-react';
import api from '../../services/api';
import { getMediaUrl } from '../../utils/mediaUrl';

export default function Clients() {
  const [clients, setClients] = useState([]);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [logoFile, setLogoFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [labels, setLabels] = useState({
    watermark: 'CLIENTS',
    breadcrumb_label: 'CLIENTS',
    heading_prefix: 'OUR',
    heading_highlight: 'CLIENTS',
    portfolio_label: 'CLIENT PORTFOLIO',
    trusted_label: 'TRUSTED PARTNERS',
    page_bg_color: '#3a3a3c',
    accent_color: '#22C55E',
    card_bg_color: '#171717',
    card_border_color: '#363636',
    card_hover_bg_color: '#202020',
    card_hover_border_color: '#22C55E',
    card_border_mode: 'right_bottom',
    card_border_width: 1,
    card_border_top: false,
    card_border_right: true,
    card_border_bottom: true,
    card_border_left: false,
    hover_border_style: 'solid',
    hover_border_mode: 'right_bottom',
    hover_border_width: 2,
    hover_border_top: false,
    hover_border_right: true,
    hover_border_bottom: true,
    hover_border_left: false,
    hover_gradient_start: '#22C55E',
    hover_gradient_end: '#00D9FF',
    hover_gradient_angle: 135,
    grid_columns: 7,
    card_min_height: 135,
    logo_max_height: 58
  });
  const [savingLabels, setSavingLabels] = useState(false);
  const [labelsSaved, setLabelsSaved] = useState(false);

  const loadClients = async () => {
    const res = await api.get('/admin/clients');
    setClients(res.data.clients || []);
  };

  useEffect(() => {
    loadClients().catch(() => {});
    api
      .get('/admin/settings')
      .then((res) => {
        if (res.data.settings?.clients) {
          setLabels((prev) => ({ ...prev, ...res.data.settings.clients }));
        }
      })
      .catch(() => {});
  }, []);

  const handleSaveLabels = async (e) => {
    e.preventDefault();
    setSavingLabels(true);
    setLabelsSaved(false);
    const normalizedLabels = {
      ...labels,
      card_border_width: labels.card_border_width === '' ? 0 : Math.max(0, Number(labels.card_border_width ?? 1)),
      hover_border_width: labels.hover_border_width === '' ? 0 : Math.max(0, Number(labels.hover_border_width ?? 2)),
      hover_gradient_angle: labels.hover_gradient_angle === '' ? 135 : Number(labels.hover_gradient_angle ?? 135)
    };
    try {
      await api.put('/admin/settings', {
        group: 'clients',
        settings: { clients: normalizedLabels }
      });
      setLabels(normalizedLabels);
      setLabelsSaved(true);
      setTimeout(() => setLabelsSaved(false), 3000);
    } finally {
      setSavingLabels(false);
    }
  };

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

      {/* Page Labels Form */}
      <form onSubmit={handleSaveLabels} className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#202124]">Clients Page Labels</h3>
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#202124]">
              {[
                ['Hero / Heading', 'show_hero'],
                ['Clients Grid', 'show_grid'],
                ['Bottom Caption', 'show_footer']
              ].map(([label, key]) => (
                <label key={key} className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={labels[key] !== false}
                    onChange={(e) => setLabels({ ...labels, [key]: e.target.checked })}
                    className="rounded border-gray-300"
                  />
                  {label}
                </label>
              ))}
            </div>
          </div>
          {labelsSaved && <span className="text-xs font-medium text-[#16A34A]">Labels saved!</span>}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-medium text-[#667085] mb-1">Heading Prefix</label>
            <input
              type="text"
              value={labels.heading_prefix}
              onChange={(e) => setLabels({ ...labels, heading_prefix: e.target.value })}
              placeholder="OUR"
              className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3 py-2 text-sm text-[#202124] outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#667085] mb-1">Heading Highlight</label>
            <input
              type="text"
              value={labels.heading_highlight}
              onChange={(e) => setLabels({ ...labels, heading_highlight: e.target.value })}
              placeholder="CLIENTS"
              className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3 py-2 text-sm text-[#202124] outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#667085] mb-1">Breadcrumb Label</label>
            <input
              type="text"
              value={labels.breadcrumb_label}
              onChange={(e) => setLabels({ ...labels, breadcrumb_label: e.target.value })}
              placeholder="CLIENTS"
              className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3 py-2 text-sm text-[#202124] outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#667085] mb-1">Watermark Text</label>
            <input
              type="text"
              value={labels.watermark}
              onChange={(e) => setLabels({ ...labels, watermark: e.target.value })}
              placeholder="CLIENTS"
              className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3 py-2 text-sm text-[#202124] outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#667085] mb-1">Portfolio Caption</label>
            <input
              type="text"
              value={labels.portfolio_label}
              onChange={(e) => setLabels({ ...labels, portfolio_label: e.target.value })}
              placeholder="CLIENT PORTFOLIO"
              className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3 py-2 text-sm text-[#202124] outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#667085] mb-1">Right Caption</label>
            <input
              type="text"
              value={labels.trusted_label}
              onChange={(e) => setLabels({ ...labels, trusted_label: e.target.value })}
              placeholder="TRUSTED PARTNERS"
              className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3 py-2 text-sm text-[#202124] outline-none"
            />
          </div>
        </div>

        {/* Page & Card Appearance */}
        <div className="pt-4 border-t border-[#E5E7EB] space-y-3">
          <h4 className="text-xs font-semibold text-[#202124] uppercase tracking-wider">
            Page &amp; Card Appearance
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              ['Page Background', 'page_bg_color', '#3a3a3c'],
              ['Accent / Highlight', 'accent_color', '#22C55E'],
              ['Card Background', 'card_bg_color', '#171717'],
              ['Card Border', 'card_border_color', '#363636'],
              ['Hover Card BG', 'card_hover_bg_color', '#202020'],
              ['Hover Border', 'card_hover_border_color', '#22C55E']
            ].map(([labelText, key, fallback]) => (
              <div
                key={key}
                className="flex items-center justify-between gap-2 border border-[#E5E7EB] rounded-lg px-3 py-2 bg-[#F9FAFB]"
              >
                <span className="text-xs font-medium text-[#202124]">{labelText}</span>
                <input
                  type="color"
                  value={labels[key] || fallback}
                  onChange={(e) => setLabels({ ...labels, [key]: e.target.value })}
                  className="w-7 h-7 rounded cursor-pointer border-0 bg-transparent shrink-0"
                />
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">Desktop Grid Columns</label>
              <select
                value={labels.grid_columns ?? 7}
                onChange={(e) => setLabels({ ...labels, grid_columns: Number(e.target.value) })}
                className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3 py-2 text-sm text-[#202124] outline-none"
              >
                {[3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n}>{n} Columns</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">Card Min Height (px)</label>
              <input
                type="number"
                min="80"
                max="300"
                value={labels.card_min_height ?? 135}
                onChange={(e) => setLabels({ ...labels, card_min_height: Number(e.target.value) || 135 })}
                className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3 py-2 text-sm text-[#202124] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">Logo Max Height (px)</label>
              <input
                type="number"
                min="24"
                max="180"
                value={labels.logo_max_height ?? 58}
                onChange={(e) => setLabels({ ...labels, logo_max_height: Number(e.target.value) || 58 })}
                className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3 py-2 text-sm text-[#202124] outline-none"
              />
            </div>
          </div>

          {/* Card & Hover Border Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-3.5 rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] space-y-3">
              <div className="text-xs font-semibold text-[#202124]">Default Card Borders</div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-medium text-[#667085] mb-1">Border Sides</label>
                  <select
                    value={labels.card_border_mode || 'right_bottom'}
                    onChange={(e) => setLabels({ ...labels, card_border_mode: e.target.value })}
                    className="w-full bg-white border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-2.5 py-1.5 text-xs text-[#202124] outline-none"
                  >
                    <option value="right_bottom">Right &amp; Bottom Only</option>
                    <option value="all">All 4 Sides</option>
                    <option value="custom">Custom Sides</option>
                    <option value="none">No Border</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-[#667085] mb-1">Thickness (px)</label>
                  <input
                    type="number"
                    min="0"
                    max="6"
                    value={labels.card_border_width ?? 1}
                    onChange={(e) =>
                      setLabels({
                        ...labels,
                        card_border_width: e.target.value === '' ? '' : Math.max(0, Number(e.target.value))
                      })
                    }
                    className="w-full bg-white border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-2.5 py-1.5 text-xs text-[#202124] outline-none"
                  />
                </div>
              </div>
              {labels.card_border_mode === 'custom' && (
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {[
                    ['Top', 'card_border_top'],
                    ['Right', 'card_border_right'],
                    ['Bottom', 'card_border_bottom'],
                    ['Left', 'card_border_left']
                  ].map(([sideLabel, key]) => (
                    <label key={key} className="inline-flex items-center gap-1.5 text-xs text-[#202124] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(labels[key])}
                        onChange={(e) => setLabels({ ...labels, [key]: e.target.checked })}
                        className="rounded border-gray-300"
                      />
                      {sideLabel}
                    </label>
                  ))}
                </div>
              )}
            </div>

            <div className="p-3.5 rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] space-y-3">
              <div className="text-xs font-semibold text-[#202124]">Hover Border (Solid / Linear Gradient)</div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[11px] font-medium text-[#667085] mb-1">Style</label>
                  <select
                    value={labels.hover_border_style || 'solid'}
                    onChange={(e) => setLabels({ ...labels, hover_border_style: e.target.value })}
                    className="w-full bg-white border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-2 py-1.5 text-xs text-[#202124] outline-none"
                  >
                    <option value="solid">Solid Color</option>
                    <option value="gradient">Linear Gradient</option>
                    <option value="none">None</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-[#667085] mb-1">Hover Sides</label>
                  <select
                    value={labels.hover_border_mode || 'right_bottom'}
                    onChange={(e) => setLabels({ ...labels, hover_border_mode: e.target.value })}
                    className="w-full bg-white border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-2 py-1.5 text-xs text-[#202124] outline-none"
                  >
                    <option value="right_bottom">Right &amp; Bottom</option>
                    <option value="all">All 4 Sides</option>
                    <option value="custom">Custom Sides</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-[#667085] mb-1">Width (px)</label>
                  <input
                    type="number"
                    min="0"
                    max="8"
                    value={labels.hover_border_width ?? 2}
                    onChange={(e) =>
                      setLabels({
                        ...labels,
                        hover_border_width: e.target.value === '' ? '' : Math.max(0, Number(e.target.value))
                      })
                    }
                    className="w-full bg-white border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-2 py-1.5 text-xs text-[#202124] outline-none"
                  />
                </div>
              </div>
              {labels.hover_border_mode === 'custom' && (
                <div className="flex flex-wrap items-center gap-3">
                  {[
                    ['Top', 'hover_border_top'],
                    ['Right', 'hover_border_right'],
                    ['Bottom', 'hover_border_bottom'],
                    ['Left', 'hover_border_left']
                  ].map(([sideLabel, key]) => (
                    <label key={key} className="inline-flex items-center gap-1.5 text-xs text-[#202124] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(labels[key])}
                        onChange={(e) => setLabels({ ...labels, [key]: e.target.checked })}
                        className="rounded border-gray-300"
                      />
                      {sideLabel}
                    </label>
                  ))}
                </div>
              )}
              {labels.hover_border_style === 'gradient' && (
                <div className="grid grid-cols-3 gap-2 pt-1">
                  <div className="flex items-center justify-between border border-[#E5E7EB] rounded-lg px-2 py-1 bg-white">
                    <span className="text-[11px] text-[#475467]">Start</span>
                    <input
                      type="color"
                      value={labels.hover_gradient_start || '#22C55E'}
                      onChange={(e) => setLabels({ ...labels, hover_gradient_start: e.target.value })}
                      className="w-6 h-6 cursor-pointer border-0 bg-transparent"
                    />
                  </div>
                  <div className="flex items-center justify-between border border-[#E5E7EB] rounded-lg px-2 py-1 bg-white">
                    <span className="text-[11px] text-[#475467]">End</span>
                    <input
                      type="color"
                      value={labels.hover_gradient_end || '#00D9FF'}
                      onChange={(e) => setLabels({ ...labels, hover_gradient_end: e.target.value })}
                      className="w-6 h-6 cursor-pointer border-0 bg-transparent"
                    />
                  </div>
                  <div>
                    <input
                      type="number"
                      min="0"
                      max="360"
                      value={labels.hover_gradient_angle ?? 135}
                      onChange={(e) =>
                        setLabels({
                          ...labels,
                          hover_gradient_angle: e.target.value === '' ? '' : Number(e.target.value)
                        })
                      }
                      placeholder="Angle°"
                      title="Gradient Angle (deg)"
                      className="w-full h-full bg-white border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-2 py-1 text-xs text-[#202124] outline-none"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={savingLabels}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#22C55E] hover:bg-[#16A34A] text-white transition disabled:opacity-60"
        >
          <Save className="w-3.5 h-3.5" />
          {savingLabels ? 'Saving...' : 'Save Page Settings'}
        </button>
      </form>

      <form onSubmit={handleAdd} className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl p-6 shadow-xs grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <div>
          <label className="block text-sm font-medium text-[#202124] mb-1.5">Client Name *</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Biman Bangladesh"
            className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3.5 py-2.5 text-[#202124] text-sm outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#202124] mb-1.5">Category</label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="e.g. Aviation"
            className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3.5 py-2.5 text-[#202124] text-sm outline-none"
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
          className="flex items-center justify-center gap-2 bg-[#22C55E] hover:bg-[#16A34A] text-white px-4 py-2.5 rounded-lg text-sm font-medium"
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
