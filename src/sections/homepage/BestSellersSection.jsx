import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '../../components/common/Container';
import { ProductCard } from '../../components/products/ProductCard';
import { RevealSection } from '../../components/common/RevealSection';
import { useStore } from '../../context/StoreContext';

/**
 * SECTION 04: BEST SELLERS — "Most Loved. Most Wanted."
 */
export function BestSellersSection() {
  const { products } = useStore();

  const bestSellers = [...products]
    .sort((a, b) => (b.popularityScore || 0) - (a.popularityScore || 0))
    .slice(0, 4);

  return (
    <section
      id="best-sellers"
      className="py-14 sm:py-20 bg-[#FFFFFF] border-b border-[#E4E7EC]"
    >
      <Container>
        <RevealSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-2">
            <span className="font-mono-spec text-[11px] uppercase tracking-[0.22em] text-[#087CF0] font-bold block">
              BEST SELLERS
            </span>
            <h2 className="font-sans font-extrabold text-3xl sm:text-4xl leading-[1.05] text-[#101426]">
              Most Loved. Most Wanted.
            </h2>
            <p className="text-sm text-[#667085] max-w-md leading-relaxed">
              Discover the styles customers keep coming back for.
            </p>
          </div>
          <Link
            to="/shop?sort=popularity"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#101426] border-b border-[#101426] pb-0.5 hover:text-[#6B35DB] hover:border-[#6B35DB] transition-colors w-fit shrink-0"
          >
            <span>Shop All Products</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </RevealSection>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
