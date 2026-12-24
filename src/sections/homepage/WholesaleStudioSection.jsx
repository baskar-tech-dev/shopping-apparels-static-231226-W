import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Printer, PackageCheck } from 'lucide-react';
import { Container } from '../../components/common/Container';
import { RevealSection } from '../../components/common/RevealSection';

/**
 * SECTION 10: CUSTOM PRINTING & WHOLESALE
 */
export function WholesaleStudioSection() {
  return (
    <section
      id="custom-wholesale"
      className="bg-[#101426] text-white py-12 sm:py-16 border-b border-white/10"
    >
      <Container>
        <RevealSection className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
          {/* Left Garment Preview */}
          <div className="lg:col-span-4">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-white/5 border border-white/10">
              <img
                src="/assets/campaigns/wholesale-folded-stack.jpg"
                alt="Custom printing and wholesale apparel blanks"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Center Copy */}
          <div className="lg:col-span-5 space-y-3">
            <span className="font-mono-spec text-[11px] uppercase tracking-[0.22em] text-[#00C6F7] font-bold block">
              CUSTOM PRINTING &amp; WHOLESALE
            </span>
            <h2 className="font-display uppercase text-3xl sm:text-4xl leading-[1.0] tracking-wide">
              Your Design. Your Identity.
            </h2>
            <p className="text-sm text-[#98A2B3] leading-relaxed">
              Turn creative ideas into custom apparel. Screen printing, bulk apparel orders, corporate merchandise, and blank studio stock.
            </p>
            <div className="flex flex-wrap gap-4 pt-1 text-xs text-white/80">
              <span className="inline-flex items-center gap-1.5">
                <Printer className="w-3.5 h-3.5 text-[#00C6F7]" />
                Custom &amp; Graphic Printing
              </span>
              <span className="inline-flex items-center gap-1.5">
                <PackageCheck className="w-3.5 h-3.5 text-[#F22A91]" />
                MOQ from 30–60 units
              </span>
            </div>
          </div>

          {/* Right Dual CTAs */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <Link
              to="/wholesale#enquiry"
              className="btn-brand-primary inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs font-bold shadow-md"
            >
              <span>Explore Custom Printing</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/wholesale"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white/25 hover:border-[#00C6F7] hover:text-[#00C6F7] text-xs font-bold text-white transition-colors"
            >
              <span>Request Bulk Order</span>
            </Link>
          </div>
        </RevealSection>
      </Container>
    </section>
  );
}
