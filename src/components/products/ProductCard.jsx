import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, Star, ShoppingBag } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPrice, getDiscountPercent, getTotalProductStock } from '../../utils/formatters';

export function ProductCard({ product }) {
  const { isInWishlist, toggleWishlist, setQuickViewProduct, addToCart, showToast } = useStore();
  const [hovered, setHovered] = useState(false);

  const handleQuickAdd = () => {
    for (const variant of product.variants || []) {
      const entry = Object.entries(variant.stockBySize || {}).find(([, qty]) => qty > 0);
      if (entry) {
        addToCart(product, variant.colorName, entry[0], 1);
        showToast(`Added ${product.name} (${variant.colorName}, ${entry[0]}) to bag.`);
        return;
      }
    }
    showToast(`${product.name} is currently out of stock.`, 'info');
  };

  const wishlisted = isInWishlist(product.id);
  const discount = getDiscountPercent(product.retailPrice, product.originalPrice);
  const totalStock = getTotalProductStock(product);
  const isOutOfStock = totalStock === 0;

  const primaryImage = product.images?.[0];
  const alternateImage = product.images?.[1] || primaryImage;
  const visibleColors = (product.variants || []).slice(0, 4);
  const extraColorCount = Math.max(0, (product.variants?.length || 0) - 4);

  return (
    <article
      className="group flex flex-col bg-[#FFFFFF] rounded-2xl border border-[#E4E7EC] overflow-hidden transition-all duration-300 hover:border-[#6B35DB]/45 hover:shadow-lg"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F5F6FA]">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={hovered ? alternateImage : primaryImage}
            alt={product.imageAlt || product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          {product.isNewArrival && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#6B35DB] text-white text-[10px] font-mono-spec uppercase tracking-wider font-semibold">
              New
            </span>
          )}
          {product.isFeatured && (
            <span className="px-2.5 py-0.5 rounded-full bg-gradient-brand text-white text-[10px] font-mono-spec uppercase tracking-wider font-semibold shadow-xs">
              Featured
            </span>
          )}
          {isOutOfStock && (
            <span className="px-2.5 py-0.5 rounded-full bg-white/95 text-[#101426] text-[10px] font-mono-spec uppercase tracking-wider border border-[#E4E7EC]">
              Sold Out
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all shadow-xs ${
            wishlisted
              ? 'bg-[#F22A91] text-white'
              : 'bg-white/90 text-[#101426] hover:bg-white hover:text-[#F22A91]'
          }`}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Quick Add + Quick View Bar (desktop hover + mobile accessible) */}
        <div className="absolute inset-x-2.5 bottom-2.5 flex items-center gap-1.5 lg:opacity-0 lg:translate-y-2 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 transition-all duration-200">
          {!isOutOfStock && (
            <button
              type="button"
              onClick={handleQuickAdd}
              className="flex-1 py-2 px-2 rounded-full bg-[#101426]/95 backdrop-blur-xs text-white hover:bg-[#6B35DB] text-[11px] font-semibold inline-flex items-center justify-center gap-1 shadow-md transition-colors"
            >
              <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Quick Add</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label={`Quick view ${product.name}`}
            className={`${
              isOutOfStock ? 'w-full' : 'w-9 shrink-0'
            } h-[30px] rounded-full bg-white/95 backdrop-blur-xs text-[#101426] hover:bg-[#6B35DB] hover:text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 shadow-md transition-colors`}
          >
            <Eye className="w-3.5 h-3.5" />
            {isOutOfStock && <span>Quick View</span>}
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-2.5">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] font-mono-spec text-[#667085] uppercase">
            <span className="truncate">{product.category}</span>
            <span className="shrink-0">{product.fit} Fit</span>
          </div>

          <Link
            to={`/product/${product.slug}`}
            className="mt-1 block font-semibold text-sm sm:text-[15px] text-[#101426] hover:text-[#6B35DB] transition-colors line-clamp-1"
          >
            {product.name}
          </Link>

          <div className="mt-1 flex items-center gap-2 text-[11px] text-[#667085]">
            <span>{product.gsm} GSM</span>
            {typeof product.rating === 'number' && (
              <>
                <span>•</span>
                <span className="inline-flex items-center gap-0.5 text-[#101426] font-medium">
                  <Star className="w-3 h-3 fill-[#FF9D00] text-[#FF9D00]" />
                  {product.rating}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Price + Colour Swatches */}
        <div className="pt-2 border-t border-[#E4E7EC] flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span className="font-bold text-sm sm:text-base text-[#101426]">
              {formatPrice(product.retailPrice)}
            </span>
            {discount > 0 && (
              <>
                <span className="text-xs text-[#667085] line-through">
                  {formatPrice(product.originalPrice)}
                </span>
                <span className="text-[11px] font-semibold text-[#F22A91]">
                  {discount}% OFF
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-1 shrink-0" aria-label="Available colours">
            {visibleColors.map((v) => (
              <span
                key={v.colorName}
                title={v.colorName}
                className="w-3 h-3 rounded-full border border-black/20"
                style={{ backgroundColor: v.colorHex }}
              />
            ))}
            {extraColorCount > 0 && (
              <span className="text-[10px] font-mono-spec text-[#5C5A55]">
                +{extraColorCount}
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
