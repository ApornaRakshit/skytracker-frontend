import { useEffect, useState } from 'react';
import { Upload, Trash2, Copy, Check } from 'lucide-react';
import api from '../../services/api';
import { getMediaUrl } from '../../utils/mediaUrl';

export default function Media() {
  const [media, setMedia] = useState([]);
  const [copiedId, setCopiedId] = useState(null);
  const [confirmDeleteItem, setConfirmDeleteItem] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadMedia = async () => {
    const res = await api.get('/admin/media');
    setMedia(res.data.media || []);
  };

  useEffect(() => {
    loadMedia().catch(() => {});
  }, []);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('file', file);
    await api.post('/admin/media', fd, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    loadMedia();
  };

  const handleCopy = (item) => {
    navigator.clipboard.writeText(getMediaUrl(item.file_path));
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDelete = async (id) => {
    setDeleting(true);
    try {
      await api.delete(`/admin/media/${id}`);
      setMedia((prev) => prev.filter((item) => item.id !== id));
      setConfirmDeleteItem(null);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete image');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#202124]">Media Library</h2>
          <p className="text-sm text-[#667085] mt-1">Upload and manage images used across the website.</p>
        </div>
        <label className="inline-flex items-center gap-2 cursor-pointer bg-[#22C55E] hover:bg-[#16A34A] text-white px-4 py-2.5 rounded-lg text-sm font-medium">
          <Upload className="w-4 h-4" /> Upload Image
          <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
        </label>
      </div>

      {media.length === 0 ? (
        <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl p-10 text-center text-[#667085] text-sm shadow-xs">
          No media files uploaded yet.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {media.map((item) => (
            <div key={item.id} className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl overflow-hidden shadow-xs flex flex-col">
              <div className="h-36 bg-[#F5F6F8] flex items-center justify-center p-2 border-b border-[#E5E7EB]">
                <img src={getMediaUrl(item.file_path)} alt={item.alt_text} className="max-h-full max-w-full object-contain" />
              </div>
              <div className="p-3 flex items-center justify-between gap-2 text-xs">
                <span className="text-[#202124] font-medium truncate">{item.original_name}</span>
                <div className="flex items-center gap-1 shrink-0">
                  <button onClick={() => handleCopy(item)} className="p-1 text-[#667085] hover:text-[#202124]" title="Copy URL">
                    {copiedId === item.id ? <Check className="w-3.5 h-3.5 text-[#16A34A]" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteItem(item)}
                    className="p-1 text-[#DC2626] hover:bg-red-50 rounded"
                    title="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {confirmDeleteItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-xl max-w-sm w-full p-6 space-y-4">
            <h3 className="text-lg font-semibold text-[#202124]">Confirm Delete</h3>
            <p className="text-sm text-[#667085]">
              Are you sure you want to delete <span className="font-medium text-[#202124]">{confirmDeleteItem.file_name}</span>? This action cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setConfirmDeleteItem(null)}
                disabled={deleting}
                className="px-4 py-2 rounded-lg border border-[#E5E7EB] text-sm font-medium text-[#202124] hover:bg-[#F5F6F8]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleDelete(confirmDeleteItem.id)}
                disabled={deleting}
                className="px-4 py-2 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-medium disabled:opacity-60"
              >
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
