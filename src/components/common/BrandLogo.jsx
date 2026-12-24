import React from 'react';
import { Link } from 'react-router-dom';
import { brandConfig } from '../../config/brand.config';

/**
 * Configurable COLOR NOVA Brand Logo
 * Uses the official Color Nova logo assets from /public/logo/:
 *  - `logo-withtext.png` (primary horizontal lockup)
 *  - `main logo.png` (standalone CN ribbon icon)
 * On dark backgrounds (`inverted={true}`), wraps the full lockup in a crisp white badge
 * so the dark "Color" wordmark remains 100% legible.
 */
export function BrandLogo({ inverted = false, compact = false, iconOnly = false }) {
  const src = iconOnly ? brandConfig.logo.iconOnlySrc : brandConfig.logo.withTextSrc;

  return (
    <Link
      to="/"
      className={`inline-flex items-center shrink-0 focus-visible:outline-none group ${
        inverted
          ? 'bg-white px-3.5 py-2 rounded-xl shadow-sm'
          : ''
      }`}
      aria-label={`${brandConfig.name} Home`}
    >
      <img
        src={src}
        alt={brandConfig.name}
        className={`w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02] ${
          iconOnly
            ? 'h-9 sm:h-12'
            : compact
            ? 'h-10 sm:h-12 md:h-14 max-w-[160px] sm:max-w-none'
            : 'h-11 sm:h-14 md:h-[68px] max-w-[175px] sm:max-w-none'
        }`}
      />
    </Link>
  );
}
