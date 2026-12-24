import React from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Heart, Trash2, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatters';

export function WishlistDrawer() {
  const {
    wishlistProducts,
    isWishlistOpen,
    setIsWishlistOpen,
    toggleWishlist,
    setQuickViewProduct,
  } = useStore();

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsWishlistOpen(false)}
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative w-full max-w-md h-full bg-[#FFFFFF] text-[#101426] flex flex-col shadow-2xl z-10"
            aria-label="Wishlist"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#DDD7CB]">
              <div className="flex items-center gap-2.5">
                <Heart className="w-5 h-5 text-[#F22A91]" />
                <h2 className="font-display font-bold text-lg">
                  Saved Wishlist ({wishlistProducts.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsWishlistOpen(false)}
                className="p-2 rounded-full hover:bg-[#EFECE4]"
                aria-label="Close wishlist"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {wishlistProducts.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 rounded-full bg-[#EFECE4] text-[#5C5A55] flex items-center justify-center mb-4">
                    <Heart className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-lg">No saved garments yet</h3>
                  <p className="text-sm text-[#5C5A55] mt-1.5 max-w-xs">
                    Tap the heart icon on any garment to bookmark it for later.
                  </p>
                  <Link
                    to="/shop"
                    onClick={() => setIsWishlistOpen(false)}
                    className="mt-6 px-6 py-2.5 rounded-full bg-[#141413] text-[#F7F5F0] text-sm font-semibold hover:bg-[#C85A32] transition-colors"
                  >
                    Explore Catalogue
                  </Link>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {wishlistProducts.map((product) => (
                    <div
                      key={product.id}
                      className="flex gap-3.5 p-3 rounded-2xl bg-white border border-[#DDD7CB]"
                    >
                      <Link
                        to={`/product/${product.slug}`}
                        onClick={() => setIsWishlistOpen(false)}
                        className="w-20 h-24 rounded-xl overflow-hidden bg-[#EFECE4] shrink-0"
                      >
                        <img
                          src={product.images[0]}
                          alt={product.imageAlt || product.name}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/product/${product.slug}`}
                              onClick={() => setIsWishlistOpen(false)}
                              className="text-sm font-semibold hover:text-[#C85A32] line-clamp-1"
                            >
                              {product.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => toggleWishlist(product.id)}
                              className="text-[#5C5A55] hover:text-[#C85A32] p-0.5"
                              aria-label="Remove from wishlist"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-xs text-[#5C5A55] mt-0.5">
                            {product.category} • {product.fit} Fit
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <span className="text-sm font-bold">
                            {formatPrice(product.retailPrice)}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setIsWishlistOpen(false);
                              setQuickViewProduct(product);
                            }}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#C85A32] hover:underline"
                          >
                            Select Size <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
