import { useEffect, useState } from 'react';
import { Activity, Trash2, RotateCcw } from 'lucide-react';
import api from '../../services/api';

export default function ActivityLogs() {
  const [logs, setLogs] = useState([]);
  const [deleteEnabled, setDeleteEnabled] = useState(false);
  const [viewTrash, setViewTrash] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const [confirmModal, setConfirmModal] = useState(null); // { mode: 'trash' | 'permanent', ids: [] }
  const [processing, setProcessing] = useState(false);

  const loadLogs = async (isTrash = viewTrash) => {
    try {
      const res = await api.get(`/admin/system/logs${isTrash ? '?trash=1' : ''}`);
      setLogs(res.data.logs || []);
      setSelectedIds([]);
    } catch {
      setLogs([]);
    }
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
    loadLogs(viewTrash);
  }, [viewTrash]);

  const allSelected = logs.length > 0 && selectedIds.length === logs.length;

  const toggleSelectAll = () => {
    if (allSelected) setSelectedIds([]);
    else setSelectedIds(logs.map((l) => l.id));
  };

  const toggleOne = (id) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleConfirmAction = async () => {
    if (!confirmModal?.ids?.length) return;
    setProcessing(true);
    try {
      if (confirmModal.mode === 'trash') {
        await api.post('/admin/system/logs/trash', { ids: confirmModal.ids });
      } else if (confirmModal.mode === 'permanent') {
        await api.post('/admin/system/logs/delete-permanent', { ids: confirmModal.ids });
      }
      setConfirmModal(null);
      await loadLogs(viewTrash);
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
      await api.post('/admin/system/logs/restore', { ids });
      await loadLogs(viewTrash);
    } catch (err) {
      alert(err.response?.data?.message || 'Restore failed');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#202124]">Activity Logs</h2>
          <p className="text-sm text-[#667085] mt-1">
            {viewTrash ? 'Trash Bin (items are permanently removed after 30 days).' : 'Audit trail of administrator actions and visitor visits.'}
          </p>
        </div>

        {deleteEnabled && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setViewTrash(false)}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                !viewTrash ? 'bg-[#22C55E] text-white' : 'bg-white border border-[#E5E7EB] text-[#202124] hover:bg-[#F5F6F8]'
              }`}
            >
              Active Logs
            </button>
            <button
              type="button"
              onClick={() => setViewTrash(true)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                viewTrash ? 'bg-[#22C55E] text-white' : 'bg-white border border-[#E5E7EB] text-[#202124] hover:bg-[#F5F6F8]'
              }`}
            >
              <Trash2 className="w-4 h-4" /> Trash Bin (30 Days)
            </button>
          </div>
        )}
      </div>

      {deleteEnabled && logs.length > 0 && (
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

      <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl shadow-xs divide-y divide-[#E5E7EB]">
        {logs.length === 0 ? (
          <div className="p-8 text-center text-[#667085] text-sm">
            {viewTrash ? 'Trash bin is empty.' : 'No activity logs recorded yet.'}
          </div>
        ) : (
          logs.map((log) => {
            let parsed = null;
            if (log.details) {
              try {
                parsed = typeof log.details === 'string' ? JSON.parse(log.details) : log.details;
              } catch {
                parsed = null;
              }
            }
            return (
              <div key={log.id} className="p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  {deleteEnabled && (
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(log.id)}
                      onChange={() => toggleOne(log.id)}
                      className="w-4 h-4 rounded border-gray-300 shrink-0"
                    />
                  )}
                  <div className="w-8 h-8 rounded-lg bg-[#22C55E]/10 text-[#22C55E] flex items-center justify-center shrink-0">
                    <Activity className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-[#202124]">{log.action}</div>
                    <div className="text-xs text-[#667085]">
                      {log.admin_name || 'System'} {log.entity_type ? `• ${log.entity_type}` : ''}
                      {parsed?.page ? ` • Page: ${parsed.page}` : ''}
                      {parsed?.location ? ` • From: ${parsed.location}` : ''}
                      {parsed?.ip ? ` (${parsed.ip})` : ''}
                    </div>
                  </div>
                </div>
                <span className="text-xs text-[#98A2B3] shrink-0">{new Date(log.created_at).toLocaleString()}</span>
              </div>
            );
          })
        )}
      </div>

      {confirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-xl max-w-sm w-full p-6 space-y-4">
            <h3 className="text-lg font-semibold text-[#202124]">
              {confirmModal.mode === 'permanent' ? 'Permanent Delete' : 'Move to Trash'}
            </h3>
            <p className="text-sm text-[#667085]">
              {confirmModal.mode === 'permanent'
                ? `Are you sure you want to permanently delete ${confirmModal.ids.length} log(s)? This cannot be undone.`
                : `Are you sure you want to move ${confirmModal.ids.length} log(s) to the Trash Bin (kept for 30 days)?`}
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
