import React from 'react';
import { GENUINE_COLOURWAY_ASSETS } from '../railAssetManifest';

/**
 * Anatomical Garment Silhouette Paths (normalized to 220x255 viewBox).
 * Each garment type has a distinct realistic shape, sleeve length, collar/placket, and hem.
 */
const SILHOUETTE_PATHS = {
  'classic-tee': {
    viewBox: '0 0 220 255',
    body: 'M78 16 C88 26 132 26 142 16 L176 28 L206 86 L176 102 L162 76 L162 238 L58 238 L58 76 L44 102 L14 86 L44 28 Z',
    collar: 'M78 16 C88 32 132 32 142 16 C132 22 88 22 78 16 Z',
    innerNeck: 'M80 16 C92 26 128 26 140 16 C128 12 92 12 80 16 Z',
    hemLine: 'M59 230 L161 230',
  },
  'oversized-tee': {
    viewBox: '0 0 240 265',
    body: 'M84 14 C96 25 144 25 156 14 L200 32 L232 106 L194 122 L178 88 L178 252 L62 252 L62 88 L46 122 L8 106 L40 32 Z',
    collar: 'M84 14 C96 32 144 32 156 14 C144 22 96 22 84 14 Z',
    innerNeck: 'M86 14 C100 24 140 24 154 14 C140 10 100 10 86 14 Z',
    hemLine: 'M63 243 L177 243',
  },
  'full-sleeve-henley': {
    viewBox: '0 0 220 265',
    body: 'M78 16 C88 26 132 26 142 16 L174 28 L208 212 L185 218 L160 82 L160 246 Q110 254 60 246 L60 82 L35 218 L12 212 L46 28 Z',
    collar: 'M78 16 C88 30 132 30 142 16 C132 22 88 22 78 16 Z',
    innerNeck: 'M80 16 C92 25 128 25 140 16 C128 12 92 12 80 16 Z',
    placket: 'M105 28 L115 28 L115 84 L105 84 Z',
    buttons: [40, 56, 72],
    hemLine: 'M61 238 Q110 246 159 238',
  },
  'classic-polo': {
    viewBox: '0 0 220 258',
    body: 'M78 18 C92 26 128 26 142 18 L176 30 L204 88 L174 102 L160 78 L160 242 L60 242 L60 78 L46 102 L16 88 L44 30 Z',
    poloCollarLeft: 'M76 16 L108 34 L94 48 L66 26 Z',
    poloCollarRight: 'M144 16 L112 34 L126 48 L154 26 Z',
    innerNeck: 'M80 16 C94 24 126 24 140 16 C126 10 94 10 80 16 Z',
    placket: 'M105 32 L115 32 L115 86 L105 86 Z',
    buttons: [46, 68],
    hemLine: 'M61 234 L159 234',
  },
  'zipper-polo': {
    viewBox: '0 0 220 258',
    body: 'M78 18 C92 26 128 26 142 18 L174 30 L200 86 L172 100 L158 76 L158 240 L62 240 L62 76 L48 100 L20 86 L46 30 Z',
    poloCollarLeft: 'M76 16 L108 32 L96 46 L68 25 Z',
    poloCollarRight: 'M144 16 L112 32 L124 46 L152 25 Z',
    innerNeck: 'M80 16 C94 24 126 24 140 16 C126 10 94 10 80 16 Z',
    zipperLine: 'M110 32 L110 92',
    hemLine: 'M63 232 L157 232',
  },
};

function isDarkHex(hex = '#181817') {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.substring(0, 2), 16) || 0;
  const g = parseInt(clean.substring(2, 4), 16) || 0;
  const b = parseInt(clean.substring(4, 6), 16) || 0;
  return 0.299 * r + 0.587 * g + 0.114 * b < 110;
}

/**
 * Renders an actual shaped garment hanging naturally from its hanger shoulders.
 * Never places garments inside rectangular frames or backing boards.
 */
