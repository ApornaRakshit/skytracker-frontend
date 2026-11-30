import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Save, CheckCircle2 } from 'lucide-react';
import api from '../../services/api';

const DEFAULT_GENERAL = {
  company_name: 'Sky Tracker BD',
  email: '',
  phone: '',
  address: '',
  business_hours: 'Sunday – Thursday, 9:00 AM – 6:00 PM',
  webmail_url: '',
  seo_title: 'Sky Tracker BD',
  seo_description: ''
};

const DEFAULT_SOCIAL = {
  facebook: '',
  instagram: '',
  youtube: '',
  linkedin: '',
  twitter: ''
};

export default function Settings() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'contact';

  const [general, setGeneral] = useState(DEFAULT_GENERAL);
  const [social, setSocial] = useState(DEFAULT_SOCIAL);
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    api
      .get('/admin/settings')
      .then((res) => {
        if (res.data.settings?.general) setGeneral({ ...DEFAULT_GENERAL, ...res.data.settings.general });
        if (res.data.settings?.social) setSocial({ ...DEFAULT_SOCIAL, ...res.data.settings.social });
      })
      .catch(() => {});
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    await api.put('/admin/settings', {
      group: 'general',
      settings: { general, social }
    });
    setSavedMsg('Settings saved!');
    setTimeout(() => setSavedMsg(''), 3000);
  };

  const tabs = [
    { id: 'branding', label: 'Branding & Appearance' },
    { id: 'contact', label: 'Contact Information' },
    { id: 'social', label: 'Social Media' },
    { id: 'webmail', label: 'Webmail' },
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
                className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#ED1725] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
              />
            </div>
          </div>
        )}

        {activeTab === 'contact' && (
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
                  className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#ED1725] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
                />
              </div>
            ))}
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
                  className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#ED1725] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
                />
              </div>
            ))}
          </div>
        )}

        {activeTab === 'webmail' && (
          <div>
            <label className="block text-sm font-medium text-[#202124] mb-1.5">External Webmail URL</label>
            <input
              type="url"
              value={general.webmail_url || ''}
              onChange={(e) => setGeneral({ ...general, webmail_url: e.target.value })}
              placeholder="https://webmail.skytrackerbd.biz"
              className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#ED1725] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
            />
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
                className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#ED1725] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#202124] mb-1.5">SEO Meta Description</label>
              <textarea
                rows={3}
                value={general.seo_description || ''}
                onChange={(e) => setGeneral({ ...general, seo_description: e.target.value })}
                className="w-full bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#ED1725] rounded-lg px-3.5 py-2.5 text-sm text-[#202124] outline-none"
              />
            </div>
          </div>
        )}

        <button
          type="submit"
          className="inline-flex items-center gap-2 bg-[#ED1725] hover:bg-[#CB1220] text-white px-5 py-2.5 rounded-lg text-sm font-medium"
        >
          <Save className="w-4 h-4" /> Save Settings
        </button>
      </form>
    </div>
  );
}
