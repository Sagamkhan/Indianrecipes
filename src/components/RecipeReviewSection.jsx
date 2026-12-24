import React, { useEffect, useState } from 'react';
import { Star, CheckCircle2, AlertCircle, MessageSquare } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getApprovedReviews, submitReview } from '../services/reviewService';

const MIN_APPROVED_FOR_AGGREGATE = 5;

/**
 * Authentic review section for Zaayka recipe pages.
 * - Reviews are stored as `pending` by default in the configured review store
 *   (Supabase table; moderation required before public display).
 * - No fake/seeded ratings. Only approved reviews are shown.
 * - AggregateRating/Review schema should be emitted by the recipe page only
 *   when approvedReviews.length >= 5.
 */
export default function RecipeReviewSection({ recipeSlug, locale = 'en', recipeTitle = '', onApprovedReviewsChange }) {
  const { t } = useLanguage();
  const isHi = locale === 'hi';
  const [approvedReviews, setApprovedReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    let mounted = true;
    async function load() {
      if (!recipeSlug) return;
      setLoading(true);
      try {
        const reviews = await getApprovedReviews(recipeSlug, locale);
        if (!mounted) return;
        const safe = Array.isArray(reviews) ? reviews : [];
        setApprovedReviews(safe);
        onApprovedReviewsChange?.(safe);
      } catch {
        if (!mounted) return;
        setApprovedReviews([]);
        onApprovedReviewsChange?.([]);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => { mounted = false; };
  }, [recipeSlug, locale]); // eslint-disable-line react-hooks/exhaustive-deps

  const approvedCount = approvedReviews.length;
  const avgRating = approvedCount > 0
    ? approvedReviews.reduce((s, r) => s + (Number(r.rating) || 0), 0) / approvedCount
    : 0;
  const showAggregate = approvedCount >= MIN_APPROVED_FOR_AGGREGATE;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });
    if (!name.trim()) {
      setStatus({ type: 'error', message: isHi ? 'नाम आवश्यक है।' : 'Name is required.' });
      return;
    }
    if (!comment.trim()) {
      setStatus({ type: 'error', message: isHi ? 'कृपया अपनी समीक्षा लिखें।' : 'Please write your review.' });
      return;
    }
    setSubmitting(true);
    try {
      await submitReview({
        recipeSlug,
        locale,
        name: name.trim(),
        rating: Number(rating) || 5,
        comment: comment.trim(),
        status: 'pending',
      });
      setStatus({
        type: 'success',
        message: isHi
          ? 'धन्यवाद! आपकी समीक्षा मॉडरेशन के बाद प्रकाशित होगी।'
          : 'Thank you! Your review was submitted and will appear after moderation.',
      });
      setName('');
      setComment('');
      setRating(5);
      setShowForm(false);
    } catch {
      setStatus({
        type: 'error',
        message: isHi ? 'समीक्षा सबमिट नहीं हो सकी। कृपया बाद में प्रयास करें।' : 'Could not submit review. Please try again later.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-white dark:bg-[#1E1E1E] p-6 sm:p-7 rounded-3xl border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm space-y-5" aria-label={isHi ? 'रेसिपी समीक्षा' : 'Recipe reviews'}>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-black text-[#1F2937] dark:text-white flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-[#F97316]" />
            <span>{isHi ? 'क्या आपने यह बनाया? रेट करें' : 'Did you make this? Rate it'}</span>
          </h2>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
            {showAggregate
              ? (isHi ? `${avgRating.toFixed(1)}/5 (${approvedCount} स्वीकृत समीक्षाएँ)` : `${avgRating.toFixed(1)}/5 (${approvedCount} approved reviews)`)
              : (isHi ? 'पहले 5 स्वीकृत समीक्षाओं के बाद औसत रेटिंग दिखाई जाएगी।' : 'Average rating will appear after 5 approved reviews.')}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="px-4 py-2.5 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-bold transition shadow-warm cursor-pointer"
        >
          {showForm ? (isHi ? 'फॉर्म बंद करें' : 'Close form') : (isHi ? 'समीक्षा लिखें' : 'Write a review')}
        </button>
      </div>

      {status.message && (
        <div className={`p-3 rounded-xl text-sm flex items-start gap-2 ${status.type === 'success' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
          {status.type === 'success' ? <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" /> : <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />}
          <span>{status.message}</span>
        </div>
      )}

      {showForm && (
        <form onSubmit={handleSubmit} className="space-y-4 p-4 rounded-2xl bg-[#FFF8F3] dark:bg-neutral-900/50 border border-[#F3E5D8] dark:border-neutral-800">
          <div>
            <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1">{isHi ? 'आपका नाम *' : 'Your Name *'}</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={80}
              className="w-full px-3 py-2 rounded-lg border border-[#F3E5D8] dark:border-neutral-700 bg-white dark:bg-neutral-900 text-sm"
              placeholder={isHi ? 'जैसे: अमित शर्मा' : 'e.g., Amit Sharma'}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1">{isHi ? 'रेटिंग' : 'Rating'}</label>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="p-0.5"
                  aria-label={`${star} star`}
                >
                  <Star className={`w-6 h-6 ${(hoverRating || rating) >= star ? 'fill-amber-400 text-amber-400' : 'text-neutral-300'}`} />
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1">{isHi ? 'आपकी समीक्षा *' : 'Your Review *'}</label>
            <textarea
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              maxLength={1000}
              rows={4}
              className="w-full px-3 py-2 rounded-lg border border-[#F3E5D8] dark:border-neutral-700 bg-white dark:bg-neutral-900 text-sm"
              placeholder={isHi ? 'रेसिपी कैसी बनी? क्या समय/निर्देश उपयोगी थे?' : `How did ${recipeTitle || 'this recipe'} turn out? Were the timings and steps helpful?`}
            />
          </div>
          <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
            {isHi
              ? 'मॉडरेशन सूचना: सभी समीक्षाएँ प्रकाशित होने से पहले जाँची जाती हैं। केवल वास्तविक, उपयोगी प्रतिक्रिया प्रकाशित की जाएगी। नकली रेटिंग स्वीकार नहीं की जाती।'
              : 'Moderation notice: All reviews are checked before publishing. Only genuine, helpful feedback is published. Fake ratings are not accepted.'}
          </p>
          <button
            type="submit"
            disabled={submitting}
            className="px-4 py-2.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-bold transition disabled:opacity-60 cursor-pointer"
          >
            {submitting ? (isHi ? 'सबमिट हो रहा है...' : 'Submitting...') : (isHi ? 'समीक्षा सबमिट करें' : 'Submit review')}
          </button>
        </form>
      )}

      <div className="space-y-3">
        {loading ? (
          <p className="text-sm text-neutral-500">{isHi ? 'समीक्षाएँ लोड हो रही हैं...' : 'Loading reviews...'}</p>
        ) : approvedCount === 0 ? (
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {isHi ? 'अभी तक कोई स्वीकृत समीक्षा नहीं है। इस रेसिपी को बनाकर पहली वास्तविक समीक्षा दें।' : 'No approved reviews yet. Be the first to share genuine feedback after making this recipe.'}
          </p>
        ) : (
          approvedReviews.map((r) => (
            <article key={r.id || `${r.userName || r.name}-${r.createdAt}`} className="p-4 rounded-xl border border-[#F3E5D8] dark:border-neutral-800 bg-[#FFFCF8] dark:bg-neutral-900/30">
              <div className="flex items-center justify-between gap-2">
                <div className="font-semibold text-sm text-[#1F2937] dark:text-white">{r.userName || r.name || (isHi ? 'होम कुक' : 'Home Cook')}</div>
                <div className="flex items-center gap-0.5" aria-label={`${Math.min(5, Math.max(1, Number(r.rating) || 5))} out of 5`}>
                  {[1,2,3,4,5].map((s) => <Star key={s} className={`w-3.5 h-3.5 ${Math.min(5, Math.max(1, Number(r.rating) || 5)) >= s ? 'fill-amber-400 text-amber-400' : 'text-neutral-300'}`} />)}
                </div>
              </div>
              {r.comment && <p className="text-sm text-neutral-700 dark:text-neutral-300 mt-1.5 leading-relaxed">{r.comment}</p>}
              {r.createdAt && <p className="text-[11px] text-neutral-400 mt-2">{new Date(r.createdAt).toLocaleDateString(isHi ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>}
            </article>
          ))
        )}
      </div>

      {!showAggregate && approvedCount > 0 && (
        <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
          {isHi
            ? `AggregateRating schema केवल ${MIN_APPROVED_FOR_AGGREGATE}+ स्वीकृत समीक्षाओं पर दिखेगा। अभी ${approvedCount} स्वीकृत।`
            : `AggregateRating schema is shown only after ${MIN_APPROVED_FOR_AGGREGATE}+ approved reviews. Currently ${approvedCount} approved.`}
        </p>
      )}
    </section>
  );
}

export { MIN_APPROVED_FOR_AGGREGATE };
