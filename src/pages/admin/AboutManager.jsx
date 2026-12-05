import { useEffect, useState } from 'react';
import { Save, RotateCcw, Upload, ExternalLink, CheckCircle2, AlertCircle, Plus, Trash2 } from 'lucide-react';
import api from '../../services/api';
import { getMediaUrl } from '../../utils/mediaUrl';

const TABS = [
  { id: 'hero', label: 'Hero Settings' },
  { id: 'who_we_are', label: 'Who We Are' },
  { id: 'what_we_do', label: 'What We Do' },
  { id: 'general', label: 'General Settings' }
];

const ICON_OPTIONS = ['Target', 'Lightbulb', 'Award', 'Users', 'Shield', 'Zap'];

export default function AboutManager() {
  const [activeTab, setActiveTab] = useState('hero');
  const [form, setForm] = useState(null);
  const [defaults, setDefaults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    api
      .get('/admin/pages/about')
      .then((res) => {
        setForm(res.data.about);
        setDefaults(res.data.defaults);
      })
      .catch(() => setStatus({ type: 'error', message: 'Failed to load About Us settings' }))
      .finally(() => setLoading(false));
  }, []);

  const updateSection = (section, key, value) => {
    setForm((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }));
  };

  const handleUpload = async (e, section, key) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('image', file);
    try {
      const res = await api.post('/admin/pages/about/upload', fd, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      updateSection(section, key, res.data.url);
      setStatus({ type: 'success', message: 'Image uploaded. Click Save Changes to apply.' });
    } catch (err) {
      setStatus({ type: 'error', message: err.response?.data?.message || 'Upload failed' });
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setStatus({ type: '', message: '' });
    try {
      const res = await api.put('/admin/pages/about', { about: form });
      setForm(res.data.about);
      setStatus({ type: 'success', message: 'About Us settings saved successfully.' });
    } catch (err) {
      setStatus({ type: 'error', message: err.response?.data?.message || 'Save failed' });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    if (defaults) {
      setForm(defaults);
      setStatus({ type: 'success', message: 'Reset to default values. Click Save Changes to apply.' });
    }
  };

  if (loading || !form) {
    return <div className="p-6 text-sm text-gray-500">Loading About Us Manager...</div>;
  }

  const renderBlockEditor = (sectionKey, title) => {
    const sec = form[sectionKey];
    const paragraphs = Array.isArray(sec.paragraphs) ? sec.paragraphs : [];
    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 cursor-pointer">
            <input
              type="checkbox"
              checked={sec.visible !== false}
              onChange={(e) => updateSection(sectionKey, 'visible', e.target.checked)}
              className="rounded border-gray-300 text-[#22C55E]"
            />
            Visible
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Heading</label>
            <input
              type="text"
              value={sec.heading || ''}
              onChange={(e) => updateSection(sectionKey, 'heading', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Icon</label>
            <select
              value={sec.icon || 'Target'}
              onChange={(e) => updateSection(sectionKey, 'icon', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            >
              {ICON_OPTIONS.map((ic) => (
                <option key={ic} value={ic}>{ic}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Text Color</label>
            <input
              type="color"
              value={sec.text_color || '#FFFFFF'}
              onChange={(e) => updateSection(sectionKey, 'text_color', e.target.value)}
              className="h-10 w-20 border border-gray-300 rounded cursor-pointer"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Icon / Accent Color</label>
            <input
              type="color"
              value={sec.icon_color || '#22C55E'}
              onChange={(e) => updateSection(sectionKey, 'icon_color', e.target.value)}
              className="h-10 w-20 border border-gray-300 rounded cursor-pointer"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Section Order</label>
            <input
              type="number"
              min="1"
              max="2"
              value={sec.order || 1}
              onChange={(e) => updateSection(sectionKey, 'order', Number(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Custom Image (optional, replaces icon)</label>
            <div className="flex items-center gap-3">
              <label className="inline-flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg text-sm cursor-pointer hover:bg-gray-50">
                <Upload className="w-4 h-4" />
                Upload Image
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="hidden"
                  onChange={(e) => handleUpload(e, sectionKey, 'image_url')}
                />
              </label>
              {sec.image_url && (
                <button
                  type="button"
                  onClick={() => updateSection(sectionKey, 'image_url', '')}
                  className="text-xs text-red-600 hover:underline"
                >
                  Use Icon
                </button>
              )}
            </div>
            {sec.image_url && (
              <img src={getMediaUrl(sec.image_url)} alt="Preview" className="mt-2 h-16 w-16 rounded-full object-cover border" />
            )}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-700">Paragraphs</label>
            <button
              type="button"
              onClick={() => updateSection(sectionKey, 'paragraphs', [...paragraphs, ''])}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#22C55E] hover:underline"
            >
              <Plus className="w-3.5 h-3.5" /> Add Paragraph
            </button>
          </div>
          <div className="space-y-2">
            {paragraphs.map((p, idx) => (
              <div key={idx} className="flex gap-2">
                <textarea
                  rows={2}
                  value={p}
                  onChange={(e) => {
                    const next = [...paragraphs];
                    next[idx] = e.target.value;
                    updateSection(sectionKey, 'paragraphs', next);
                  }}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
                <button
                  type="button"
                  onClick={() => updateSection(sectionKey, 'paragraphs', paragraphs.filter((_, i) => i !== idx))}
                  className="p-2 text-gray-400 hover:text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">About Us Manager</h1>
          <p className="text-sm text-gray-500">Manage Hero, Who We Are, What We Do, and SEO settings.</p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="/about"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <ExternalLink className="w-4 h-4" /> Preview Page
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <RotateCcw className="w-4 h-4" /> Reset
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#22C55E] text-white rounded-lg text-sm font-medium hover:bg-[#16A34A] disabled:opacity-60"
          >
            <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>

      {status.message && (
        <div
          className={`flex items-center gap-2 px-4 py-3 rounded-lg text-sm ${
            status.type === 'error' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'
          }`}
        >
          {status.type === 'error' ? <AlertCircle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
          {status.message}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-3 bg-white border border-gray-200 rounded-xl p-3 space-y-1 h-fit">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition ${
                activeTab === t.id ? 'bg-[#22C55E] text-white' : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="lg:col-span-9 bg-white border border-gray-200 rounded-xl p-6">
          {activeTab === 'hero' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Hero Settings</h2>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.about_hero.visible !== false}
                    onChange={(e) => updateSection('about_hero', 'visible', e.target.checked)}
                    className="rounded border-gray-300 text-[#22C55E]"
                  />
                  Enable Hero
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Heading First Line</label>
                  <input
                    type="text"
                    value={form.about_hero.heading_first || ''}
                    onChange={(e) => updateSection('about_hero', 'heading_first', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Heading Second Line</label>
                  <input
                    type="text"
                    value={form.about_hero.heading_second || ''}
                    onChange={(e) => updateSection('about_hero', 'heading_second', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label>
                  <input
                    type="text"
                    value={form.about_hero.subtitle || ''}
                    onChange={(e) => updateSection('about_hero', 'subtitle', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Hero Height</label>
                  <input
                    type="text"
                    value={form.about_hero.height || '400px'}
                    onChange={(e) => updateSection('about_hero', 'height', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Background Position X / Y</label>
                  <div className="flex gap-2">
                    <select
                      value={form.about_hero.background_position_x || 'right'}
                      onChange={(e) => updateSection('about_hero', 'background_position_x', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    >
                      <option value="left">Left</option>
                      <option value="center">Center</option>
                      <option value="right">Right</option>
                    </select>
                    <select
                      value={form.about_hero.background_position_y || 'center'}
                      onChange={(e) => updateSection('about_hero', 'background_position_y', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    >
                      <option value="top">Top</option>
                      <option value="center">Center</option>
                      <option value="bottom">Bottom</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Heading / Accent / Subtitle Colors</label>
                  <div className="flex gap-3">
                    <input
                      type="color"
                      title="Heading Color"
                      value={form.about_hero.heading_color || '#FFFFFF'}
                      onChange={(e) => updateSection('about_hero', 'heading_color', e.target.value)}
                      className="h-10 w-14 border border-gray-300 rounded cursor-pointer"
                    />
                    <input
                      type="color"
                      title="Accent Color"
                      value={form.about_hero.accent_color || '#22C55E'}
                      onChange={(e) => updateSection('about_hero', 'accent_color', e.target.value)}
                      className="h-10 w-14 border border-gray-300 rounded cursor-pointer"
                    />
                    <input
                      type="color"
                      title="Subtitle Color"
                      value={form.about_hero.subtitle_color || '#FFFFFF'}
                      onChange={(e) => updateSection('about_hero', 'subtitle_color', e.target.value)}
                      className="h-10 w-14 border border-gray-300 rounded cursor-pointer"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-6">
                  <input
                    type="checkbox"
                    id="diagAccent"
                    checked={form.about_hero.show_diagonal_accent !== false}
                    onChange={(e) => updateSection('about_hero', 'show_diagonal_accent', e.target.checked)}
                    className="rounded border-gray-300 text-[#22C55E]"
                  />
                  <label htmlFor="diagAccent" className="text-sm font-medium text-gray-700">
                    Show Red Diagonal Accent
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Hero Background Image</label>
                <div className="flex items-center gap-3 mb-3">
                  <label className="inline-flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg text-sm cursor-pointer hover:bg-gray-50">
                    <Upload className="w-4 h-4" />
                    Upload / Replace Image
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="hidden"
                      onChange={(e) => handleUpload(e, 'about_hero', 'background_image')}
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => updateSection('about_hero', 'background_image', '/assets/about-defaults/about-hero.png')}
                    className="text-xs text-red-600 hover:underline"
                  >
                    Reset Default
                  </button>
                </div>
                {form.about_hero.background_image && (
                  <img
                    src={getMediaUrl(form.about_hero.background_image)}
                    alt="About Hero Preview"
                    className="w-full h-40 object-cover rounded-lg border border-gray-200 bg-black"
                  />
                )}
              </div>
            </div>
          )}

          {activeTab === 'who_we_are' && renderBlockEditor('who_we_are', 'Who We Are Settings')}
          {activeTab === 'what_we_do' && renderBlockEditor('what_we_do', 'What We Do Settings')}

          {activeTab === 'general' && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-gray-900">General & SEO Settings</h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">SEO Title</label>
                <input
                  type="text"
                  value={form.general.seo_title || ''}
                  onChange={(e) => updateSection('general', 'seo_title', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Meta Description</label>
                <textarea
                  rows={2}
                  value={form.general.meta_description || ''}
                  onChange={(e) => updateSection('general', 'meta_description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Page Background Color</label>
                  <input
                    type="color"
                    value={form.general.background_color || '#000000'}
                    onChange={(e) => updateSection('general', 'background_color', e.target.value)}
                    className="h-10 w-20 border border-gray-300 rounded cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Content Max Width</label>
                  <input
                    type="text"
                    value={form.general.content_width || '1200px'}
                    onChange={(e) => updateSection('general', 'content_width', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Section Spacing (px)</label>
                  <input
                    type="number"
                    value={form.general.section_spacing ?? 64}
                    onChange={(e) => updateSection('general', 'section_spacing', Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
