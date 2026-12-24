// Supabase-backed authentic review service for Zaayka
// All reviews are moderated before publishing — no fake/pre-seeded ratings

import { supabase, isConfigured, TABLES } from '../lib/supabase.js';

const REVIEWS_TABLE = TABLES.REVIEWS || 'reviews';
const MAX_PHOTO_BYTES = 5 * 1024 * 1024; // 5 MB

function isSafeRemoteUrl(url) {
  return typeof url === 'string' && /^https:\/\//i.test(url.trim());
}

// Save a new review submission (status: "pending" by default — moderated before publishing)
// Column names match supabase/rls-hardening.sql ("userName", not "name").
export async function submitReview(reviewData) {
  if (!isConfigured) {
    throw new Error('Review service is not configured yet.');
  }
  const { recipeSlug, locale = 'en', name, userName, rating, comment, photoUrl, helpfulCount, authorId } = reviewData || {};
  const cleanSlug = String(recipeSlug || '').trim();
  const cleanName = String(userName || name || '').trim().slice(0, 80);
  const cleanComment = String(comment || '').trim().slice(0, 1500);
  if (!/^[a-z0-9-]+$/i.test(cleanSlug)) {
    throw new Error('Invalid recipe identifier.');
  }
  if (!cleanName || !cleanComment) {
    throw new Error('Name and review comment are required.');
  }
  const numericRating = Math.min(5, Math.max(1, Math.round(Number(rating) || 5)));

  const payload = {
    recipeSlug: cleanSlug,
    locale: locale === 'hi' ? 'hi' : 'en',
    userName: cleanName,
    rating: numericRating,
    comment: cleanComment,
    photoUrl: isSafeRemoteUrl(photoUrl) ? photoUrl.trim() : null,
    helpfulCount: Math.max(0, Math.floor(Number(helpfulCount) || 0)),
    status: 'pending', // ONLY approved reviews appear publicly
    createdAt: new Date().toISOString()
  };
  if (authorId && typeof authorId === 'string') payload.authorId = authorId;

  const { data, error } = await supabase
    .from(REVIEWS_TABLE)
    .insert(payload)
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Upload a review photo (WebP/JPEG/PNG data URL from the client compressor) to the
// public `review-photos` bucket under the signed-in user's own folder
// (storage policy: review-photos/<auth.uid()>/<name>.webp, <=5MB, images only).
// Returns the public URL, or throws.
export async function uploadReviewPhoto({ dataUrl, userId }) {
  if (!isConfigured) throw new Error('Storage service is not configured.');
  if (!dataUrl || !userId || typeof dataUrl !== 'string') throw new Error('Missing photo data or user');
  if (!/^data:image\/(webp|jpeg|jpg|png);base64,/i.test(dataUrl)) {
    throw new Error('Only WebP, JPEG, or PNG images are allowed.');
  }
  const res = await fetch(dataUrl);
  const blob = await res.blob();
  if (!blob.type || !/^image\/(webp|jpeg|png)$/i.test(blob.type)) {
    throw new Error('Invalid image content type.');
  }
  if (blob.size <= 0 || blob.size > MAX_PHOTO_BYTES) {
    throw new Error('Image must be under 5 MB.');
  }
  const ext = blob.type === 'image/png' ? 'png' : blob.type === 'image/jpeg' ? 'jpg' : 'webp';
  const path = `${userId}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage
    .from('review-photos')
    .upload(path, blob, { contentType: blob.type, upsert: false });
  if (error) throw error;
  const { data } = supabase.storage.from('review-photos').getPublicUrl(path);
  return data.publicUrl;
}

// Submit a photo review: same moderated `reviews` table, with photoUrl.
export async function submitPhotoReview(reviewData) {
  return submitReview(reviewData);
}

// Get all approved reviews for a recipe (locale-specific)
export async function getApprovedReviews(recipeSlug, locale = 'en') {
  const { data, error } = await supabase
    .from(REVIEWS_TABLE)
    .select('*')
    .eq('recipeSlug', recipeSlug)
    .eq('locale', locale)
    .eq('status', 'approved')
    .order('createdAt', { ascending: false });

  if (error) throw error;
  return data || [];
}

// Get all reviews (including pending) for a recipe
export async function getAllReviews(recipeSlug, locale = 'en') {
  const { data, error } = await supabase
    .from(REVIEWS_TABLE)
    .select('*')
    .eq('recipeSlug', recipeSlug)
    .eq('locale', locale)
    .order('createdAt', { ascending: false });

  if (error) throw error;
  return data || [];
}

// Approve a review (moderator action — sets status from "pending" to "approved")
export async function approveReview(reviewId) {
  const { data, error } = await supabase
    .from(REVIEWS_TABLE)
    .update({ status: 'approved' })
    .eq('id', reviewId)
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Delete a review (moderator action)
export async function deleteReview(reviewId) {
  const { error } = await supabase
    .from(REVIEWS_TABLE)
    .delete()
    .eq('id', reviewId);

  if (error) throw error;
  return;
}

// Increment helpful vote count for a review (read-modify-write; low traffic)
export async function incrementHelpful(reviewId) {
  const { data: current, error: readError } = await supabase
    .from(REVIEWS_TABLE)
    .select('helpfulCount')
    .eq('id', reviewId)
    .single();
  if (readError) throw readError;

  const { data, error } = await supabase
    .from(REVIEWS_TABLE)
    .update({ helpfulCount: (current.helpfulCount || 0) + 1 })
    .eq('id', reviewId)
    .select('helpfulCount')
    .single();

  if (error) throw error;
  return data;
}

export { REVIEWS_TABLE };
