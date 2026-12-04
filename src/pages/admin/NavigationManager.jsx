import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, Compass, Edit2, ArrowUp, ArrowDown, X, CornerDownRight, FileText, Save } from 'lucide-react';
import api from '../../services/api';
import { useSite } from '../../context/SiteContext';

const EMPTY_FORM = {
  parent_id: '',
  label: '',
  url: '',
  menu_location: 'header',
  target: '_self',
  is_active: 1
};

export default function NavigationManager() {
  const { refreshSite } = useSite();
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [pages, setPages] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [formError, setFormError] = useState('');
  const urlInputRef = useRef(null);
  const [pageModal, setPageModal] = useState(null);
  const [savingPage, setSavingPage] = useState(false);

  const openSubmenuPageEditor = (item) => {
    const slug = (item.url || '').replace(/^\/+/, '');
    if (!slug) return;
    navigate(`/admin/pages?slug=${encodeURIComponent(slug)}&title=${encodeURIComponent(item.label || '')}`);
  };

  useEffect(() => {
    api.get('/admin/pages').then((res) => setPages(res.data.pages || [])).catch(() => {});
  }, []);

  const renderPageAction = (navItem) => {
    if (!navItem.url || !navItem.url.startsWith('/')) return null;
    const cleanSlug = navItem.url.replace(/^\/+/, '').toLowerCase();
    const label = (navItem.label || '').toLowerCase();

    let builtinPath = null;
    if (navItem.url === '/' || label.includes('home')) builtinPath = '/admin/homepage';
    else if (label.includes('about')) builtinPath = '/admin/about';
    else if (label.includes('client') || label.includes('partner')) builtinPath = '/admin/clients';
    else if (label.includes('contact')) builtinPath = '/admin/settings?tab=contact';

    const existingPage = pages.find((p) => (p.slug || '').toLowerCase() === cleanSlug);
    const exists = Boolean(builtinPath || existingPage);

    return (
      <button
        type="button"
        onClick={() => {
          if (builtinPath) navigate(builtinPath);
          else openSubmenuPageEditor(navItem);
        }}
        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium transition ${
          exists
            ? 'bg-[#22C55E]/10 text-[#16A34A] hover:bg-[#22C55E]/20'
            : 'bg-blue-50 text-[#2563EB] hover:bg-blue-100'
        }`}
        title={exists ? 'Edit Page' : 'Create Page'}
      >
        {exists ? <FileText className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
        {exists ? 'Edit Page' : 'Create Page'}
      </button>
    );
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
    setFormError('');
    if (!form.label.trim() || !form.url.trim()) return;

    const cleanUrl = form.url.trim().toLowerCase();
    const dup = items.find((it) => (it.url || '').trim().toLowerCase() === cleanUrl && it.id !== editingId);
    if (dup) {
      const parent = dup.parent_id ? items.find((p) => p.id === dup.parent_id) : null;
      const locationName = parent ? `${parent.label} > ${dup.label}` : dup.label;
      const msg = `This URL (${form.url.trim()}) already exists under "${locationName}". Please enter a different URL.`;
      setFormError(msg);
      if (urlInputRef.current) {
        urlInputRef.current.setCustomValidity(msg);
        urlInputRef.current.reportValidity();
      }
      return;
    }

    const payload = {
      ...form,
      parent_id: form.parent_id ? Number(form.parent_id) : null
    };
    try {
      if (editingId) {
        await api.put(`/admin/navigation/${editingId}`, payload);
        setEditingId(null);
      } else {
        await api.post('/admin/navigation', { ...payload, sort_order: items.length });
      }
      setForm(EMPTY_FORM);
      await load();
      refreshSite?.();
    } catch (err) {
      setFormError(err.response?.data?.message || 'Failed to save navigation item.');
    }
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
            ref={urlInputRef}
            type="text"
            required
            value={form.url}
            onChange={(e) => {
              setForm({ ...form, url: e.target.value });
              e.target.setCustomValidity('');
              if (formError) setFormError('');
            }}
            placeholder="/about or https://..."
            className={`w-full bg-[#FFFFFF] border rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none ${
              formError ? 'border-[#DC2626] focus:border-[#DC2626]' : 'border-[#E5E7EB] focus:border-[#22C55E]'
            }`}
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

      <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl divide-y divide-[#E5E7EB] overflow-hidden">
        <div className="px-6 py-3 bg-[#F9FAFB] grid grid-cols-12 items-center text-xs font-semibold text-[#667085] uppercase tracking-wider">
          <span className="col-span-5">Page Title</span>
          <span className="col-span-4 text-left">Slug / URL</span>
          <span className="col-span-3 text-right">Actions</span>
        </div>
        {topLevel.map((item, idx) => {
          const children = items.filter((c) => c.parent_id === item.id);
          return (
            <div key={item.id}>
              <div className="px-6 py-4 grid grid-cols-12 items-center gap-4">
                <div className="col-span-5 flex items-center gap-3 min-w-0">
                  <Compass className="w-4 h-4 text-[#22C55E] shrink-0" />
                  <div className="min-w-0">
                    <div className="font-medium text-[#202124] text-sm truncate">{item.label}</div>
                    <div className="text-xs text-[#667085] truncate">
                      {item.menu_location} • {item.target}
                    </div>
                  </div>
                </div>
                <div className="col-span-4 text-sm text-[#667085] truncate">{item.url}</div>
                <div className="col-span-3 flex items-center justify-end gap-1.5 shrink-0">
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
                  {renderPageAction(item)}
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
                  className="pl-12 pr-6 py-3 bg-gray-50/70 border-t border-[#E5E7EB] grid grid-cols-12 items-center gap-4"
                >
                  <div className="col-span-5 flex items-center gap-2.5 min-w-0">
                    <CornerDownRight className="w-4 h-4 text-gray-400 shrink-0" />
                    <div className="min-w-0">
                      <div className="font-medium text-[#202124] text-sm truncate">{sub.label}</div>
                      <div className="text-xs text-[#667085] truncate">
                        submenu • {sub.target}
                      </div>
                    </div>
                  </div>
                  <div className="col-span-4 text-sm text-[#667085] truncate">{sub.url}</div>
                  <div className="col-span-3 flex items-center justify-end gap-1.5 shrink-0">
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
                    {renderPageAction(sub)}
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
            className="w-full max-w-4xl bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl shadow-2xl overflow-hidden"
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
                <label className="block text-xs font-medium text-[#202124] mb-1">Page Content</label>
                <SummernoteEditor
                  value={pageModal.content}
                  onChange={(html) => setPageModal((prev) => ({ ...prev, content: html }))}
                  placeholder="Write the content that will appear on this page..."
                  height={280}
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
