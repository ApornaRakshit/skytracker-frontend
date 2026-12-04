import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Globe,
  AlertTriangle,
  CheckCircle2,
  FileText,
  Upload,
  Save,
  ExternalLink,
  ShieldAlert,
  Wrench,
  Eye,
  RefreshCw
} from 'lucide-react';
import api, { resolveMediaUrl } from '../../services/api';

const DEFAULT_ROBOTS = `User-agent: *\nAllow: /\nDisallow: /admin/\n`;

const DEFAULT_GLOBAL = {
  site_name: 'AI Workspace Center',
  site_url: 'https://aiworkspace.center',
  organization_name: 'AI Workspace Center',
  organization_logo: '',
  google_verification: '',
  bing_verification: '',
  default_og_image: ''
};

export default function SeoCenter() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');

  const [pages, setPages] = useState([]);
  const [seoGlobal, setSeoGlobal] = useState(DEFAULT_GLOBAL);
  const [seoPages, setSeoPages] = useState({});
  const [seoRobots, setSeoRobots] = useState(DEFAULT_ROBOTS);
  const [selectedPath, setSelectedPath] = useState('/');
  const [uploadingImage, setUploadingImage] = useState(false);

  const loadSeoData = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/seo');
      setPages(res.data.pages || []);
      setSeoGlobal({ ...DEFAULT_GLOBAL, ...(res.data.seo_global || {}) });
      setSeoPages(res.data.seo_pages || {});
      setSeoRobots(res.data.seo_robots || DEFAULT_ROBOTS);
    } catch {
      // handled gracefully
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSeoData();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setSavedMsg('');
    try {
      await api.put('/admin/seo', {
        seo_global: seoGlobal,
        seo_pages: seoPages,
        seo_robots: seoRobots
      });
      setSavedMsg('SEO settings saved successfully!');
      setTimeout(() => setSavedMsg(''), 3000);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save SEO settings');
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (file, onSuccess) => {
    if (!file) return;
    setUploadingImage(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await api.post('/admin/media', fd, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (res.data?.file?.file_path) {
        onSuccess(resolveMediaUrl(res.data.file.file_path));
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Image upload failed');
    } finally {
      setUploadingImage(false);
    }
  };

  // Real diagnostics (no fake SEO scores)
  const diagnostics = useMemo(() => {
    const missingTitle = [];
    const missingDesc = [];
    const missingOg = [];
    const noindexPages = [];
    const titleMap = {};
    const descMap = {};

    pages.forEach((p) => {
      const meta = seoPages[p.path] || {};
      const title = (meta.title || '').trim();
      const desc = (meta.description || '').trim();
      const og = (meta.og_image || '').trim();

      if (!title) missingTitle.push(p);
      else {
        titleMap[title.toLowerCase()] = [...(titleMap[title.toLowerCase()] || []), p];
      }

      if (!desc) missingDesc.push(p);
      else {
        descMap[desc.toLowerCase()] = [...(descMap[desc.toLowerCase()] || []), p];
      }

      if (!og && !seoGlobal.default_og_image) missingOg.push(p);
      if (meta.noindex) noindexPages.push(p);
    });

    const duplicateTitles = Object.entries(titleMap).filter(([, list]) => list.length > 1);
    const duplicateDescs = Object.entries(descMap).filter(([, list]) => list.length > 1);

    return {
      total: pages.length,
      publishedCount: pages.filter((p) => p.status === 'published').length,
      missingTitle,
      missingDesc,
      missingOg,
      noindexPages,
      indexedCount: pages.length - noindexPages.length,
      duplicateTitles,
      duplicateDescs
    };
  }, [pages, seoPages, seoGlobal.default_og_image]);

  const currentPageObj = pages.find((p) => p.path === selectedPath) || pages[0] || { title: 'Home Page', path: '/' };
  const currentMeta = seoPages[selectedPath] || {};

  const updatePageMeta = (field, value) => {
    setSeoPages((prev) => ({
      ...prev,
      [selectedPath]: {
        ...(prev[selectedPath] || {}),
        [field]: value
      }
    }));
  };

  const apiOrigin = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/api\/?$/, '');
  const siteBaseUrl = (seoGlobal.site_url || 'https://aiworkspace.center').replace(/\/$/, '');

  const tabs = [
    { id: 'dashboard', label: 'SEO Dashboard' },
    { id: 'pages', label: 'Page SEO & Previews' },
    { id: 'structured', label: 'Structured Data & Verification' },
    { id: 'technical', label: 'Sitemap & Robots.txt' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#202124]">SEO Control Center</h2>
          <p className="text-sm text-[#667085] mt-1">
            Manage page metadata, indexing, social previews, structured data, and sitemap settings.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {savedMsg && (
            <span className="inline-flex items-center gap-1.5 text-[#16A34A] text-sm font-medium bg-green-50 border border-green-200 px-3 py-1.5 rounded-lg">
              <CheckCircle2 className="w-4 h-4" /> {savedMsg}
            </span>
          )}
          <button
            type="button"
            onClick={handleSave}
            disabled={saving || loading}
            className="inline-flex items-center gap-2 bg-[#22C55E] hover:bg-[#16A34A] text-white px-4 py-2.5 rounded-lg text-sm font-medium disabled:opacity-60"
          >
            <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save All SEO Settings'}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#E5E7EB] pb-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              activeTab === t.id
                ? 'bg-[#22C55E] text-white'
                : 'bg-[#FFFFFF] text-[#4B5563] border border-[#E5E7EB] hover:bg-[#F5F6F8]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 text-sm text-[#667085]">Loading SEO data...</div>
      ) : (
        <>
          {/* 1. SEO DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Overview Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white border border-[#E5E7EB] rounded-xl p-5">
                  <div className="text-xs font-semibold text-[#667085] uppercase">Total Pages</div>
                  <div className="text-2xl font-bold text-[#202124] mt-1">{diagnostics.total}</div>
                  <div className="text-xs text-[#667085] mt-1">{diagnostics.publishedCount} published</div>
                </div>
                <div className="bg-white border border-[#E5E7EB] rounded-xl p-5">
                  <div className="text-xs font-semibold text-[#667085] uppercase">Indexing Status</div>
                  <div className="text-2xl font-bold text-[#16A34A] mt-1">{diagnostics.indexedCount} Indexed</div>
                  <div className="text-xs text-[#667085] mt-1">{diagnostics.noindexPages.length} set to NoIndex</div>
                </div>
                <div className="bg-white border border-[#E5E7EB] rounded-xl p-5">
                  <div className="text-xs font-semibold text-[#667085] uppercase">Missing Metadata</div>
                  <div className="text-2xl font-bold text-[#D97706] mt-1">
                    {diagnostics.missingTitle.length + diagnostics.missingDesc.length}
                  </div>
                  <div className="text-xs text-[#667085] mt-1">
                    {diagnostics.missingTitle.length} titles, {diagnostics.missingDesc.length} descriptions
                  </div>
                </div>
                <div className="bg-white border border-[#E5E7EB] rounded-xl p-5">
                  <div className="text-xs font-semibold text-[#667085] uppercase">Sitemap Status</div>
                  <div className="text-lg font-bold text-[#202124] mt-1 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A]" /> Auto-Generated
                  </div>
                  <a
                    href={`${apiOrigin}/sitemap.xml`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-[#2563EB] hover:underline mt-1"
                  >
                    View sitemap.xml <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Missing Titles & Descriptions */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white border border-[#E5E7EB] rounded-xl p-5 space-y-3">
                  <h3 className="text-base font-semibold text-[#202124] flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-[#D97706]" /> Missing Titles & Meta Descriptions
                  </h3>
                  {diagnostics.missingTitle.length === 0 && diagnostics.missingDesc.length === 0 ? (
                    <p className="text-sm text-[#16A34A]">All pages have custom SEO titles and meta descriptions.</p>
                  ) : (
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {pages
                        .filter((p) => !seoPages[p.path]?.title?.trim() || !seoPages[p.path]?.description?.trim())
                        .map((p) => {
                          const noTitle = !seoPages[p.path]?.title?.trim();
                          const noDesc = !seoPages[p.path]?.description?.trim();
                          return (
                            <div key={p.id} className="flex items-center justify-between p-3 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB] text-sm">
                              <div>
                                <div className="font-medium text-[#202124]">{p.title} ({p.path})</div>
                                <div className="text-xs text-[#D97706]">
                                  Missing: {[noTitle && 'Meta Title', noDesc && 'Meta Description'].filter(Boolean).join(', ')}
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedPath(p.path);
                                  setActiveTab('pages');
                                }}
                                className="text-xs font-medium text-[#2563EB] hover:underline"
                              >
                                Fix Now
                              </button>
                            </div>
                          );
                        })}
                    </div>
                  )}
                </div>

                {/* Duplicate Metadata & Technical Warnings */}
                <div className="bg-white border border-[#E5E7EB] rounded-xl p-5 space-y-4">
                  <h3 className="text-base font-semibold text-[#202124] flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-[#22C55E]" /> Duplicate & Technical SEO Warnings
                  </h3>

                  {diagnostics.duplicateTitles.length === 0 && diagnostics.duplicateDescs.length === 0 ? (
                    <div className="text-sm text-[#16A34A]">No duplicate titles or meta descriptions detected.</div>
                  ) : (
                    <div className="space-y-2 text-xs text-[#B91C1C] bg-red-50 border border-red-200 rounded-lg p-3">
                      {diagnostics.duplicateTitles.map(([t, list]) => (
                        <div key={t}>Duplicate Title "{t}" on: {list.map((p) => p.path).join(', ')}</div>
                      ))}
                      {diagnostics.duplicateDescs.map(([d, list]) => (
                        <div key={d}>Duplicate Description on: {list.map((p) => p.path).join(', ')}</div>
                      ))}
                    </div>
                  )}

                  <div className="p-3.5 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB] space-y-2 text-xs text-[#4B5563]">
                    <div className="font-semibold text-[#202124] flex items-center gap-1.5">
                      <Wrench className="w-3.5 h-3.5 text-[#667085]" /> Technical SEO Notes
                    </div>
                    <p>
                      • <strong>Client-Side Rendering (SPA):</strong> Search engines that execute JavaScript will read dynamic meta tags, but server-side pre-rendering/SSR requires developer intervention if needed for legacy crawlers.
                    </p>
                    <p>
                      • <strong>Verification:</strong> {!seoGlobal.google_verification ? 'Google Search Console code is not set yet.' : 'Google Search Console verification code is configured.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. PER-PAGE SEO & PREVIEWS */}
          {activeTab === 'pages' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Page Selector */}
              <div className="lg:col-span-4 bg-white border border-[#E5E7EB] rounded-xl p-4 space-y-2 h-fit">
                <h3 className="text-sm font-semibold text-[#202124] mb-2">Select a Page</h3>
                {pages.map((p) => {
                  const hasMeta = Boolean(seoPages[p.path]?.title && seoPages[p.path]?.description);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedPath(p.path)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left text-sm transition ${
                        selectedPath === p.path
                          ? 'bg-[#22C55E]/10 text-[#22C55E] font-semibold'
                          : 'hover:bg-[#F5F6F8] text-[#202124]'
                      }`}
                    >
                      <span className="truncate">{p.title} <span className="text-xs text-[#667085]">({p.path})</span></span>
                      {hasMeta ? (
                        <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-[#D97706] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Editor + Previews */}
              <div className="lg:col-span-8 space-y-6">
                <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-semibold text-[#202124]">
                      SEO Settings for: {currentPageObj.title} ({selectedPath})
                    </h3>
                    <label className="inline-flex items-center gap-2 text-xs font-medium text-[#202124] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(currentMeta.noindex)}
                        onChange={(e) => updatePageMeta('noindex', e.target.checked)}
                        className="rounded border-gray-300"
                      />
                      NoIndex (Hide from Search Engines)
                    </label>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#202124] mb-1">
                      Meta Title ({(currentMeta.title || '').length}/60 recommended)
                    </label>
                    <input
                      type="text"
                      value={currentMeta.title || ''}
                      onChange={(e) => updatePageMeta('title', e.target.value)}
                      placeholder={`${currentPageObj.title} | ${seoGlobal.site_name}`}
                      className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm outline-none focus:border-[#22C55E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#202124] mb-1">
                      Meta Description ({(currentMeta.description || '').length}/160 recommended)
                    </label>
                    <textarea
                      rows={3}
                      value={currentMeta.description || ''}
                      onChange={(e) => updatePageMeta('description', e.target.value)}
                      placeholder="Write a clear, compelling summary for search engines..."
                      className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm outline-none focus:border-[#22C55E]"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#202124] mb-1">Keywords (comma-separated)</label>
                      <input
                        type="text"
                        value={currentMeta.keywords || ''}
                        onChange={(e) => updatePageMeta('keywords', e.target.value)}
                        placeholder="ai, automation, skytracker"
                        className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm outline-none focus:border-[#22C55E]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#202124] mb-1">Canonical URL</label>
                      <input
                        type="text"
                        value={currentMeta.canonical || ''}
                        onChange={(e) => updatePageMeta('canonical', e.target.value)}
                        placeholder={`${siteBaseUrl}${selectedPath}`}
                        className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm outline-none focus:border-[#22C55E]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#202124] mb-1">Social Sharing Image (OG Image)</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={currentMeta.og_image || ''}
                          onChange={(e) => updatePageMeta('og_image', e.target.value)}
                          placeholder="https://..."
                          className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2 text-sm outline-none focus:border-[#22C55E]"
                        />
                        <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#F5F6F8] border border-[#E5E7EB] text-xs font-medium cursor-pointer hover:bg-gray-100 shrink-0">
                          <Upload className="w-3.5 h-3.5" />
                          {uploadingImage ? '...' : 'Upload'}
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleImageUpload(e.target.files?.[0], (url) => updatePageMeta('og_image', url))}
                          />
                        </label>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#202124] mb-1">Image ALT Text</label>
                      <input
                        type="text"
                        value={currentMeta.og_alt || ''}
                        onChange={(e) => updatePageMeta('og_alt', e.target.value)}
                        placeholder="Describe the social sharing image"
                        className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm outline-none focus:border-[#22C55E]"
                      />
                    </div>
                  </div>
                </div>

                {/* Live Previews */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white border border-[#E5E7EB] rounded-xl p-5 space-y-2">
                    <div className="text-xs font-semibold text-[#667085] uppercase flex items-center gap-1.5">
                      <Search className="w-3.5 h-3.5" /> Google Search Preview
                    </div>
                    <div className="p-3 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB] space-y-1">
                      <div className="text-xs text-[#202124] truncate">{siteBaseUrl}{selectedPath}</div>
                      <div className="text-base font-medium text-[#1A0DAB] truncate">
                        {currentMeta.title || `${currentPageObj.title} | ${seoGlobal.site_name}`}
                      </div>
                      <div className="text-xs text-[#4D5156] line-clamp-2">
                        {currentMeta.description || 'Add a meta description to control how this page appears in Google search results.'}
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-[#E5E7EB] rounded-xl p-5 space-y-2">
                    <div className="text-xs font-semibold text-[#667085] uppercase flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5" /> Social Media Preview
                    </div>
                    <div className="rounded-lg border border-[#E5E7EB] overflow-hidden bg-[#F9FAFB]">
                      {(currentMeta.og_image || seoGlobal.default_og_image) && (
                        <img
                          src={resolveMediaUrl(currentMeta.og_image || seoGlobal.default_og_image)}
                          alt={currentMeta.og_alt || currentPageObj.title}
                          className="w-full h-28 object-cover"
                        />
                      )}
                      <div className="p-3 space-y-1">
                        <div className="text-[11px] uppercase text-[#667085]">{seoGlobal.site_name}</div>
                        <div className="text-sm font-semibold text-[#202124] truncate">
                          {currentMeta.title || currentPageObj.title}
                        </div>
                        <div className="text-xs text-[#667085] line-clamp-2">
                          {currentMeta.description || 'Social sharing description preview.'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 3. STRUCTURED DATA & VERIFICATION */}
          {activeTab === 'structured' && (
            <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-5">
              <h3 className="text-base font-semibold text-[#202124]">Organization Structured Data & Search Console Verification</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#202124] mb-1">Website / Brand Name</label>
                  <input
                    type="text"
                    value={seoGlobal.site_name || ''}
                    onChange={(e) => setSeoGlobal({ ...seoGlobal, site_name: e.target.value })}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm outline-none focus:border-[#22C55E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#202124] mb-1">Primary Website URL</label>
                  <input
                    type="text"
                    value={seoGlobal.site_url || ''}
                    onChange={(e) => setSeoGlobal({ ...seoGlobal, site_url: e.target.value })}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm outline-none focus:border-[#22C55E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#202124] mb-1">Organization Legal Name (JSON-LD)</label>
                  <input
                    type="text"
                    value={seoGlobal.organization_name || ''}
                    onChange={(e) => setSeoGlobal({ ...seoGlobal, organization_name: e.target.value })}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm outline-none focus:border-[#22C55E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#202124] mb-1">Organization Logo URL</label>
                  <input
                    type="text"
                    value={seoGlobal.organization_logo || ''}
                    onChange={(e) => setSeoGlobal({ ...seoGlobal, organization_logo: e.target.value })}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm outline-none focus:border-[#22C55E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#202124] mb-1">Google Search Console Verification Code</label>
                  <input
                    type="text"
                    value={seoGlobal.google_verification || ''}
                    onChange={(e) => setSeoGlobal({ ...seoGlobal, google_verification: e.target.value })}
                    placeholder="google-site-verification content value"
                    className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm outline-none focus:border-[#22C55E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#202124] mb-1">Bing Webmaster Verification Code</label>
                  <input
                    type="text"
                    value={seoGlobal.bing_verification || ''}
                    onChange={(e) => setSeoGlobal({ ...seoGlobal, bing_verification: e.target.value })}
                    placeholder="msvalidate.01 content value"
                    className="w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-sm outline-none focus:border-[#22C55E]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* 4. SITEMAP & ROBOTS.TXT */}
          {activeTab === 'technical' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-[#202124]">robots.txt Configuration</h3>
                  <button
                    type="button"
                    onClick={() => setSeoRobots(DEFAULT_ROBOTS)}
                    className="inline-flex items-center gap-1 text-xs text-[#2563EB] hover:underline"
                  >
                    <RefreshCw className="w-3 h-3" /> Reset to Safe Default
                  </button>
                </div>
                <textarea
                  rows={8}
                  value={seoRobots}
                  onChange={(e) => setSeoRobots(e.target.value)}
                  className="w-full font-mono text-xs border border-[#E5E7EB] rounded-lg p-3.5 outline-none focus:border-[#22C55E]"
                />
                <a
                  href={`${apiOrigin}/robots.txt`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-[#2563EB] hover:underline"
                >
                  Open Live robots.txt <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-4">
                <h3 className="text-base font-semibold text-[#202124]">Dynamic sitemap.xml</h3>
                <p className="text-sm text-[#667085]">
                  Your sitemap is automatically updated whenever pages are published, updated, deleted, or marked as NoIndex.
                </p>
                <div className="p-3 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB] text-xs space-y-1">
                  <div><strong>Included URLs:</strong> {diagnostics.indexedCount}</div>
                  <div><strong>Excluded (NoIndex):</strong> {diagnostics.noindexPages.length}</div>
                </div>
                <a
                  href={`${apiOrigin}/sitemap.xml`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F5F6F8] border border-[#E5E7EB] text-xs font-medium text-[#202124] hover:bg-gray-100"
                >
                  <Globe className="w-3.5 h-3.5 text-[#16A34A]" /> View Live sitemap.xml <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
