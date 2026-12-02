import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Plus, Edit2, Trash2, Globe, FileText, X, ExternalLink, Save, Monitor, Tablet, Smartphone } from 'lucide-react';
import { Puck } from '@puckeditor/core';
import api from '../../services/api';
import { puckConfig } from '../../components/puck/puckConfig';
import TiptapEditor from '../../components/TiptapEditor';

const EMPTY_PUCK_DATA = {
  root: { props: {} },
  content: [],
  zones: {}
};

export default function Pages() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [editorMode, setEditorMode] = useState('puck'); // 'puck' | 'tiptap'
  const [viewport, setViewport] = useState('desktop'); // 'desktop' | 'tablet' | 'mobile'
  const [legacyBody, setLegacyBody] = useState('');
  const [puckData, setPuckData] = useState(EMPTY_PUCK_DATA);
  const puckDataRef = useRef(EMPTY_PUCK_DATA);
  const [form, setForm] = useState({
    title: '',
    slug: '',
    excerpt: '',
    status: 'draft',
    meta_title: '',
    meta_description: ''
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
            meta_description: ''
          });
          setPuckData(EMPTY_PUCK_DATA);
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
      meta_description: ''
    });
    setPuckData(EMPTY_PUCK_DATA);
  };

  const openEdit = async (page) => {
    const res = await api.get(`/admin/pages/${page.id}`);
    const p = res.data.page;
    const puckSection = p.sections?.find((s) => s.section_type === 'puck');

    setEditing(p.id);
    setForm({
      title: p.title || '',
      slug: p.slug || '',
      excerpt: p.excerpt || '',
      status: p.status || 'draft',
      meta_title: p.meta_title || '',
      meta_description: p.meta_description || ''
    });

    if (puckSection?.content && Array.isArray(puckSection.content.content)) {
      setEditorMode('puck');
      setPuckData(puckSection.content);
      puckDataRef.current = puckSection.content;
      setLegacyBody('');
    } else {
      const legacyHtml = p.sections?.[0]?.content?.body || '';
      setEditorMode(legacyHtml ? 'tiptap' : 'puck');
      setLegacyBody(legacyHtml);
      setPuckData(EMPTY_PUCK_DATA);
      puckDataRef.current = EMPTY_PUCK_DATA;
    }
  };

  const handleSave = async (targetStatus) => {
    if (!form.title.trim()) {
      alert('Please enter a Page Title before saving.');
      return;
    }
    setSaving(true);
    try {
      const finalStatus = targetStatus || form.status;
      const payload = {
        title: form.title,
        slug: form.slug || form.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        excerpt: form.excerpt,
        status: finalStatus,
        meta_title: form.meta_title,
        meta_description: form.meta_description,
        sections:
          editorMode === 'puck'
            ? [
                {
                  section_type: 'puck',
                  section_title: form.title,
                  content: puckDataRef.current,
                  sort_order: 0,
                  is_visible: true
                }
              ]
            : [
                {
                  section_type: 'rich_text',
                  section_title: form.title,
                  content: { body: legacyBody },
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
    } finally {
      setSaving(false);
    }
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

  if (editing !== null) {
    return (
      <div className="fixed inset-0 z-50 bg-white flex flex-col">
        <div className="border-b border-[#E5E7EB] bg-white px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 flex-1 min-w-0">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="p-2 rounded-lg border border-[#E5E7EB] text-[#667085] hover:text-[#202124] hover:bg-[#F5F6F8]"
              title="Back to Pages Manager"
            >
              <X className="w-4 h-4" />
            </button>
            <input
              type="text"
              placeholder="Page Title *"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#ED1725] rounded-lg px-3 py-1.5 text-[#202124] text-sm font-medium outline-none w-48 sm:w-64"
            />
            <div className="flex items-center bg-[#F5F6F8] border border-[#E5E7EB] rounded-lg px-2.5 py-1.5 text-xs text-[#667085]">
              <span>/</span>
              <input
                type="text"
                placeholder="page-slug"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                className="bg-transparent text-[#202124] outline-none ml-1 w-32 sm:w-40"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            {editorMode === 'puck' && (
              <div className="hidden sm:flex items-center bg-[#F5F6F8] border border-[#E5E7EB] rounded-lg p-0.5 mr-2">
                <button
                  type="button"
                  onClick={() => setViewport('desktop')}
                  className={`p-1.5 rounded-md ${viewport === 'desktop' ? 'bg-white shadow-xs text-[#ED1725]' : 'text-[#667085]'}`}
                  title="Desktop Preview"
                >
                  <Monitor className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewport('tablet')}
                  className={`p-1.5 rounded-md ${viewport === 'tablet' ? 'bg-white shadow-xs text-[#ED1725]' : 'text-[#667085]'}`}
                  title="Tablet Preview"
                >
                  <Tablet className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewport('mobile')}
                  className={`p-1.5 rounded-md ${viewport === 'mobile' ? 'bg-white shadow-xs text-[#ED1725]' : 'text-[#667085]'}`}
                  title="Mobile Preview"
                >
                  <Smartphone className="w-4 h-4" />
                </button>
              </div>
            )}
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave('draft')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#F5F6F8] text-[#202124] text-xs sm:text-sm font-medium disabled:opacity-50"
            >
              <Save className="w-3.5 h-3.5" />
              Save Draft
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave('published')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#ED1725] hover:bg-[#CB1220] text-white text-xs sm:text-sm font-medium disabled:opacity-50"
            >
              <Globe className="w-3.5 h-3.5" />
              {saving ? 'Saving...' : 'Publish'}
            </button>
          </div>
        </div>

        <div className="flex-1 min-h-0">
          {editorMode === 'puck' ? (
            <div className="h-full w-full overflow-auto bg-[#F3F4F6]">
              <div
                className="mx-auto h-full transition-all duration-200"
                style={{
                  maxWidth: viewport === 'mobile' ? '390px' : viewport === 'tablet' ? '768px' : '100%'
                }}
              >
                <Puck
                  key={editing}
                  config={puckConfig}
                  data={puckData}
                  onChange={(data) => {
                    puckDataRef.current = data;
                  }}
                  onPublish={() => handleSave('published')}
                  iframe={{ enabled: false }}
                />
              </div>
            </div>
          ) : (
            <div className="h-full overflow-y-auto p-6 max-w-5xl mx-auto space-y-4">
              <div className="flex items-center justify-between bg-amber-50 border border-amber-200 rounded-lg px-4 py-2.5 text-xs text-amber-800">
                <span>Editing legacy HTML page in <strong>Tiptap Rich Text Editor</strong>.</span>
                <button
                  type="button"
                  onClick={() => setEditorMode('puck')}
                  className="px-3 py-1 rounded bg-white border border-amber-300 font-semibold hover:bg-amber-100"
                >
                  Switch to Puck Visual Builder
                </button>
              </div>
              <TiptapEditor value={legacyBody} onChange={setLegacyBody} />
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#202124]">Pages Manager</h2>
          <p className="text-sm text-[#667085] mt-1">Create, edit, publish, and manage website pages visually.</p>
        </div>
        <button
          onClick={openNew}
          className="inline-flex items-center gap-2 bg-[#ED1725] hover:bg-[#CB1220] text-white px-4 py-2.5 rounded-lg text-sm font-medium"
        >
          <Plus className="w-4 h-4" /> New Page
        </button>
      </div>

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
                  <button onClick={() => openEdit(p)} className="text-[#667085] hover:text-[#202124] p-1.5" title="Edit in Visual Builder">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(p.id)} className="text-[#DC2626] hover:bg-red-50 rounded p-1.5" title="Delete Page">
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
