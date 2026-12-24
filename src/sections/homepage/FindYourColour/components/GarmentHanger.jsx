import React from 'react';

/**
 * Realistic wooden / matte-black showroom hanger gripping the continuous rail.
 */
export function GarmentHanger({ isSelected = false }) {
  return (
    <div className="relative z-20 flex justify-center pointer-events-none">
      <svg
        width="136"
        height="48"
        viewBox="0 0 136 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Brushed dark metal hook curving over the rail */}
        <path
          d="M68 2C73.5 2 76.5 6.2 74.2 10.6C72.4 13.8 68 15.2 68 19.5V23"
          stroke={isSelected ? '#6B35DB' : '#101426'}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Sculpted matte-black / walnut shoulder arms */}
        <path
          d="M68 22.5L13 42.5C9.5 43.8 10.4 47 14 47H122C125.6 47 126.5 43.8 123 42.5L68 22.5Z"
          fill={isSelected ? '#101426' : '#262B3D'}
          stroke={isSelected ? '#6B35DB' : '#475467'}
          strokeWidth="1.5"
        />
        {/* Subtle highlight along upper shoulder */}
        <path
          d="M68 23.5L18 42"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
