import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Palette } from 'lucide-react';
import { Container } from '../../../../../components/common/Container';

/**
 * SLIDE 04 — CUSTOM PRINTING & WHOLESALE
 * Transition: Ink Splash / Color Burst Reveal
 */
export function Slide04CustomWholesale({ slide }) {
  return (
    <div className="relative w-full h-full flex items-end lg:items-center bg-[#101426] text-white overflow-hidden">
      {/* Color Burst Background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          background:
            'radial-gradient(circle at 75% 45%, #E600A9 0%, #711BDB 35%, #087CF0 65%, transparent 90%)',
        }}
        aria-hidden="true"
      />

      {/* Ink Splash Reveal Photography */}
      <div className="absolute inset-0 z-0 cn-anim-ink">
        <img
          src={slide.mobileImage}
          alt={slide.headline}
          loading="lazy"
          className="md:hidden w-full h-full object-cover object-center opacity-75"
        />
        <img
          src={slide.desktopImage}
          alt={slide.headline}
          loading="lazy"
          className="hidden md:block w-full h-full object-cover object-center opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101426] via-[#101426]/65 to-transparent" />
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#101426] via-[#101426]/82 to-transparent w-[66%]" />
      </div>

      <Container className="relative z-10 pt-10 pb-20 sm:pb-24 lg:py-16">
        <div className="max-w-2xl space-y-3 sm:space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20">
            <Palette className="w-3.5 h-3.5 text-[#FFD500]" />
            <span className="font-mono-spec text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#00C6F7] font-bold">
              {slide.eyebrow}
            </span>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="cn-hero-headline font-display uppercase tracking-wide text-white"
          >
            Your Design.
            <br />
            <span className="text-gradient-brand">Your Identity.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="text-sm sm:text-lg text-white/85 max-w-lg leading-relaxed"
          >
            {slide.supporting} {slide.marketing}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="flex flex-wrap items-center gap-2.5 pt-1"
          >
            <Link
              to={slide.primaryCta.to}
              className="btn-brand-primary min-h-[44px] px-6 py-3 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-2 shadow-lg"
            >
              <span>{slide.primaryCta.label}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            {slide.secondaryCta && (
              <Link
                to={slide.secondaryCta.to}
                className="min-h-[44px] px-5 py-3 rounded-full bg-white/10 border border-white/30 hover:bg-white hover:text-[#101426] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <span>{slide.secondaryCta.label}</span>
              </Link>
            )}
          </motion.div>
        </div>
      </Container>
    </div>
  );
}
