import React from 'react';

interface KCJCLogoProps {
  className?: string;
  size?: number | string;
  showText?: boolean;
}

export const KCJCLogo: React.FC<KCJCLogoProps> = ({ className = 'w-10 h-10', showText = false }) => {
  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <svg
        viewBox="0 0 300 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-md select-none"
        aria-label="Sri Krishna Chaitanya Educational Institutions Official Logo"
      >
        <defs>
          {/* Curved path for arched header text */}
          <path
            id="kcjcTextPath"
            d="M 60 160 A 90 90 0 0 1 240 160"
            fill="none"
          />
          {/* Curved path for banner text */}
          <path
            id="kcjcBannerTextPath"
            d="M 50 252 Q 150 270 250 252"
            fill="none"
          />
          <filter id="logoShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.15" />
          </filter>
        </defs>

        <g filter="url(#logoShadow)">
          {/* ================= TOP BLUE GOPURAM / TEMPLE SPIRE ================= */}
          <g id="gopuram">
            {/* Top Pinnacle */}
            <polygon points="150,22 144,38 156,38" fill="#1E3A8A" />
            <line x1="150" y1="16" x2="150" y2="22" stroke="#1E3A8A" strokeWidth="3" />

            {/* Tier 1 (Small Top) */}
            <rect x="138" y="38" width="24" height="8" rx="1" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="1.5" />
            <rect x="142" y="40" width="16" height="4" fill="#FFFFFF" />

            {/* Tier 2 (Middle) */}
            <rect x="128" y="48" width="44" height="10" rx="1" fill="#1E3A8A" stroke="#1D4ED8" strokeWidth="1.5" />
            <line x1="132" y1="53" x2="168" y2="53" stroke="#FFFFFF" strokeWidth="2" />

            {/* Tier 3 (Base of Spire) */}
            <rect x="120" y="60" width="60" height="12" rx="2" fill="#1E3A8A" />
            <rect x="124" y="63" width="52" height="6" fill="#2563EB" />
            <line x1="120" y1="72" x2="180" y2="72" stroke="#FFFFFF" strokeWidth="2" />
          </g>

          {/* ================= RED LOTUS PETALS CIRCLE ================= */}
          <g id="lotusPetals">
            {[...Array(24)].map((_, i) => {
              const angle = (i * 360) / 24;
              return (
                <path
                  key={i}
                  d="M 150 160 L 142 62 Q 150 50 158 62 Z"
                  fill="#DC2626"
                  stroke="#B91C1C"
                  strokeWidth="0.8"
                  transform={`rotate(${angle} 150 160)`}
                />
              );
            })}
          </g>

          {/* ================= MAIN RED RING ================= */}
          <circle cx="150" cy="160" r="82" fill="#E11D48" stroke="#9F1239" strokeWidth="3" />
          <circle cx="150" cy="160" r="62" fill="#FEF08A" stroke="#E11D48" strokeWidth="3" />

          {/* ================= CIRCULAR TEXT ON RED RING ================= */}
          <text
            fill="#FFFFFF"
            fontSize="10.5"
            fontWeight="900"
            fontFamily="Arial, sans-serif"
            letterSpacing="1.2"
          >
            <textPath href="#kcjcTextPath" startOffset="50%" textAnchor="middle">
              SRI KRISHNA CHAITANYA EDUCATIONAL INSTITUTIONS
            </textPath>
          </text>

          {/* ================= SUNBURST RAYS IN INNER YELLOW CIRCLE ================= */}
          <g id="sunburstRays" opacity="0.4">
            {[...Array(32)].map((_, i) => (
              <line
                key={i}
                x1="150"
                y1="160"
                x2="150"
                y2="99"
                stroke="#2563EB"
                strokeWidth="1.2"
                transform={`rotate(${(i * 360) / 32} 150 160)`}
              />
            ))}
          </g>

          {/* Bright Yellow Inner Core */}
          <circle cx="150" cy="150" r="38" fill="#FACC15" opacity="0.95" />

          {/* ================= KRISHNA FLUTE & PEACOCK FEATHER ================= */}
          {/* Peacock Feather */}
          <g id="peacockFeather" transform="translate(150, 134)">
            {/* Eye of feather */}
            <ellipse cx="0" cy="-6" rx="9" ry="12" fill="#0284C7" stroke="#1E3A8A" strokeWidth="1.5" />
            <ellipse cx="0" cy="-6" rx="5" ry="7" fill="#15803D" />
            <ellipse cx="0" cy="-6" rx="2.5" ry="3.5" fill="#F59E0B" />
            <circle cx="0" cy="-6" r="1" fill="#0284C7" />
          </g>

          {/* Krishna Flute (Horizontal) */}
          <g id="flute">
            {/* Flute Body */}
            <rect
              x="102"
              y="146"
              width="96"
              height="7"
              rx="3.5"
              fill="#FEF08A"
              stroke="#B45309"
              strokeWidth="1.5"
            />
            {/* Flute Rings */}
            <line x1="114" y1="146" x2="114" y2="153" stroke="#D97706" strokeWidth="2" />
            <line x1="120" y1="146" x2="120" y2="153" stroke="#D97706" strokeWidth="2" />
            <line x1="180" y1="146" x2="180" y2="153" stroke="#D97706" strokeWidth="2" />
            <line x1="186" y1="146" x2="186" y2="153" stroke="#D97706" strokeWidth="2" />
            {/* Flute Holes */}
            <circle cx="135" cy="149.5" r="1.2" fill="#78350F" />
            <circle cx="145" cy="149.5" r="1.2" fill="#78350F" />
            <circle cx="155" cy="149.5" r="1.2" fill="#78350F" />
            <circle cx="165" cy="149.5" r="1.2" fill="#78350F" />
          </g>

          {/* ================= OPEN BOOK WITH "K C" ================= */}
          <g id="openBook" transform="translate(150, 182)">
            {/* Left Page */}
            <path
              d="M -32 0 C -18 -6 -6 -3 0 4 L 0 28 C -6 21 -18 18 -32 24 Z"
              fill="#FFFFFF"
              stroke="#1E293B"
              strokeWidth="1.8"
            />
            {/* Right Page */}
            <path
              d="M 32 0 C 18 -6 6 -3 0 4 L 0 28 C 6 21 18 18 32 24 Z"
              fill="#FFFFFF"
              stroke="#1E293B"
              strokeWidth="1.8"
            />
            {/* Page Spine Shadow */}
            <line x1="0" y1="4" x2="0" y2="28" stroke="#64748B" strokeWidth="1.5" />

            {/* Letter K on left page */}
            <text
              x="-16"
              y="18"
              fill="#DC2626"
              fontSize="16"
              fontWeight="900"
              fontFamily="Georgia, serif"
              textAnchor="middle"
            >
              K
            </text>

            {/* Letter C on right page */}
            <text
              x="16"
              y="18"
              fill="#DC2626"
              fontSize="16"
              fontWeight="900"
              fontFamily="Georgia, serif"
              textAnchor="middle"
            >
              C
            </text>
          </g>

          {/* ================= YELLOW BANNER RIBBON ================= */}
          <g id="bannerRibbon">
            {/* Left Banner Tail */}
            <path
              d="M 22 262 L 52 242 L 52 272 L 22 282 L 32 267 Z"
              fill="#EAB308"
              stroke="#A16207"
              strokeWidth="2"
            />
            {/* Right Banner Tail */}
            <path
              d="M 278 262 L 248 242 L 248 272 L 278 282 L 268 267 Z"
              fill="#EAB308"
              stroke="#A16207"
              strokeWidth="2"
            />

            {/* Central Banner Ribbon */}
            <path
              d="M 45 244 Q 150 262 255 244 L 262 270 Q 150 290 38 270 Z"
              fill="#FACC15"
              stroke="#854D0E"
              strokeWidth="2.5"
            />
            {/* Dark fold shadow */}
            <path d="M 45 244 L 52 272 L 38 270 Z" fill="#CA8A04" />
            <path d="M 255 244 L 248 272 L 262 270 Z" fill="#CA8A04" />

            {/* Banner Motto Text */}
            <text
              fill="#B91C1C"
              fontSize="11.5"
              fontWeight="900"
              fontFamily="Arial Black, sans-serif"
              letterSpacing="0.8"
            >
              <textPath href="#kcjcBannerTextPath" startOffset="50%" textAnchor="middle">
                EMPOWERMENT OF YOUNG MINDS
              </textPath>
            </text>
          </g>
        </g>
      </svg>

      {showText && (
        <div className="flex flex-col">
          <span className="font-extrabold text-[#0B1F4D] tracking-tight leading-none text-base">
            KRISHNA CHAITANYA
          </span>
          <span className="text-[10px] font-bold text-[#F4B400] tracking-wider uppercase mt-0.5">
            Junior College • Nellore
          </span>
        </div>
      )}
    </div>
  );
};
