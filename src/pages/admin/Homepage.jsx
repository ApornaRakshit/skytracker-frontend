import { useEffect, useState } from 'react';
import {
  Save,
  RotateCcw,
  Eye,
  Upload,
  CheckCircle2,
  AlertCircle,
  ArrowUp,
  ArrowDown,
  Plus,
  Trash2,
  Edit2
} from 'lucide-react';
import api from '../../services/api';
import { getMediaUrl } from '../../utils/mediaUrl';
import SiteHeader from '../../components/website/SiteHeader';
import Home from '../public/Home';
import SiteFooter from '../../components/website/SiteFooter';

const SECTIONS = [
  { id: 'header', label: 'Header Settings' },
  { id: 'hero', label: 'Hero Settings' },
  { id: 'social', label: 'Social Links' },
  { id: 'background', label: 'Background Settings' },
  { id: 'skyline', label: 'Skyline Settings' },
  { id: 'navigation', label: 'Navigation Settings' },
  { id: 'footer', label: 'Footer Settings' },
  { id: 'about', label: 'About Us Settings' }
];

function SpacingGrid({ label, values, onChange }) {
  const sides = [
    { key: 'top', label: 'Top' },
    { key: 'right', label: 'Right' },
    { key: 'bottom', label: 'Bottom' },
    { key: 'left', label: 'Left' }
  ];

  return (
    <div>
      <label className="block text-xs font-medium text-[#475467] mb-1.5">{label} (px)</label>
      <div className="grid grid-cols-4 gap-2">
        {sides.map((side) => (
          <div key={side.key}>
            <span className="block text-[11px] text-[#667085] mb-0.5">{side.label}</span>
            <input
              type="number"
              value={values[side.key] ?? 0}
              onChange={(e) =>
                onChange(side.key, e.target.value === '' ? 0 : Number(e.target.value))
              }
              className="w-full border border-[#E5E7EB] rounded-lg px-2.5 py-1.5 text-sm"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

const DEFAULT_STATE = {
  header: {
    visible: true,
    logo_url: '',
    logo_width: 44,
    logo_height: 44,
    logo_position: 'left',
    logo_alignment: 'left',
    company_name: 'SKY TRACKER',
    tagline: 'EVENT ACTIVATION | DISTRIBUTION',
    show_tagline: true,
    background_color: '#000000',
    border_color: '#1f1f23'
  },
  hero: {
    visible: true,
    heading: 'WELCOME TO',
    subheading: 'SKY TRACKER',
    tagline: 'Your Brand. Our Commitment.',
    heading_color: '#FFFFFF',
    subheading_color: '#22C55E',
    tagline_color: '#FFFFFF',
    accent_color: '#22C55E',
    font_size: 52,
    font_weight: 800,
    text_align: 'left',
    desktop_text_align: 'left',
    left_offset: '5%',
    vertical_align: 'center',
    show_heading: true,
    show_tagline: true,
    background_color: '#000000',
    background_image: '/assets/homepage-defaults/hero-background.png',
    background_position_x: 'center',
    background_position_y: 'center',
    background_size: 'cover',
    overlay_color: '#000000',
    overlay_opacity: 0.25,
    height: '72vh',
    background_visible: true,
    right_image: '',
    right_image_max_width: 680,
    right_image_max_height: 500,
    right_image_align_x: 'center',
    right_image_align_y: 'bottom',
    right_image_padding_top: 0,
    right_image_padding_right: 0,
    right_image_padding_bottom: 0,
    right_image_padding_left: 0,
    right_image_margin_top: 36,
    right_image_margin_right: 0,
    right_image_margin_bottom: 0,
    right_image_margin_left: 0,
    mobile_image_position: 'after_text_before_buttons',
    mobile_text_align: 'left',
    mobile_right_image_max_width: 360,
    mobile_right_image_max_height: 260,
    mobile_right_image_align_x: 'center',
    mobile_right_image_padding_top: 0,
    mobile_right_image_padding_right: 0,
    mobile_right_image_padding_bottom: 0,
    mobile_right_image_padding_left: 0,
    mobile_right_image_margin_top: 8,
    mobile_right_image_margin_right: 0,
    mobile_right_image_margin_bottom: 8,
    mobile_right_image_margin_left: 0,
    mobile_background_image: '',
    mobile_background_position_x: 'center',
    mobile_background_position_y: 'center',
    mobile_background_size: 'cover'
  },
  social: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
    whatsapp: 'https://whatsapp.com',
    visible: true,
    icon_size: 16,
    order: ['facebook', 'instagram', 'youtube', 'whatsapp']
  },
  skyline: {
    visible: true,
    image_url: '/assets/homepage-defaults/footer-skyline.png',
    height: 110,
    width: '100%',
    alignment: 'center',
    vertical_position: 'bottom',
    background_color: '#000000'
  },
  footer: {
    visible: true,
    copyright_text: 'Sky Tracker Limited © All Rights Reserved',
    description: '',
    background_color: '#22C55E',
    copyright_bg_color: '#000000',
    text_color: '#FFFFFF',
    alignment: 'center',
    show_navigation: true
  }
};

export default function Homepage() {
  const [activeTab, setActiveTab] = useState('header');
  const [form, setForm] = useState(DEFAULT_STATE);
  const [savedForm, setSavedForm] = useState(DEFAULT_STATE);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [previewDevice, setPreviewDevice] = useState('desktop');
  const [status, setStatus] = useState({ type: '', message: '' });

  // Navigation state
  const [navItems, setNavItems] = useState([]);
  const [navForm, setNavForm] = useState({
    label: '',
    url: '',
    menu_location: 'footer',
    target: '_self',
    is_active: 1
  });
  const [editingNavId, setEditingNavId] = useState(null);
  const [aboutForm, setAboutForm] = useState({
    background_color: '#3a3a3c',
    accent_color: '#22C55E',
    leader_image: '',
    leader_first_name: 'Doza',
    leader_last_name: 'Alan',
    quote_1: 'He believes that Event and Communication are the most powerful marketing tool for any organization.',
    quote_2: '"Sky Tracker Ltd is here to actively contribute in a dynamic environment to build a positive reputation and image through quality service."',
    motto_text: 'ALL OUR IDEAS ARE BIG EVEN THE SMALL ONES!',
    team_title: 'The Team',
    team_para_1: 'We are young enthusiasts motivated to deliver effectively & efficiently',
    team_para_2: 'Our focus is on developing your brand through meaningful and powerful engagements',
    team_para_3: 'All our ideas are BIG...\n...even the small ones',
    watermark_text: 'About Us'
  });

  const loadData = async () => {
    try {
      const [homeRes, navRes, aboutRes] = await Promise.all([
        api.get('/admin/homepage'),
        api.get('/admin/navigation'),
        api.get('/admin/about')
      ]);
      if (homeRes.data?.homepage) {
        setForm(homeRes.data.homepage);
        setSavedForm(homeRes.data.homepage);
      }
      setNavItems(navRes.data?.items || []);
      if (aboutRes.data?.about) {
        setAboutForm(aboutRes.data.about);
      }
    } catch {
      setStatus({ type: 'error', message: 'Failed to load homepage settings' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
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
    fd.append('section', section);
    try {
      const res = await api.post('/admin/homepage/upload', fd, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      updateSection(section, key, res.data.url || res.data.file?.file_path);
      setStatus({ type: 'success', message: 'Image uploaded. Click Save Changes to apply.' });
    } catch (err) {
      setStatus({ type: 'error', message: err.response?.data?.message || 'Upload failed' });
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setStatus({ type: '', message: '' });
    try {
      const [res] = await Promise.all([
        api.put('/admin/homepage', { homepage: form }),
        api.put('/admin/about', { about: aboutForm })
      ]);
      setSavedForm(res.data.homepage);
      setForm(res.data.homepage);
      setStatus({ type: 'success', message: 'Settings saved successfully!' });
    } catch (err) {
      setStatus({ type: 'error', message: err.response?.data?.message || 'Failed to save settings' });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    setForm(savedForm);
    setStatus({ type: 'success', message: 'Reverted unsaved changes.' });
  };

  const moveSocialOrder = (index, dir) => {
    const order = [...(form.social.order || ['facebook', 'instagram', 'youtube', 'whatsapp'])];
    const target = index + dir;
    if (target < 0 || target >= order.length) return;
    [order[index], order[target]] = [order[target], order[index]];
    updateSection('social', 'order', order);
  };

  // Navigation handlers
  const handleNavSubmit = async (e) => {
    e.preventDefault();
    if (!navForm.label.trim() || !navForm.url.trim()) return;
    try {
      if (editingNavId) {
        const existing = navItems.find((i) => i.id === editingNavId);
        await api.put(`/admin/navigation/${editingNavId}`, {
          ...navForm,
          sort_order: existing?.sort_order ?? 0
        });
        setEditingNavId(null);
      } else {
        await api.post('/admin/navigation', {
          ...navForm,
          sort_order: navItems.length
        });
      }
      setNavForm({ label: '', url: '', menu_location: 'footer', target: '_self', is_active: 1 });
      const res = await api.get('/admin/navigation');
      setNavItems(res.data?.items || []);
      setStatus({ type: 'success', message: 'Navigation updated!' });
    } catch (err) {
      setStatus({ type: 'error', message: err.response?.data?.message || 'Navigation action failed' });
    }
  };

  const handleNavToggle = async (item) => {
    await api.put(`/admin/navigation/${item.id}`, {
      ...item,
      is_active: item.is_active ? 0 : 1
    });
    const res = await api.get('/admin/navigation');
    setNavItems(res.data?.items || []);
  };

  const handleNavMove = async (index, dir) => {
    const target = index + dir;
    if (target < 0 || target >= navItems.length) return;
    const a = navItems[index];
    const b = navItems[target];
    await Promise.all([
      api.put(`/admin/navigation/${a.id}`, { ...a, sort_order: target }),
      api.put(`/admin/navigation/${b.id}`, { ...b, sort_order: index })
    ]);
    const res = await api.get('/admin/navigation');
    setNavItems(res.data?.items || []);
  };

  const handleNavDelete = async (id) => {
    if (!confirm('Delete this navigation item?')) return;
    await api.delete(`/admin/navigation/${id}`);
    const res = await api.get('/admin/navigation');
    setNavItems(res.data?.items || []);
  };

  if (loading) {
    return <div className="p-6 text-sm text-[#667085]">Loading Homepage Manager...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#202124]">Homepage Manager</h2>
          <p className="text-sm text-[#667085] mt-1">
            Manage every section of the AI Workspace Center public homepage.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowPreview((p) => !p)}
            className="inline-flex items-center gap-2 border border-[#E5E7EB] bg-white hover:bg-gray-50 text-[#202124] px-4 py-2 rounded-lg text-sm font-medium"
          >
            <Eye className="w-4 h-4" />
            {showPreview ? 'Hide Preview' : 'Live Preview'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 border border-[#E5E7EB] bg-white hover:bg-gray-50 text-[#202124] px-4 py-2 rounded-lg text-sm font-medium"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 bg-[#22C55E] hover:bg-[#16A34A] text-white px-5 py-2 rounded-lg text-sm font-medium disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>

      {status.message && (
        <div
          className={`flex items-center gap-2 p-3.5 rounded-xl text-sm border ${
            status.type === 'success'
              ? 'bg-green-50 border-green-200 text-[#16A34A]'
              : 'bg-red-50 border-red-200 text-[#DC2626]'
          }`}
        >
          {status.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          <span>{status.message}</span>
        </div>
      )}

      {/* Live Preview Panel */}
      {showPreview && (
        <div className="border border-[#E5E7EB] rounded-xl overflow-hidden bg-black">
          <div className="bg-[#171717] text-white text-xs px-4 py-2 flex flex-wrap items-center justify-between gap-2 border-b border-[#333]">
            <span>Live Homepage Preview (unsaved changes included)</span>
            <div className="flex items-center gap-2">
              <div className="inline-flex rounded-md border border-[#333] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setPreviewDevice('desktop')}
                  className={`px-2.5 py-1 text-xs ${
                    previewDevice === 'desktop' ? 'bg-[#22C55E] text-black font-semibold' : 'text-gray-300 hover:bg-white/10'
                  }`}
                >
                  Desktop
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewDevice('mobile')}
                  className={`px-2.5 py-1 text-xs ${
                    previewDevice === 'mobile' ? 'bg-[#22C55E] text-black font-semibold' : 'text-gray-300 hover:bg-white/10'
                  }`}
                >
                  Mobile
                </button>
              </div>
              <button
                type="button"
                onClick={() => setShowPreview(false)}
                className="text-gray-300 hover:text-white px-2"
              >
                Close
              </button>
            </div>
          </div>
          <div className={previewDevice === 'mobile' ? 'py-4 bg-[#0b0f17] flex justify-center' : ''}>
            <div
              className="public-layout border border-white/10"
              style={{
                minHeight: '460px',
                width: previewDevice === 'mobile' ? '390px' : '100%'
              }}
            >
              <SiteHeader overrideHeader={form.header} overrideSocial={form.social} />
              <main>
                <Home overrideHero={form.hero} forceMobile={previewDevice === 'mobile'} />
              </main>
              <SiteFooter overrideFooter={form.footer} overrideSkyline={form.skyline} />
            </div>
          </div>
        </div>
      )}

      {/* Main Editor Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Section Sidebar */}
        <aside className="bg-white border border-[#E5E7EB] rounded-xl p-2 h-fit space-y-1">
          {SECTIONS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => setActiveTab(sec.id)}
              className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeTab === sec.id
                  ? 'bg-[#22C55E] text-white'
                  : 'text-[#202124] hover:bg-gray-100'
              }`}
            >
              {sec.label}
            </button>
          ))}
        </aside>

        {/* Section Form */}
        <div className="lg:col-span-3 bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-5">
          {activeTab === 'header' && (
            <>
              <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
                <h3 className="text-lg font-semibold text-[#202124]">Header Settings</h3>
                <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.header.visible !== false}
                    onChange={(e) => updateSection('header', 'visible', e.target.checked)}
                  />
                  <span>Show Header</span>
                </label>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Company Name</label>
                  <input
                    type="text"
                    value={form.header.company_name || ''}
                    onChange={(e) => updateSection('header', 'company_name', e.target.value)}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Tagline</label>
                  <input
                    type="text"
                    value={form.header.tagline || ''}
                    onChange={(e) => updateSection('header', 'tagline', e.target.value)}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Logo Width (px)</label>
                  <input
                    type="number"
                    min="40"
                    max="400"
                    value={form.header.logo_width ?? ''}
                    onChange={(e) => updateSection('header', 'logo_width', e.target.value === '' ? '' : Number(e.target.value))}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Logo Height (px)</label>
                  <input
                    type="number"
                    min="20"
                    max="240"
                    value={form.header.logo_height ?? ''}
                    onChange={(e) => updateSection('header', 'logo_height', e.target.value === '' ? '' : Number(e.target.value))}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Logo Position</label>
                  <select
                    value={form.header.logo_position || 'left'}
                    onChange={(e) => updateSection('header', 'logo_position', e.target.value)}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm"
                  >
                    <option value="left">Left</option>
                    <option value="center">Center</option>
                    <option value="right">Right</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Upload / Replace Logo</label>
                  <div className="flex items-center gap-3">
                    <label className="inline-flex items-center gap-2 border border-[#E5E7EB] px-3.5 py-2 rounded-lg text-sm cursor-pointer hover:bg-gray-50">
                      <Upload className="w-4 h-4" />
                      <span>Choose Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleUpload(e, 'header', 'logo_url')}
                      />
                    </label>
                    {form.header.logo_url && (
                      <button
                        type="button"
                        onClick={() => updateSection('header', 'logo_url', '')}
                        className="text-xs text-red-600 hover:underline"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  {form.header.logo_url && (
                    <img
                      src={getMediaUrl(form.header.logo_url)}
                      alt="Logo preview"
                      className="mt-2 h-12 object-contain bg-black p-1 rounded"
                    />
                  )}
                </div>
              </div>
            </>
          )}

          {activeTab === 'hero' && (
            <>
              <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
                <h3 className="text-lg font-semibold text-[#202124]">Hero Settings</h3>
                <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.hero.visible !== false}
                    onChange={(e) => updateSection('hero', 'visible', e.target.checked)}
                  />
                  <span>Show Hero Content</span>
                </label>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Badge Text</label>
                  <input
                    type="text"
                    value={form.hero.badge_text || ''}
                    onChange={(e) => updateSection('hero', 'badge_text', e.target.value)}
                    placeholder="e.g. Authorized Reseller"
                    className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Main Heading</label>
                  <input
                    type="text"
                    value={form.hero.heading || ''}
                    onChange={(e) => updateSection('hero', 'heading', e.target.value)}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Subheading</label>
                  <input
                    type="text"
                    value={form.hero.subheading || ''}
                    onChange={(e) => updateSection('hero', 'subheading', e.target.value)}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Tagline / Description</label>
                  <textarea
                    rows={2}
                    value={form.hero.tagline || ''}
                    onChange={(e) => updateSection('hero', 'tagline', e.target.value)}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Primary CTA Text</label>
                    <input
                      type="text"
                      value={form.hero.cta_primary_text || ''}
                      onChange={(e) => updateSection('hero', 'cta_primary_text', e.target.value)}
                      className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Primary CTA URL</label>
                    <input
                      type="text"
                      value={form.hero.cta_primary_url || ''}
                      onChange={(e) => updateSection('hero', 'cta_primary_url', e.target.value)}
                      className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Secondary CTA Text</label>
                    <input
                      type="text"
                      value={form.hero.cta_secondary_text || ''}
                      onChange={(e) => updateSection('hero', 'cta_secondary_text', e.target.value)}
                      className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Secondary CTA URL</label>
                    <input
                      type="text"
                      value={form.hero.cta_secondary_url || ''}
                      onChange={(e) => updateSection('hero', 'cta_secondary_url', e.target.value)}
                      className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Right Side Hero Image</label>
                  <div className="flex items-center gap-3">
                    <label className="inline-flex items-center gap-2 px-3 py-2 border border-[#E5E7EB] rounded-lg text-sm cursor-pointer hover:bg-gray-50">
                      <Upload className="w-4 h-4" />
                      <span>Upload Right Image</span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className="hidden"
                        onChange={(e) => handleUpload(e, 'hero', 'right_image')}
                      />
                    </label>
                    {form.hero.right_image && (
                      <button
                        type="button"
                        onClick={() => updateSection('hero', 'right_image', '')}
                        className="text-xs text-red-600 hover:underline"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                  {form.hero.right_image && (
                    <img
                      src={getMediaUrl(form.hero.right_image)}
                      alt="Right Hero Preview"
                      className="mt-2 h-28 w-auto object-contain rounded border border-[#E5E7EB] bg-black p-1"
                    />
                  )}
                </div>

                {/* Desktop Right Image Size, Position & Spacing */}
                <div className="border border-[#E5E7EB] rounded-xl p-4 bg-[#F9FAFB] space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold text-[#202124]">
                      Right Image — Desktop Size, Position & Spacing
                    </h4>
                    <p className="text-xs text-[#667085] mt-0.5">
                      Control desktop image dimensions, alignment, padding, and margin without editing code.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-[#475467] mb-1">Max Width (px)</label>
                      <input
                        type="number"
                        min="160"
                        max="1200"
                        value={form.hero.right_image_max_width ?? 680}
                        onChange={(e) => updateSection('hero', 'right_image_max_width', Number(e.target.value) || 680)}
                        className="w-full border border-[#E5E7EB] rounded-lg px-3 py-1.5 text-sm bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#475467] mb-1">Max Height (px)</label>
                      <input
                        type="number"
                        min="120"
                        max="900"
                        value={form.hero.right_image_max_height ?? 500}
                        onChange={(e) => updateSection('hero', 'right_image_max_height', Number(e.target.value) || 500)}
                        className="w-full border border-[#E5E7EB] rounded-lg px-3 py-1.5 text-sm bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#475467] mb-1">Horizontal Align</label>
                      <select
                        value={form.hero.right_image_align_x || 'center'}
                        onChange={(e) => updateSection('hero', 'right_image_align_x', e.target.value)}
                        className="w-full border border-[#E5E7EB] rounded-lg px-3 py-1.5 text-sm bg-white"
                      >
                        <option value="left">Left</option>
                        <option value="center">Center</option>
                        <option value="right">Right</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#475467] mb-1">Vertical Position</label>
                      <select
                        value={form.hero.right_image_align_y || 'bottom'}
                        onChange={(e) => updateSection('hero', 'right_image_align_y', e.target.value)}
                        className="w-full border border-[#E5E7EB] rounded-lg px-3 py-1.5 text-sm bg-white"
                      >
                        <option value="top">Top</option>
                        <option value="center">Center</option>
                        <option value="bottom">Bottom (Lower)</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <SpacingGrid
                      label="Image Padding"
                      values={{
                        top: form.hero.right_image_padding_top,
                        right: form.hero.right_image_padding_right,
                        bottom: form.hero.right_image_padding_bottom,
                        left: form.hero.right_image_padding_left
                      }}
                      onChange={(side, val) => updateSection('hero', `right_image_padding_${side}`, val)}
                    />
                    <SpacingGrid
                      label="Image Margin"
                      values={{
                        top: form.hero.right_image_margin_top,
                        right: form.hero.right_image_margin_right,
                        bottom: form.hero.right_image_margin_bottom,
                        left: form.hero.right_image_margin_left
                      }}
                      onChange={(side, val) => updateSection('hero', `right_image_margin_${side}`, val)}
                    />
                  </div>
                </div>

                {/* Mobile Responsive Layout & Image Settings */}
                <div className="border border-[#E5E7EB] rounded-xl p-4 bg-[#F9FAFB] space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold text-[#202124]">
                      Mobile Responsive Settings (Hero Layout & Image)
                    </h4>
                    <p className="text-xs text-[#667085] mt-0.5">
                      Separately configure where the hero image appears on mobile (before heading/description, above buttons, or below buttons) plus mobile size and spacing.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#475467] mb-1">
                        Mobile Image Placement Order
                      </label>
                      <select
                        value={form.hero.mobile_image_position || 'after_text_before_buttons'}
                        onChange={(e) => updateSection('hero', 'mobile_image_position', e.target.value)}
                        className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2 text-sm bg-white"
                      >
                        <option value="before_text">Before Heading &amp; Description (Top)</option>
                        <option value="after_text_before_buttons">After Description &amp; Above Buttons</option>
                        <option value="after_highlights_before_buttons">After Highlights &amp; Above CTA Buttons</option>
                        <option value="after_buttons">Below CTA Buttons (Bottom)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#475467] mb-1">
                        Mobile Text Alignment
                      </label>
                      <select
                        value={form.hero.mobile_text_align || 'left'}
                        onChange={(e) => updateSection('hero', 'mobile_text_align', e.target.value)}
                        className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2 text-sm bg-white"
                      >
                        <option value="left">Left</option>
                        <option value="center">Center</option>
                        <option value="right">Right</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-[#475467] mb-1">Mobile Max Width (px)</label>
                      <input
                        type="number"
                        min="120"
                        max="700"
                        value={form.hero.mobile_right_image_max_width ?? 360}
                        onChange={(e) => updateSection('hero', 'mobile_right_image_max_width', Number(e.target.value) || 360)}
                        className="w-full border border-[#E5E7EB] rounded-lg px-3 py-1.5 text-sm bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#475467] mb-1">Mobile Max Height (px)</label>
                      <input
                        type="number"
                        min="100"
                        max="600"
                        value={form.hero.mobile_right_image_max_height ?? 260}
                        onChange={(e) => updateSection('hero', 'mobile_right_image_max_height', Number(e.target.value) || 260)}
                        className="w-full border border-[#E5E7EB] rounded-lg px-3 py-1.5 text-sm bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#475467] mb-1">Mobile Image Align</label>
                      <select
                        value={form.hero.mobile_right_image_align_x || 'center'}
                        onChange={(e) => updateSection('hero', 'mobile_right_image_align_x', e.target.value)}
                        className="w-full border border-[#E5E7EB] rounded-lg px-3 py-1.5 text-sm bg-white"
                      >
                        <option value="left">Left</option>
                        <option value="center">Center</option>
                        <option value="right">Right</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <SpacingGrid
                      label="Mobile Image Padding"
                      values={{
                        top: form.hero.mobile_right_image_padding_top,
                        right: form.hero.mobile_right_image_padding_right,
                        bottom: form.hero.mobile_right_image_padding_bottom,
                        left: form.hero.mobile_right_image_padding_left
                      }}
                      onChange={(side, val) => updateSection('hero', `mobile_right_image_padding_${side}`, val)}
                    />
                    <SpacingGrid
                      label="Mobile Image Margin"
                      values={{
                        top: form.hero.mobile_right_image_margin_top,
                        right: form.hero.mobile_right_image_margin_right,
                        bottom: form.hero.mobile_right_image_margin_bottom,
                        left: form.hero.mobile_right_image_margin_left
                      }}
                      onChange={(side, val) => updateSection('hero', `mobile_right_image_margin_${side}`, val)}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Desktop Text Alignment</label>
                    <select
                      value={form.hero.desktop_text_align || 'left'}
                      onChange={(e) => {
                        updateSection('hero', 'desktop_text_align', e.target.value);
                        updateSection('hero', 'text_align', e.target.value);
                      }}
                      className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm"
                    >
                      <option value="left">Left</option>
                      <option value="center">Center</option>
                      <option value="right">Right</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Text Color</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={form.hero.text_color || '#FFFFFF'}
                        onChange={(e) => updateSection('hero', 'text_color', e.target.value)}
                        className="h-9 w-12 border border-[#E5E7EB] rounded cursor-pointer"
                      />
                      <input
                        type="text"
                        value={form.hero.text_color || '#FFFFFF'}
                        onChange={(e) => updateSection('hero', 'text_color', e.target.value)}
                        className="flex-1 border border-[#E5E7EB] rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'social' && (
            <>
              <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
                <h3 className="text-lg font-semibold text-[#202124]">Social Links</h3>
                <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.social.visible !== false}
                    onChange={(e) => updateSection('social', 'visible', e.target.checked)}
                  />
                  <span>Show Social Icons</span>
                </label>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {['facebook', 'instagram', 'youtube', 'whatsapp'].map((platform) => (
                  <div key={platform}>
                    <label className="block text-sm font-medium mb-1 capitalize">{platform} URL</label>
                    <input
                      type="url"
                      placeholder={`https://${platform}.com/...`}
                      value={form.social[platform] || ''}
                      onChange={(e) => updateSection('social', platform, e.target.value)}
                      className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm"
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-sm font-medium mb-1">Icon Size (px)</label>
                  <input
                    type="number"
                    min="12"
                    max="36"
                    value={form.social.icon_size || 18}
                    onChange={(e) => updateSection('social', 'icon_size', Number(e.target.value))}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Icon Ordering</label>
                <div className="space-y-2 max-w-xs">
                  {(form.social.order || ['facebook', 'instagram', 'youtube', 'whatsapp']).map(
                    (key, idx) => (
                      <div
                        key={key}
                        className="flex items-center justify-between border border-[#E5E7EB] rounded-lg px-3 py-2 text-sm capitalize"
                      >
                        <span>{key}</span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => moveSocialOrder(idx, -1)}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveSocialOrder(idx, 1)}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>
            </>
          )}

          {activeTab === 'background' && (
            <>
              <div className="border-b border-[#E5E7EB] pb-3">
                <h3 className="text-lg font-semibold text-[#202124]">Background Settings</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Background Color</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={form.hero.background_color || '#000000'}
                      onChange={(e) => updateSection('hero', 'background_color', e.target.value)}
                      className="h-9 w-12 border border-[#E5E7EB] rounded cursor-pointer"
                    />
                    <input
                      type="text"
                      value={form.hero.background_color || '#000000'}
                      onChange={(e) => updateSection('hero', 'background_color', e.target.value)}
                      className="flex-1 border border-[#E5E7EB] rounded-lg px-3 py-2 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Optional Background Image</label>
                  <div className="flex items-center gap-3">
                    <label className="inline-flex items-center gap-2 border border-[#E5E7EB] px-3.5 py-2 rounded-lg text-sm cursor-pointer hover:bg-gray-50">
                      <Upload className="w-4 h-4" />
                      <span>Upload Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleUpload(e, 'hero', 'background_image')}
                      />
                    </label>
                    {form.hero.background_image && (
                      <button
                        type="button"
                        onClick={() => updateSection('hero', 'background_image', '')}
                        className="text-xs text-red-600 hover:underline"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                  {form.hero.background_image && (
                    <img
                      src={getMediaUrl(form.hero.background_image)}
                      alt="Background preview"
                      className="mt-2 h-20 w-full object-cover rounded border"
                    />
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Desktop Background Size</label>
                  <select
                    value={form.hero.background_size || 'cover'}
                    onChange={(e) => updateSection('hero', 'background_size', e.target.value)}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm"
                  >
                    <option value="cover">Cover</option>
                    <option value="contain">Contain</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium mb-1">Desktop Pos X</label>
                    <select
                      value={form.hero.background_position_x || 'center'}
                      onChange={(e) => updateSection('hero', 'background_position_x', e.target.value)}
                      className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2 text-sm"
                    >
                      <option value="left">Left</option>
                      <option value="center">Center</option>
                      <option value="right">Right</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Desktop Pos Y</label>
                    <select
                      value={form.hero.background_position_y || 'center'}
                      onChange={(e) => updateSection('hero', 'background_position_y', e.target.value)}
                      className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2 text-sm"
                    >
                      <option value="top">Top</option>
                      <option value="center">Center</option>
                      <option value="bottom">Bottom</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="border border-[#E5E7EB] rounded-xl p-4 bg-[#F9FAFB] space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-[#202124]">
                    Mobile Responsive Background Settings
                  </h4>
                  <p className="text-xs text-[#667085] mt-0.5">
                    Set separate background image, position, and size for mobile screens (falls back to desktop image if left blank).
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#475467] mb-1">
                      Mobile Background Image (Optional)
                    </label>
                    <div className="flex items-center gap-3">
                      <label className="inline-flex items-center gap-2 border border-[#E5E7EB] bg-white px-3.5 py-2 rounded-lg text-sm cursor-pointer hover:bg-gray-50">
                        <Upload className="w-4 h-4" />
                        <span>Upload Mobile BG</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleUpload(e, 'hero', 'mobile_background_image')}
                        />
                      </label>
                      {form.hero.mobile_background_image && (
                        <button
                          type="button"
                          onClick={() => updateSection('hero', 'mobile_background_image', '')}
                          className="text-xs text-red-600 hover:underline"
                        >
                          Use Desktop Image
                        </button>
                      )}
                    </div>
                    {form.hero.mobile_background_image && (
                      <img
                        src={getMediaUrl(form.hero.mobile_background_image)}
                        alt="Mobile background preview"
                        className="mt-2 h-20 w-full object-cover rounded border"
                      />
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-[#475467] mb-1">Mobile BG Size</label>
                      <select
                        value={form.hero.mobile_background_size || 'cover'}
                        onChange={(e) => updateSection('hero', 'mobile_background_size', e.target.value)}
                        className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2 text-sm bg-white"
                      >
                        <option value="cover">Cover</option>
                        <option value="contain">Contain</option>
                        <option value="auto">Auto</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#475467] mb-1">Mobile Pos X</label>
                      <select
                        value={form.hero.mobile_background_position_x || 'center'}
                        onChange={(e) => updateSection('hero', 'mobile_background_position_x', e.target.value)}
                        className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2 text-sm bg-white"
                      >
                        <option value="left">Left</option>
                        <option value="25%">25%</option>
                        <option value="center">Center</option>
                        <option value="75%">75%</option>
                        <option value="right">Right</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#475467] mb-1">Mobile Pos Y</label>
                      <select
                        value={form.hero.mobile_background_position_y || 'center'}
                        onChange={(e) => updateSection('hero', 'mobile_background_position_y', e.target.value)}
                        className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2 text-sm bg-white"
                      >
                        <option value="top">Top</option>
                        <option value="center">Center</option>
                        <option value="bottom">Bottom</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'skyline' && (
            <>
              <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
                <h3 className="text-lg font-semibold text-[#202124]">Skyline Settings</h3>
                <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.skyline.visible !== false}
                    onChange={(e) => updateSection('skyline', 'visible', e.target.checked)}
                  />
                  <span>Show Skyline</span>
                </label>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Skyline Height (px)</label>
                  <input
                    type="number"
                    min="60"
                    max="360"
                    value={form.skyline.height || 160}
                    onChange={(e) => updateSection('skyline', 'height', Number(e.target.value))}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Skyline Position</label>
                  <select
                    value={form.skyline.position || 'bottom'}
                    onChange={(e) => updateSection('skyline', 'position', e.target.value)}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm"
                  >
                    <option value="bottom">Bottom</option>
                    <option value="top">Top</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Skyline SVG Color</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={form.skyline.color || '#22C55E'}
                      onChange={(e) => updateSection('skyline', 'color', e.target.value)}
                      className="h-9 w-12 border border-[#E5E7EB] rounded cursor-pointer"
                    />
                    <input
                      type="text"
                      value={form.skyline.color || '#22C55E'}
                      onChange={(e) => updateSection('skyline', 'color', e.target.value)}
                      className="flex-1 border border-[#E5E7EB] rounded-lg px-3 py-2 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Bottom Background Color</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={form.skyline.bottom_bg_color || '#22C55E'}
                      onChange={(e) => updateSection('skyline', 'bottom_bg_color', e.target.value)}
                      className="h-9 w-12 border border-[#E5E7EB] rounded cursor-pointer"
                    />
                    <input
                      type="text"
                      value={form.skyline.bottom_bg_color || '#22C55E'}
                      onChange={(e) => updateSection('skyline', 'bottom_bg_color', e.target.value)}
                      className="flex-1 border border-[#E5E7EB] rounded-lg px-3 py-2 text-sm"
                    />
                  </div>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-1">
                    Custom Skyline Image (optional, replaces SVG)
                  </label>
                  <div className="flex items-center gap-3">
                    <label className="inline-flex items-center gap-2 border border-[#E5E7EB] px-3.5 py-2 rounded-lg text-sm cursor-pointer hover:bg-gray-50">
                      <Upload className="w-4 h-4" />
                      <span>Upload Skyline Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleUpload(e, 'skyline', 'image_url')}
                      />
                    </label>
                    {form.skyline.image_url && (
                      <button
                        type="button"
                        onClick={() => updateSection('skyline', 'image_url', '')}
                        className="text-xs text-red-600 hover:underline"
                      >
                        Use Default SVG
                      </button>
                    )}
                  </div>
                  {form.skyline.image_url && (
                    <img
                      src={getMediaUrl(form.skyline.image_url)}
                      alt="Skyline preview"
                      className="mt-2 h-20 w-full object-contain bg-black rounded"
                    />
                  )}
                </div>
              </div>
            </>
          )}

          {activeTab === 'navigation' && (
            <>
              <div className="border-b border-[#E5E7EB] pb-3">
                <h3 className="text-lg font-semibold text-[#202124]">Navigation Settings</h3>
                <p className="text-xs text-[#667085] mt-1">
                  Add, edit, reorder, show/hide navigation links (saved directly to MySQL).
                </p>
              </div>
              <form
                onSubmit={handleNavSubmit}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end bg-gray-50 p-4 rounded-lg border border-[#E5E7EB]"
              >
                <div>
                  <label className="block text-xs font-medium mb-1">Menu Name *</label>
                  <input
                    type="text"
                    required
                    value={navForm.label}
                    onChange={(e) => setNavForm({ ...navForm, label: e.target.value })}
                    placeholder="e.g. Webmail"
                    className="w-full border border-[#E5E7EB] bg-white rounded-lg px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">URL *</label>
                  <input
                    type="text"
                    required
                    value={navForm.url}
                    onChange={(e) => setNavForm({ ...navForm, url: e.target.value })}
                    placeholder="/about or https://..."
                    className="w-full border border-[#E5E7EB] bg-white rounded-lg px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Link Type</label>
                  <select
                    value={navForm.target}
                    onChange={(e) => setNavForm({ ...navForm, target: e.target.value })}
                    className="w-full border border-[#E5E7EB] bg-white rounded-lg px-3 py-2 text-sm"
                  >
                    <option value="_self">Internal (Same Tab)</option>
                    <option value="_blank">External (New Tab)</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 bg-[#22C55E] hover:bg-[#16A34A] text-white px-4 py-2 rounded-lg text-sm font-medium"
                >
                  <Plus className="w-4 h-4" />
                  {editingNavId ? 'Update' : 'Add Link'}
                </button>
              </form>

              <div className="divide-y divide-[#E5E7EB] border border-[#E5E7EB] rounded-lg">
                {navItems.map((item, idx) => (
                  <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 p-3.5 text-sm">
                    <div>
                      <span className="font-medium text-[#202124]">{item.label}</span>
                      <span className="text-xs text-[#667085] ml-2">{item.url}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleNavToggle(item)}
                        className={`px-2.5 py-1 rounded text-xs font-medium ${
                          item.is_active
                            ? 'bg-green-50 text-green-700 border border-green-200'
                            : 'bg-gray-100 text-gray-600 border border-gray-200'
                        }`}
                      >
                        {item.is_active ? 'Visible' : 'Hidden'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNavMove(idx, -1)}
                        className="p-1.5 hover:bg-gray-100 rounded"
                        title="Move Up"
                      >
                        <ArrowUp className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNavMove(idx, 1)}
                        className="p-1.5 hover:bg-gray-100 rounded"
                        title="Move Down"
                      >
                        <ArrowDown className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingNavId(item.id);
                          setNavForm({
                            label: item.label,
                            url: item.url,
                            menu_location: item.menu_location || 'footer',
                            target: item.target || '_self',
                            is_active: item.is_active
                          });
                        }}
                        className="p-1.5 hover:bg-gray-100 rounded text-blue-600"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNavDelete(item.id)}
                        className="p-1.5 hover:bg-red-50 rounded text-red-600"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'footer' && (
            <>
              <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
                <h3 className="text-lg font-semibold text-[#202124]">Footer Settings</h3>
                <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.footer.visible !== false}
                    onChange={(e) => updateSection('footer', 'visible', e.target.checked)}
                  />
                  <span>Show Footer</span>
                </label>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Copyright Text</label>
                  <input
                    type="text"
                    value={form.footer.copyright_text || ''}
                    onChange={(e) => updateSection('footer', 'copyright_text', e.target.value)}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Optional Footer Description</label>
                  <textarea
                    rows={2}
                    value={form.footer.description || ''}
                    onChange={(e) => updateSection('footer', 'description', e.target.value)}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Footer Background Color</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={form.footer.background_color || '#22C55E'}
                        onChange={(e) => updateSection('footer', 'background_color', e.target.value)}
                        className="h-9 w-12 border border-[#E5E7EB] rounded cursor-pointer"
                      />
                      <input
                        type="text"
                        value={form.footer.background_color || '#22C55E'}
                        onChange={(e) => updateSection('footer', 'background_color', e.target.value)}
                        className="flex-1 border border-[#E5E7EB] rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Footer Text Color</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={form.footer.text_color || '#FFFFFF'}
                        onChange={(e) => updateSection('footer', 'text_color', e.target.value)}
                        className="h-9 w-12 border border-[#E5E7EB] rounded cursor-pointer"
                      />
                      <input
                        type="text"
                        value={form.footer.text_color || '#FFFFFF'}
                        onChange={(e) => updateSection('footer', 'text_color', e.target.value)}
                        className="flex-1 border border-[#E5E7EB] rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                </div>
                <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.footer.show_navigation !== false}
                    onChange={(e) => updateSection('footer', 'show_navigation', e.target.checked)}
                  />
                  <span>Show Footer Navigation</span>
                </label>
              </div>
            </>
          )}

          {activeTab === 'about' && (
            <>
              <div className="border-b border-[#E5E7EB] pb-3">
                <h3 className="text-lg font-semibold text-[#202124]">About Us Settings</h3>
                <p className="text-xs text-[#667085] mt-1">
                  Edit the About Us page content, leader profile, quotes, and team card.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Leader First Name</label>
                  <input
                    type="text"
                    value={aboutForm.leader_first_name || ''}
                    onChange={(e) => setAboutForm({ ...aboutForm, leader_first_name: e.target.value })}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Leader Last Name</label>
                  <input
                    type="text"
                    value={aboutForm.leader_last_name || ''}
                    onChange={(e) => setAboutForm({ ...aboutForm, leader_last_name: e.target.value })}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-1">Leader Photo</label>
                  <div className="flex items-center gap-3">
                    <label className="inline-flex items-center gap-2 border border-[#E5E7EB] px-3.5 py-2 rounded-lg text-sm cursor-pointer hover:bg-gray-50">
                      <Upload className="w-4 h-4" />
                      <span>Upload Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const fd = new FormData();
                          fd.append('file', file);
                          const res = await api.post('/admin/media', fd, {
                            headers: { 'Content-Type': 'multipart/form-data' }
                          });
                          setAboutForm((prev) => ({ ...prev, leader_image: res.data.file.file_path }));
                        }}
                      />
                    </label>
                    {aboutForm.leader_image && (
                      <button
                        type="button"
                        onClick={() => setAboutForm({ ...aboutForm, leader_image: '' })}
                        className="text-xs text-red-600 hover:underline"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-1">Quote 1</label>
                  <textarea
                    rows={2}
                    value={aboutForm.quote_1 || ''}
                    onChange={(e) => setAboutForm({ ...aboutForm, quote_1: e.target.value })}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-1">Quote 2</label>
                  <textarea
                    rows={2}
                    value={aboutForm.quote_2 || ''}
                    onChange={(e) => setAboutForm({ ...aboutForm, quote_2: e.target.value })}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Motto / Ideas Badge</label>
                  <input
                    type="text"
                    value={aboutForm.motto_text || ''}
                    onChange={(e) => setAboutForm({ ...aboutForm, motto_text: e.target.value })}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Team Card Title</label>
                  <input
                    type="text"
                    value={aboutForm.team_title || ''}
                    onChange={(e) => setAboutForm({ ...aboutForm, team_title: e.target.value })}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-1">Team Paragraph 1</label>
                  <textarea
                    rows={2}
                    value={aboutForm.team_para_1 || ''}
                    onChange={(e) => setAboutForm({ ...aboutForm, team_para_1: e.target.value })}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-1">Team Paragraph 2</label>
                  <textarea
                    rows={2}
                    value={aboutForm.team_para_2 || ''}
                    onChange={(e) => setAboutForm({ ...aboutForm, team_para_2: e.target.value })}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-1">Team Paragraph 3</label>
                  <textarea
                    rows={2}
                    value={aboutForm.team_para_3 || ''}
                    onChange={(e) => setAboutForm({ ...aboutForm, team_para_3: e.target.value })}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Background Color</label>
                  <input
                    type="color"
                    value={aboutForm.background_color || '#363636'}
                    onChange={(e) => setAboutForm({ ...aboutForm, background_color: e.target.value })}
                    className="h-9 w-12 border border-[#E5E7EB] rounded cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Accent / Card Color</label>
                  <input
                    type="color"
                    value={aboutForm.accent_color || '#F7941D'}
                    onChange={(e) => setAboutForm({ ...aboutForm, accent_color: e.target.value })}
                    className="h-9 w-12 border border-[#E5E7EB] rounded cursor-pointer"
                  />
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
