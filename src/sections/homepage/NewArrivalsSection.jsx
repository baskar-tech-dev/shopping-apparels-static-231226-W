import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '../../components/common/Container';
import { ProductCard } from '../../components/products/ProductCard';
import { RevealSection } from '../../components/common/RevealSection';
import { useStore } from '../../context/StoreContext';

/**
 * SECTION 05: NEW ARRIVALS — "Fresh Drops. New Energy."
 */
export function NewArrivalsSection() {
  const { products } = useStore();

  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 4);
  if (!newArrivals.length) return null;

  return (
    <section
      id="new-arrivals"
      className="py-14 sm:py-20 bg-[#F5F6FA] border-b border-[#E4E7EC]"
    >
      <Container>
        <RevealSection>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-2">
              <span className="font-mono-spec text-[11px] uppercase tracking-[0.22em] text-[#F22A91] font-bold block">
                NEW ARRIVALS
              </span>
              <h2 className="font-sans font-extrabold text-3xl sm:text-4xl leading-[1.05] text-[#101426]">
                Fresh Drops. New Energy.
              </h2>
              <p className="text-sm text-[#667085] max-w-md leading-relaxed">
                Discover the latest additions to Color Nova.
              </p>
            </div>
            <Link
              to="/shop?sort=newest"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#101426] border-b border-[#101426] pb-0.5 hover:text-[#6B35DB] hover:border-[#6B35DB] transition-colors w-fit shrink-0"
            >
              <span>View All New Arrivals</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </RevealSection>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
