import { useEffect, useState } from 'react';
import { Activity } from 'lucide-react';
import api from '../../services/api';

export default function ActivityLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/admin/system/logs')
      .then((res) => setLogs(res.data.logs || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#202124]">Activity Logs</h2>
        <p className="text-sm text-[#667085] mt-1">Audit trail of administrator actions.</p>
      </div>

      <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl shadow-xs divide-y divide-[#E5E7EB]">
        {loading ? (
          <div className="p-6 text-sm text-[#667085]">Loading activity logs...</div>
        ) : logs.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#667085]">No activity logs recorded yet.</div>
        ) : (
          logs.map((log) => (
            <div key={log.id} className="p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#ED1725]/10 text-[#ED1725] flex items-center justify-center">
                  <Activity className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-medium text-[#202124]">{log.action}</div>
                  <div className="text-xs text-[#667085]">
                    {log.admin_name || 'System'} {log.entity_type ? `• ${log.entity_type}` : ''}
                  </div>
                </div>
              </div>
              <span className="text-xs text-[#98A2B3]">{new Date(log.created_at).toLocaleString()}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
