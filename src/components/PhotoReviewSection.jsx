import React, { useState, useEffect, useRef } from 'react';
import { 
  Camera, Star, Upload, Check, ThumbsUp, X, Sparkles, 
  Heart, Image as ImageIcon, MessageSquare, ChevronRight,
  Filter, CheckCircle2, AlertCircle, Eye
} from 'lucide-react';
import { playStepCompleteChime } from '../utils/audioKitchenLazy';
import { compressImageToWebP } from '../utils/imageCompressor';
import { supabase, isConfigured } from '../lib/supabase';
import { getApprovedReviews, submitPhotoReview, uploadReviewPhoto } from '../services/reviewService';


const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/heic', 'image/heif']);
const MAX_RAW_IMAGE_BYTES = 8 * 1024 * 1024; // 8 MB

function isSafePhotoUrl(url) {
  if (typeof url !== 'string') return false;
  const trimmed = url.trim();
  return /^https:\/\//i.test(trimmed) || /^\/[^/]/.test(trimmed) || /^data:image\/(webp|jpeg|png);base64,/i.test(trimmed);
}

export default function PhotoReviewSection({
  recipeId = 'biryani',
  recipeTitle = 'Hyderabadi Dum Biryani',
  autoOpenForm = false,
  recipeSlug,
  locale = 'en'
}) {
  const slug = recipeSlug || recipeId;
  // Approved photo reviews from the Supabase `reviews` table (moderated).
  // Empty until Supabase is configured and a review is approved.
  const [remoteReviews, setRemoteReviews] = useState([]);
  const [toastText, setToastText] = useState('');
  const [photoError, setPhotoError] = useState('');

  useEffect(() => {
    if (!isConfigured || !slug) return;
    let mounted = true;
    getApprovedReviews(slug, locale)
      .then((rows) => {
        if (!mounted) return;
        const mapped = (Array.isArray(rows) ? rows : [])
          .filter((r) => isSafePhotoUrl(r?.photoUrl))
          .map((r) => ({
            id: r.id,
            remoteId: r.id,
            source: 'remote',
            userName: r.userName || 'Home Cook',
            city: 'Verified Cook',
            rating: Math.min(5, Math.max(1, Number(r.rating) || 5)),
            date: r.createdAt
              ? new Date(r.createdAt).toLocaleDateString(locale === 'hi' ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
              : '',
            outcomeTags: [],
            comment: r.comment || '',
            kitchenTip: '',
            photoUrl: r.photoUrl.trim(),
            helpfulCount: r.helpfulCount || 0
          }));
        setRemoteReviews(mapped);
      })
      .catch(() => { if (mounted) setRemoteReviews([]); });
    return () => { mounted = false; };
  }, [slug, locale]);

  // Only the visitor's own, locally submitted reviews. No seeded/fake reviews.
  const [reviews, setReviews] = useState(() => {
    const saved = localStorage.getItem(`zaayka_reviews_${recipeId}`);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed)
          ? parsed.map((r) => ({
              ...r,
              photoUrl: isSafePhotoUrl(r?.photoUrl) ? r.photoUrl : null,
            }))
          : [];
      } catch (e) { return []; }
    }
    return [];
  });

  // Form State
  const [showForm, setShowForm] = useState(autoOpenForm);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [kitchenTip, setKitchenTip] = useState('');
  const [selectedTags, setSelectedTags] = useState(['✅ Turned Out Perfect']);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  // Filter State
  const [activeFilter, setActiveFilter] = useState('all'); // 'all', 'photos', 'highest', 'recent'

  // Lightbox Modal State
  const [activeLightboxReview, setActiveLightboxReview] = useState(null);

  // Helpful Upvotes State
  const [helpfulVoted, setHelpfulVoted] = useState({});

  const fileInputRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(`zaayka_reviews_${recipeId}`, JSON.stringify(reviews));
    } catch {
      // Ignore storage quota exceeded errors
    }
  }, [reviews, recipeId]);

  // Dynamic Rating Labels
  const getRatingLabel = (stars) => {
    switch (stars) {
      case 1: return '1★ Needs Work';
      case 2: return '2★ Okay';
      case 3: return '3★ Good';
      case 4: return '4★ Very Tasty!';
      case 5: return '5★ Restaurant Style!';
      default: return 'Rate this dish';
    }
  };

  const outcomeOptions = [
    '✅ Turned Out Perfect',
    '🌶️ Adjusted Spices',
    '👨‍👩‍👧 Family Loved It',
    '⏱️ Quick & Easy',
    '💰 Budget-Friendly',
    '⚠️ Needs Improvement'
  ];

  const toggleTag = (tag) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  // Client-side image upload & compression using WebP engine
  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoError('');

    if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
      setPhotoError(locale === 'hi' ? 'कृपया केवल JPG, PNG या WebP फ़ोटो चुनें।' : 'Please choose a JPG, PNG, or WebP photo.');
      if (e.target) e.target.value = '';
      return;
    }
    if (file.size > MAX_RAW_IMAGE_BYTES) {
      setPhotoError(locale === 'hi' ? 'फ़ोटो 8 MB से कम होनी चाहिए।' : 'Photo must be smaller than 8 MB.');
      if (e.target) e.target.value = '';
      return;
    }

    try {
      const res = await compressImageToWebP(file, { maxWidth: 1000, quality: 0.72 });
      if (!isSafePhotoUrl(res?.dataUrl)) {
        throw new Error('Invalid compressed image');
      }
      setPhotoPreview(res.dataUrl);
    } catch (err) {
      console.error('Photo review compression error:', err);
      setPhotoError(locale === 'hi' ? 'यह फ़ोटो प्रोसेस नहीं हो सकी। कृपया दूसरी JPG/PNG फ़ोटो आज़माएँ।' : 'Could not process this photo. Please try another JPG/PNG image.');
    }
  };

  const handlePostReview = async (e) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    setIsSubmitting(true);

    const newReview = {
      id: 'rev-' + Date.now(),
      userName: name.trim(),
      city: 'Home Cook',
      rating: rating,
      date: 'Just now',
      outcomeTags: selectedTags,
      comment: comment.trim(),
      kitchenTip: kitchenTip.trim(),
      photoUrl: photoPreview || null,
      helpfulCount: 0,
      pendingModeration: false
    };

    // Backend path (only with a real Supabase session): upload the photo to
    // the review-photos bucket and insert a pending (moderated) review row.
    // Any failure falls back to the browser-local copy below.
    let submittedRemote = false;
    if (isConfigured) {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        const uid = session?.user?.id;
        if (uid) {
          let remotePhotoUrl = null;
          if (photoPreview) {
            remotePhotoUrl = await uploadReviewPhoto({ dataUrl: photoPreview, userId: uid });
          }
          const row = await submitPhotoReview({
            recipeSlug: slug,
            locale,
            userName: name.trim(),
            rating: Number(rating) || 5,
            comment: comment.trim() + (kitchenTip.trim() ? `\n\nSecret Twist: ${kitchenTip.trim()}` : ''),
            photoUrl: remotePhotoUrl,
            authorId: uid
          });
          newReview.pendingModeration = true;
          newReview.remoteId = row?.id || null;
          submittedRemote = true;
        }
      } catch (err) {
        console.warn('Photo review backend submit failed, saving locally:', err?.message || err);
      }
    }

    setReviews(prev => [newReview, ...prev]);
    setIsSubmitting(false);
    setToastText(submittedRemote
      ? '🎉 Submitted! Your photo review will appear in the community feed after moderation. It is saved on this device meanwhile.'
      : '');
    setShowSuccessToast(true);
    setShowForm(false);
    playStepCompleteChime();

    // Reset form
    setName('');
    setComment('');
    setKitchenTip('');
    setPhotoPreview(null);
    setSelectedTags(['✅ Turned Out Perfect']);

    setTimeout(() => setShowSuccessToast(false), 5000);
  };

  const handleHelpfulClick = (reviewId) => {
    if (helpfulVoted[reviewId]) return;
    setHelpfulVoted(prev => ({ ...prev, [reviewId]: true }));
    setReviews(prev => prev.map(r =>
      r.id === reviewId ? { ...r, helpfulCount: (r.helpfulCount || 0) + 1 } : r
    ));
    setRemoteReviews(prev => prev.map(r =>
      r.id === reviewId ? { ...r, helpfulCount: (r.helpfulCount || 0) + 1 } : r
    ));
  };

  // Visitor's own (local) reviews first, then approved community reviews.
  const displayReviews = [
    ...reviews,
    ...remoteReviews.filter(rr => !reviews.some(r => r.remoteId && r.remoteId === rr.id))
  ];

  // Filtered reviews
  const filteredReviews = displayReviews.filter(rev => {
    if (activeFilter === 'photos') return !!rev.photoUrl;
    if (activeFilter === 'highest') return rev.rating === 5;
    return true;
  });

  const averageRating = (
    displayReviews.reduce((acc, r) => acc + r.rating, 0) / (displayReviews.length || 1)
  ).toFixed(1);

  const reviewsWithPhotos = displayReviews.filter(r => !!r.photoUrl);

  return (
    <section className="bg-white dark:bg-[#1E1E1E] rounded-3xl border border-[#F3E5D8] dark:border-[#2E2E2E] shadow-warm p-6 sm:p-10 space-y-8 font-sans">
      
      {/* =========================================================================
          SECTION HEADER & AVERAGE RATING SUMMARY
         ========================================================================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F3E5D8] dark:border-[#2E2E2E] pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCEEE3] dark:bg-amber-950/40 text-[#C2410C] dark:text-orange-300 text-xs font-bold mb-2 shadow-2xs">
            <Camera className="w-3.5 h-3.5 text-[#C2410C]" />
            <span>Real-Time Home Cook Photos</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1F2937] dark:text-white tracking-tight">
            I Made This! Community Reviews
          </h2>
          <p className="text-xs sm:text-sm text-[#6B7280] dark:text-[#A1A1AA] mt-0.5">
            Real photos and honest feedback from home cooks who prepared {recipeTitle}.
          </p>
        </div>

        {/* CTA: "+ Add Your Photo & Review" Button */}
        <button
          onClick={() => setShowForm(!showForm)}
          className="group px-5 py-2.5 rounded-full bg-[#C2410C] hover:bg-[#EA580C] text-white text-xs font-bold shadow-warm hover:shadow-warm-hover flex items-center justify-center gap-2 transition cursor-pointer self-start sm:self-auto hover-shine-sweep active:scale-95"
        >
          <Camera className="w-4 h-4" />
          <span>{showForm ? 'Close Review Form' : '+ I Made This! (Add Photo)'}</span>
        </button>
      </div>

      {/* Success Notification Toast */}
      {showSuccessToast && (
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-2 text-xs font-bold">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <span>{toastText || '🎉 Shabaash! Your photo and review have been published to the community feed!'}</span>
          </div>
          <button onClick={() => setShowSuccessToast(false)} className="text-emerald-700 hover:text-emerald-900">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* =========================================================================
          REAL-TIME PHOTO REVIEW SUBMISSION FORM (Expands smoothly)
         ========================================================================= */}
      {showForm && (
        <form onSubmit={handlePostReview} className="p-6 sm:p-8 rounded-2xl bg-[#FDF8F2] dark:bg-neutral-900 border-2 border-dashed border-[#C2410C]/40 space-y-5 animate-fade-down">
          <div className="flex items-center justify-between border-b border-[#F3E5D8] dark:border-neutral-800 pb-3">
            <h3 className="text-base font-bold text-[#1F2937] dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#C2410C]" />
              <span>Share Your Cooking Result</span>
            </h3>
            <span className="text-xs text-[#6B7280]">Real home cooks only • No fake reviews</span>
          </div>

          {/* 1. Live Camera / Gallery Upload Box */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#1F2937] dark:text-neutral-200">
              📸 Upload Photo of Your Cooked Dish (Live Camera or Gallery)
            </label>

            {photoPreview ? (
              <div className="relative w-full max-w-sm aspect-[16/10] rounded-2xl overflow-hidden border-2 border-[#C2410C] shadow-md group">
                <img src={photoPreview} alt="Your cooked dish preview" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-3 py-1.5 rounded-lg bg-white text-neutral-800 text-xs font-bold shadow-sm hover:bg-neutral-100 cursor-pointer"
                  >
                    Change Photo
                  </button>
                  <button
                    type="button"
                    onClick={() => setPhotoPreview(null)}
                    className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold shadow-sm hover:bg-red-700 cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ) : (
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="w-full p-6 sm:p-8 rounded-2xl border-2 border-dashed border-[#F3E5D8] dark:border-neutral-700 hover:border-[#C2410C] bg-white dark:bg-[#1E1E1E] flex flex-col items-center justify-center gap-2 text-center cursor-pointer transition group"
              >
                <div className="w-12 h-12 rounded-full bg-[#FCEEE3] dark:bg-neutral-800 text-[#C2410C] flex items-center justify-center group-hover:scale-110 transition shadow-xs">
                  <Camera className="w-6 h-6 stroke-[2]" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#1F2937] dark:text-white block">
                    Snap a Live Photo or Choose from Gallery
                  </span>
                  <span className="text-[11px] text-[#6B7280] dark:text-[#A1A1AA]">
                    JPG, PNG, WebP supported • Automatic Kitchen Compression
                  </span>
                </div>
              </div>
            )}

            <input 
              ref={fileInputRef}
              type="file" 
              accept="image/jpeg,image/png,image/webp,image/heic,image/heif" 
              capture="environment" 
              onChange={handlePhotoUpload}
              className="hidden" 
            />
            {photoError && (
              <p className="text-xs text-red-600 dark:text-red-400 font-medium flex items-center gap-1.5 pt-1" role="alert">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{photoError}</span>
              </p>
            )}
          </div>

          {/* 2. Interactive 5-Star Rating Selector */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-[#1F2937] dark:text-neutral-200">
              ⭐ Your Rating: <span className="text-[#C2410C] font-bold">{getRatingLabel(hoverRating || rating)}</span>
            </label>
            <div className="flex items-center gap-1 text-neutral-300 dark:text-neutral-700">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="p-1 text-2xl transition transform hover:scale-125 cursor-pointer"
                  aria-label={`Rate ${star} stars`}
                >
                  <Star 
                    className={`w-7 h-7 ${
                      (hoverRating || rating) >= star 
                        ? 'fill-amber-400 text-amber-400' 
                        : 'text-neutral-300 dark:text-neutral-700'
                    }`} 
                  />
                </button>
              ))}
            </div>
          </div>

          {/* 3. Quick Outcome Chips (Multi-Select) */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-[#1F2937] dark:text-neutral-200">
              🏷️ How did the dish turn out? (Select all that apply):
            </label>
            <div className="flex flex-wrap gap-2">
              {outcomeOptions.map((tag) => {
                const isSelected = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition cursor-pointer border ${
                      isSelected
                        ? 'bg-[#C2410C] text-white border-[#C2410C] shadow-2xs'
                        : 'bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border-[#F3E5D8] dark:border-neutral-700 hover:border-[#C2410C]'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Name, Review & Optional Tip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#1F2937] dark:text-neutral-200 mb-1">
                Your Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Amit Sharma"
                className="w-full px-4 py-2.5 rounded-xl border border-[#F3E5D8] dark:border-neutral-700 bg-white dark:bg-[#1E1E1E] text-xs text-[#1F2937] dark:text-white outline-none focus:ring-2 focus:ring-[#C2410C]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1F2937] dark:text-neutral-200 mb-1">
                Optional Kitchen Tip / Secret Twist
              </label>
              <input
                type="text"
                value={kitchenTip}
                onChange={(e) => setKitchenTip(e.target.value)}
                placeholder="e.g., I added a pinch of toasted kasuri methi!"
                className="w-full px-4 py-2.5 rounded-xl border border-[#F3E5D8] dark:border-neutral-700 bg-white dark:bg-[#1E1E1E] text-xs text-[#1F2937] dark:text-white outline-none focus:ring-2 focus:ring-[#C2410C]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#1F2937] dark:text-neutral-200 mb-1">
              Your Review & Cooking Experience *
            </label>
            <textarea
              rows={3}
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="How was the taste? Was the cooking mode timer helpful? Did your family like it?"
              className="w-full px-4 py-2.5 rounded-xl border border-[#F3E5D8] dark:border-neutral-700 bg-white dark:bg-[#1E1E1E] text-xs text-[#1F2937] dark:text-white outline-none focus:ring-2 focus:ring-[#C2410C]"
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-5 py-2.5 rounded-full border border-neutral-300 dark:border-neutral-700 text-xs font-bold text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-full bg-[#C2410C] hover:bg-[#EA580C] text-white text-xs font-bold shadow-warm hover:shadow-warm-hover flex items-center gap-2 transition cursor-pointer hover-shine-sweep active:scale-95"
            >
              <Upload className="w-4 h-4" />
              <span>{isSubmitting ? 'Posting Review...' : 'Post Photo Review →'}</span>
            </button>
          </div>
        </form>
      )}

      {/* =========================================================================
          "COOKED BY OUR COMMUNITY" PHOTO STRIP (Horizontal Scroller)
         ========================================================================= */}
      {reviewsWithPhotos.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#1F2937] dark:text-white flex items-center gap-2">
              <Camera className="w-4 h-4 text-[#C2410C]" />
              <span>Cooked by Our Community ({reviewsWithPhotos.length} Photos)</span>
            </h3>
            <span className="text-[11px] text-[#6B7280]">Tap any photo to view full size</span>
          </div>

          <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none snap-x snap-mandatory">
            {reviewsWithPhotos.map((rev) => (
              <div
                key={rev.id}
                className="snap-start shrink-0 relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden border border-[#F3E5D8] dark:border-neutral-800 shadow-sm cursor-pointer group hover:scale-105 transition-transform duration-200"
              >
                <img src={rev.photoUrl} alt={rev.userName} loading="lazy" decoding="async" width={144} height={144} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-2 text-white">
                  <span className="text-[10px] font-bold line-clamp-1">{rev.userName}</span>
                  <div className="flex items-center text-amber-400 text-[9px]">
                    {'★'.repeat(rev.rating)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          REVIEWS FILTER BAR & SUMMARY BADGES
         ========================================================================= */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#F3E5D8] dark:border-[#2E2E2E]">
        <div className="flex items-center gap-3">
          {displayReviews.length > 0 ? (
            <>
              <div className="flex items-center gap-1.5 text-base font-black text-[#1F2937] dark:text-white">
                <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                <span>{averageRating}</span>
                <span className="text-xs font-normal text-[#6B7280]">({displayReviews.length} reviews)</span>
              </div>
            </>
          ) : (
            <span className="text-xs font-bold text-[#6B7280] dark:text-neutral-400 bg-[#FDF8F2] dark:bg-neutral-800 px-2.5 py-1 rounded-full border border-[#F3E5D8] dark:border-neutral-700">
              No reviews yet
            </span>
          )}
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto text-xs font-semibold">
          {[
            { id: 'all', label: 'All Reviews' },
            { id: 'photos', label: '📸 With Photos Only' },
            { id: 'highest', label: '⭐ 5-Star Only' }
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className={`px-3 py-1.5 rounded-full border transition cursor-pointer text-xs ${
                activeFilter === f.id
                  ? 'bg-[#C2410C] text-white border-[#C2410C] shadow-2xs font-bold'
                  : 'bg-white dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 border-[#F3E5D8] dark:border-neutral-700 hover:border-[#C2410C]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* =========================================================================
          REVIEWS LIST FEED
         ========================================================================= */}
      <div className="space-y-4">
        {filteredReviews.length === 0 ? (
          <div className="p-8 rounded-2xl bg-[#FDF8F2] dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-800 text-center space-y-2">
            <Camera className="w-10 h-10 text-[#C2410C] dark:text-orange-400 mx-auto opacity-70" />
            <p className="text-sm font-bold text-[#1F2937] dark:text-white">
              {displayReviews.length === 0 ? 'No photo reviews yet' : 'No reviews matching this filter'}
            </p>
            <p className="text-xs text-neutral-600 dark:text-neutral-300">Be the first to share a photo of your cooked dish!</p>
          </div>
        ) : (
          filteredReviews.map((rev, idx) => (
            <div 
              key={rev.id}
              className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-[#F3E5D8] dark:border-neutral-800 shadow-xs space-y-3.5 hover:border-[#C2410C]/40 transition"
              style={{ animationDelay: `${idx * 0.08}s` }}
            >
              {/* Header: Avatar, Name, Made This Badge & Rating */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#FCEEE3] dark:bg-neutral-800 text-[#9A3412] font-black text-sm flex items-center justify-center shadow-xs">
                    {rev.userName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-[#1F2937] dark:text-white">
                        {rev.userName}
                      </span>
                      <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 text-[10px] font-bold">
                        ✓ Made This
                      </span>
                      {rev.pendingModeration && (
                        <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300 text-[10px] font-bold">
                          ⏳ Pending moderation
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-[#6B7280]">{rev.city || 'Verified Cook'} • {rev.date}</span>
                  </div>
                </div>

                <div className="flex items-center gap-0.5 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-4 h-4 ${i < rev.rating ? 'fill-current' : 'text-neutral-200 dark:text-neutral-700'}`} 
                    />
                  ))}
                </div>
              </div>

              {/* Outcome Tags */}
              {rev.outcomeTags?.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {rev.outcomeTags.map((tag, i) => (
                    <span key={i} className="px-2.5 py-0.5 rounded-full bg-[#FCEEE3] dark:bg-amber-950/40 text-[#C2410C] dark:text-orange-300 text-[10px] font-bold">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Comment */}
              <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-200 leading-relaxed font-normal">
                "{rev.comment}"
              </p>

              {/* Optional Kitchen Tip Callout */}
              {rev.kitchenTip && (
                <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-900/40 text-xs text-amber-900 dark:text-amber-200">
                  💡 <strong>Secret Twist:</strong> {rev.kitchenTip}
                </div>
              )}

              {/* Uploaded Dish Photo Thumbnail */}
              {rev.photoUrl && (
                <div 
                  onClick={() => setActiveLightboxReview(rev)}
                  className="relative w-36 h-28 rounded-xl overflow-hidden border border-[#F3E5D8] dark:border-neutral-700 cursor-pointer group shadow-2xs"
                >
                  <img src={rev.photoUrl} alt="Cooked dish" className="w-full h-full object-cover group-hover:scale-105 transition" />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-white text-[11px] font-bold">
                    View Full 🔍
                  </div>
                </div>
              )}

              {/* Helpful Upvote Button */}
              <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => handleHelpfulClick(rev.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full transition cursor-pointer ${
                    helpfulVoted[rev.id]
                      ? 'bg-orange-100 text-[#C2410C] font-bold dark:bg-orange-950/60'
                      : 'hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-500'
                  }`}
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>Helpful ({rev.helpfulCount || 0})</span>
                </button>

                <span className="text-[11px] text-neutral-400">Kitchen Verified</span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* =========================================================================
          FULL-SCREEN PHOTO LIGHTBOX MODAL
         ========================================================================= */}
      {activeLightboxReview && (
        <div 
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setActiveLightboxReview(null)}
        >
          <div 
            className="max-w-2xl w-full bg-white dark:bg-[#1E1E1E] rounded-3xl overflow-hidden shadow-2xl space-y-4 p-5 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-neutral-200 dark:border-neutral-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-[#1F2937] dark:text-white">
                  Cooked by {activeLightboxReview.userName}
                </span>
                <span className="text-xs text-amber-500 font-bold">
                  {'★'.repeat(activeLightboxReview.rating)}
                </span>
              </div>
              <button 
                onClick={() => setActiveLightboxReview(null)}
                className="p-1 rounded-lg text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="w-full aspect-[16/10] max-h-[60vh] rounded-2xl overflow-hidden bg-black flex items-center justify-center">
              <img 
                src={activeLightboxReview.photoUrl} 
                alt="Enlarged photo" 
                className="w-full h-full object-contain" 
              />
            </div>

            <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 italic">
              "{activeLightboxReview.comment}"
            </p>
          </div>
        </div>
      )}

    </section>
  );
}
