import { supabase } from './supabaseClient';
import { PRODUCTS_PAGE_SIZE } from './constants';
import { uploadToCloudinary } from './cloudinary';

const PRODUCT_IMAGES_SELECT = 'id, is_primary, sort_order, media(id, url, filename)';

// Card/list views (ProductCard, QuickViewModal, admin ProductsList) only ever
// render these fields — brand/tags/features/weight are detail-page-only, so
// leaving them out of the list query trims payload without touching what's
// displayed. getProduct() (detail/edit pages) still selects the full row.
const PRODUCT_LIST_SELECT = `id, name, price, sale_price, stock_quantity, description, colors, sizes, category:categories(id, name), product_images(${PRODUCT_IMAGES_SELECT})`;

export function slugify(text) {
  return text
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function splitCsv(str) {
  return (str || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

export function joinCsv(arr) {
  return (arr || []).join(', ');
}

// Products only ever store how many days delivery takes (estimated_delivery_days),
// never a fixed date — so the expected date is recomputed from "today" on every
// call. Calling this on page view (rather than caching a stored date) is what
// makes the displayed date roll forward automatically as days pass.
export function getExpectedDeliveryDate(estimatedDeliveryDays) {
  if (estimatedDeliveryDays == null) return null;
  const date = new Date();
  date.setDate(date.getDate() + Number(estimatedDeliveryDays));
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long' });
}

export function getPrimaryImageUrl(product) {
  const images = product?.product_images || [];
  if (images.length === 0) return null;
  const sorted = [...images].sort((a, b) => a.sort_order - b.sort_order);
  const primary = sorted.find((i) => i.is_primary) || sorted[0];
  return primary?.media?.url || null;
}

// ---------------------------------------------------------------------------
// Categories
// ---------------------------------------------------------------------------

// Categories change rarely (an admin adds one occasionally), but Home, the
// admin products list, and ProductForm each mount independently and used to
// all re-fetch the same rows. Cache them in memory for the tab's lifetime,
// and share the in-flight request so simultaneous mounts don't double-fetch.
let categoriesCache = null;
let categoriesRequest = null;

export async function listCategories() {
  if (categoriesCache) return categoriesCache;
  if (!categoriesRequest) {
    categoriesRequest = supabase
      .from('categories')
      .select('*')
      .order('name')
      .then(({ data, error }) => {
        if (error) throw error;
        categoriesCache = data;
        return data;
      })
      .finally(() => {
        categoriesRequest = null;
      });
  }
  return categoriesRequest;
}

export async function createCategory(name) {
  const trimmed = name.trim();
  const { data, error } = await supabase
    .from('categories')
    .insert({ name: trimmed, slug: slugify(trimmed) })
    .select()
    .single();
  if (error) throw error;
  categoriesCache = null;
  return data;
}

export async function deleteCategory(id) {
  // Unassign any products that reference this category first so that the
  // FK constraint doesn't block the delete (e.g. the "Electronics" category
  // that already has products linked to it).
  const { error: unlinkError } = await supabase
    .from('products')
    .update({ category_id: null })
    .eq('category_id', id);
  if (unlinkError) throw unlinkError;

  const { error } = await supabase.from('categories').delete().eq('id', id);
  if (error) throw error;
  categoriesCache = null;
}

// ---------------------------------------------------------------------------
// Products
// ---------------------------------------------------------------------------

// Postgres's LIKE/ILIKE treats %, _, and \ as special even inside a value
// passed as a bind parameter — escaping them here is what makes searching
// for a literal "%" or "_" in a product name match that literal character
// instead of being read as a wildcard.
function escapeLikePattern(str) {
  return str.replace(/[\\%_]/g, '\\$&');
}

// categoryIds (multi-select, used by the Home category modal) takes
// precedence over categoryId (single-select, used by the Collections page's
// category pills) when both are passed — callers only ever pass one or the
// other in practice.
export async function listProducts({
  search = '',
  categoryId = '',
  categoryIds = [],
  page = 1,
  pageSize = PRODUCTS_PAGE_SIZE,
} = {}) {
  let query = supabase
    .from('products')
    .select(PRODUCT_LIST_SELECT, { count: 'exact' })
    .order('created_at', { ascending: false });

  if (search.trim()) {
    query = query.ilike('name', `%${escapeLikePattern(search.trim())}%`);
  }
  if (categoryIds.length > 0) {
    query = query.in('category_id', categoryIds);
  } else if (categoryId) {
    query = query.eq('category_id', categoryId);
  }

  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;
  query = query.range(from, to);

  const { data, error, count } = await query;
  if (error) throw error;
  return { products: data, count: count ?? 0 };
}

// Same category, excluding the product itself — used for the "Related
// Products" section on the single product page. Reuses PRODUCT_LIST_SELECT
// since these render through the same ProductCard as every other grid.
export async function listRelatedProducts(categoryId, excludeId, limit = 4) {
  if (!categoryId) return [];
  const { data, error } = await supabase
    .from('products')
    .select(PRODUCT_LIST_SELECT)
    .eq('category_id', categoryId)
    .neq('id', excludeId)
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data;
}

export async function getProduct(id) {
  const { data, error } = await supabase
    .from('products')
    .select(`*, category:categories(id, name), product_images(${PRODUCT_IMAGES_SELECT})`)
    .eq('id', id)
    .single();
  if (error) throw error;
  return data;
}

export async function createProduct(payload) {
  const { data, error } = await supabase.from('products').insert(payload).select().single();
  if (error) throw error;
  return data;
}

export async function updateProduct(id, payload) {
  const { data, error } = await supabase.from('products').update(payload).eq('id', id).select().single();
  if (error) throw error;
  return data;
}

export async function deleteProduct(id) {
  // Remove product_images join rows first
  await supabase.from('product_images').delete().eq('product_id', id);

  const { error } = await supabase.from('products').delete().eq('id', id);
  if (error) throw error;
}

// Replaces a product's full set of image attachments (join rows only —
// never deletes the underlying gallery media, so images stay reusable).
export async function setProductImages(productId, images) {
  const { error: delError } = await supabase.from('product_images').delete().eq('product_id', productId);
  if (delError) throw delError;
  if (images.length === 0) return;

  const rows = images.map((img, idx) => ({
    product_id: productId,
    media_id: img.media_id,
    is_primary: img.is_primary,
    sort_order: idx,
  }));
  const { error } = await supabase.from('product_images').insert(rows);
  if (error) throw error;
}

// ---------------------------------------------------------------------------
// Media gallery
// ---------------------------------------------------------------------------

export async function listMedia() {
  const { data, error } = await supabase.from('media').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function uploadMedia(file) {
  const uploaded = await uploadToCloudinary(file);

  const { data, error } = await supabase
    .from('media')
    .insert({
      storage_path: uploaded.publicId,
      url: uploaded.url,
      filename: file.name,
      size_bytes: uploaded.bytes || file.size,
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}
