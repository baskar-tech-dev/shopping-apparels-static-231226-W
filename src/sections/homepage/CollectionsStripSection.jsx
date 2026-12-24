import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '../../components/common/Container';
import { RevealSection } from '../../components/common/RevealSection';
import { CATEGORY_CARDS } from '../../config/homepage.config';

/**
 * SECTION 03: SHOP BY CATEGORY — "Find Your Perfect Fit"
 * Displays all 7 actual catalog categories discovered in products.js.
 */
export function CollectionsStripSection() {
  return (
    <section
      id="collections-strip"
      className="py-12 sm:py-16 bg-[#FFFFFF] border-b border-[#E4E7EC]"
    >
      <Container>
        <RevealSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-2">
            <span className="font-mono-spec text-[11px] uppercase tracking-[0.22em] text-[#6B35DB] font-bold block">
              SHOP BY CATEGORY
            </span>
            <h2 className="font-sans font-extrabold text-3xl sm:text-4xl leading-[1.05] text-[#101426]">
              Find Your Perfect Fit
            </h2>
            <p className="text-sm text-[#667085] max-w-md leading-relaxed">
              Explore styles made for every mood.
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#101426] border-b border-[#101426] pb-0.5 hover:text-[#6B35DB] hover:border-[#6B35DB] transition-colors w-fit shrink-0"
          >
            <span>Explore All Categories</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </RevealSection>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3 sm:gap-3.5">
          {CATEGORY_CARDS.map((cat, idx) => (
            <RevealSection key={cat.label} delay={idx * 0.03}>
              <Link
                to={cat.path}
                className="group relative block w-full h-[215px] sm:h-[235px] lg:h-[245px] overflow-hidden rounded-2xl border border-[#E4E7EC] bg-[#F5F6FA] hover:border-[#6B35DB]/50 hover:shadow-md transition-all duration-300"
              >
                <img
                  src={cat.image}
                  alt={cat.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101426]/88 via-[#101426]/28 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-white space-y-0.5">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-bold leading-tight">{cat.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0 text-[#00C6F7] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                  <span className="block text-[10px] text-white/75 truncate">
                    {cat.subtitle}
                  </span>
                </div>
              </Link>
            </RevealSection>
          ))}
        </div>
      </Container>
    </section>
  );
}
