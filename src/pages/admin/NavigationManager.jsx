import { useEffect, useState } from 'react';
import { Plus, Trash2, Compass, Edit2, ArrowUp, ArrowDown, X, CornerDownRight, FileText, Save } from 'lucide-react';
import api from '../../services/api';

const EMPTY_FORM = {
  parent_id: '',
  label: '',
  url: '',
  menu_location: 'header',
  target: '_self',
  is_active: 1
};

export default function NavigationManager() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [pageModal, setPageModal] = useState(null);
  const [savingPage, setSavingPage] = useState(false);

  const openSubmenuPageEditor = async (sub) => {
    const slug = (sub.url || '').replace(/^\/+/, '').trim();
    if (!slug) return;
    try {
      const res = await api.get('/admin/pages');
      const existing = (res.data.pages || []).find((p) => p.slug === slug);
      if (existing) {
        setPageModal({
          id: existing.id,
          slug: existing.slug,
          title: existing.title || sub.label,
          subtitle: existing.subtitle || '',
          content: existing.content || '',
          status: existing.status || 'published'
        });
      } else {
        setPageModal({
          id: null,
          slug,
          title: sub.label,
          subtitle: '',
          content: '',
          status: 'published'
        });
      }
    } catch {
      setPageModal({
        id: null,
        slug,
        title: sub.label,
        subtitle: '',
        content: '',
        status: 'published'
      });
    }
  };

  const handleSaveSubmenuPage = async (e) => {
    e.preventDefault();
    if (!pageModal || savingPage) return;
    setSavingPage(true);
    try {
      const payload = {
        title: pageModal.title,
        slug: pageModal.slug,
        subtitle: pageModal.subtitle,
        content: pageModal.content,
        status: pageModal.status || 'published'
      };
      if (pageModal.id) {
        await api.put(`/admin/pages/${pageModal.id}`, payload);
      } else {
        await api.post('/admin/pages', payload);
      }
      setPageModal(null);
    } finally {
      setSavingPage(false);
    }
  };

  const load = async () => {
    const res = await api.get('/admin/navigation');
    setItems(res.data.items || []);
  };

  useEffect(() => {
    load().catch(() => {});
  }, []);

  const mainMenus = items.filter((it) => !it.parent_id && it.id !== editingId);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.label.trim() || !form.url.trim()) return;
    const payload = {
      ...form,
      parent_id: form.parent_id ? Number(form.parent_id) : null
    };
    if (editingId) {
      await api.put(`/admin/navigation/${editingId}`, payload);
      setEditingId(null);
    } else {
      await api.post('/admin/navigation', { ...payload, sort_order: items.length });
    }
    setForm(EMPTY_FORM);
    load();
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setForm({
      parent_id: item.parent_id ? String(item.parent_id) : '',
      label: item.label || '',
      url: item.url || '',
      menu_location: item.menu_location || 'header',
      target: item.target || '_self',
      is_active: item.is_active ?? 1
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this navigation item?')) return;
    await api.delete(`/admin/navigation/${id}`);
    if (editingId === id) handleCancelEdit();
    load();
  };

  const handleMove = async (list, index, direction) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= list.length) return;
    const a = list[index];
    const b = list[targetIdx];
    await Promise.all([
      api.put(`/admin/navigation/${a.id}`, { ...a, sort_order: b.sort_order ?? targetIdx }),
      api.put(`/admin/navigation/${b.id}`, { ...b, sort_order: a.sort_order ?? index })
    ]);
    load();
  };

  const topLevel = items.filter((it) => !it.parent_id);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#202124]">Navigation Manager</h2>
        <p className="text-sm text-[#667085] mt-1">
          Manage header and footer menus, add multiple submenus, edit, and reorder.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl p-6 shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-end"
      >
        <div>
          <label className="block text-sm font-medium text-[#202124] mb-1.5">Parent Menu</label>
          <select
            value={form.parent_id}
            onChange={(e) => setForm({ ...form, parent_id: e.target.value })}
            className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3 py-2.5 text-sm text-[#202124] outline-none"
          >
            <option value="">None (Main Menu)</option>
            {mainMenus.map((m) => (
              <option key={m.id} value={m.id}>
                ↳ {m.label} ({m.menu_location})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#202124] mb-1.5">Label *</label>
          <input
            type="text"
            required
            value={form.label}
            onChange={(e) => setForm({ ...form, label: e.target.value })}
            placeholder="e.g. About Us"
            className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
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
            className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#202124] mb-1.5">Location</label>
          <select
            value={form.menu_location}
            onChange={(e) => setForm({ ...form, menu_location: e.target.value })}
            className="w-full bg-[#FFFFFF] border border-[#E5E7EB] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
          >
            <option value="header">Header</option>
            <option value="footer">Footer</option>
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

        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#22C55E] hover:bg-[#16A34A] text-white px-4 py-2.5 rounded-lg text-sm font-medium cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            {editingId ? 'Update' : 'Add Link'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={handleCancelEdit}
              className="p-2.5 border border-[#E5E7EB] rounded-lg text-gray-600 hover:bg-gray-50"
              title="Cancel edit"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </form>

      <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl divide-y divide-[#E5E7EB]">
        {topLevel.map((item, idx) => {
          const children = items.filter((c) => c.parent_id === item.id);
          return (
            <div key={item.id}>
              <div className="px-6 py-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <Compass className="w-4 h-4 text-[#22C55E] shrink-0" />
                  <div className="min-w-0">
                    <div className="font-medium text-[#202124] text-sm truncate">{item.label}</div>
                    <div className="text-xs text-[#667085] truncate">
                      {item.url} • {item.menu_location} • {item.target}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleMove(topLevel, idx, -1)}
                    disabled={idx === 0}
                    className="p-1.5 text-gray-500 hover:text-gray-900 disabled:opacity-30"
                    title="Move Up"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMove(topLevel, idx, 1)}
                    disabled={idx === topLevel.length - 1}
                    className="p-1.5 text-gray-500 hover:text-gray-900 disabled:opacity-30"
                    title="Move Down"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleEdit(item)}
                    className="p-1.5 text-gray-500 hover:text-[#22C55E]"
                    title="Edit"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="p-1.5 text-gray-500 hover:text-red-600"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {children.map((sub, sIdx) => (
                <div
                  key={sub.id}
                  className="pl-12 pr-6 py-3 bg-gray-50/70 border-t border-[#E5E7EB] flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <CornerDownRight className="w-4 h-4 text-gray-400 shrink-0" />
                    <div className="min-w-0">
                      <div className="font-medium text-[#202124] text-sm truncate">{sub.label}</div>
                      <div className="text-xs text-[#667085] truncate">
                        {sub.url} • submenu • {sub.target}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleMove(children, sIdx, -1)}
                      disabled={sIdx === 0}
                      className="p-1.5 text-gray-500 hover:text-gray-900 disabled:opacity-30"
                      title="Move Up"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMove(children, sIdx, 1)}
                      disabled={sIdx === children.length - 1}
                      className="p-1.5 text-gray-500 hover:text-gray-900 disabled:opacity-30"
                      title="Move Down"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                    {sub.url?.startsWith('/') && (
                      <button
                        type="button"
                        onClick={() => openSubmenuPageEditor(sub)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-[#22C55E]/10 text-[#16A34A] hover:bg-[#22C55E]/20 transition"
                        title="Edit Submenu Page Content"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        Edit Page
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleEdit(sub)}
                      className="p-1.5 text-gray-500 hover:text-[#22C55E]"
                      title="Edit"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(sub.id)}
                      className="p-1.5 text-gray-500 hover:text-red-600"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          );
        })}

        {items.length === 0 && (
          <div className="p-8 text-center text-sm text-[#667085]">No navigation items yet.</div>
        )}
      </div>

      {/* Submenu Page Editor Modal */}
      {pageModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveSubmenuPage}
            className="w-full max-w-2xl bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-[#E5E7EB] flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-[#202124]">
                  Submenu Page Editor
                </h3>
                <p className="text-xs text-[#667085]">
                  URL: <span className="font-mono text-[#202124]">/{pageModal.slug}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPageModal(null)}
                className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <div>
                <label className="block text-xs font-medium text-[#202124] mb-1">Page Title *</label>
                <input
                  type="text"
                  required
                  value={pageModal.title}
                  onChange={(e) => setPageModal({ ...pageModal, title: e.target.value })}
                  className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3.5 py-2 text-sm text-[#202124] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#202124] mb-1">Subtitle</label>
                <input
                  type="text"
                  value={pageModal.subtitle}
                  onChange={(e) => setPageModal({ ...pageModal, subtitle: e.target.value })}
                  placeholder="Short page description..."
                  className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3.5 py-2 text-sm text-[#202124] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#202124] mb-1">Page Content (HTML or Text)</label>
                <textarea
                  rows={8}
                  value={pageModal.content}
                  onChange={(e) => setPageModal({ ...pageModal, content: e.target.value })}
                  placeholder="Write the content that will appear on this submenu page..."
                  className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3.5 py-2 text-sm text-[#202124] outline-none font-mono"
                />
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[#E5E7EB] bg-gray-50 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setPageModal(null)}
                className="px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-200 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingPage}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-[#22C55E] hover:bg-[#16A34A] text-white transition disabled:opacity-60"
              >
                <Save className="w-4 h-4" />
                {savingPage ? 'Saving...' : 'Save Page'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
