import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Eye } from 'lucide-react';
import { Container } from '../../components/common/Container';
import { ProductCard } from '../../components/products/ProductCard';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatters';

export function ProductSpotlightSection() {
  const { products, isInWishlist, toggleWishlist, setQuickViewProduct } = useStore();
  const [activeTab, setActiveTab] = useState('featured');

  const heroFeatured = products.find((p) => p.id === 'ka-010') || products[0];
  const filteredList =
    activeTab === 'new'
      ? products.filter((p) => p.isNewArrival && p.id !== heroFeatured.id).slice(0, 4)
      : activeTab === 'bestsellers'
      ? [...products]
          .sort((a, b) => (b.popularityScore || 0) - (a.popularityScore || 0))
          .filter((p) => p.id !== heroFeatured.id)
          .slice(0, 4)
      : products.filter((p) => p.isFeatured && p.id !== heroFeatured.id).slice(0, 4);

  const heroWishlisted = isInWishlist(heroFeatured.id);

  return (
    <section className="py-16 sm:py-24 bg-white border-b border-[#DDD7CB]">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono-spec text-[11px] uppercase tracking-widest text-[#C85A32] mb-2">
              Curated Spotlight
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#141413]">
              Studio Highlights
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="inline-flex p-1 rounded-full bg-[#EFECE4] border border-[#DDD7CB] self-start">
            {[
              { id: 'featured', label: 'Featured' },
              { id: 'new', label: 'New Arrivals' },
              { id: 'bestsellers', label: 'Best Sellers' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  activeTab === tab.id
                    ? 'bg-[#141413] text-[#F7F5F0]'
                    : 'text-[#5C5A55] hover:text-[#141413]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Editorial Split Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Hero Spotlight Card */}
          <div className="lg:col-span-5 flex flex-col rounded-3xl bg-[#F7F5F0] border border-[#DDD7CB] overflow-hidden">
            <div className="relative aspect-[4/4] sm:aspect-[4/5] overflow-hidden bg-[#E6E1D6]">
              <Link to={`/product/${heroFeatured.slug}`} className="block w-full h-full">
                <img
                  src={heroFeatured.images[0]}
                  alt={heroFeatured.name}
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </Link>
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#141413] text-[#F7F5F0] font-mono-spec text-[10px] uppercase tracking-wider">
                Signature Piece • {heroFeatured.gsm} GSM
              </span>
              <button
                type="button"
                onClick={() => toggleWishlist(heroFeatured.id)}
                className={`absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center shadow-sm transition-colors ${
                  heroWishlisted
                    ? 'bg-[#C85A32] text-white'
                    : 'bg-white/90 text-[#141413] hover:bg-white'
                }`}
                aria-label="Toggle wishlist"
              >
                <Heart className={`w-4 h-4 ${heroWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                <p className="font-mono-spec text-[11px] uppercase text-[#5C5A55]">
                  {heroFeatured.category} • {heroFeatured.fit} Fit
                </p>
                <Link
                  to={`/product/${heroFeatured.slug}`}
                  className="block font-display font-bold text-2xl text-[#141413] hover:text-[#C85A32] mt-1"
                >
                  {heroFeatured.name}
                </Link>
                <p className="text-sm text-[#5C5A55] mt-2 leading-relaxed">
                  {heroFeatured.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#DDD7CB]">
                <div>
                  <span className="font-display font-bold text-xl">
                    {formatPrice(heroFeatured.retailPrice)}
                  </span>
                  <div className="flex items-center gap-1.5 mt-1">
                    {heroFeatured.variants.map((v) => (
                      <span
                        key={v.colorName}
                        title={v.colorName}
                        className="w-3.5 h-3.5 rounded-full border border-black/20"
                        style={{ backgroundColor: v.colorHex }}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setQuickViewProduct(heroFeatured)}
                    className="px-4 py-2.5 rounded-full bg-white border border-[#DDD7CB] hover:border-[#141413] text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Quick View
                  </button>
                  <Link
                    to={`/product/${heroFeatured.slug}`}
                    className="px-5 py-2.5 rounded-full bg-[#141413] text-[#F7F5F0] hover:bg-[#C85A32] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right 2x2 Curated Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-4 sm:gap-5">
            {filteredList.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
