// Supabase-backed authentic review service for Zaayka
// All reviews are moderated before publishing — no fake/pre-seeded ratings

import { supabase } from '../lib/supabase.js';
import { TABLES } from '../lib/supabase.js';

const REVIEWS_TABLE = TABLES.REVIEWS || 'reviews';

// Save a new review submission (status: "pending" by default — moderated before publishing)
export async function submitReview(reviewData) {
  const { recipeSlug, locale, ...reviewFields } = reviewData;

  const { data, error } = await supabase
    .from(REVIEWS_TABLE)
    .insert({
      ...reviewFields,
      recipeSlug,
      locale,
      status: 'pending', // ONLY approved reviews appear publicly
      createdAt: new Date().toISOString()
    })
    .select()
    .single();

  if (error) throw error;
  return data;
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

// Increment helpful vote count for a review
export async function incrementHelpful(reviewId) {
  const { data, error } = await supabase
    .from(REVIEWS_TABLE)
    .update({ helpfulCount: supabase.rn('helpfulCount') + 1 })
    .eq('id', reviewId)
    .select('helpfulCount')
    .single();

  if (error) throw error;
  return data;
}

export { REVIEWS_TABLE };
