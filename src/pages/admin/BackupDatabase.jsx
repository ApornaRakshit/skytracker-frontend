import { useEffect, useState } from 'react';
import { Database, Download } from 'lucide-react';
import api from '../../services/api';

export default function BackupDatabase() {
  const [info, setInfo] = useState({ database: 'skytracker_db', tables: {} });

  useEffect(() => {
    api
      .get('/admin/system/backup/info')
      .then((res) => setInfo({ database: res.data.database, tables: res.data.tables || {} }))
      .catch(() => {});
  }, []);

  const handleExport = () => {
    const base = (import.meta.env.VITE_API_URL || 'http://api.skytracker.com/api').replace(/\/$/, '');
    window.open(`${base}/admin/system/backup/export`, '_blank');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#202124]">Backup & Database</h2>
          <p className="text-sm text-[#667085] mt-1">
            Connected database: <span className="font-semibold text-[#202124]">{info.database}</span>
          </p>
        </div>
        <button
          onClick={handleExport}
          className="inline-flex items-center gap-2 bg-[#ED1725] hover:bg-[#CB1220] text-white px-4 py-2.5 rounded-lg text-sm font-medium"
        >
          <Download className="w-4 h-4" /> Export JSON Backup
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.entries(info.tables).map(([table, count]) => (
          <div key={table} className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl p-5 shadow-xs flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Database className="w-5 h-5 text-[#ED1725]" />
              <span className="text-sm font-semibold text-[#202124]">{table}</span>
            </div>
            <span className="text-sm font-bold text-[#667085]">{count} rows</span>
          </div>
        ))}
      </div>
    </div>
  );
}
