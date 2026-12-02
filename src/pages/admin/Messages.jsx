import { useEffect, useState } from 'react';
import { Download, Trash2, MailOpen, CheckCheck, RotateCcw, Reply, Send } from 'lucide-react';
import api from '../../services/api';

export default function Messages() {
  const [messages, setMessages] = useState([]);
  const [filter, setFilter] = useState('all');
  const [deleteEnabled, setDeleteEnabled] = useState(false);
  const [viewTrash, setViewTrash] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const [confirmModal, setConfirmModal] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [replyTarget, setReplyTarget] = useState(null);
  const [replySubject, setReplySubject] = useState('');
  const [replyBody, setReplyBody] = useState('');
  const [sendingReply, setSendingReply] = useState(false);
  const [replyError, setReplyError] = useState('');

  const loadMessages = async () => {
    const url = viewTrash
      ? '/admin/messages?trash=1'
      : filter === 'all'
      ? '/admin/messages'
      : `/admin/messages?status=${filter}`;
    const res = await api.get(url);
    setMessages(res.data.messages || []);
    setSelectedIds([]);
  };

  useEffect(() => {
    api
      .get('/admin/settings')
      .then((res) => {
        setDeleteEnabled(Boolean(res.data.settings?.general?.enable_logs_delete));
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    loadMessages().catch(() => {});
  }, [filter, viewTrash]);

  const updateStatus = async (id, status) => {
    await api.patch(`/admin/messages/${id}`, { status });
    loadMessages();
  };

  const allSelected = messages.length > 0 && selectedIds.length === messages.length;
  const toggleSelectAll = () => setSelectedIds(allSelected ? [] : messages.map((m) => m.id));
  const toggleOne = (id) => setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const handleConfirmAction = async () => {
    if (!confirmModal?.ids?.length) return;
    setProcessing(true);
    try {
      if (confirmModal.mode === 'trash') {
        await api.post('/admin/messages/trash', { ids: confirmModal.ids });
      } else if (confirmModal.mode === 'permanent') {
        await api.post('/admin/messages/delete-permanent', { ids: confirmModal.ids });
      }
      setConfirmModal(null);
      await loadMessages();
    } catch (err) {
      alert(err.response?.data?.message || 'Action failed');
    } finally {
      setProcessing(false);
    }
  };

  const handleRestore = async (ids) => {
    if (!ids.length) return;
    setProcessing(true);
    try {
      await api.post('/admin/messages/restore', { ids });
      await loadMessages();
    } catch (err) {
      alert(err.response?.data?.message || 'Restore failed');
    } finally {
      setProcessing(false);
    }
  };

  const openReply = (m) => {
    setReplyTarget(m);
    setReplySubject(`Re: Inquiry from ${m.name}`);
    setReplyBody('');
    setReplyError('');
  };

  const handleSendReply = async (e) => {
    e.preventDefault();
    if (!replyTarget || !replyBody.trim()) return;
    setSendingReply(true);
    setReplyError('');
    try {
      await api.post(`/admin/messages/${replyTarget.id}/reply`, {
        subject: replySubject,
        message: replyBody
      });
      setReplyTarget(null);
      await loadMessages();
    } catch (err) {
      setReplyError(err.response?.data?.message || 'Failed to send reply');
    } finally {
      setSendingReply(false);
    }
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
        <div className="flex flex-wrap items-center gap-3">
          {deleteEnabled && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setViewTrash(false)}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition ${
                  !viewTrash ? 'bg-[#22C55E] text-white' : 'bg-white border border-[#E5E7EB] text-[#202124] hover:bg-[#F5F6F8]'
                }`}
              >
                Messages
              </button>
              <button
                type="button"
                onClick={() => setViewTrash(true)}
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium transition ${
                  viewTrash ? 'bg-[#22C55E] text-white' : 'bg-white border border-[#E5E7EB] text-[#202124] hover:bg-[#F5F6F8]'
                }`}
              >
                <Trash2 className="w-3.5 h-3.5" /> Trash Bin (30 Days)
              </button>
            </div>
          )}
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

      {deleteEnabled && messages.length > 0 && (
        <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex items-center gap-2.5 text-sm font-medium text-[#202124] cursor-pointer">
            <input
              type="checkbox"
              checked={allSelected}
              onChange={toggleSelectAll}
              className="w-4 h-4 rounded border-gray-300"
            />
            Select All ({selectedIds.length} selected)
          </label>
          {selectedIds.length > 0 && (
            <div className="flex items-center gap-2">
              {viewTrash ? (
                <>
                  <button
                    type="button"
                    onClick={() => handleRestore(selectedIds)}
                    disabled={processing}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E5E7EB] text-xs font-medium text-[#202124] hover:bg-[#F5F6F8]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Restore Selected
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmModal({ mode: 'permanent', ids: selectedIds })}
                    disabled={processing}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-medium"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Permanent Delete
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmModal({ mode: 'trash', ids: selectedIds })}
                  disabled={processing}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-medium"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Delete Selected
                </button>
              )}
            </div>
          )}
        </div>
      )}

      <div className="space-y-3">
        {messages.length === 0 ? (
          <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl p-8 text-center text-[#667085] text-sm shadow-xs">
            {viewTrash ? 'Trash bin is empty.' : 'No messages found.'}
          </div>
        ) : (
          messages.map((m) => (
            <div key={m.id} className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl p-5 shadow-xs space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  {deleteEnabled && (
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(m.id)}
                      onChange={() => toggleOne(m.id)}
                      className="w-4 h-4 rounded border-gray-300 mt-1 shrink-0"
                    />
                  )}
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
                  {!viewTrash && (
                    <button
                      onClick={() => openReply(m)}
                      className="inline-flex items-center gap-1 text-xs font-medium bg-[#22C55E] hover:bg-[#16A34A] text-white px-3 py-1.5 rounded-lg"
                    >
                      <Reply className="w-3.5 h-3.5" /> Reply
                    </button>
                  )}
                  {deleteEnabled && (
                    <button
                      onClick={() => setConfirmModal({ mode: viewTrash ? 'permanent' : 'trash', ids: [m.id] })}
                      className="p-1.5 text-[#DC2626] hover:bg-red-50 rounded-lg"
                      title={viewTrash ? 'Permanent Delete' : 'Move to Trash'}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
              <p className="text-sm text-[#202124] whitespace-pre-wrap leading-relaxed">{m.message}</p>
            </div>
          ))
        )}
      </div>

      {replyTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form onSubmit={handleSendReply} className="bg-white rounded-xl border border-[#E5E7EB] shadow-xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-[#202124]">Reply to {replyTarget.name}</h3>
              <span className="text-xs text-[#667085]">{replyTarget.email}</span>
            </div>
            {replyError && (
              <div className="text-xs text-[#DC2626] bg-red-50 border border-red-200 rounded-lg p-2.5">{replyError}</div>
            )}
            <div>
              <label className="block text-xs font-medium text-[#202124] mb-1">Subject</label>
              <input
                type="text"
                value={replySubject}
                onChange={(e) => setReplySubject(e.target.value)}
                required
                className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2 text-sm outline-none focus:border-[#22C55E]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#202124] mb-1">Message</label>
              <textarea
                rows={5}
                value={replyBody}
                onChange={(e) => setReplyBody(e.target.value)}
                required
                placeholder="Write your reply..."
                className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2 text-sm outline-none focus:border-[#22C55E]"
              />
            </div>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setReplyTarget(null)}
                disabled={sendingReply}
                className="px-4 py-2 rounded-lg border border-[#E5E7EB] text-sm font-medium text-[#202124] hover:bg-[#F5F6F8]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={sendingReply}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#22C55E] hover:bg-[#16A34A] text-white text-sm font-medium disabled:opacity-60"
              >
                <Send className="w-3.5 h-3.5" /> {sendingReply ? 'Sending...' : 'Send Reply'}
              </button>
            </div>
          </form>
        </div>
      )}

      {confirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-xl max-w-sm w-full p-6 space-y-4">
            <h3 className="text-lg font-semibold text-[#202124]">
              {confirmModal.mode === 'permanent' ? 'Permanent Delete' : 'Move to Trash'}
            </h3>
            <p className="text-sm text-[#667085]">
              {confirmModal.mode === 'permanent'
                ? `Are you sure you want to permanently delete ${confirmModal.ids.length} message(s)? This cannot be undone.`
                : `Are you sure you want to move ${confirmModal.ids.length} message(s) to the Trash Bin (kept for 30 days)?`}
            </p>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setConfirmModal(null)}
                disabled={processing}
                className="px-4 py-2 rounded-lg border border-[#E5E7EB] text-sm font-medium text-[#202124] hover:bg-[#F5F6F8]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmAction}
                disabled={processing}
                className="px-4 py-2 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-medium disabled:opacity-60"
              >
                {processing ? 'Processing...' : confirmModal.mode === 'permanent' ? 'Permanent Delete' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
