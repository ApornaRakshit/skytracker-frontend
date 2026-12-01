import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Plus, Edit2, Trash2, Globe, FileText, X, ExternalLink } from 'lucide-react';
import api from '../../services/api';
import SummernoteEditor from '../../components/SummernoteEditor';

export default function Pages() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    title: '',
    slug: '',
    excerpt: '',
    status: 'draft',
    meta_title: '',
    meta_description: '',
    body: ''
  });

  const loadPages = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/pages');
      const list = res.data.pages || [];
      setPages(list);

      const targetSlug = searchParams.get('slug');
      if (targetSlug) {
        const existing = list.find((p) => p.slug === targetSlug);
        if (existing) {
          await openEdit(existing);
        } else {
          setEditing('new');
          setForm({
            title: searchParams.get('title') || '',
            slug: targetSlug,
            excerpt: '',
            status: 'published',
            meta_title: '',
            meta_description: '',
            body: ''
          });
        }
        setSearchParams({}, { replace: true });
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPages();
  }, []);

  const openNew = () => {
    setEditing('new');
    setForm({
      title: '',
      slug: '',
      excerpt: '',
      status: 'draft',
      meta_title: '',
      meta_description: '',
      body: ''
    });
  };

  const openEdit = async (page) => {
    const res = await api.get(`/admin/pages/${page.id}`);
    const p = res.data.page;
    const firstSection = p.sections?.[0]?.content?.body || '';
    setEditing(p.id);
    setForm({
      title: p.title || '',
      slug: p.slug || '',
      excerpt: p.excerpt || '',
      status: p.status || 'draft',
      meta_title: p.meta_title || '',
      meta_description: p.meta_description || '',
      body: firstSection
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const payload = {
      title: form.title,
      slug: form.slug || form.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      excerpt: form.excerpt,
      status: form.status,
      meta_title: form.meta_title,
      meta_description: form.meta_description,
      sections: [
        {
          section_type: 'rich_text',
          section_title: form.title,
          content: { body: form.body },
          sort_order: 0,
          is_visible: true
        }
      ]
    };

    if (editing === 'new') {
      await api.post('/admin/pages', payload);
    } else {
      await api.put(`/admin/pages/${editing}`, payload);
    }
    setEditing(null);
    loadPages();
  };

  const toggleStatus = async (page) => {
    const next = page.status === 'published' ? 'draft' : 'published';
    await api.patch(`/admin/pages/${page.id}/status`, { status: next });
    loadPages();
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this page?')) return;
    await api.delete(`/admin/pages/${id}`);
    loadPages();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#202124]">Pages Manager</h2>
          <p className="text-sm text-[#667085] mt-1">Create, edit, publish, and manage website pages.</p>
        </div>
        <button
          onClick={openNew}
          className="inline-flex items-center gap-2 bg-[#ED1725] hover:bg-[#CB1220] text-white px-4 py-2.5 rounded-lg text-sm font-medium"
        >
          <Plus className="w-4 h-4" /> New Page
        </button>
      </div>

      {editing && (
        <form onSubmit={handleSave} className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-[#202124]">{editing === 'new' ? 'Create Page' : 'Edit Page'}</h3>
            <button type="button" onClick={() => setEditing(null)} className="text-[#667085] hover:text-[#202124]">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#202124] mb-1.5">Page Title *</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#ED1725] rounded-lg px-3.5 py-2.5 text-[#202124] text-sm outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#202124] mb-1.5">Slug *</label>
              <input
                type="text"
                required
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#ED1725] rounded-lg px-3.5 py-2.5 text-[#202124] text-sm outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#202124] mb-1.5">Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full bg-[#FFFFFF] border border-[#E5E7EB] rounded-lg px-3.5 py-2.5 text-[#202124] text-sm outline-none"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#202124] mb-1.5">Excerpt</label>
              <input
                type="text"
                value={form.excerpt}
                onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#ED1725] rounded-lg px-3.5 py-2.5 text-[#202124] text-sm outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-[#202124] mb-1.5">Page Content</label>
            <SummernoteEditor
              value={form.body}
              onChange={(html) => setForm((prev) => ({ ...prev, body: html }))}
              placeholder="Write page content here..."
            />
          </div>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="px-4 py-2 rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] hover:bg-[#F5F6F8] text-[#202124] text-sm font-medium"
            >
              Cancel
            </button>
            <button type="submit" className="px-5 py-2 rounded-lg bg-[#ED1725] hover:bg-[#CB1220] text-white text-sm font-medium">
              Save Page
            </button>
          </div>
        </form>
      )}

      <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl shadow-xs overflow-hidden">
        {loading ? (
          <div className="p-6 text-[#667085] text-sm">Loading pages...</div>
        ) : pages.length === 0 ? (
          <div className="p-8 text-center text-[#667085] text-sm">No pages yet. Click "New Page" to create one.</div>
        ) : (
          <div className="divide-y divide-[#E5E7EB]">
            {pages.map((p) => (
              <div key={p.id} className="flex items-center justify-between p-4 hover:bg-[#F5F6F8]/60 transition">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#ED1725]/10 text-[#ED1725] flex items-center justify-center">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#202124]">{p.title}</div>
                    <div className="text-xs text-[#667085]">/{p.slug}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => toggleStatus(p)}
                    className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full border ${
                      p.status === 'published'
                        ? 'border-green-200 bg-green-50 text-[#16A34A]'
                        : 'border-amber-200 bg-amber-50 text-[#D97706]'
                    }`}
                  >
                    <Globe className="w-3 h-3" />
                    {p.status}
                  </button>
                  <a
                    href={`/${p.slug === 'home' ? '' : p.slug}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#667085] hover:text-[#ED1725] p-1.5"
                    title="View Live Page"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <button onClick={() => openEdit(p)} className="text-[#667085] hover:text-[#202124] p-1.5">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(p.id)} className="text-[#DC2626] hover:bg-red-50 rounded p-1.5">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
