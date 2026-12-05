import { useEffect, useState } from 'react';
import { Image as ImageIcon, Upload, X, Check } from 'lucide-react';
import api from '../../services/api';
import { getMediaUrl } from '../../utils/mediaUrl';

export default function MediaPickerField({ value, onChange, label = 'Image' }) {
  const [open, setOpen] = useState(false);
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  const loadMedia = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/media');
      setMedia((res.data.media || []).filter((m) => m.mime_type?.startsWith('image/')));
    } catch {
      setMedia([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open) loadMedia();
  }, [open]);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await api.post('/admin/media', fd, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (res.data?.file?.file_path) {
        onChange(res.data.file.file_path);
        setOpen(false);
      }
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-medium text-gray-700">{label}</label>
      <div className="flex items-center gap-1.5">
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste image URL or upload..."
          className="w-full min-w-0 px-2.5 py-1.5 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        <label
          className="cursor-pointer px-2 py-1.5 text-xs font-medium bg-[#22C55E] hover:bg-[#16A34A] text-white rounded-md shrink-0 flex items-center gap-1"
          title="Upload image from your computer"
        >
          <Upload className="w-3.5 h-3.5" />
          {uploading ? '...' : 'Upload'}
          <input type="file" accept="image/*" onChange={handleUpload} className="hidden" disabled={uploading} />
        </label>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="px-2 py-1.5 text-xs font-medium bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md border border-gray-300 shrink-0 flex items-center gap-1"
          title="Choose from Media Library"
        >
          <ImageIcon className="w-3.5 h-3.5" />
          Library
        </button>
      </div>

      {value && (
        <div className="relative w-full h-24 rounded-md overflow-hidden border border-gray-200 bg-gray-50">
          <img src={getMediaUrl(value)} alt="Preview" className="w-full h-full object-contain" />
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute top-1 right-1 p-1 bg-white/90 rounded-full text-gray-600 hover:text-red-600 shadow-sm"
            title="Remove image"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {open && (
        <div className="fixed inset-0 z-[9999] bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
              <h3 className="text-sm font-semibold text-gray-900">Media Library</h3>
              <div className="flex items-center gap-2">
                <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#22C55E] hover:bg-[#16A34A] text-white text-xs font-medium rounded-lg">
                  <Upload className="w-3.5 h-3.5" />
                  {uploading ? 'Uploading...' : 'Upload Image'}
                  <input type="file" accept="image/*" onChange={handleUpload} className="hidden" disabled={uploading} />
                </label>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="p-1.5 text-gray-500 hover:text-gray-800 rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-4 overflow-y-auto flex-1">
              {loading ? (
                <div className="py-12 text-center text-sm text-gray-500">Loading media...</div>
              ) : media.length === 0 ? (
                <div className="py-12 text-center text-sm text-gray-500">
                  No images found in Media Library. Upload one above!
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {media.map((item) => {
                    const selected = value === item.file_path;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onChange(item.file_path);
                          setOpen(false);
                        }}
                        className={`group relative aspect-square rounded-lg overflow-hidden border-2 text-left transition ${
                          selected ? 'border-[#22C55E] ring-2 ring-green-200' : 'border-gray-200 hover:border-[#22C55E]'
                        }`}
                      >
                        <img
                          src={getMediaUrl(item.file_path)}
                          alt={item.alt_text || item.original_name}
                          className="w-full h-full object-cover"
                        />
                        {selected && (
                          <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#22C55E] text-white flex items-center justify-center">
                            <Check className="w-3 h-3" />
                          </div>
                        )}
                        <div className="absolute inset-x-0 bottom-0 bg-black/60 text-white text-[10px] px-2 py-1 truncate">
                          {item.original_name}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
