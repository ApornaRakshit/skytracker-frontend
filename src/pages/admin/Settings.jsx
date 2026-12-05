import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Save, CheckCircle2 } from 'lucide-react';
import api from '../../services/api';

const DEFAULT_GENERAL = {
  company_name: 'AI Workspace Center',
  email: '',
  phone: '',
  address: '',
  business_hours: 'Sunday – Thursday, 9:00 AM – 6:00 PM',
  webmail_url: '',
  seo_title: 'AI Workspace Center',
  seo_description: '',
  enable_logs_delete: false
};

const DEFAULT_SOCIAL = {
  facebook: '',
  instagram: '',
  youtube: '',
  linkedin: '',
  twitter: ''
};

const DEFAULT_MAIL = {
  smtp_enabled: 0,
  smtp_host: '',
  smtp_port: '465',
  smtp_encryption: 'ssl',
  smtp_user: '',
  smtp_pass: '',
  from_name: 'AI Workspace Center',
  from_email: '',
  receiver_email: ''
};

const DEFAULT_THEME = {
  custom_bg: '#ffffff',
  navbar_bg: '#000000',
  navbar_glass: true,
  navbar_sticky: true
};

const DEFAULT_CONTACT_PAGE = {
  show_hero: true,
  show_info: true,
  show_form: true,
  show_cards: true,
  show_map: true,
  background_color: '#3a3a3c',
  accent_color: '#22C55E',
  card_bg_color: '#151515',
  card_border_color: '#333333',
  hero_title: "LET'S TALK",
  hero_subtitle: "LET'S CREATE SOMETHING GREAT.",
  hero_description:
    'Reach out to AI Workspace Center for inquiries, partnerships, or project discussions. Our team is ready to assist you.',
  cards: [
    {
      title: 'Business Inquiries',
      desc: 'Questions about our services, pricing, or enterprise solutions.'
    },
    {
      title: 'Partnership Opportunities',
      desc: 'Collaborate with AI Workspace Center on regional and global initiatives.'
    },
    {
      title: 'Project Discussions',
      desc: 'Share your project requirements and get a tailored consultation.'
    }
  ]
};

