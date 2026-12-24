import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { Container } from '../../components/common/Container';
import { RevealSection } from '../../components/common/RevealSection';
import { SHOP_THE_LOOK } from '../../config/homepage.config';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatters';

function getFirstInStockVariant(product) {
  for (const variant of product.variants || []) {
    const entry = Object.entries(variant.stockBySize || {}).find(([, qty]) => qty > 0);
    if (entry) {
      return { colorName: variant.colorName, size: entry[0] };
    }
  }
  return null;
}

/**
 * SECTION 09: COMPLETE YOUR LOOK — Shop the Look Pairing
 */
export function CompleteYourLookSection() {
  const { products, addToCart, showToast, setIsCartOpen } = useStore();

  const lookProducts = SHOP_THE_LOOK.productIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  if (!lookProducts.length) return null;

  const totalLookPrice = lookProducts.reduce((sum, p) => sum + (p.retailPrice || 0), 0);

  const handleAddSingle = (product) => {
    const pick = getFirstInStockVariant(product);
    if (!pick) {
      showToast(`${product.name} is currently out of stock.`, 'info');
      return;
    }
    addToCart(product, pick.colorName, pick.size, 1);
    showToast(`Added ${product.name} (${pick.colorName}, ${pick.size}) to bag.`);
  };

  const handleAddCompleteLook = () => {
    let added = 0;
    lookProducts.forEach((product) => {
      const pick = getFirstInStockVariant(product);
      if (pick) {
        addToCart(product, pick.colorName, pick.size, 1);
        added += 1;
      }
    });
    if (added > 0) {
      showToast(`Added ${added} items from the complete look to your bag.`);
      setIsCartOpen(true);
    }
  };

  return (
    <section
      id="complete-your-look"
      className="py-14 sm:py-20 bg-[#F5F6FA] border-b border-[#E4E7EC]"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Editorial Look Photo */}
          <RevealSection className="lg:col-span-5">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-[#101426] shadow-lg">
              <img
                src={SHOP_THE_LOOK.heroImage}
                alt={SHOP_THE_LOOK.heroAlt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#101426]/85 to-transparent text-white">
                <span className="font-mono-spec text-[10px] uppercase tracking-[0.22em] text-[#00C6F7] font-bold">
                  CURATED EDIT
                </span>
                <p className="text-sm font-semibold mt-0.5">
                  {lookProducts.length}-Piece Rotation • {formatPrice(totalLookPrice)}
                </p>
              </div>
            </div>
          </RevealSection>

          {/* Right Product List */}
          <div className="lg:col-span-7 space-y-6">
            <RevealSection className="space-y-2">
              <span className="font-mono-spec text-[11px] uppercase tracking-[0.22em] text-[#087CF0] font-bold block">
                {SHOP_THE_LOOK.eyebrow}
              </span>
              <h2 className="font-sans font-extrabold text-3xl sm:text-4xl leading-[1.05] text-[#101426]">
                {SHOP_THE_LOOK.title}
              </h2>
              <p className="text-sm text-[#667085] max-w-lg leading-relaxed">
                {SHOP_THE_LOOK.description}
              </p>
            </RevealSection>

            <div className="space-y-3">
              {lookProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center gap-4 p-3 sm:p-4 rounded-2xl bg-white border border-[#E4E7EC] hover:border-[#6B35DB]/40 transition-colors"
                >
                  <Link
                    to={`/product/${product.slug}`}
                    className="w-16 h-20 sm:w-20 sm:h-24 rounded-xl overflow-hidden bg-[#F5F6FA] shrink-0"
                  >
                    <img
                      src={product.images?.[0]}
                      alt={product.imageAlt || product.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <span className="font-mono-spec text-[10px] uppercase tracking-wider text-[#667085]">
                      {product.category} • {product.gsm} GSM
                    </span>
                    <Link
                      to={`/product/${product.slug}`}
                      className="block font-semibold text-sm sm:text-base text-[#101426] hover:text-[#6B35DB] transition-colors truncate mt-0.5"
                    >
                      {product.name}
                    </Link>
                    <p className="text-sm font-bold text-[#101426] mt-1">
                      {formatPrice(product.retailPrice)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAddSingle(product)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full border border-[#101426] text-[#101426] hover:bg-[#101426] hover:text-white text-xs font-semibold transition-colors shrink-0"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Add</span>
                  </button>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleAddCompleteLook}
                className="btn-brand-primary inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold shadow-md"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add Complete Look — {formatPrice(totalLookPrice)}</span>
              </button>
              <Link
                to="/shop"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#101426] hover:text-[#6B35DB] px-3 py-2 transition-colors"
              >
                <span>Browse All Styles</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
