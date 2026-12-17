// Local-only review service (Supabase removed by project choice).
// Reviews are stored in localStorage; photo uploads fall back to data URL.

const REVIEWS_TABLE = 'reviews';

function readAll() {
  try {
    const raw = localStorage.getItem('zaayka_local_reviews');
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeAll(rows) {
  localStorage.setItem('zaayka_local_reviews', JSON.stringify(rows));
}

export async function submitReview(reviewData) {
  const { recipeSlug, locale = 'en', name, userName, rating, comment, photoUrl, helpfulCount } = reviewData;
  const row = {
    id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    recipeSlug,
    locale,
    userName: userName || name || '',
    rating: Number(rating) || 5,
    comment: comment || '',
    photoUrl: photoUrl || null,
    helpfulCount: Number(helpfulCount) || 0,
    status: 'approved',
    createdAt: new Date().toISOString(),
  };
  const rows = readAll();
  rows.unshift(row);
  writeAll(rows);
  return row;
}

export async function uploadReviewPhoto({ dataUrl, userId }) {
  if (!dataUrl) throw new Error('Missing photo data');
  // Local mode: keep the compressed data URL.
  void userId;
  return dataUrl;
}

export async function submitPhotoReview(reviewData) {
  return submitReview(reviewData);
}

export async function getApprovedReviews(recipeSlug, locale = 'en') {
  return readAll().filter(
    (r) => r.recipeSlug === recipeSlug && r.locale === locale && r.status === 'approved'
  );
}

export async function getAllReviews(recipeSlug, locale = 'en') {
  return readAll().filter((r) => r.recipeSlug === recipeSlug && r.locale === locale);
}

export async function approveReview(reviewId) {
  const rows = readAll();
  const idx = rows.findIndex((r) => r.id === reviewId);
  if (idx >= 0) {
    rows[idx] = { ...rows[idx], status: 'approved' };
    writeAll(rows);
    return rows[idx];
  }
  return null;
}

export async function deleteReview(reviewId) {
  writeAll(readAll().filter((r) => r.id !== reviewId));
}

export async function incrementHelpful(reviewId) {
  const rows = readAll();
  const idx = rows.findIndex((r) => r.id === reviewId);
  if (idx >= 0) {
    rows[idx] = { ...rows[idx], helpfulCount: Number(rows[idx].helpfulCount || 0) + 1 };
    writeAll(rows);
    return { helpfulCount: rows[idx].helpfulCount };
  }
  return { helpfulCount: 0 };
}

export { REVIEWS_TABLE };
