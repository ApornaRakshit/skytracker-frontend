import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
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

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    website: '' // honeypot
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: 'error', message: 'Please fill in all required fields.' });
      return;
    }

    setSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const res = await api.post('/public/contact', form);
      setStatus({
        type: 'success',
        message: res.data.message || 'Your message has been sent successfully!'
      });
      setForm({ name: '', email: '', phone: '', message: '', website: '' });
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
    <div className="min-h-screen bg-[#3a3a3c] text-[#FFFFFF] py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-14">
        {/* 1. Contact Hero */}
        <div className="space-y-4 border-b border-[#333333] pb-10">
          <div className="text-xs uppercase tracking-widest text-[#AAAAAA]">
            <Link to="/" className="hover:text-[#FFFFFF] transition">
              Home
            </Link>
            <span className="mx-2 text-[#ED1725]">/</span>
            <span className="text-[#FFFFFF]">Contact</span>
          </div>

          <div className="w-12 h-1 bg-[#ED1725]" />

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#FFFFFF]">
            LET&apos;S TALK<span className="text-[#ED1725]">.</span>
          </h1>
          <h2 className="text-lg sm:text-xl font-semibold tracking-wide text-[#ED1725] uppercase">
            LET&apos;S CREATE SOMETHING GREAT.
          </h2>
          <p className="text-sm sm:text-base text-[#AAAAAA] max-w-2xl leading-relaxed">
            Reach out to {general.company_name || 'Sky Tracker BD'} for inquiries, partnerships, or project discussions. Our team is ready to assist you.
          </p>
        </div>

        {/* 2 & 3. Two-Column Contact Info + Contact Form */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Contact Information */}
          <div className="md:col-span-5 space-y-6">
            <div className="bg-[#151515] border border-[#333333] rounded-xl p-6 sm:p-7 space-y-5">
              <h3 className="text-lg font-bold text-[#FFFFFF] tracking-wide uppercase">
                Contact Information
              </h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#ED1725] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-[#AAAAAA] uppercase tracking-wider">Email</div>
                    <div className="text-[#FFFFFF] font-medium mt-0.5">
                      {general.email || 'Not configured yet'}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#ED1725] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-[#AAAAAA] uppercase tracking-wider">Phone</div>
                    <div className="text-[#FFFFFF] font-medium mt-0.5">
                      {general.phone || 'Not configured yet'}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#ED1725] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-[#AAAAAA] uppercase tracking-wider">Office Address</div>
                    <div className="text-[#FFFFFF] font-medium mt-0.5">
                      {general.address || 'Not configured yet'}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#ED1725] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-[#AAAAAA] uppercase tracking-wider">Business Hours</div>
                    <div className="text-[#FFFFFF] font-medium mt-0.5">
                      {general.business_hours || 'Sunday – Thursday, 9:00 AM – 6:00 PM'}
                    </div>
                  </div>
                </div>
              </div>

              {socialEntries.length > 0 && (
                <div className="pt-4 border-t border-[#333333]">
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
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#080808] border border-[#333333] hover:border-[#ED1725] text-xs font-medium text-[#FFFFFF] capitalize transition"
                      >
                        <Globe className="w-3.5 h-3.5 text-[#ED1725]" />
                        {platform}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="md:col-span-7 bg-[#151515] border border-[#333333] rounded-xl p-6 sm:p-8 space-y-5"
          >
            <h3 className="text-lg font-bold text-[#FFFFFF] tracking-wide uppercase">
              Send a Message
            </h3>

            {status.message && (
              <div
                className={`flex items-center gap-2.5 p-3.5 rounded-lg text-sm border ${
                  status.type === 'success'
                    ? 'bg-emerald-950/60 border-emerald-700 text-emerald-300'
                    : 'bg-red-950/60 border-[#ED1725] text-red-200'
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
                  Full Name <span className="text-[#ED1725]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name"
                  className="w-full bg-[#080808] border border-[#333333] focus:border-[#ED1725] rounded-lg px-3.5 py-3 text-sm text-[#FFFFFF] placeholder-[#666666] outline-none transition"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#AAAAAA] uppercase tracking-wider mb-1.5">
                  Email Address <span className="text-[#ED1725]">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full bg-[#080808] border border-[#333333] focus:border-[#ED1725] rounded-lg px-3.5 py-3 text-sm text-[#FFFFFF] placeholder-[#666666] outline-none transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#AAAAAA] uppercase tracking-wider mb-1.5">
                Phone Number
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+880..."
                className="w-full bg-[#080808] border border-[#333333] focus:border-[#ED1725] rounded-lg px-3.5 py-3 text-sm text-[#FFFFFF] placeholder-[#666666] outline-none transition"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#AAAAAA] uppercase tracking-wider mb-1.5">
                Message <span className="text-[#ED1725]">*</span>
              </label>
              <textarea
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us about your inquiry..."
                className="w-full bg-[#080808] border border-[#333333] focus:border-[#ED1725] rounded-lg px-3.5 py-3 text-sm text-[#FFFFFF] placeholder-[#666666] outline-none transition resize-y"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full flex items-center justify-center gap-2 bg-[#ED1725] hover:bg-[#CB1220] disabled:opacity-50 text-[#FFFFFF] py-3.5 rounded-lg font-semibold text-sm uppercase tracking-wider transition"
            >
              <Send className="w-4 h-4" />
              {submitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>

        {/* 4. Additional Information */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {[
            {
              icon: Briefcase,
              title: 'Business Inquiries',
              desc: 'Questions about our services, pricing, or enterprise solutions.'
            },
            {
              icon: Handshake,
              title: 'Partnership Opportunities',
              desc: 'Collaborate with Sky Tracker BD on regional and global initiatives.'
            },
            {
              icon: MessageSquare,
              title: 'Project Discussions',
              desc: 'Share your project requirements and get a tailored consultation.'
            }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-[#151515] border border-[#333333] hover:border-[#ED1725]/60 rounded-xl p-6 space-y-2.5 transition"
              >
                <Icon className="w-5 h-5 text-[#ED1725]" />
                <h4 className="text-base font-semibold text-[#FFFFFF]">{item.title}</h4>
                <p className="text-xs text-[#AAAAAA] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* 5. Location */}
        <div className="bg-[#151515] border border-[#333333] rounded-xl overflow-hidden">
          {general.address ? (
            <iframe
              title="Office Location"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(general.address)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
              className="w-full h-72 border-0 grayscale invert contrast-90"
              loading="lazy"
            />
          ) : (
            <div className="h-56 flex flex-col items-center justify-center text-center p-6 space-y-2">
              <MapPin className="w-7 h-7 text-[#ED1725]" />
              <div className="text-sm font-medium text-[#FFFFFF]">Location Map</div>
              <p className="text-xs text-[#AAAAAA] max-w-md">
                Configure your verified office address in Website Settings to display the interactive Google Map here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
