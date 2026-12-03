import React, { useState } from 'react';

/**
 * Official Zaayka Brand Logo Component
 * Renders /zaayka-logo.png with an inline crisp SVG fallback
 * matching the orange steaming handi pot emblem and modern Poppins wordmark.
 */
export function ZaaykaEmblem({ className = "w-10 h-10", size, priority = false }) {
  const [imgError, setImgError] = useState(false);

  if (!imgError) {
    return (
      <img
        src="/zaayka-logo.webp"
        alt="Zaayka"
        width="40"
        height="40"
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        // eslint-disable-next-line react/no-unknown-property
        fetchpriority={priority ? 'high' : 'auto'}
        onError={() => setImgError(true)}
        className={`${className} object-contain shrink-0`}
      />
    );
  }

  // Crisp Inline SVG Fallback matching the 3D orange steaming handi pot emblem
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} shrink-0`}
    >
      <defs>
        <radialGradient id="zaaykaBgGrad" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#FB923C" />
          <stop offset="65%" stopColor="#EA580C" />
          <stop offset="100%" stopColor="#C2410C" />
        </radialGradient>
        <linearGradient id="zaaykaGoldRim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="40%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#78350F" />
        </linearGradient>
        <linearGradient id="zaaykaPotGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#FED7AA" />
        </linearGradient>
      </defs>

      {/* Outer Metallic Golden/Bronze Bevel */}
      <circle cx="50" cy="50" r="48" fill="url(#zaaykaGoldRim)" />
      
      {/* Inner Vibrant Orange Medallion */}
      <circle cx="50" cy="50" r="43" fill="url(#zaaykaBgGrad)" />
      
      {/* Subtle Inner Glow Shadow */}
      <circle cx="50" cy="50" r="41" stroke="#FDBA74" strokeWidth="1" fill="none" opacity="0.6" />

      {/* Steaming Wisps & Leaf Motif */}
      {/* Left Wisp */}
      <path
        d="M44 38C43 33 46 29 45 25C44 23 42 22 43 20"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Center Steam Wisp */}
      <path
        d="M51 36C50 31 53 28 52 23C51.5 21 49.5 20 51 18"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />
      {/* Right Spice Leaf Motif */}
      <path
        d="M56 36C58 31 63 27 65 24C65 27 64 33 59 36Z"
        fill="#FFFFFF"
        stroke="#FFFFFF"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />

      {/* Traditional Indian Handi Pot */}
      {/* Pot Neck / Rim */}
      <ellipse cx="50" cy="41" rx="16" ry="3.5" fill="url(#zaaykaPotGrad)" stroke="#C2410C" strokeWidth="0.8" />
      <ellipse cx="50" cy="41.5" rx="14.5" ry="2" fill="#EA580C" opacity="0.7" />

      {/* Pot Belly (Handi) */}
      <path
        d="M34 43C33 53 37 62 50 62C63 62 67 53 66 43C62 46 38 46 34 43Z"
        fill="url(#zaaykaPotGrad)"
        stroke="#C2410C"
        strokeWidth="0.8"
      />

      {/* Handi Highlight Reflection */}
      <path
        d="M37 47C35.5 52 38 58 45 59C41 58 38 54 39 49C39.5 47.5 38 47 37 47Z"
        fill="#FFFFFF"
        opacity="0.9"
      />
    </svg>
  );
}

export default function ZaaykaLogo({ 
  className = "h-9 sm:h-10", 
  iconOnly = false,
  showSubtitle = false,
  dark = false,
  onClick,
  textClassName = ""
}) {
  return (
    <div 
      onClick={onClick}
      className={`inline-flex items-center gap-2.5 select-none transition-transform duration-200 hover:scale-105 ${onClick ? 'cursor-pointer' : ''}`}
    >
      <div className="relative shrink-0 flex items-center justify-center">
        <ZaaykaEmblem className={`${className} w-auto`} />
      </div>

      {!iconOnly && (
        <div className="flex flex-col justify-center leading-none">
          <span className={`text-xl sm:text-2xl font-black tracking-tight font-sans transition-colors ${
            dark 
              ? 'text-white' 
              : 'text-[#C2410C] dark:text-[#FB923C]'
          } ${textClassName}`}>
            Zaayka
          </span>
          {showSubtitle && (
            <span className="text-[8px] sm:text-[9px] font-extrabold uppercase tracking-widest text-[#7C2D12] dark:text-neutral-400 mt-0.5">
              Authentic Indian Recipes
            </span>
          )}
        </div>
      )}
    </div>
  );
}
