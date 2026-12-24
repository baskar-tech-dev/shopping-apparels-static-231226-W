import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Container } from '../../../../../components/common/Container';

/**
 * SLIDE 02 — THE EDITORIAL LOOK
 * Transition: Vertical Curtain Reveal
 * Mobile: Full-bleed portrait with dark lower gradient & large white headline near bottom.
 */
export function Slide02EditorialLook({ slide }) {
  return (
    <div className="relative w-full h-full flex items-end lg:items-center bg-[#101426] text-white overflow-hidden">
      {/* Vertical Curtain Reveal Photography */}
      <div className="absolute inset-0 z-0 cn-anim-curtain">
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
          className="hidden md:block w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101426] via-[#101426]/45 to-transparent" />
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#101426]/90 via-[#101426]/50 to-transparent w-[68%]" />
      </div>

      <Container className="relative z-10 pt-10 pb-20 sm:pb-24 lg:py-16">
        <div className="max-w-2xl space-y-3 sm:space-y-5">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="font-mono-spec text-[10px] sm:text-xs uppercase tracking-[0.28em] text-[#00C6F7] font-semibold block"
          >
            {slide.eyebrow}
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="cn-hero-headline font-display uppercase tracking-wide text-white"
          >
            Less Ordinary.
            <br />
            <span className="font-handwritten normal-case text-[#FFD500] text-[clamp(2.6rem,7vw,5.2rem)] leading-[0.85]">
              More You.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="text-sm sm:text-lg text-white/85 max-w-md leading-relaxed"
          >
            {slide.supporting}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.28 }}
            className="pt-1"
          >
            <Link
              to={slide.primaryCta.to}
              className="btn-brand-primary min-h-[44px] px-6 py-3 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-2 shadow-lg"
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
