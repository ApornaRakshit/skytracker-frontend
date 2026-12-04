import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  Users,
  Mail,
  MailOpen,
  RefreshCw,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Plus,
  Settings,
  Image
} from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function Dashboard() {
  const { admin } = useAuth();
  const [stats, setStats] = useState({
    totalPages: 0,
    totalClients: 0,
    totalMessages: 0,
    unreadMessages: 0
  });
  const [recentMessages, setRecentMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [connected, setConnected] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [statsRes, msgRes] = await Promise.all([
        api.get('/admin/dashboard/stats'),
        api.get('/admin/messages')
      ]);
      setStats(statsRes.data.stats);
      setRecentMessages((msgRes.data.messages || []).slice(0, 5));
      setConnected(true);
    } catch (err) {
      setConnected(false);
      setError(err.response?.data?.message || 'Unable to load dashboard data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const cards = [
    {
      title: 'Total Website Pages',
      value: stats.totalPages,
      description: 'Published and draft pages',
      icon: FileText,
      to: '/admin/pages'
    },
    {
      title: 'Total Clients',
      value: stats.totalClients,
      description: 'Active client logos',
      icon: Users,
      to: '/admin/clients'
    },
    {
      title: 'Total Contact Messages',
      value: stats.totalMessages,
      description: 'All customer inquiries',
      icon: Mail,
      to: '/admin/messages'
    },
    {
      title: 'Unread Messages',
      value: stats.unreadMessages,
      description: 'Awaiting review',
      icon: MailOpen,
      to: '/admin/messages'
    }
  ];

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl p-6 flex flex-wrap items-center justify-between gap-4 shadow-xs">
        <div>
          <p className="text-xs font-medium text-[#667085] uppercase tracking-wider">{today}</p>
          <h2 className="text-2xl font-bold text-[#202124] mt-1">
            Welcome back, {admin?.name || 'Admin'}
          </h2>
          <p className="text-sm text-[#667085] mt-1">
            Manage your AI Workspace Center website content, clients, and customer messages.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={fetchData}
            disabled={loading}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] hover:bg-[#F5F6F8] text-sm font-medium text-[#202124] disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#ED1725] hover:bg-[#CB1220] text-sm font-medium text-white"
          >
            <ExternalLink className="w-4 h-4" />
            Visit Website
          </a>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-4 rounded-xl bg-red-50 border border-red-200 text-[#DC2626] text-sm">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}

      {/* 4 Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              to={card.to}
              className="bg-[#FFFFFF] border border-[#E5E7EB] hover:border-[#ED1725]/40 rounded-xl p-5 shadow-xs transition group"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#667085]">{card.title}</span>
                <div className="w-10 h-10 rounded-lg bg-[#ED1725]/10 text-[#ED1725] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="text-3xl font-bold text-[#202124] mt-3">
                {loading ? '—' : card.value}
              </div>
              <p className="text-xs text-[#667085] mt-1">{card.description}</p>
            </Link>
          );
        })}
      </div>

      {/* Recent Messages & System Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Contact Messages */}
        <div className="lg:col-span-2 bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-[#202124]">Recent Contact Messages</h3>
            <Link to="/admin/messages" className="text-sm font-medium text-[#ED1725] hover:underline">
              View All
            </Link>
          </div>
          {recentMessages.length === 0 ? (
            <div className="py-8 text-center text-sm text-[#667085]">No contact messages yet.</div>
          ) : (
            <div className="divide-y divide-[#E5E7EB]">
              {recentMessages.map((m) => (
                <div key={m.id} className="py-3 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-[#202124] truncate">{m.name}</span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          m.status === 'unread'
                            ? 'bg-red-50 text-[#DC2626]'
                            : m.status === 'replied'
                            ? 'bg-green-50 text-[#16A34A]'
                            : 'bg-gray-100 text-[#667085]'
                        }`}
                      >
                        {m.status}
                      </span>
                    </div>
                    <p className="text-xs text-[#667085] mt-0.5 truncate">{m.message}</p>
                  </div>
                  <span className="text-xs text-[#98A2B3] shrink-0">
                    {new Date(m.created_at).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* System Status & Quick Actions */}
        <div className="space-y-6">
          <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl p-6 shadow-xs space-y-3">
            <h3 className="text-lg font-semibold text-[#202124]">System Status</h3>
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#667085]">Backend & MySQL</span>
              <span className={`inline-flex items-center gap-1.5 font-medium ${connected ? 'text-[#16A34A]' : 'text-[#DC2626]'}`}>
                <CheckCircle2 className="w-4 h-4" />
                {connected ? 'Connected' : 'Disconnected'}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#667085]">Admin Session</span>
              <span className="text-[#16A34A] font-medium">Authenticated</span>
            </div>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl p-6 shadow-xs space-y-3">
            <h3 className="text-lg font-semibold text-[#202124]">Quick Actions</h3>
            <div className="grid grid-cols-1 gap-2">
              <Link
                to="/admin/pages"
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg border border-[#E5E7EB] hover:bg-[#F5F6F8] text-sm font-medium text-[#202124]"
              >
                <Plus className="w-4 h-4 text-[#ED1725]" /> Create New Page
              </Link>
              <Link
                to="/admin/clients"
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg border border-[#E5E7EB] hover:bg-[#F5F6F8] text-sm font-medium text-[#202124]"
              >
                <Users className="w-4 h-4 text-[#ED1725]" /> Add Client Logo
              </Link>
              <Link
                to="/admin/media"
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg border border-[#E5E7EB] hover:bg-[#F5F6F8] text-sm font-medium text-[#202124]"
              >
                <Image className="w-4 h-4 text-[#ED1725]" /> Upload Media
              </Link>
              <Link
                to="/admin/settings"
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg border border-[#E5E7EB] hover:bg-[#F5F6F8] text-sm font-medium text-[#202124]"
              >
                <Settings className="w-4 h-4 text-[#ED1725]" /> Website Settings
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
