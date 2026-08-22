import { useEffect, useRef, useState } from 'react';
import { listMedia, uploadMedia } from '../../lib/products';

// Explicit allowlist rather than the old "starts with image/" check — that
// prefix check let image/svg+xml through, and an SVG can embed a <script>
// that runs when its public storage URL is opened directly. Raster formats
// only; no vector/script-capable image types.
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB — plenty for a product photo

function ImageGalleryPicker({ initialSelectedIds = [], onCancel, onConfirm }) {
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [selectedIds, setSelectedIds] = useState(new Set(initialSelectedIds));
  const fileInputRef = useRef(null);

  useEffect(() => {
    refresh();
  }, []);

  async function refresh() {
    setLoading(true);
    try {
      const data = await listMedia();
      setMedia(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function toggle(id) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  async function handleFiles(e) {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setUploading(true);
    setError('');
    try {
      for (const file of files) {
        if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
          setError('Only JPG, PNG, WEBP, or GIF images can be uploaded.');
          continue;
        }
        if (file.size > MAX_FILE_SIZE_BYTES) {
          setError('Images must be 5MB or smaller.');
          continue;
        }
        const created = await uploadMedia(file);
        setMedia((prev) => [created, ...prev]);
        setSelectedIds((prev) => new Set(prev).add(created.id));
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  }

  function confirm() {
    const chosen = media.filter((m) => selectedIds.has(m.id));
    onConfirm(chosen);
  }

  return (
    <div className="fixed inset-0 z-[70] bg-black/50 flex items-center justify-center p-4" onClick={onCancel}>
      <div
        className="bg-white rounded-2xl w-full max-w-3xl max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-base font-semibold text-pine-950">Select images</h2>
          <button type="button" onClick={onCancel} className="text-gray-400 hover:text-gray-700 text-sm">
            Close
          </button>
        </div>

        <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-3">
          <label className="inline-flex items-center gap-2 text-sm font-medium text-white bg-forest-600 hover:bg-forest-700 rounded-lg px-4 py-2 cursor-pointer transition-colors">
            {uploading ? 'Uploading…' : 'Upload new images'}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              multiple
              className="hidden"
              onChange={handleFiles}
              disabled={uploading}
            />
          </label>
          <span className="text-xs text-gray-400">{selectedIds.size} selected</span>
        </div>

        {error && <p className="px-6 pt-3 text-xs text-red-500">{error}</p>}

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {loading ? (
            <p className="text-sm text-gray-400">Loading gallery…</p>
          ) : media.length === 0 ? (
            <p className="text-sm text-gray-400">No images yet. Upload your first one above.</p>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {media.map((m) => {
                const selected = selectedIds.has(m.id);
                return (
                  <button
                    type="button"
                    key={m.id}
                    onClick={() => toggle(m.id)}
                    className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-colors ${
                      selected ? 'border-forest-600' : 'border-transparent hover:border-gray-200'
                    }`}
                  >
                    <img src={m.url} alt={m.filename} loading="lazy" className="w-full h-full object-cover" />
                    {selected && (
                      <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-forest-600 text-white flex items-center justify-center text-[10px]">
                        ✓
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-100">
          <button type="button" onClick={onCancel} className="text-sm text-gray-500 hover:text-forest-700 px-4 py-2">
            Cancel
          </button>
          <button
            type="button"
            onClick={confirm}
            className="text-sm font-semibold text-white bg-forest-600 hover:bg-forest-700 rounded-lg px-5 py-2 transition-colors"
          >
            Use selected
          </button>
        </div>
      </div>
    </div>
  );
}

export default ImageGalleryPicker;
