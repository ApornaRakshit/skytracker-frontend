import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  Clock,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Briefcase,
  Handshake,
  MessageSquare,
  Globe
} from 'lucide-react';
import api from '../../services/api';
import { useSite } from '../../context/SiteContext';

export default function Contact() {
  const { settings } = useSite();
  const general = settings.general || {};
  const social = settings.social || {};
  const theme = settings.theme || {};
  const contactPage = settings.contact_page || {};

  const pageBgColor = contactPage.background_color || theme.contact_bg || '#3a3a3c';
  const accentColor = contactPage.accent_color || '#22C55E';
  const cardBgColor = contactPage.card_bg_color || '#151515';
  const cardBorderColor = contactPage.card_border_color || '#333333';

  const defaultCards = [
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
  ];
  const cardIcons = [Briefcase, Handshake, MessageSquare];
  const cards = contactPage.cards?.length ? contactPage.cards : defaultCards;

  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
    website: '' // honeypot
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [emailError, setEmailError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: 'error', message: 'Please fill in all required fields.' });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      setEmailError('Please enter a proper email address.');
      return;
    }
    setEmailError('');

    setSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const res = await api.post('/public/contact', form);
      setStatus({
        type: 'success',
        message: res.data.message || 'Your message has been sent successfully!'
      });
      setForm({ name: '', email: '', message: '', website: '' });
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.response?.data?.message || 'Failed to send message. Please try again.'
      });
    } finally {
      setSubmitting(false);
    }
  };

  const socialEntries = Object.entries(social).filter(([, url]) => Boolean(url));

  return (
    <div
      className="min-h-screen text-[#FFFFFF] pt-14 pb-52 sm:pb-56 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: pageBgColor }}
    >
      <div className="max-w-6xl mx-auto space-y-14">
        {/* 1. Contact Hero */}
        {contactPage.show_hero !== false && (
        <div className="space-y-4 pb-10" style={{ borderBottom: `1px solid ${cardBorderColor}` }}>
          <div className="text-xs uppercase tracking-widest text-[#AAAAAA]">
            <Link to="/" className="hover:text-[#FFFFFF] transition">
              Home
            </Link>
            <span className="mx-2" style={{ color: accentColor }}>/</span>
            <span className="text-[#FFFFFF]">Contact</span>
          </div>

          <div className="w-12 h-1" style={{ backgroundColor: accentColor }} />

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#FFFFFF]">
            {contactPage.hero_title || "LET'S TALK"}<span style={{ color: accentColor }}>.</span>
          </h1>
          <h2 className="text-lg sm:text-xl font-semibold tracking-wide uppercase" style={{ color: accentColor }}>
            {contactPage.hero_subtitle || "LET'S CREATE SOMETHING GREAT."}
          </h2>
          <p className="text-sm sm:text-base text-[#AAAAAA] max-w-2xl leading-relaxed">
            {contactPage.hero_description ||
              `Reach out to ${general.company_name || 'AI Workspace Center'} for inquiries, partnerships, or project discussions. Our team is ready to assist you.`}
          </p>
        </div>
        )}

        {/* 2 & 3. Two-Column Contact Info + Contact Form */}
        {(contactPage.show_info !== false || contactPage.show_form !== false) && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Contact Information */}
          {contactPage.show_info !== false && (
          <div className={contactPage.show_form !== false ? 'md:col-span-5 space-y-6' : 'md:col-span-12 space-y-6'}>
            <div
              className="rounded-xl p-6 sm:p-7 space-y-5"
              style={{ backgroundColor: cardBgColor, border: `1px solid ${cardBorderColor}` }}
            >
              <h3 className="text-lg font-bold text-[#FFFFFF] tracking-wide uppercase">
                Contact Information
              </h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 shrink-0 mt-0.5" style={{ color: accentColor }} />
                  <div>
                    <div className="text-xs text-[#AAAAAA] uppercase tracking-wider">Email</div>
                    <div className="text-[#FFFFFF] font-medium mt-0.5">
                      {general.email || 'support@aiworkspace.center'}
                    </div>
                  </div>
                </div>
                {general.phone && (
                  <div className="flex items-start gap-3.5">
                    <Phone className="w-5 h-5 shrink-0 mt-0.5" style={{ color: accentColor }} />
                    <div>
                      <div className="text-xs text-[#AAAAAA] uppercase tracking-wider">Phone</div>
                      <div className="text-[#FFFFFF] font-medium mt-0.5">{general.phone}</div>
                    </div>
                  </div>
                )}
                {general.address && (
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 shrink-0 mt-0.5" style={{ color: accentColor }} />
                    <div>
                      <div className="text-xs text-[#AAAAAA] uppercase tracking-wider">Office Address</div>
                      <div className="text-[#FFFFFF] font-medium mt-0.5">{general.address}</div>
                    </div>
                  </div>
                )}
                {general.business_hours && (
                  <div className="flex items-start gap-3.5">
                    <Clock className="w-5 h-5 shrink-0 mt-0.5" style={{ color: accentColor }} />
                    <div>
                      <div className="text-xs text-[#AAAAAA] uppercase tracking-wider">Business Hours</div>
                      <div className="text-[#FFFFFF] font-medium mt-0.5">{general.business_hours}</div>
                    </div>
                  </div>
                )}
              </div>

              {socialEntries.length > 0 && (
                <div className="pt-4" style={{ borderTop: `1px solid ${cardBorderColor}` }}>
                  <div className="text-xs text-[#AAAAAA] uppercase tracking-wider mb-3">
                    Follow Us
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {socialEntries.map(([platform, url]) => (
                      <a
                        key={platform}
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#080808] text-xs font-medium text-[#FFFFFF] capitalize transition"
                        style={{ border: `1px solid ${cardBorderColor}` }}
                      >
                        <Globe className="w-3.5 h-3.5" style={{ color: accentColor }} />
                        {platform}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          )}

          {/* Contact Form */}
          {contactPage.show_form !== false && (
          <form
            onSubmit={handleSubmit}
            noValidate
            className={`${contactPage.show_info !== false ? 'md:col-span-7' : 'md:col-span-12'} rounded-xl p-6 sm:p-8 space-y-5`}
            style={{ backgroundColor: cardBgColor, border: `1px solid ${cardBorderColor}` }}
          >
            <h3 className="text-lg font-bold text-[#FFFFFF] tracking-wide uppercase">
              Send a Message
            </h3>

            {status.message && (
              <div
                className={`flex items-center gap-2.5 p-3.5 rounded-lg text-sm border ${
                  status.type === 'success'
                    ? 'bg-emerald-950/60 border-emerald-700 text-emerald-300'
                    : 'bg-red-950/60 border-[#22C55E] text-red-200'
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

            {/* Honeypot field */}
            <input
              type="text"
              name="website"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#AAAAAA] uppercase tracking-wider mb-1.5">
                  Full Name <span className="text-[#22C55E]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name"
                  className="w-full bg-[#080808] border border-[#333333] focus:border-[#22C55E] rounded-lg px-3.5 py-3 text-sm text-[#FFFFFF] placeholder-[#666666] outline-none transition"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#AAAAAA] uppercase tracking-wider mb-1.5">
                  Email Address <span className="text-[#22C55E]">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => {
                    setForm({ ...form, email: e.target.value });
                    if (emailError) setEmailError('');
                  }}
                  placeholder="you@example.com"
                  className={`w-full bg-[#080808] border rounded-lg px-3.5 py-3 text-sm text-[#FFFFFF] placeholder-[#666666] outline-none transition ${
                    emailError ? 'border-amber-400 focus:border-amber-400' : 'border-[#333333] focus:border-[#22C55E]'
                  }`}
                />
                {emailError && <p className="text-xs text-amber-400 mt-1.5">{emailError}</p>}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#AAAAAA] uppercase tracking-wider mb-1.5">
                Message <span className="text-[#22C55E]">*</span>
              </label>
              <textarea
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us about your inquiry..."
                className="w-full bg-[#080808] border border-[#333333] focus:border-[#22C55E] rounded-lg px-3.5 py-3 text-sm text-[#FFFFFF] placeholder-[#666666] outline-none transition resize-y"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50 text-[#FFFFFF] py-3.5 rounded-lg font-semibold text-sm uppercase tracking-wider transition"
              style={{ backgroundColor: accentColor }}
            >
              <Send className="w-4 h-4" />
              {submitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
          )}
        </div>
        )}

        {/* 4. Additional Information */}
        {contactPage.show_cards !== false && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {cards.map((item, idx) => {
            const Icon = cardIcons[idx % cardIcons.length];
            return (
              <div
                key={idx}
                className="rounded-xl p-6 space-y-2.5 transition"
                style={{ backgroundColor: cardBgColor, border: `1px solid ${cardBorderColor}` }}
              >
                <Icon className="w-5 h-5" style={{ color: accentColor }} />
                <h4 className="text-base font-semibold text-[#FFFFFF]">{item.title}</h4>
                <p className="text-xs text-[#AAAAAA] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
        )}

        {/* 5. Location */}
        {contactPage.show_map !== false && general.address && (
          <div className="rounded-xl overflow-hidden" style={{ backgroundColor: cardBgColor, border: `1px solid ${cardBorderColor}` }}>
            <iframe
              title="Office Location"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(general.address)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
              className="w-full h-72 border-0 grayscale invert contrast-90"
              loading="lazy"
            />
          </div>
        )}
      </div>
    </div>
  );
}
