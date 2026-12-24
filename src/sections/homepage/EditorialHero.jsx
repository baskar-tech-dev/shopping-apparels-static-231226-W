import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronUp, ChevronDown } from 'lucide-react';
import { Container } from '../../components/common/Container';

/**
 * SECTION 01: EDITORIAL HERO ("Wear Bigger.")
 * Clean neutral canvas (#FFFFFF / #F5F6FA) with subtle ambient gradient & selective gradient highlight.
 */
export function EditorialHero() {
  return (
    <section className="relative overflow-hidden bg-[#F5F6FA] text-[#101426] min-h-[540px] lg:min-h-[600px] flex items-center">
      {/* Model & Architectural Backdrop */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/campaigns/hero-editorial.jpg"
          alt="COLOR NOVA — Wear Bigger editorial campaign"
          className="w-full h-full object-cover object-center lg:object-[72%_25%]"
        />
        {/* Clean crisp white/surface wash on left for #101426 typography */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFFFFF] via-[#FFFFFF]/90 to-transparent lg:w-[64%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FFFFFF]/50 via-transparent to-transparent lg:hidden" />
        {/* Soft ambient brand gradient glow (10% accent) */}
        <div
          className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full opacity-15 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, #6B35DB 0%, #087CF0 50%, transparent 75%)',
          }}
          aria-hidden="true"
        />
      </div>

      <Container className="relative z-10 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
          {/* Left Editorial Typography */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="flex items-center gap-4">
              <span className="font-mono-spec text-[11px] uppercase tracking-[0.26em] text-[#6B35DB] font-semibold">
                THE ART OF EVERYDAY WEAR
              </span>
              <span className="hidden sm:block h-px w-16 bg-[#E4E7EC]" />
            </div>

            <h1 className="font-sans font-extrabold tracking-[-0.03em] leading-[0.92] text-[3.5rem] sm:text-[5rem] lg:text-[5.75rem] text-[#101426]">
              Wear
              <br />
              <span className="text-gradient-brand">Bigger</span>
              <span className="text-[#F22A91]">.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#667085] max-w-md leading-relaxed">
              Premium Apparel for a <br className="hidden sm:inline" />
              Bold &amp; Stylish You.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/shop"
                className="btn-brand-primary px-6 py-3 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-2 shadow-sm"
              >
                <span>Shop Collection</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/wholesale"
                className="btn-brand-secondary px-6 py-3 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
              >
                <span>Bulk Orders</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Right Handwritten Overlay + 01/06 Scroll Indicator */}
          <div className="hidden lg:flex lg:col-span-5 flex-col items-end justify-between h-full min-h-[340px] text-right">
            <div className="mt-16 mr-4">
              <p className="font-handwritten text-4xl xl:text-5xl text-[#101426]/90 leading-[0.9] -rotate-3">
                Style
                <br />
                Beyond
                <br />
                Limits
              </p>
            </div>

            <a
              href="#collections-strip"
              className="inline-flex flex-col items-center gap-1 text-[11px] font-mono-spec text-[#101426] hover:text-[#6B35DB] bg-white/85 backdrop-blur-xs px-2.5 py-2 rounded-full border border-[#E4E7EC] shadow-xs"
              aria-label="Scroll to collections"
            >
              <ChevronUp className="w-3 h-3" />
              <span className="font-bold">01</span>
              <span className="text-[9px] text-[#667085]">/ 06</span>
              <ChevronDown className="w-3 h-3" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