export default function Settings() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'contact';

  const [general, setGeneral] = useState(DEFAULT_GENERAL);
  const [social, setSocial] = useState(DEFAULT_SOCIAL);
  const [mail, setMail] = useState(DEFAULT_MAIL);
  const [contactPage, setContactPage] = useState(DEFAULT_CONTACT_PAGE);
  const [theme, setTheme] = useState(DEFAULT_THEME);
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    api
      .get('/admin/settings')
      .then((res) => {
        if (res.data.settings?.general) setGeneral({ ...DEFAULT_GENERAL, ...res.data.settings.general });
        if (res.data.settings?.social) setSocial({ ...DEFAULT_SOCIAL, ...res.data.settings.social });
        if (res.data.settings?.mail) setMail({ ...DEFAULT_MAIL, ...res.data.settings.mail });
        if (res.data.settings?.theme) setTheme({ ...DEFAULT_THEME, ...res.data.settings.theme });
        if (res.data.settings?.contact_page) {
          setContactPage({
            ...DEFAULT_CONTACT_PAGE,
            ...res.data.settings.contact_page,
            cards: res.data.settings.contact_page.cards?.length
              ? res.data.settings.contact_page.cards
              : DEFAULT_CONTACT_PAGE.cards
          });
        }
      })
      .catch(() => {});
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    await api.put('/admin/settings', {
      group: 'general',
      settings: { general, social, mail, contact_page: contactPage, theme }
    });
    setSavedMsg('Settings saved!');
    setTimeout(() => setSavedMsg(''), 3000);
  };

  const tabs = [
    { id: 'branding', label: 'Branding & Appearance' },
    { id: 'contact', label: 'Contact Information' },
    { id: 'webmail', label: 'Webmail & SMTP' },
    { id: 'seo', label: 'SEO Settings' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#202124]">Website Settings</h2>
          <p className="text-sm text-[#667085] mt-1">Configure branding, contact info, social links, webmail, and SEO.</p>
        </div>
        {savedMsg && (
          <span className="inline-flex items-center gap-1.5 text-[#16A34A] text-sm font-medium bg-green-50 border border-green-200 px-3 py-1.5 rounded-lg">
            <CheckCircle2 className="w-4 h-4" /> {savedMsg}
          </span>
        )}
      </div>

      <form onSubmit={handleSave} className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl p-6 shadow-xs space-y-5">
        {activeTab === 'branding' && (
          <div className="space-y-4">
            <h3 className="text-base font-semibold text-[#202124]">Branding & Appearance</h3>
            <div>
              <label className="block text-sm font-medium text-[#202124] mb-1.5">Company Name</label>
              <input
                type="text"
                value={general.company_name || ''}
                onChange={(e) => setGeneral({ ...general, company_name: e.target.value })}
                className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
              />
            </div>
            <label className="inline-flex items-center gap-2 text-sm font-medium text-[#202124] cursor-pointer pt-2">
              <input
                type="checkbox"
                checked={Boolean(general.enable_logs_delete)}
                onChange={(e) => setGeneral({ ...general, enable_logs_delete: e.target.checked })}
                className="rounded border-gray-300"
              />
              Enable Activity Logs Delete Option (Show checkboxes & Trash Bin)
            </label>

            <div className="pt-5 border-t border-[#E5E7EB] space-y-4">
              <div>
                <h4 className="text-sm font-semibold text-[#202124]">Custom Pages Default Background</h4>
                <p className="text-xs text-[#667085] mt-0.5">
                  Home, About, Clients/Partners, and Contact page colors are managed directly inside each page&apos;s own manager.
                </p>
              </div>
              <div className="flex items-center justify-between max-w-xs border border-[#E5E7EB] rounded-lg px-3 py-2">
                <span className="text-xs font-medium text-[#202124]">Custom Pages Background</span>
                <input
                  type="color"
                  value={theme.custom_bg || '#ffffff'}
                  onChange={(e) => setTheme({ ...theme, custom_bg: e.target.value })}
                  className="w-8 h-7 rounded cursor-pointer border-0 bg-transparent"
                />
              </div>
            </div>

            <div className="pt-5 border-t border-[#E5E7EB] space-y-4">
              <h4 className="text-sm font-semibold text-[#202124]">Navigation Bar Appearance</h4>
              <div className="flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-2.5 border border-[#E5E7EB] rounded-lg px-3 py-2">
                  <span className="text-xs font-medium text-[#202124]">Navbar Color</span>
                  <input
                    type="color"
                    value={theme.navbar_bg || '#000000'}
                    onChange={(e) => setTheme({ ...theme, navbar_bg: e.target.value })}
                    className="w-8 h-7 rounded cursor-pointer border-0 bg-transparent"
                  />
                </div>
                <label className="inline-flex items-center gap-2 text-sm font-medium text-[#202124] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={theme.navbar_glass !== false}
                    onChange={(e) => setTheme({ ...theme, navbar_glass: e.target.checked })}
                    className="rounded border-gray-300"
                  />
                  Glass Effect
                </label>
                <label className="inline-flex items-center gap-2 text-sm font-medium text-[#202124] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={theme.navbar_sticky !== false}
                    onChange={(e) => setTheme({ ...theme, navbar_sticky: e.target.checked })}
                    className="rounded border-gray-300"
                  />
                  Sticky Navbar
                </label>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              ['Company Email', 'email'],
              ['Phone Number', 'phone'],
              ['Office Address', 'address'],
              ['Business Hours', 'business_hours']
            ].map(([label, key]) => (
              <div key={key}>
                <label className="block text-sm font-medium text-[#202124] mb-1.5">{label}</label>
                <input
                  type="text"
                  value={general[key] || ''}
                  onChange={(e) => setGeneral({ ...general, [key]: e.target.value })}
                  className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
                />
              </div>
            ))}
            </div>

            <div className="pt-5 border-t border-[#E5E7EB] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-[#202124]">Contact Page Content</h3>
                <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#202124]">
                  {[
                    ['Hero Section', 'show_hero'],
                    ['Contact Info', 'show_info'],
                    ['Contact Form', 'show_form'],
                    ['Info Cards', 'show_cards'],
                    ['Location Map', 'show_map']
                  ].map(([label, key]) => (
                    <label key={key} className="inline-flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={contactPage[key] !== false}
                        onChange={(e) => setContactPage({ ...contactPage, [key]: e.target.checked })}
                        className="rounded border-gray-300"
                      />
                      {label}
                    </label>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#202124] mb-1.5">Hero Title</label>
                  <input
                    type="text"
                    value={contactPage.hero_title || ''}
                    onChange={(e) => setContactPage({ ...contactPage, hero_title: e.target.value })}
                    className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#202124] mb-1.5">Hero Subtitle</label>
                  <input
                    type="text"
                    value={contactPage.hero_subtitle || ''}
                    onChange={(e) => setContactPage({ ...contactPage, hero_subtitle: e.target.value })}
                    className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#202124] mb-1.5">Hero Description</label>
                <textarea
                  rows={2}
                  value={contactPage.hero_description || ''}
                  onChange={(e) => setContactPage({ ...contactPage, hero_description: e.target.value })}
                  className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
                />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                {[
                  ['Page Background', 'background_color', '#3a3a3c'],
                  ['Accent Color', 'accent_color', '#22C55E'],
                  ['Card Background', 'card_bg_color', '#151515'],
                  ['Card Border', 'card_border_color', '#333333']
                ].map(([label, key, fallback]) => (
                  <div key={key} className="flex items-center justify-between border border-[#E5E7EB] rounded-lg px-3 py-2 bg-[#F9FAFB]">
                    <span className="text-xs font-medium text-[#202124]">{label}</span>
                    <input
                      type="color"
                      value={contactPage[key] || fallback}
                      onChange={(e) => setContactPage({ ...contactPage, [key]: e.target.value })}
                      className="w-8 h-7 rounded cursor-pointer border-0 bg-transparent"
                    />
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {(contactPage.cards || []).map((card, idx) => (
                  <div key={idx} className="p-3.5 border border-[#E5E7EB] rounded-lg space-y-2.5 bg-[#F9FAFB]">
                    <div className="text-xs font-semibold text-[#667085] uppercase">Card {idx + 1}</div>
                    <input
                      type="text"
                      placeholder="Card Title"
                      value={card.title || ''}
                      onChange={(e) => {
                        const next = [...contactPage.cards];
                        next[idx] = { ...next[idx], title: e.target.value };
                        setContactPage({ ...contactPage, cards: next });
                      }}
                      className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3 py-2 text-sm text-[#202124] outline-none"
                    />
                    <textarea
                      rows={2}
                      placeholder="Card Description"
                      value={card.desc || ''}
                      onChange={(e) => {
                        const next = [...contactPage.cards];
                        next[idx] = { ...next[idx], desc: e.target.value };
                        setContactPage({ ...contactPage, cards: next });
                      }}
                      className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3 py-2 text-sm text-[#202124] outline-none"
                    />
                  </div>
                ))}
              </div>
              {contactPage.show_map !== false && general.address && (
                <div className="pt-2 space-y-1.5">
                  <div className="text-xs font-medium text-[#667085]">Live Location Map Preview</div>
                  <div className="rounded-lg overflow-hidden border border-[#E5E7EB]">
                    <iframe
                      title="Admin Office Location Preview"
                      src={`https://maps.google.com/maps?q=${encodeURIComponent(general.address)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                      className="w-full h-56 border-0"
                      loading="lazy"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'social' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.keys(DEFAULT_SOCIAL).map((key) => (
              <div key={key}>
                <label className="block text-sm font-medium text-[#202124] mb-1.5 capitalize">{key} URL</label>
                <input
                  type="url"
                  value={social[key] || ''}
                  onChange={(e) => setSocial({ ...social, [key]: e.target.value })}
                  placeholder={`https://${key}.com/...`}
                  className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
                />
              </div>
            ))}
          </div>
        )}

        {activeTab === 'webmail' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-[#E5E7EB]">
              <div>
                <h3 className="text-base font-semibold text-[#202124]">SMTP / Mail Server Configuration</h3>
                <p className="text-xs text-[#667085] mt-0.5">
                  Configure cPanel or any custom SMTP server to send contact form and password reset emails.
                </p>
              </div>
              <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                <span className="text-xs font-medium text-[#202124]">
                  SMTP Reset Mode: {Number(mail.smtp_enabled) === 1 ? 'ON (1)' : 'OFF (0)'}
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={Number(mail.smtp_enabled) === 1}
                  onClick={() =>
                    setMail({ ...mail, smtp_enabled: Number(mail.smtp_enabled) === 1 ? 0 : 1 })
                  }
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                    Number(mail.smtp_enabled) === 1 ? 'bg-[#22C55E]' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                      Number(mail.smtp_enabled) === 1 ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#202124] mb-1.5">SMTP Host</label>
                <input
                  type="text"
                  value={mail.smtp_host || ''}
                  onChange={(e) => setMail({ ...mail, smtp_host: e.target.value })}
                  placeholder="mail.yourdomain.com"
                  className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-[#202124] mb-1.5">SMTP Port</label>
                  <input
                    type="text"
                    value={mail.smtp_port || ''}
                    onChange={(e) => setMail({ ...mail, smtp_port: e.target.value })}
                    placeholder="465"
                    className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#202124] mb-1.5">Encryption</label>
                  <select
                    value={mail.smtp_encryption || 'ssl'}
                    onChange={(e) => setMail({ ...mail, smtp_encryption: e.target.value })}
                    className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
                  >
                    <option value="ssl">SSL/TLS (465)</option>
                    <option value="tls">STARTTLS (587)</option>
                    <option value="none">None (25)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#202124] mb-1.5">SMTP Username / Email</label>
                <input
                  type="text"
                  value={mail.smtp_user || ''}
                  onChange={(e) => setMail({ ...mail, smtp_user: e.target.value })}
                  placeholder="noreply@yourdomain.com"
                  className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#202124] mb-1.5">SMTP Password</label>
                <input
                  type="password"
                  autoComplete="new-password"
                  value={mail.smtp_pass || ''}
                  onChange={(e) => setMail({ ...mail, smtp_pass: e.target.value })}
                  placeholder="••••••••"
                  className="w-full !bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3.5 py-2.5 text-sm !text-[#202124] caret-[#202124] outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#202124] mb-1.5">From Name</label>
                <input
                  type="text"
                  value={mail.from_name || ''}
                  onChange={(e) => setMail({ ...mail, from_name: e.target.value })}
                  placeholder="AI Workspace Center"
                  className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#202124] mb-1.5">From Email</label>
                <input
                  type="email"
                  value={mail.from_email || ''}
                  onChange={(e) => setMail({ ...mail, from_email: e.target.value })}
                  placeholder="noreply@yourdomain.com"
                  className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-[#202124] mb-1.5">Receiver Email (Contact Form Destination)</label>
                <input
                  type="email"
                  value={mail.receiver_email || ''}
                  onChange={(e) => setMail({ ...mail, receiver_email: e.target.value })}
                  placeholder="admin@yourdomain.com"
                  className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-[#E5E7EB]">
              <label className="block text-sm font-medium text-[#202124] mb-1.5">External Webmail URL</label>
              <input
                type="url"
                value={general.webmail_url || ''}
                onChange={(e) => setGeneral({ ...general, webmail_url: e.target.value })}
                placeholder="https://webmail.skytrackerbd.biz"
                className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
              />
            </div>
          </div>
        )}

        {activeTab === 'seo' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#202124] mb-1.5">SEO Title</label>
              <input
                type="text"
                value={general.seo_title || ''}
                onChange={(e) => setGeneral({ ...general, seo_title: e.target.value })}
                className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#202124] mb-1.5">SEO Meta Description</label>
              <textarea
                rows={3}
                value={general.seo_description || ''}
                onChange={(e) => setGeneral({ ...general, seo_description: e.target.value })}
                className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#22C55E] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
              />
            </div>
          </div>
        )}

        <button
          type="submit"
          className="inline-flex items-center gap-2 bg-[#22C55E] hover:bg-[#16A34A] text-white px-5 py-2.5 rounded-lg text-sm font-medium"
        >
          <Save className="w-4 h-4" /> Save Settings
        </button>
      </form>
    </div>
  );
}
