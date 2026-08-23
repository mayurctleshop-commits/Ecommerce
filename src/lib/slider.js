// @ts-check
import { supabase } from './supabaseClient';

/**
 * Fetch only active slides ordered by sort_order — used by the homepage.
 * @returns {Promise<object[]>}
 */
export async function listActiveSlides() {
  const { data, error } = await supabase
    .from('slider_slides')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return data ?? [];
}

/**
 * Fetch ALL slides (active + inactive) — used by the admin panel.
 * @returns {Promise<object[]>}
 */
export async function listAllSlides() {
  const { data, error } = await supabase
    .from('slider_slides')
    .select('*')
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return data ?? [];
}

/**
 * Create a new slide row.
 * @param {{ cloudinary_url: string, cloudinary_public_id: string, title?: string, subtitle?: string, button_text?: string, button_link?: string, sort_order?: number, is_active?: boolean }} payload
 * @returns {Promise<object>}
 */
export async function createSlide(payload) {
  const { data, error } = await supabase
    .from('slider_slides')
    .insert(payload)
    .select()
    .single();
  if (error) throw error;
  return data;
}

/**
 * Update a slide's fields.
 * @param {string} id
 * @param {Partial<{ cloudinary_url: string, cloudinary_public_id: string, title: string, subtitle: string, button_text: string, button_link: string, sort_order: number, is_active: boolean }>} patch
 * @returns {Promise<object>}
 */
export async function updateSlide(id, patch) {
  const { data, error } = await supabase
    .from('slider_slides')
    .update(patch)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

/**
 * Delete a slide by id.
 * @param {string} id
 */
export async function deleteSlide(id) {
  const { error } = await supabase
    .from('slider_slides')
    .delete()
    .eq('id', id);
  if (error) throw error;
}

/**
 * Batch-update sort_order for a list of slide ids.
 * Preserves list position: orderedIds[0] gets sort_order=0, etc.
 * @param {string[]} orderedIds
 */
export async function reorderSlides(orderedIds) {
  const updates = orderedIds.map((id, idx) =>
    supabase
      .from('slider_slides')
      .update({ sort_order: idx })
      .eq('id', id)
  );
  const results = await Promise.all(updates);
  for (const { error } of results) {
    if (error) throw error;
  }
}
