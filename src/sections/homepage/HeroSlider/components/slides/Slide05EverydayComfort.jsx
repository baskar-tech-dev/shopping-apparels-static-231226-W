import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Container } from '../../../../../components/common/Container';

/**
 * SLIDE 05 — EVERYDAY COMFORT
 * Transition: Soft Crossfade + Parallax Depth
 */
export function Slide05EverydayComfort({ slide }) {
  return (
    <div className="relative w-full h-full flex items-end lg:items-center bg-[#F5F6FA] text-[#101426] overflow-hidden">
      {/* Parallax Depth Photography */}
      <motion.div
        initial={{ opacity: 0.2, y: 18, scale: 1.04 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-0"
      >
        <img
          src={slide.mobileImage}
          alt={slide.headline}
          loading="lazy"
          className="md:hidden w-full h-full object-cover object-top"
        />
        <img
          src={slide.desktopImage}
          alt={slide.headline}
          loading="lazy"
          className="hidden md:block w-full h-full object-cover object-[70%_25%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FFFFFF] via-[#FFFFFF]/80 to-transparent md:hidden" />
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#FFFFFF] via-[#FFFFFF]/88 to-transparent w-[64%]" />
      </motion.div>

      <Container className="relative z-10 pt-10 pb-20 sm:pb-24 lg:py-16">
        <div className="max-w-xl space-y-3 sm:space-y-4">
          <span className="font-mono-spec text-[10px] sm:text-xs uppercase tracking-[0.24em] text-[#FF3D57] font-bold block">
            {slide.eyebrow}
          </span>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="cn-hero-headline font-sans font-extrabold text-[#101426]"
          >
            Made for{' '}
            <span className="font-handwritten font-bold text-[#FF3D57] text-[clamp(2.8rem,7.2vw,5.4rem)] leading-[0.85]">
              Every You.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="text-sm sm:text-lg text-[#667085] max-w-md leading-relaxed"
          >
            {slide.supporting} {slide.marketing}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.28 }}
            className="pt-1"
          >
            <Link
              to={slide.primaryCta.to}
              className="bg-gradient-to-r from-[#E11D48] via-[#FF3D57] to-[#FF6B4A] text-white hover:brightness-105 hover:shadow-[0_10px_24px_-6px_rgba(255,61,87,0.48)] transition-all duration-200 min-h-[44px] px-6 py-3 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-2 shadow-sm"
            >
              <span>{slide.primaryCta.label}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </Container>
    </div>
  );
}
