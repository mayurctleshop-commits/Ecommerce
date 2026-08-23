import { useEffect, useRef, useState } from 'react';
import {
  listAllSlides,
  createSlide,
  updateSlide,
  deleteSlide,
  reorderSlides,
} from '../../../lib/slider';
import { uploadToCloudinary } from '../../../lib/cloudinary';
import ConfirmDialog from '../../../components/admin/ConfirmDialog';
import LoadingSpinner from '../../../components/LoadingSpinner';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const MAX_BYTES = 8 * 1024 * 1024; // 8 MB

// ── Add Slide modal (upload image + toggle active) ────────────────────────────
function AddSlideModal({ onClose, onCreated, nextSortOrder }) {
  const fileInputRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [pickedFile, setPickedFile] = useState(null);
  const [fileError, setFileError] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  function handleFilePick(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileError('');
    if (!ALLOWED_TYPES.includes(file.type)) {
      setFileError('Only JPG, PNG, WEBP, or GIF images are allowed.');
      return;
    }
    if (file.size > MAX_BYTES) {
      setFileError('Image must be 8 MB or smaller.');
      return;
    }
    setPickedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!pickedFile) {
      setFileError('Please pick an image first.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const uploaded = await uploadToCloudinary(pickedFile, { folder: 'slider' });
      const slide = await createSlide({
        cloudinary_url: uploaded.url,
        cloudinary_public_id: uploaded.publicId,
        sort_order: nextSortOrder,
        is_active: isActive,
      });
      onCreated(slide);
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[80] bg-black/50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-lg shadow-xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 sticky top-0 bg-white z-10">
          <h2 className="text-base font-semibold text-pine-950">Add new slide</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 transition-colors"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 flex flex-col gap-5">
          {error && <p className="text-sm text-red-500">{error}</p>}

          {/* Image picker */}
          <div>
            <p className="text-xs font-medium text-gray-500 mb-2">
              Slide image <span className="text-red-400">*</span>
            </p>

            {previewUrl ? (
              <div className="relative rounded-xl overflow-hidden border border-gray-200">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="w-full h-44 object-cover"
                />
                <button
                  type="button"
                  onClick={() => {
                    setPreviewUrl('');
                    setPickedFile(null);
                    if (fileInputRef.current) fileInputRef.current.value = '';
                  }}
                  className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors"
                  aria-label="Remove image"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <label className="absolute bottom-2 right-2 cursor-pointer">
                  <span className="text-xs font-semibold bg-white/90 text-gray-700 px-3 py-1.5 rounded-lg shadow hover:bg-white transition-colors">
                    Change
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    className="hidden"
                    onChange={handleFilePick}
                  />
                </label>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center gap-3 border-2 border-dashed border-gray-200 rounded-xl h-44 cursor-pointer hover:border-forest-500 hover:bg-forest-50/30 transition-colors group">
                <div className="w-12 h-12 rounded-2xl bg-gray-100 group-hover:bg-forest-100 transition-colors flex items-center justify-center">
                  <svg className="w-6 h-6 text-gray-400 group-hover:text-forest-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium text-gray-700 group-hover:text-forest-700">
                    Click to upload image
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">JPG, PNG, WEBP or GIF · max 8 MB</p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  className="hidden"
                  onChange={handleFilePick}
                />
              </label>
            )}

            {fileError && <p className="text-xs text-red-500 mt-1.5">{fileError}</p>}
          </div>

          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="accent-forest-600 w-4 h-4"
            />
            <span className="text-sm text-gray-700">Active (visible on homepage)</span>
          </label>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="text-sm text-gray-500 hover:text-gray-700 px-4 py-2 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || !pickedFile}
              className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-forest-600 hover:bg-forest-700 rounded-lg px-5 py-2.5 transition-colors disabled:opacity-50"
            >
              {saving ? (
                <>
                  <LoadingSpinner size="sm" color="white" />
                  Uploading…
                </>
              ) : (
                'Add slide'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────
function SliderManager() {
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [addOpen, setAddOpen] = useState(false);

  const [replaceUploading, setReplaceUploading] = useState(null); // slide id being replaced
  const [replaceError, setReplaceError] = useState('');

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [reordering, setReordering] = useState(false);

  // ── Load ────────────────────────────────────────────────────────────────
  useEffect(() => {
    refresh();
  }, []);

  async function refresh() {
    setLoading(true);
    setError('');
    try {
      setSlides(await listAllSlides());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // ── Slide created via AddSlideModal ──────────────────────────────────────
  function handleSlideCreated(newSlide) {
    setSlides((prev) => [...prev, newSlide]);
    setAddOpen(false);
  }

  // ── Toggle active ────────────────────────────────────────────────────────
  async function toggleActive(slide) {
    try {
      const updated = await updateSlide(slide.id, { is_active: !slide.is_active });
      setSlides((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
    } catch (err) {
      setError(err.message);
    }
  }

  // ── Replace image ────────────────────────────────────────────────────────
  async function handleReplaceImage(slide, file) {
    setReplaceError('');
    if (!ALLOWED_TYPES.includes(file.type)) {
      setReplaceError('Only JPG, PNG, WEBP, or GIF images are allowed.');
      return;
    }
    if (file.size > MAX_BYTES) {
      setReplaceError('Image must be 8 MB or smaller.');
      return;
    }
    setReplaceUploading(slide.id);
    try {
      const uploaded = await uploadToCloudinary(file, { folder: 'slider' });
      const updated = await updateSlide(slide.id, {
        cloudinary_url: uploaded.url,
        cloudinary_public_id: uploaded.publicId,
      });
      setSlides((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
    } catch (err) {
      setReplaceError(err.message);
    } finally {
      setReplaceUploading(null);
    }
  }

  // ── Reorder ──────────────────────────────────────────────────────────────
  async function move(idx, direction) {
    const next = [...slides];
    const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= next.length) return;
    [next[idx], next[swapIdx]] = [next[swapIdx], next[idx]];
    setSlides(next);
    setReordering(true);
    try {
      await reorderSlides(next.map((s) => s.id));
    } catch (err) {
      setError(err.message);
      await refresh();
    } finally {
      setReordering(false);
    }
  }

  // ── Delete ───────────────────────────────────────────────────────────────
  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteSlide(deleteTarget.id);
      setSlides((prev) => prev.filter((s) => s.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch (err) {
      setError(err.message);
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  }

  const nextSortOrder = slides.reduce((m, s) => Math.max(m, s.sort_order), -1) + 1;

  // ── Render ───────────────────────────────────────────────────────────────
  return (
    <div>
      {/* ── Page header ───────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-pine-950">Hero Slider</h1>
          <p className="text-sm text-gray-500 mt-1">
            {slides.filter((s) => s.is_active).length} active ·{' '}
            {slides.length} total slide{slides.length === 1 ? '' : 's'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setAddOpen(true)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-forest-600 hover:bg-forest-700 rounded-xl px-5 py-2.5 transition-colors shadow-sm self-start sm:self-auto"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
          Add slide
        </button>
      </div>

      {/* Errors */}
      {error && <p className="text-sm text-red-500 mb-4">{error}</p>}
      {replaceError && <p className="text-sm text-red-500 mb-4">{replaceError}</p>}

      {/* ── Slides list ───────────────────────────────────────────────── */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <LoadingSpinner size="lg" color="forest" />
          <p className="text-xs font-medium tracking-widest uppercase text-gray-400 animate-pulse">
            Loading slides…
          </p>
        </div>
      ) : slides.length === 0 ? (
        /* ── Empty state ── */
        <div className="flex flex-col items-center justify-center py-28 gap-5 text-center border-2 border-dashed border-gray-200 rounded-2xl">
          <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center">
            <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-700">No slides yet</p>
            <p className="text-xs text-gray-400 mt-1">
              Click <span className="font-medium text-forest-600">Add slide</span> to create your first banner
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAddOpen(true)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-forest-600 hover:bg-forest-700 rounded-xl px-5 py-2.5 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
            Add slide
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {slides.map((slide, idx) => (
            <div
              key={slide.id}
              className={`bg-white border border-gray-100 rounded-2xl overflow-hidden flex flex-col sm:flex-row items-stretch shadow-sm transition-opacity ${
                !slide.is_active ? 'opacity-60' : ''
              } ${reordering ? 'pointer-events-none' : ''}`}
            >
              {/* Thumbnail */}
              <div className="relative w-full sm:w-56 flex-shrink-0 h-40 sm:h-auto bg-gray-100 overflow-hidden">
                {replaceUploading === slide.id ? (
                  <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
                    <LoadingSpinner size="md" color="forest" />
                  </div>
                ) : null}
                <img
                  src={slide.cloudinary_url}
                  alt={`Slide ${idx + 1}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                {/* Slide number badge */}
                <span className="absolute top-2 left-2 text-[10px] font-bold text-white bg-black/50 rounded-md px-2 py-0.5">
                  #{idx + 1}
                </span>
              </div>

              {/* Info + Actions */}
              <div className="flex-1 flex flex-col justify-between p-4 gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        slide.is_active
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-gray-100 text-gray-500'
                      }`}
                    >
                      {slide.is_active ? '● Active' : '○ Hidden'}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400">Created: {new Date(slide.created_at).toLocaleDateString()}</p>
                </div>

                {/* Actions row */}
                <div className="flex items-center gap-1.5 flex-wrap">
                  {/* Reorder */}
                  <button
                    type="button"
                    onClick={() => move(idx, 'up')}
                    disabled={idx === 0 || reordering}
                    title="Move up"
                    className="p-1.5 text-gray-400 hover:text-gray-700 disabled:opacity-25 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => move(idx, 'down')}
                    disabled={idx === slides.length - 1 || reordering}
                    title="Move down"
                    className="p-1.5 text-gray-400 hover:text-gray-700 disabled:opacity-25 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  <span className="w-px h-4 bg-gray-200 mx-0.5" />

                  {/* Toggle active */}
                  <button
                    type="button"
                    onClick={() => toggleActive(slide)}
                    className="text-xs px-3 py-1.5 rounded-lg font-medium border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                  >
                    {slide.is_active ? 'Hide' : 'Show'}
                  </button>

                  {/* Replace image */}
                  <button
                    type="button"
                    onClick={() => document.getElementById(`replace-file-input-${slide.id}`)?.click()}
                    disabled={replaceUploading !== null}
                    className="text-xs px-3 py-1.5 rounded-lg font-medium border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                  >
                    {replaceUploading === slide.id ? 'Uploading…' : 'Replace image'}
                  </button>
                  <input
                    id={`replace-file-input-${slide.id}`}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    className="hidden"
                    disabled={replaceUploading !== null}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleReplaceImage(slide, file);
                      e.target.value = '';
                    }}
                  />

                  {/* Delete */}
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(slide)}
                    className="text-xs px-3 py-1.5 rounded-lg font-medium text-red-500 hover:bg-red-50 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* ── Inline "add another" card at the bottom ── */}
          <button
            type="button"
            onClick={() => setAddOpen(true)}
            className="flex items-center justify-center gap-2 w-full border-2 border-dashed border-gray-200 rounded-2xl py-6 text-sm font-medium text-gray-400 hover:border-forest-400 hover:text-forest-600 hover:bg-forest-50/30 transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add another slide
          </button>
        </div>
      )}

      {/* ── Modals ──────────────────────────────────────────────────────── */}
      {addOpen && (
        <AddSlideModal
          onClose={() => setAddOpen(false)}
          onCreated={handleSlideCreated}
          nextSortOrder={nextSortOrder}
        />
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete this slide?"
        message="This slide will be permanently removed from the homepage slider. This cannot be undone."
        tone="danger"
        confirmLabel="Delete slide"
        dismissLabel="Cancel"
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onDismiss={() => setDeleteTarget(null)}
      />
    </div>
  );
}

export default SliderManager;
