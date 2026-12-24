import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Container } from '../../../../../components/common/Container';
import { formatPrice } from '../../../../../utils/formatters';

/**
 * SLIDE 01 — SHOPPING ADDICTION
 * Transition: Cinematic Zoom + Image Reveal
 * Mobile: Model upper-middle, headline/CTA lower, compact horizontal floating product strip.
 */
export function Slide01ShoppingAddiction({ slide, products = [] }) {
  const miniProducts = (slide.featuredProductIds || [])
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <div className="relative w-full h-full flex flex-col justify-end lg:justify-center bg-[#FFFFFF] text-[#101426] overflow-hidden">
      {/* Vibrant Brand Gradient Aura Behind Model */}
      <div
        className="pointer-events-none absolute -top-16 -right-16 w-[380px] sm:w-[540px] h-[380px] sm:h-[540px] rounded-full opacity-20 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, #00C6F7 0%, #6B35DB 48%, #F22A91 85%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* Responsive Art-Directed Photography (Mobile Portrait vs Desktop Landscape) */}
      <div className="absolute inset-0 z-0 cn-anim-zoom">
        <img
          src={slide.mobileImage}
          alt={slide.headline}
          loading="eager"
          fetchPriority="high"
          className="md:hidden w-full h-full object-cover object-top"
        />
        <img
          src={slide.desktopImage}
          alt={slide.headline}
          loading="eager"
          fetchPriority="high"
          className="hidden md:block w-full h-full object-cover object-[70%_22%]"
        />
        {/* Clean contrast scrim: bottom on mobile, left on desktop */}
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/85 to-transparent md:hidden" />
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent w-[65%]" />
      </div>

      <Container className="relative z-10 pt-8 pb-20 sm:pb-24 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left / Lower Mobile Copy */}
          <div className="lg:col-span-7 space-y-3 sm:space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5F6FA] border border-[#E4E7EC]"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#F22A91]" />
              <span className="font-mono-spec text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#6B35DB] font-bold">
                {slide.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="cn-hero-headline font-sans font-extrabold text-[#101426]"
            >
              Shopping{' '}
              <span className="text-gradient-brand">Addiction</span>
              <span className="text-[#F22A91]">.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="text-sm sm:text-lg font-medium text-[#101426]"
            >
              {slide.supporting}
              <span className="hidden sm:inline text-[#667085] font-normal">
                {' '}
                — {slide.marketing}
              </span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="flex flex-wrap items-center gap-2.5 pt-1"
            >
              <Link
                to={slide.primaryCta.to}
                className="bg-gradient-to-r from-[#7C6AF0] via-[#A855F7] to-[#EC4899] text-white hover:brightness-105 hover:shadow-[0_10px_24px_-6px_rgba(168,85,247,0.48)] transition-all duration-200 min-h-[44px] px-5 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-2 shadow-sm"
              >
                <span>{slide.primaryCta.label}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              {slide.secondaryCta && (
                <Link
                  to={slide.secondaryCta.to}
                  className="btn-brand-secondary min-h-[44px] px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
                >
                  <span>{slide.secondaryCta.label}</span>
                </Link>
              )}
            </motion.div>

            {/* Mobile Compact Horizontal Mini Product Strip */}
            {miniProducts.length > 0 && (
              <div className="flex lg:hidden gap-2.5 overflow-x-auto no-scrollbar pt-2">
                {miniProducts.map((p) => (
                  <Link
                    key={p.id}
                    to={`/product/${p.slug}`}
                    className="shrink-0 flex items-center gap-2.5 p-2 rounded-xl bg-white/95 border border-[#E4E7EC] shadow-sm min-w-[165px]"
                  >
                    <img
                      src={p.images?.[0]}
                      alt={p.name}
                      className="w-10 h-12 rounded-lg object-cover bg-[#F5F6FA] shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="block text-[9px] font-mono-spec uppercase text-[#6B35DB] font-bold">
                        {p.isNewArrival ? 'New Arrival' : 'Trending'}
                      </span>
                      <p className="text-[11px] font-semibold text-[#101426] truncate">
                        {p.name}
                      </p>
                      <p className="text-[11px] font-bold text-[#101426]">
                        {formatPrice(p.retailPrice)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Desktop Floating Staggered Product Cards */}
          <div className="hidden lg:flex lg:col-span-5 flex-col items-end justify-center gap-3">
            {miniProducts.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.2 + i * 0.1 }}
                className={i === 1 ? 'mr-8' : ''}
              >
                <Link
                  to={`/product/${p.slug}`}
                  className="group flex items-center gap-3 p-2.5 rounded-2xl bg-white/95 backdrop-blur-xs border border-[#E4E7EC] hover:border-[#6B35DB] shadow-lg w-[260px] transition-all"
                >
                  <img
                    src={p.images?.[0]}
                    alt={p.name}
                    className="w-14 h-16 rounded-xl object-cover bg-[#F5F6FA] shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="inline-block px-2 py-0.5 rounded-full bg-[#6B35DB]/10 text-[#6B35DB] text-[9px] font-mono-spec uppercase font-bold">
                      {p.isNewArrival ? 'New Arrival' : 'Trending'}
                    </span>
                    <p className="text-xs font-bold text-[#101426] truncate mt-1 group-hover:text-[#6B35DB]">
                      {p.name}
                    </p>
                    <p className="text-xs font-extrabold text-[#101426] mt-0.5">
                      {formatPrice(p.retailPrice)}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
