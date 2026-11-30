import { useEffect, useState } from 'react';
import { Download, Trash2, MailOpen, CheckCheck } from 'lucide-react';
import api from '../../services/api';

export default function Messages() {
  const [messages, setMessages] = useState([]);
  const [filter, setFilter] = useState('all');

  const loadMessages = async () => {
    const url = filter === 'all' ? '/admin/messages' : `/admin/messages?status=${filter}`;
    const res = await api.get(url);
    setMessages(res.data.messages || []);
  };

  useEffect(() => {
    loadMessages().catch(() => {});
  }, [filter]);

  const updateStatus = async (id, status) => {
    await api.patch(`/admin/messages/${id}`, { status });
    loadMessages();
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this message?')) return;
    await api.delete(`/admin/messages/${id}`);
    loadMessages();
  };

  const handleExport = () => {
    const base = (import.meta.env.VITE_API_URL || 'http://api.skytracker.com/api').replace(/\/$/, '');
    window.open(`${base}/admin/messages/export`, '_blank');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#202124]">Contact Messages</h2>
          <p className="text-sm text-[#667085] mt-1">Review, reply, and export customer inquiries.</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-lg px-3.5 py-2 text-[#202124] text-sm outline-none"
          >
            <option value="all">All Messages</option>
            <option value="unread">Unread</option>
            <option value="read">Read</option>
            <option value="replied">Replied</option>
          </select>
          <button
            onClick={handleExport}
            className="inline-flex items-center gap-2 bg-[#FFFFFF] hover:bg-[#F5F6F8] border border-[#E5E7EB] text-[#202124] px-4 py-2 rounded-lg text-sm font-medium"
          >
            <Download className="w-4 h-4 text-[#667085]" /> Export CSV
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {messages.length === 0 ? (
          <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl p-8 text-center text-[#667085] text-sm shadow-xs">
            No messages found.
          </div>
        ) : (
          messages.map((m) => (
            <div key={m.id} className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl p-5 shadow-xs space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-base font-semibold text-[#202124]">{m.name}</span>
                    <span
                      className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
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
                  <div className="text-xs text-[#667085] mt-0.5">
                    {m.email} {m.phone ? `• ${m.phone}` : ''} • {new Date(m.created_at).toLocaleString()}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {m.status === 'unread' && (
                    <button
                      onClick={() => updateStatus(m.id, 'read')}
                      className="inline-flex items-center gap-1 text-xs font-medium bg-[#FFFFFF] hover:bg-[#F5F6F8] border border-[#E5E7EB] text-[#202124] px-3 py-1.5 rounded-lg"
                    >
                      <MailOpen className="w-3.5 h-3.5" /> Mark Read
                    </button>
                  )}
                  {m.status !== 'replied' && (
                    <button
                      onClick={() => updateStatus(m.id, 'replied')}
                      className="inline-flex items-center gap-1 text-xs font-medium bg-green-50 hover:bg-green-100 border border-green-200 text-[#16A34A] px-3 py-1.5 rounded-lg"
                    >
                      <CheckCheck className="w-3.5 h-3.5" /> Mark Replied
                    </button>
                  )}
                  <button onClick={() => handleDelete(m.id)} className="p-1.5 text-[#DC2626] hover:bg-red-50 rounded-lg">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-sm text-[#202124] whitespace-pre-wrap leading-relaxed">{m.message}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