export function GarmentRenderer({
  product,
  silhouetteKey = 'classic-tee',
  activeColorName,
  activeColorHex,
}) {
  const shape = SILHOUETTE_PATHS[silhouetteKey] || SILHOUETTE_PATHS['classic-tee'];
  const genuineTransparentPng = GENUINE_COLOURWAY_ASSETS[product.id]?.[activeColorName] || null;

  if (genuineTransparentPng) {
    return (
      <div className="relative w-full h-[255px] flex items-start justify-center pointer-events-none">
        <img
          src={genuineTransparentPng}
          alt={`${product.name} in ${activeColorName}`}
          className="w-full h-full object-contain drop-shadow-[0_18px_20px_rgba(23,23,23,0.22)]"
          draggable={false}
          loading="lazy"
        />
      </div>
    );
  }

  const isDark = isDarkHex(activeColorHex);
  const clipId = `garment-clip-${product.id}`;
  const shadeGradId = `garment-shade-${product.id}`;

  return (
    <div className="relative w-full h-[255px] flex items-start justify-center pointer-events-none">
      <svg
        viewBox={shape.viewBox}
        className="w-full h-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId}>
            <path d={shape.body} />
          </clipPath>
          <linearGradient id={shadeGradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
            <stop offset="45%" stopColor="rgba(255,255,255,0)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0.24)" />
          </linearGradient>
        </defs>

        {/* Inner Neck Depth Shadow (gives 3D collar depth around the hanger) */}
        <path d={shape.innerNeck} fill="#1E1D1B" opacity="0.88" />

        {/* Garment Body Base Fill */}
        <path
          d={shape.body}
          fill={activeColorHex || '#F5F4F0'}
          stroke={isDark ? 'rgba(255,255,255,0.14)' : 'rgba(20,20,19,0.15)'}
          strokeWidth="1"
        />

        {/* Natural Fabric Fold & Drape Shading */}
        <path d={shape.body} fill={`url(#${shadeGradId})`} />

        {/* Subtle vertical drape folds */}
        <g clipPath={`url(#${clipId})`} opacity={isDark ? '0.2' : '0.09'}>
          <path d="M84 60 Q78 145 82 238" stroke="#000" strokeWidth="5" fill="none" />
          <path d="M138 64 Q144 150 136 238" stroke="#000" strokeWidth="4" fill="none" />
        </g>

        {/* Collar / Placket / Zipper / Hem Construction Details */}
        {shape.collar && (
          <path
            d={shape.collar}
            fill={activeColorHex}
            stroke={isDark ? 'rgba(255,255,255,0.22)' : 'rgba(20,20,19,0.2)'}
            strokeWidth="1.2"
          />
        )}

        {shape.poloCollarLeft && (
          <>
            <path
              d={shape.poloCollarLeft}
              fill={activeColorHex}
              stroke={isDark ? 'rgba(255,255,255,0.26)' : 'rgba(20,20,19,0.24)'}
              strokeWidth="1.2"
            />
            <path
              d={shape.poloCollarRight}
              fill={activeColorHex}
              stroke={isDark ? 'rgba(255,255,255,0.26)' : 'rgba(20,20,19,0.24)'}
              strokeWidth="1.2"
            />
          </>
        )}

        {shape.placket && (
          <path
            d={shape.placket}
            fill={activeColorHex}
            stroke={isDark ? 'rgba(255,255,255,0.24)' : 'rgba(20,20,19,0.22)'}
            strokeWidth="1"
          />
        )}

        {shape.buttons &&
          shape.buttons.map((cy) => (
            <circle
              key={cy}
              cx="110"
              cy={cy}
              r="2.4"
              fill={isDark ? '#E6E1D6' : '#2B2825'}
              opacity="0.85"
            />
          ))}

        {shape.zipperLine && (
          <>
            <path
              d={shape.zipperLine}
              stroke="#3A3835"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <rect x="107.5" y="34" width="5" height="8" rx="1" fill="#D9AE68" />
          </>
        )}

        {/* Oversized Tee Crisp Studio Chest Graphic (preserved across all colours) */}
        {silhouetteKey === 'oversized-tee' && (
          <g transform="translate(88, 76)">
            <text
              x="0"
              y="0"
              fill={isDark ? '#F3EBDD' : '#171717'}
              fontSize="9"
              fontWeight="700"
              letterSpacing="2.2"
              fontFamily="Inter, sans-serif"
            >
              COLOR
            </text>
            <text
              x="0"
              y="11"
              fill="#D9AE68"
              fontSize="9"
              fontWeight="700"
              letterSpacing="2.2"
              fontFamily="Inter, sans-serif"
            >
              NOVA
            </text>
          </g>
        )}

        {/* Bottom Twin-Stitch Hem */}
        <path
          d={shape.hemLine}
          stroke={isDark ? 'rgba(255,255,255,0.2)' : 'rgba(20,20,19,0.16)'}
          strokeWidth="1"
          strokeDasharray="3 2"
        />
      </svg>
    </div>
  );
}
