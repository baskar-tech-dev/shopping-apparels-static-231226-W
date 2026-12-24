import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Heart, ShoppingBag, ArrowRight, Check } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPrice, getDiscountPercent } from '../../utils/formatters';

export function QuickViewModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isInWishlist,
    setIsCartOpen,
  } = useStore();

  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');

  useEffect(() => {
    if (!quickViewProduct) return;
    const firstVariant = quickViewProduct.variants?.[0];
    setSelectedColor(firstVariant?.colorName || '');
    const firstInStockSize = Object.entries(firstVariant?.stockBySize || {}).find(
      ([, qty]) => qty > 0
    )?.[0];
    setSelectedSize(firstInStockSize || '');
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const activeVariant =
    quickViewProduct.variants?.find((v) => v.colorName === selectedColor) ||
    quickViewProduct.variants?.[0];

  const availableSizes = Object.entries(activeVariant?.stockBySize || {});
  const selectedStock = activeVariant?.stockBySize?.[selectedSize] || 0;
  const discount = getDiscountPercent(
    quickViewProduct.retailPrice,
    quickViewProduct.originalPrice
  );
  const wishlisted = isInWishlist(quickViewProduct.id);

  const handleColorChange = (colorName) => {
    setSelectedColor(colorName);
    const v = quickViewProduct.variants?.find((item) => item.colorName === colorName);
    if (!v?.stockBySize?.[selectedSize]) {
      const nextValid = Object.entries(v?.stockBySize || {}).find(([, qty]) => qty > 0)?.[0];
      setSelectedSize(nextValid || '');
    }
  };

  const handleAdd = () => {
    if (!selectedColor || !selectedSize || selectedStock <= 0) return;
    const ok = addToCart(quickViewProduct, selectedColor, selectedSize, 1);
    if (ok) {
      setQuickViewProduct(null);
      setIsCartOpen(true);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickViewProduct(null)}
          className="fixed inset-0 bg-black/50 backdrop-blur-xs"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          className="relative z-10 w-full max-w-3xl bg-[#FFFFFF] rounded-3xl overflow-hidden shadow-2xl border border-[#E4E7EC] grid grid-cols-1 md:grid-cols-2 max-h-[90vh] overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view ${quickViewProduct.name}`}
        >
          <button
            type="button"
            onClick={() => setQuickViewProduct(null)}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/90 hover:bg-white text-[#141413] shadow-sm"
            aria-label="Close quick view"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Image */}
          <div className="aspect-[4/5] md:aspect-auto bg-[#EFECE4]">
            <img
              src={quickViewProduct.images?.[0]}
              alt={quickViewProduct.imageAlt || quickViewProduct.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-mono-spec uppercase text-[#5C5A55]">
                <span>{quickViewProduct.category}</span>
                <span>•</span>
                <span>{quickViewProduct.gsm} GSM</span>
                <span>•</span>
                <span>{quickViewProduct.fit} Fit</span>
              </div>

              <h2 className="font-display font-bold text-xl sm:text-2xl text-[#141413] mt-1.5">
                {quickViewProduct.name}
              </h2>

              <div className="flex items-baseline gap-2.5 mt-3">
                <span className="font-display font-bold text-xl">
                  {formatPrice(quickViewProduct.retailPrice)}
                </span>
                {discount > 0 && (
                  <>
                    <span className="text-sm text-[#5C5A55] line-through">
                      {formatPrice(quickViewProduct.originalPrice)}
                    </span>
                    <span className="text-xs font-bold text-[#C85A32]">
                      {discount}% OFF
                    </span>
                  </>
                )}
              </div>

              <p className="text-sm text-[#5C5A55] mt-3 leading-relaxed">
                {quickViewProduct.description}
              </p>

              {/* Color Selector */}
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#141413] mb-2">
                  Colour: <span className="font-normal text-[#5C5A55]">{selectedColor}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.variants?.map((v) => {
                    const active = v.colorName === selectedColor;
                    return (
                      <button
                        key={v.colorName}
                        type="button"
                        onClick={() => handleColorChange(v.colorName)}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium transition-all ${
                          active
                            ? 'border-[#141413] bg-white shadow-xs'
                            : 'border-[#DDD7CB] bg-transparent hover:border-[#141413]/50'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/15 flex items-center justify-center"
                          style={{ backgroundColor: v.colorHex }}
                        >
                          {active && <Check className="w-2.5 h-2.5 text-white mix-blend-difference" />}
                        </span>
                        <span>{v.colorName}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size Selector */}
              <div className="mt-5">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#141413]">
                    Size
                  </p>
                  <span className="text-[11px] font-mono-spec text-[#5C5A55]">
                    {selectedStock > 0 ? `${selectedStock} in stock` : 'Select available size'}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {availableSizes.map(([size, qty]) => {
                    const inStock = qty > 0;
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        disabled={!inStock}
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[44px] px-3 py-2 rounded-lg border text-xs font-semibold transition-all ${
                          !inStock
                            ? 'border-[#DDD7CB]/60 text-[#5C5A55]/40 line-through cursor-not-allowed'
                            : active
                            ? 'border-[#141413] bg-[#141413] text-[#F7F5F0]'
                            : 'border-[#DDD7CB] bg-white text-[#141413] hover:border-[#141413]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#DDD7CB]">
              <div className="flex gap-2.5">
                <button
                  type="button"
                  disabled={!selectedSize || selectedStock <= 0}
                  onClick={handleAdd}
                  className="btn-brand-primary flex-1 py-3 rounded-full disabled:opacity-40 disabled:cursor-not-allowed text-sm font-semibold inline-flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{selectedStock > 0 ? 'Add to Bag' : 'Out of Stock'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(quickViewProduct.id)}
                  className={`p-3 rounded-full border transition-colors ${
                    wishlisted
                      ? 'border-[#F22A91] bg-[#F22A91] text-white'
                      : 'border-[#E4E7EC] bg-white text-[#101426] hover:border-[#F22A91]'
                  }`}
                  aria-label="Toggle wishlist"
                >
                  <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              <Link
                to={`/product/${quickViewProduct.slug}`}
                onClick={() => setQuickViewProduct(null)}
                className="w-full py-2 text-xs font-semibold text-[#141413] hover:text-[#C85A32] inline-flex items-center justify-center gap-1"
              >
                <span>View Full Garment Specifications</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
