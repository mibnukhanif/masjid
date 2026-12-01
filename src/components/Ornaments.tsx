import React from 'react';

export function MosqueLogoMark({
  variant = 'header',
  className = 'w-11 h-10',
}: {
  variant?: 'header' | 'footer';
  className?: string;
}) {
  const isFooter = variant === 'footer';
  const primaryFill = isFooter ? '#D7B45F' : '#114835';
  const accentStroke = isFooter ? '#F3DF9E' : '#C59A42';
  const archCut = isFooter ? '#0E3E2E' : '#FFFFFF';

  return (
    <svg
      viewBox="0 0 64 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Top finial & crescent */}
      <path
        d="M32 3V9M29.5 6.2C30.3 4.8 32.1 4.4 33.4 5.2C32.4 5.6 32 6.6 32.4 7.5C31.1 8 29.7 7.4 29.5 6.2Z"
        stroke={accentStroke}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Central Dome */}
      <path
        d="M17 26C17 17.5 23.5 11.5 32 9.5C40.5 11.5 47 17.5 47 26H17Z"
        fill={primaryFill}
      />
      {/* Gold dome highlight ribs */}
      <path
        d="M32 10C28 14.5 26 20 26 26M32 10C36 14.5 38 20 38 26"
        stroke={accentStroke}
        strokeWidth="1.2"
        strokeOpacity="0.85"
      />
      {/* Left & Right Minarets */}
      <path
        d="M8 22L10.5 16L13 22V44H8V22Z"
        fill={primaryFill}
      />
      <path
        d="M51 22L53.5 16L56 22V44H51V22Z"
        fill={primaryFill}
      />
      <rect x="7" y="23.5" width="7" height="2" rx="1" fill={accentStroke} />
      <rect x="50" y="23.5" width="7" height="2" rx="1" fill={accentStroke} />
      {/* Main Facade Base */}
      <path
        d="M14 27H50V44H14V27Z"
        fill={primaryFill}
      />
      <rect x="13" y="25.5" width="38" height="2.4" rx="1.2" fill={accentStroke} />
      {/* Pointed Arches */}
      <path
        d="M27.5 44V35.2C27.5 32.8 32 30.2 32 30.2C32 30.2 36.5 32.8 36.5 35.2V44H27.5Z"
        fill={archCut}
      />
      <path
        d="M18.5 44V37C18.5 35.4 21 33.8 21 33.8C21 33.8 23.5 35.4 23.5 37V44H18.5Z"
        fill={archCut}
      />
      <path
        d="M40.5 44V37C40.5 35.4 43 33.8 43 33.8C43 33.8 45.5 35.4 45.5 37V44H40.5Z"
        fill={archCut}
      />
      {/* Ground gold underline */}
      <path
        d="M5 46.5H59"
        stroke={accentStroke}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MiniMosqueBadgeIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3V5.5" stroke="#C59A42" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M6.5 13C6.5 9.2 9.2 6.5 12 5.5C14.8 6.5 17.5 9.2 17.5 13H6.5Z"
        fill="#114835"
      />
      <path d="M4 13H20V20H4V13Z" fill="#114835" />
      <path d="M10 20V16.2C10 15 12 14 12 14C12 14 14 15 14 16.2V20H10Z" fill="#FAF7EE" />
      <path d="M3 20.5H21" stroke="#C59A42" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function IslamicStarIcon({
  className = 'w-4 h-4',
  fill = '#C8A048',
  inner = '#FAF7EE',
}: {
  className?: string;
  fill?: string;
  inner?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="4.5" y="4.5" width="15" height="15" rx="1" fill={fill} />
      <rect
        x="4.5"
        y="4.5"
        width="15"
        height="15"
        rx="1"
        transform="rotate(45 12 12)"
        fill={fill}
      />
      <circle cx="12" cy="12" r="4.2" fill={inner} />
      <circle cx="12" cy="12" r="2" fill={fill} />
    </svg>
  );
}

export function HeroBottomCurve() {
  return (
    <div
      className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 overflow-hidden leading-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 120"
        fill="none"
        preserveAspectRatio="none"
        className="block w-full h-[64px] sm:h-[82px] lg:h-[96px]"
      >
        <defs>
          <linearGradient id="heroGoldBand" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B88B35" />
            <stop offset="35%" stopColor="#E1C275" />
            <stop offset="70%" stopColor="#C89E44" />
            <stop offset="100%" stopColor="#DFBE6E" />
          </linearGradient>
          <linearGradient id="heroGreenBand" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0E4432" />
            <stop offset="50%" stopColor="#14563F" />
            <stop offset="100%" stopColor="#0B3B2B" />
          </linearGradient>
        </defs>
        {/* Left subtle green + gold swoop */}
        <path
          d="M0 44 C 145 78, 250 112, 410 116 L 0 120 Z"
          fill="url(#heroGreenBand)"
        />
        <path
          d="M0 37 C 148 73, 254 109, 415 115 L 410 118 C 248 114, 144 82, 0 49 Z"
          fill="url(#heroGoldBand)"
        />
        {/* Right grand upward sweep matching mockup */}
        <path
          d="M915 117 C 1110 110, 1270 68, 1440 16 L 1440 120 L 915 120 Z"
          fill="url(#heroGreenBand)"
        />
        <path
          d="M900 117 C 1105 107, 1265 62, 1440 6 L 1440 20 C 1268 72, 1112 112, 915 119 Z"
          fill="url(#heroGoldBand)"
        />
        {/* Crisp white merge line at very bottom */}
        <rect x="0" y="117" width="1440" height="4" fill="#FFFFFF" />
      </svg>
    </div>
  );
}

export function BotanicalLeafAccent({
  side = 'left',
  className = '',
}: {
  side?: 'left' | 'right';
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 180 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${
        side === 'right' ? '-scale-x-100' : ''
      } ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`leafMain-${side}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8EC25E" />
          <stop offset="55%" stopColor="#4F9342" />
          <stop offset="100%" stopColor="#266435" />
        </linearGradient>
        <linearGradient id={`leafBack-${side}`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#A8D374" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#3B7E3E" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      {/* Back tilted leaf */}
      <path
        d="M-10 92 C 24 44, 82 28, 128 38 C 96 76, 48 104, -10 92 Z"
        fill={`url(#leafBack-${side})`}
        opacity="0.72"
      />
      {/* Main foreground leaf */}
      <path
        d="M-4 114 C 36 68, 108 60, 166 94 C 118 118, 48 124, -4 114 Z"
        fill={`url(#leafMain-${side})`}
      />
      <path
        d="M2 111 C 54 90, 108 86, 158 94"
        stroke="#D8F0B4"
        strokeWidth="1.4"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function FooterGeometricBorder() {
  return (
    <div
      className="w-full h-9 bg-[#092C20] overflow-hidden border-t border-[#C9A048]/40"
      aria-hidden="true"
    >
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="islamicFooterLattice"
            width="44"
            height="36"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 18 L11 6 L22 18 L11 30 Z M22 18 L33 6 L44 18 L33 30 Z"
              fill="none"
              stroke="#C9A048"
              strokeWidth="1.2"
              strokeOpacity="0.68"
            />
            <path
              d="M11 0 L22 6 L33 0 M11 36 L22 30 L33 36"
              fill="none"
              stroke="#E2C374"
              strokeWidth="1"
              strokeOpacity="0.55"
            />
            <circle cx="11" cy="18" r="2.2" fill="#D5AE56" fillOpacity="0.7" />
            <circle cx="33" cy="18" r="2.2" fill="#D5AE56" fillOpacity="0.7" />
            <path
              d="M22 12 L26 18 L22 24 L18 18 Z"
              fill="#C9A048"
              fillOpacity="0.45"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#islamicFooterLattice)" />
      </svg>
    </div>
  );
}

export function JakartaMapCard({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Buka peta lokasi dan petunjuk arah Masjid Al-Ikhlas Jakarta Timur"
      className="group relative block w-full h-[108px] rounded-xl overflow-hidden border border-white/20 shadow-md bg-[#ECEEEB] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AD5B] cursor-pointer"
    >
      <svg
        viewBox="0 0 320 120"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        aria-hidden="true"
      >
        {/* Base map canvas */}
        <rect width="320" height="120" fill="#F2F3EF" />
        {/* Green park blocks */}
        <path d="M12 10 L74 10 L62 48 L12 42 Z" fill="#D9ECD6" />
        <path d="M228 62 L308 54 L308 108 L234 112 Z" fill="#D9ECD6" />
        <rect x="115" y="76" width="54" height="32" rx="4" fill="#E1F0DE" />
        {/* Canal / river */}
        <path
          d="M270 0 C 260 35, 285 68, 266 120"
          stroke="#BFDDF5"
          strokeWidth="10"
          fill="none"
        />
        {/* Secondary grid roads */}
        <g stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round">
          <path d="M0 30 L320 26" />
          <path d="M0 72 L320 68" />
          <path d="M0 102 L320 96" />
          <path d="M52 0 L48 120" />
          <path d="M108 0 L114 120" />
          <path d="M174 0 L166 120" />
          <path d="M224 0 L232 120" />
        </g>
        {/* Main arterial roads (warm pale yellow Google Maps style) */}
        <path
          d="M-10 56 C 85 48, 175 56, 330 42"
          stroke="#FBE6A2"
          strokeWidth="7.5"
          fill="none"
        />
        <path
          d="M142 -6 C 148 45, 138 78, 152 128"
          stroke="#FBE6A2"
          strokeWidth="6.5"
          fill="none"
        />
        {/* Subtle map street text */}
        <text x="16" y="62" fill="#7D8882" fontSize="6.5" fontFamily="sans-serif">
          Jl. Raya Kalimalang
        </text>
        <text x="206" y="92" fill="#7D8882" fontSize="6.5" fontFamily="sans-serif">
          Jakarta Timur
        </text>
        <text x="58" y="22" fill="#6F8C6E" fontSize="6.5" fontFamily="sans-serif">
          Taman Melati
        </text>
        {/* Small secondary pins */}
        <circle cx="94" cy="54" r="3.5" fill="#F2B84B" stroke="#FFFFFF" strokeWidth="1" />
        <circle cx="204" cy="48" r="3.5" fill="#6FA3D6" stroke="#FFFFFF" strokeWidth="1" />
        {/* Primary red map pin */}
        <g transform="translate(136, 26)">
          <ellipse cx="10" cy="29" rx="6.5" ry="2.4" fill="#000000" fillOpacity="0.18" />
          <path
            d="M10 0C4.5 0 0 4.5 0 10C0 17.2 10 28 10 28C10 28 20 17.2 20 10C20 4.5 15.5 0 10 0Z"
            fill="#D93B32"
          />
          <circle cx="10" cy="10" r="4" fill="#FFFFFF" />
        </g>
        {/* Map pin label */}
        <rect
          x="159"
          y="33"
          width="86"
          height="18"
          rx="4"
          fill="#FFFFFF"
          fillOpacity="0.95"
        />
        <text
          x="165"
          y="45"
          fill="#B32B23"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="sans-serif"
        >
          Masjid Al-Ikhlas
        </text>
      </svg>
      <span className="absolute bottom-2 right-2 rounded bg-[#0E3E2E]/85 px-2 py-0.5 text-[10px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
        Lihat Peta
      </span>
    </button>
  );
}
