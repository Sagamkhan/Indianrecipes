import React, { useState } from 'react';

const REAL_YT_ID = /^[a-zA-Z0-9_-]{11}$/;

/**
 * Lazy YouTube facade. Renders only when a real YouTube video ID exists.
 * No placeholder IDs, no fake videos. Iframe loads only on click.
 */
export default function RecipeVideoEmbed({ youtubeVideoId, title = 'Recipe video' }) {
  const [loaded, setLoaded] = useState(false);
  if (!youtubeVideoId || !REAL_YT_ID.test(String(youtubeVideoId))) return null;

  const id = String(youtubeVideoId);
  const thumb = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  const embed = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`;

  return (
    <div className="rounded-2xl overflow-hidden border border-[#F3E5D8] dark:border-[#2E2E2E] bg-black aspect-video">
      {loaded ? (
        <iframe
          title={title}
          src={embed}
          className="w-full h-full"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="relative w-full h-full group cursor-pointer"
          aria-label={`Play video: ${title}`}
        >
          <img src={thumb} alt={title} loading="lazy" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="w-16 h-16 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg group-hover:scale-105 transition">
              <svg viewBox="0 0 24 24" className="w-8 h-8 ml-1" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
