import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  createCategory,
  deleteCategory,
  createProduct,
  getProduct,
  joinCsv,
  listCategories,
  setProductImages,
  splitCsv,
  updateProduct,
} from '../../../lib/products';
import ImageGalleryPicker from '../../../components/admin/ImageGalleryPicker';
import ConfirmDialog from '../../../components/admin/ConfirmDialog';
import LoadingSpinner from '../../../components/LoadingSpinner';

const emptyForm = {
  name: '',
  categoryId: '',
  description: '',
  price: '',
  salePrice: '',
  brand: '',
  tags: '',
  colors: '',
  sizes: '',
  weight: '',
  stockQuantity: '',
  features: [],
  refundStatus: 'non_refundable',
  refundDays: '',
  estimatedDeliveryDays: '',
};

function validate(form) {
  const errors = {};

  if (!form.name.trim()) errors.name = 'Product name is required.';
  if (!form.categoryId) errors.categoryId = 'Select a category.';
  if (!form.description.trim()) errors.description = 'Description is required.';

  if (form.price === '') {
    errors.price = 'Price is required.';
  } else if (isNaN(Number(form.price)) || Number(form.price) < 0) {
    errors.price = 'Enter a valid price (0 or more).';
  }

  if (form.salePrice !== '') {
    if (isNaN(Number(form.salePrice)) || Number(form.salePrice) < 0) {
      errors.salePrice = 'Enter a valid sale price.';
    } else if (form.price !== '' && Number(form.salePrice) > Number(form.price)) {
      errors.salePrice = 'Sale price cannot exceed the regular price.';
    }
  }

  if (form.stockQuantity === '') {
    errors.stockQuantity = 'Stock quantity is required.';
  } else if (!/^\d+$/.test(form.stockQuantity.trim())) {
    errors.stockQuantity = 'Enter a whole number, 0 or more.';
  }

  if (form.weight !== '' && (isNaN(Number(form.weight)) || Number(form.weight) < 0)) {
    errors.weight = 'Enter a valid weight.';
  }

  if (form.refundStatus === 'refundable') {
    if (form.refundDays === '') {
      errors.refundDays = 'Enter how many days refunds are accepted for.';
    } else if (!/^\d+$/.test(form.refundDays.trim()) || Number(form.refundDays) <= 0) {
      errors.refundDays = 'Enter a valid number of days (1 or more).';
    }
  }

  if (form.estimatedDeliveryDays !== '') {
    if (!/^\d+$/.test(form.estimatedDeliveryDays.trim()) || Number(form.estimatedDeliveryDays) <= 0) {
      errors.estimatedDeliveryDays = 'Enter a valid number of days (1 or more).';
    }
  }

  if (form.images.length === 0) errors.images = 'Add at least one product image.';

  return errors;
}

function ProductForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState({ ...emptyForm, images: [], primaryId: null });
  const [categories, setCategories] = useState([]);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [addingCategory, setAddingCategory] = useState(false);
  const [deleteCategoryTarget, setDeleteCategoryTarget] = useState(null); // { id, name }
  const [deletingCategory, setDeletingCategory] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(isEdit);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [dragIndex, setDragIndex] = useState(null);
  const [overIndex, setOverIndex] = useState(null);

  useEffect(() => {
    listCategories().then(setCategories).catch((err) => setSubmitError(err.message));
  }, []);

  useEffect(() => {
    if (!isEdit) return;
    getProduct(id)
      .then((product) => {
        const images = [...(product.product_images || [])]
          .sort((a, b) => a.sort_order - b.sort_order)
          .map((pi) => ({ id: pi.media.id, url: pi.media.url, filename: pi.media.filename }));
        const primary = product.product_images.find((pi) => pi.is_primary);

        setForm({
          name: product.name,
          categoryId: product.category_id || '',
          description: product.description,
          price: String(product.price),
          salePrice: product.sale_price != null ? String(product.sale_price) : '',
          brand: product.brand || '',
          tags: joinCsv(product.tags),
          colors: joinCsv(product.colors),
          sizes: joinCsv(product.sizes),
          weight: product.weight != null ? String(product.weight) : '',
          stockQuantity: String(product.stock_quantity),
          features: product.features || [],
          refundStatus: product.is_refundable ? 'refundable' : 'non_refundable',
          refundDays: product.is_refundable && product.refund_days != null ? String(product.refund_days) : '',
          estimatedDeliveryDays: product.estimated_delivery_days != null ? String(product.estimated_delivery_days) : '',
          images,
          primaryId: primary ? primary.media.id : images[0]?.id ?? null,
        });
      })
      .catch((err) => setSubmitError(err.message))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function updateRefundStatus(value) {
    setForm((prev) => ({ ...prev, refundStatus: value, refundDays: value === 'refundable' ? prev.refundDays : '' }));
    setErrors((prev) => ({ ...prev, refundDays: undefined }));
  }

  function updateFeature(index, key, value) {
    setForm((prev) => {
      const features = [...prev.features];
      features[index] = { ...features[index], [key]: value };
      return { ...prev, features };
    });
  }

  function addFeatureRow() {
    setForm((prev) => ({ ...prev, features: [...prev.features, { key: '', value: '' }] }));
  }

  function removeFeatureRow(index) {
    setForm((prev) => ({ ...prev, features: prev.features.filter((_, i) => i !== index) }));
  }

  async function handleAddCategory() {
    if (!newCategoryName.trim()) return;
    setAddingCategory(true);
    try {
      const created = await createCategory(newCategoryName);
      setCategories((prev) => [...prev, created].sort((a, b) => a.name.localeCompare(b.name)));
      updateField('categoryId', created.id);
      setNewCategoryName('');
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setAddingCategory(false);
    }
  }

  async function handleDeleteCategory() {
    if (!deleteCategoryTarget) return;
    setDeletingCategory(true);
    try {
      await deleteCategory(deleteCategoryTarget.id);
      setCategories((prev) => prev.filter((c) => c.id !== deleteCategoryTarget.id));
      // Clear selection if the deleted category was selected
      if (form.categoryId === deleteCategoryTarget.id) {
        updateField('categoryId', '');
      }
      setDeleteCategoryTarget(null);
    } catch (err) {
      setSubmitError(err.message);
      setDeleteCategoryTarget(null);
    } finally {
      setDeletingCategory(false);
    }
  }

  function handleGalleryConfirm(selectedMedia) {
    setForm((prev) => {
      // Keep only images still selected in the picker, preserving previous order for those retained.
      const selectedIds = new Set(selectedMedia.map((m) => m.id));
      const kept = prev.images.filter((img) => selectedIds.has(img.id));
      const added = selectedMedia.filter((m) => !prev.images.some((img) => img.id === m.id));
      const nextImages = [...kept, ...added.map((m) => ({ id: m.id, url: m.url, filename: m.filename }))];
      const primaryId = nextImages.some((img) => img.id === prev.primaryId) ? prev.primaryId : nextImages[0]?.id ?? null;
      return { ...prev, images: nextImages, primaryId };
    });
    setPickerOpen(false);
  }

  function removeImage(imgId) {
    setForm((prev) => {
      const nextImages = prev.images.filter((img) => img.id !== imgId);
      const primaryId = prev.primaryId === imgId ? nextImages[0]?.id ?? null : prev.primaryId;
      return { ...prev, images: nextImages, primaryId };
    });
  }

  function handleImageDragStart(index) {
    setDragIndex(index);
  }

  function handleImageDragOver(e, index) {
    e.preventDefault();
    if (index !== overIndex) setOverIndex(index);
  }

  function handleImageDrop(index) {
    if (dragIndex !== null) reorderImages(dragIndex, index);
    setDragIndex(null);
    setOverIndex(null);
  }

  function handleImageDragEnd() {
    setDragIndex(null);
    setOverIndex(null);
  }

  function reorderImages(fromIndex, toIndex) {
    setForm((prev) => {
      if (fromIndex === toIndex) return prev;
      const next = [...prev.images];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return { ...prev, images: next };
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmitting(true);
    setSubmitError('');
    try {
      const payload = {
        name: form.name.trim(),
        description: form.description.trim(),
        category_id: form.categoryId,
        price: Number(form.price),
        sale_price: form.salePrice === '' ? null : Number(form.salePrice),
        brand: form.brand.trim() || null,
        tags: splitCsv(form.tags),
        features: form.features.filter((f) => f.key?.trim() && f.value?.trim()),
        colors: splitCsv(form.colors),
        sizes: splitCsv(form.sizes),
        weight: form.weight === '' ? null : Number(form.weight),
        stock_quantity: parseInt(form.stockQuantity, 10),
        is_refundable: form.refundStatus === 'refundable',
        refund_days: form.refundStatus === 'refundable' ? parseInt(form.refundDays, 10) : null,
        estimated_delivery_days: form.estimatedDeliveryDays === '' ? null : parseInt(form.estimatedDeliveryDays, 10),
      };

      const product = isEdit ? await updateProduct(id, payload) : await createProduct(payload);

      const imagesPayload = form.images.map((img) => ({
        media_id: img.id,
        is_primary: img.id === form.primaryId,
      }));
      await setProductImages(product.id, imagesPayload);

      navigate(`/admin/products/${product.id}`);
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4">
        <LoadingSpinner size="lg" color="forest" />
        <p className="text-xs font-medium tracking-widest uppercase text-gray-400 animate-pulse">
          Loading form…
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <Link to="/admin/products" className="text-xs text-gray-400 hover:text-forest-700 transition-colors">
          ← Back to products
        </Link>
        <h1 className="text-2xl font-bold text-pine-950 mt-2">{isEdit ? 'Edit product' : 'Add product'}</h1>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-8">
        {/* Core details */}
        <section className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-6 flex flex-col gap-4">
          <h2 className="text-sm font-semibold text-pine-950">Details</h2>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1.5">Product name *</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => updateField('name', e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent transition"
            />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1.5">Category *</label>
            <div className="flex gap-2">
              <select
                value={form.categoryId}
                onChange={(e) => updateField('categoryId', e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent transition"
              >
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
              {/* Delete button — only enabled when a category is selected */}
              <button
                type="button"
                title="Delete selected category"
                disabled={!form.categoryId}
                onClick={() => {
                  const cat = categories.find((c) => c.id === form.categoryId);
                  if (cat) setDeleteCategoryTarget(cat);
                }}
                className="shrink-0 flex items-center justify-center w-10 h-10 rounded-xl border border-gray-200 text-gray-400 hover:text-red-600 hover:border-red-200 hover:bg-red-50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
                </svg>
              </button>
            </div>
            <div className="flex gap-2 mt-2">
              <input
                type="text"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                placeholder="Add a new category…"
                className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent transition"
              />
              <button
                type="button"
                onClick={handleAddCategory}
                disabled={addingCategory || !newCategoryName.trim()}
                className="text-xs font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-lg px-3 py-2 transition-colors disabled:opacity-50"
              >
                {addingCategory ? 'Adding…' : 'Add'}
              </button>
            </div>
            {errors.categoryId && <p className="text-xs text-red-500 mt-1">{errors.categoryId}</p>}
          </div>

          {/* Category delete confirmation */}
          <ConfirmDialog
            open={Boolean(deleteCategoryTarget)}
            tone="danger"
            title="Delete category?"
            message={`"${deleteCategoryTarget?.name}" will be permanently deleted. Products using it will become uncategorised.`}
            confirmLabel="Delete"
            dismissLabel="Cancel"
            loading={deletingCategory}
            onConfirm={handleDeleteCategory}
            onDismiss={() => setDeleteCategoryTarget(null)}
          />

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1.5">Description *</label>
            <textarea
              rows={4}
              value={form.description}
              onChange={(e) => updateField('description', e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent transition"
            />
            {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">Price (₹) *</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={form.price}
                onChange={(e) => updateField('price', e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent transition"
              />
              {errors.price && <p className="text-xs text-red-500 mt-1">{errors.price}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">Sale price (₹)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={form.salePrice}
                onChange={(e) => updateField('salePrice', e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent transition"
              />
              {errors.salePrice && <p className="text-xs text-red-500 mt-1">{errors.salePrice}</p>}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1.5">Stock quantity *</label>
            <input
              type="number"
              step="1"
              min="0"
              value={form.stockQuantity}
              onChange={(e) => updateField('stockQuantity', e.target.value)}
              className="w-full sm:w-48 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent transition"
            />
            {errors.stockQuantity && <p className="text-xs text-red-500 mt-1">{errors.stockQuantity}</p>}
          </div>
        </section>

        {/* Refund & delivery */}
        <section className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-6 flex flex-col gap-4">
          <h2 className="text-sm font-semibold text-pine-950">Refund & delivery</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">Refund policy *</label>
              <select
                value={form.refundStatus}
                onChange={(e) => updateRefundStatus(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent transition"
              >
                <option value="non_refundable">Non-Refundable</option>
                <option value="refundable">Refundable</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">
                Refund available for how many days? {form.refundStatus === 'refundable' && '*'}
              </label>
              <input
                type="number"
                step="1"
                min="1"
                value={form.refundDays}
                onChange={(e) => updateField('refundDays', e.target.value)}
                disabled={form.refundStatus !== 'refundable'}
                placeholder={form.refundStatus === 'refundable' ? 'e.g. 7' : 'Not applicable'}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent transition disabled:bg-gray-50 disabled:text-gray-400 disabled:cursor-not-allowed"
              />
              {errors.refundDays && <p className="text-xs text-red-500 mt-1">{errors.refundDays}</p>}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1.5">Estimated delivery time (days)</label>
            <input
              type="number"
              step="1"
              min="1"
              value={form.estimatedDeliveryDays}
              onChange={(e) => updateField('estimatedDeliveryDays', e.target.value)}
              placeholder="e.g. 4"
              className="w-full sm:w-48 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent transition"
            />
            {errors.estimatedDeliveryDays && <p className="text-xs text-red-500 mt-1">{errors.estimatedDeliveryDays}</p>}
          </div>
        </section>

        {/* Images */}
        <section className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-pine-950">Images</h2>
            <button
              type="button"
              onClick={() => setPickerOpen(true)}
              className="text-xs font-medium text-white bg-forest-600 hover:bg-forest-700 rounded-lg px-3.5 py-2 transition-colors"
            >
              Choose from gallery
            </button>
          </div>

          {form.images.length === 0 ? (
            <p className="text-sm text-gray-400">No images selected yet.</p>
          ) : (
            <>
              <p className="text-xs text-gray-400 -mt-1">Drag a photo to reorder. The first one shows in listings.</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {form.images.map((img, index) => (
                  <div
                    key={img.id}
                    draggable
                    onDragStart={() => handleImageDragStart(index)}
                    onDragOver={(e) => handleImageDragOver(e, index)}
                    onDrop={() => handleImageDrop(index)}
                    onDragEnd={handleImageDragEnd}
                    className={`relative border rounded-xl overflow-hidden cursor-grab active:cursor-grabbing transition-all ${
                      dragIndex === index
                        ? 'opacity-40 border-gray-100'
                        : overIndex === index && dragIndex !== null
                          ? 'border-forest-600 ring-2 ring-forest-600'
                          : 'border-gray-100'
                    }`}
                  >
                    <div className="aspect-square bg-gray-50 relative">
                      <img
                        src={img.url}
                        alt={img.filename}
                        loading="lazy"
                        draggable={false}
                        className="w-full h-full object-cover pointer-events-none"
                      />
                      <span className="absolute top-1.5 left-1.5 w-5 h-5 rounded-md bg-black/45 text-white flex items-center justify-center">
                        <svg viewBox="0 0 20 20" fill="currentColor" className="w-2.5 h-2.5">
                          <circle cx="6" cy="5" r="1.4" />
                          <circle cx="6" cy="10" r="1.4" />
                          <circle cx="6" cy="15" r="1.4" />
                          <circle cx="14" cy="5" r="1.4" />
                          <circle cx="14" cy="10" r="1.4" />
                          <circle cx="14" cy="15" r="1.4" />
                        </svg>
                      </span>
                      <span className="absolute top-1.5 right-1.5 text-[10px] font-medium bg-black/45 text-white w-5 h-5 rounded-full flex items-center justify-center">
                        {index + 1}
                      </span>
                    </div>
                    <div className="p-2 flex items-center justify-between gap-1.5">
                      <label className="flex items-center gap-1.5 text-xs text-gray-600 cursor-pointer">
                        <input
                          type="radio"
                          name="primaryImage"
                          checked={form.primaryId === img.id}
                          onChange={() => updateField('primaryId', img.id)}
                          className="accent-forest-600"
                        />
                        Primary
                      </label>
                      <button
                        type="button"
                        onClick={() => removeImage(img.id)}
                        className="text-xs text-red-500 hover:text-red-700 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
          {errors.images && <p className="text-xs text-red-500">{errors.images}</p>}
        </section>

        {/* Optional details */}
        <section className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-6 flex flex-col gap-4">
          <h2 className="text-sm font-semibold text-pine-950">Additional details (optional)</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">Brand</label>
              <input
                type="text"
                value={form.brand}
                onChange={(e) => updateField('brand', e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent transition"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">Weight (kg)</label>
              <input
                type="number"
                step="0.001"
                min="0"
                value={form.weight}
                onChange={(e) => updateField('weight', e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent transition"
              />
              {errors.weight && <p className="text-xs text-red-500 mt-1">{errors.weight}</p>}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1.5">Tags (comma separated)</label>
            <input
              type="text"
              value={form.tags}
              onChange={(e) => updateField('tags', e.target.value)}
              placeholder="e.g. bestseller, new-arrival"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent transition"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">Colors (comma separated)</label>
              <input
                type="text"
                value={form.colors}
                onChange={(e) => updateField('colors', e.target.value)}
                placeholder="e.g. Red, Blue"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent transition"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">Sizes (comma separated)</label>
              <input
                type="text"
                value={form.sizes}
                onChange={(e) => updateField('sizes', e.target.value)}
                placeholder="e.g. S, M, L"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent transition"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-medium text-gray-700">Features / specifications</label>
              <button type="button" onClick={addFeatureRow} className="text-xs text-gray-500 hover:text-forest-700 transition-colors">
                + Add row
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {form.features.map((feature, index) => (
                <div key={index} className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={feature.key}
                    onChange={(e) => updateFeature(index, 'key', e.target.value)}
                    placeholder="Label (e.g. Material)"
                    className="w-full sm:w-1/3 border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent transition"
                  />
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={feature.value}
                      onChange={(e) => updateFeature(index, 'value', e.target.value)}
                      placeholder="Value (e.g. Plastic)"
                      className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent transition"
                    />
                    <button
                      type="button"
                      onClick={() => removeFeatureRow(index)}
                      className="text-xs text-red-500 hover:text-red-700 px-2 transition-colors"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {submitError && <p className="text-sm text-red-500">{submitError}</p>}

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="text-sm font-semibold text-white bg-forest-600 hover:bg-forest-700 rounded-xl px-6 py-3 transition-colors disabled:opacity-50"
          >
            {submitting ? 'Saving…' : isEdit ? 'Save changes' : 'Create product'}
          </button>
          <Link to="/admin/products" className="text-sm text-gray-500 hover:text-forest-700 transition-colors">
            Cancel
          </Link>
        </div>
      </form>

      {pickerOpen && (
        <ImageGalleryPicker
          initialSelectedIds={form.images.map((img) => img.id)}
          onCancel={() => setPickerOpen(false)}
          onConfirm={handleGalleryConfirm}
        />
      )}
    </div>
  );
}

export default ProductForm;
