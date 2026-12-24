import React from 'react';
import { Star, MessageSquarePlus } from 'lucide-react';
import { Container } from '../../components/common/Container';
import { RevealSection } from '../../components/common/RevealSection';
import { useStore } from '../../context/StoreContext';

/**
 * SECTION 11: CUSTOMER REVIEWS & SOCIAL PROOF
 * Displays only aggregate ratings from real catalog data in products.js — never fake testimonials.
 */
export function ReviewsShowcaseSection() {
  const { products, showToast } = useStore();

  const totalReviews = products.reduce((sum, p) => sum + (p.reviewCount || 0), 0);
  const weightedAvg =
    totalReviews > 0
      ? (
          products.reduce((sum, p) => sum + (p.rating || 0) * (p.reviewCount || 0), 0) /
          totalReviews
        ).toFixed(1)
      : null;

  const topRated = [...products]
    .filter((p) => p.reviewCount > 0)
    .sort((a, b) => (b.rating || 0) - (a.rating || 0))
    .slice(0, 3);

  return (
    <section
      id="customer-reviews"
      className="py-14 sm:py-20 bg-[#F5F6FA] border-b border-[#E4E7EC]"
    >
      <Container>
        <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Rating Summary */}
          <div className="lg:col-span-5 space-y-4">
            <span className="font-mono-spec text-[11px] uppercase tracking-[0.22em] text-[#6B35DB] font-bold block">
              VERIFIED CATALOG RATINGS
            </span>
            <h2 className="font-sans font-extrabold text-3xl sm:text-4xl leading-[1.05] text-[#101426]">
              Real People. Real Style.
            </h2>
            {weightedAvg && (
              <div className="flex items-center gap-3 pt-1">
                <span className="font-display text-4xl text-[#101426]">{weightedAvg}</span>
                <div>
                  <div className="flex items-center gap-0.5 text-[#FF9D00]" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs text-[#667085] mt-0.5">
                    Across {totalReviews.toLocaleString()} catalog review entries
                  </p>
                </div>
              </div>
            )}
            <p className="text-sm text-[#667085] leading-relaxed max-w-md">
              We publish only authentic customer feedback. Share your fit and fabric experience on any product page.
            </p>
            <button
              type="button"
              onClick={() =>
                showToast('Review submission is available in the live storefront.', 'info')
              }
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#101426] text-[#101426] hover:bg-[#101426] hover:text-white text-xs font-bold transition-colors"
            >
              <MessageSquarePlus className="w-4 h-4" />
              <span>Write a Review</span>
            </button>
          </div>

          {/* Right Verified Product Rating Cards (no fabricated quotes or names) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {topRated.map((product) => (
              <div
                key={product.id}
                className="p-5 rounded-2xl bg-white border border-[#E4E7EC] flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-1 text-[#FF9D00]">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-bold text-[#101426]">{product.rating}</span>
                    <span className="text-xs text-[#667085]">({product.reviewCount})</span>
                  </div>
                  <h3 className="text-sm font-semibold text-[#101426] leading-snug line-clamp-2">
                    {product.name}
                  </h3>
                </div>
                <div className="pt-3 border-t border-[#E4E7EC] text-[11px] font-mono-spec uppercase tracking-wider text-[#667085]">
                  {product.category} • {product.gsm} GSM
                </div>
              </div>
            ))}
          </div>
        </RevealSection>
      </Container>
    </section>
  );
}
