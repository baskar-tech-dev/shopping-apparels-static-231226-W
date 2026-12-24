import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Container } from '../../../../../components/common/Container';
import { formatPrice } from '../../../../../utils/formatters';

/**
 * SLIDE 03 — PRODUCT DROP
 * Transition: 3D Product Card Stack
 * Mobile: One large featured garment + two smaller overlapping cards, CTA below.
 */
export function Slide03ProductDrop({ slide, products = [] }) {
  const dropProducts = (slide.featuredProductIds || [])
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  const primaryProd = dropProducts[0];
  const secondaryProds = dropProducts.slice(1, 3);

  return (
    <div className="relative w-full h-full flex items-center bg-[#F5F6FA] text-[#101426] overflow-hidden">
      {/* Subtle Ambient Background */}
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 w-[420px] h-[420px] rounded-full opacity-15 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, #087CF0 0%, #6B35DB 55%, transparent 80%)',
        }}
        aria-hidden="true"
      />

      <Container className="relative z-10 pt-6 pb-20 sm:pb-24 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Mobile-First Visual Stack (top on mobile, right on desktop) */}
          <div className="lg:col-span-6 lg:order-2 flex items-center justify-center gap-3 sm:gap-4 [perspective:1000px]">
            {primaryProd && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, rotateY: -12 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="w-[56%] sm:w-[240px] lg:w-[270px]"
              >
                <Link
                  to={`/product/${primaryProd.slug}`}
                  className="block rounded-2xl overflow-hidden bg-white border border-[#E4E7EC] hover:border-[#6B35DB] shadow-xl group"
                >
                  <div className="aspect-[3/4] bg-[#F5F6FA] overflow-hidden">
                    <img
                      src={primaryProd.images?.[0]}
                      alt={primaryProd.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-3 bg-white">
                    <p className="text-xs font-bold text-[#101426] truncate">
                      {primaryProd.name}
                    </p>
                    <p className="text-xs font-extrabold text-[#6B35DB] mt-0.5">
                      {formatPrice(primaryProd.retailPrice)}
                    </p>
                  </div>
                </Link>
              </motion.div>
            )}

            <div className="flex flex-col gap-3 w-[38%] sm:w-[165px]">
              {secondaryProds.map((prod, idx) => (
                <motion.div
                  key={prod.id}
                  initial={{ opacity: 0, x: 24, rotateY: 14 }}
                  animate={{ opacity: 1, x: 0, rotateY: 0 }}
                  transition={{ duration: 0.6, delay: 0.12 + idx * 0.1 }}
                >
                  <Link
                    to={`/product/${prod.slug}`}
                    className="block rounded-2xl overflow-hidden bg-white border border-[#E4E7EC] hover:border-[#6B35DB] shadow-lg group"
                  >
                    <div className="aspect-[4/4] bg-[#F5F6FA] overflow-hidden">
                      <img
                        src={prod.images?.[0]}
                        alt={prod.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-2 bg-white">
                      <p className="text-[11px] font-bold text-[#101426] truncate">
                        {prod.name}
                      </p>
                      <p className="text-[11px] font-bold text-[#087CF0]">
                        {formatPrice(prod.retailPrice)}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Copy & CTA */}
          <div className="lg:col-span-6 lg:order-1 space-y-3 sm:space-y-4">
            <span className="font-mono-spec text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[#087CF0] font-bold block">
              {slide.eyebrow}
            </span>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="cn-hero-headline font-sans font-extrabold text-[#101426]"
            >
              Your Next{' '}
              <span className="text-gradient-brand">Favourite</span>
              <br />
              Starts Here.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="text-sm sm:text-lg text-[#667085] max-w-md"
            >
              {slide.supporting} {slide.marketing}
            </motion.p>

            <div className="pt-1">
              <Link
                to={slide.primaryCta.to}
                className="btn-brand-primary min-h-[44px] px-6 py-3 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-2 shadow-sm"
              >
                <span>{slide.primaryCta.label}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
