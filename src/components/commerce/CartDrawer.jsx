import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShoppingBag, CheckCircle2, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatters';
import { featuresConfig } from '../../config/features.config';
import { EmptyCartState } from './EmptyCartState';

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  const [demoOrderPlaced, setDemoOrderPlaced] = useState(false);

  const handleSimulatedCheckout = () => {
    setDemoOrderPlaced(true);
    setTimeout(() => {
      clearCart();
    }, 300);
  };

  const closeDrawer = () => {
    setIsCartOpen(false);
    setDemoOrderPlaced(false);
  };

  const freeShippingRemaining = Math.max(
    0,
    featuresConfig.freeShippingThreshold - cartSubtotal
  );

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className={`relative w-full h-full bg-[#FFFFFF] text-[#101426] flex flex-col shadow-2xl z-10 transition-[max-width] duration-300 ${
              cart.length === 0 && !demoOrderPlaced ? 'max-w-md lg:max-w-3xl' : 'max-w-md'
            }`}
            aria-label="Shopping Bag"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-[#E4E7EC]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#F3EEFF] text-[#6B35DB] flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <h2 className="font-sans font-extrabold text-base sm:text-lg text-[#101426]">
                  Shopping Bag ({cartCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                className="p-2 rounded-full hover:bg-[#F3EEFF] hover:text-[#6B35DB] transition-colors"
                aria-label="Close bag"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden px-5 sm:px-6 py-5">
              {demoOrderPlaced ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-bold text-xl">Simulated Demo Order Placed</h3>
                  <p className="text-sm text-[#5C5A55] mt-2 max-w-xs">
                    This is an interactive retail storefront demo. No real payment was processed.
                  </p>
                  <Link
                    to="/shop"
                    onClick={closeDrawer}
                    className="mt-6 px-6 py-3 rounded-full bg-[#141413] text-[#F7F5F0] text-sm font-semibold hover:bg-[#C85A32] transition-colors"
                  >
                    Continue Exploring
                  </Link>
                </div>
              ) : cart.length === 0 ? (
                <EmptyCartState onNavigate={closeDrawer} />
              ) : (
                <div className="space-y-4">
                  {/* Free shipping progress */}
                  <div className="p-3 rounded-xl bg-[#F3EEFF] border border-[#EDE5FF] text-xs text-[#101426]">
                    {freeShippingRemaining === 0 ? (
                      <span className="font-semibold text-[#6B35DB]">
                        Unlocked complimentary demo shipping on this bag.
                      </span>
                    ) : (
                      <span>
                        Add <strong>{formatPrice(freeShippingRemaining)}</strong> more for complimentary demo shipping.
                      </span>
                    )}
                  </div>

                  {cart.map((item) => (
                    <div
                      key={item.key}
                      className="flex gap-4 p-3.5 rounded-2xl bg-white border border-[#DDD7CB]"
                    >
                      <Link
                        to={`/product/${item.slug}`}
                        onClick={closeDrawer}
                        className="w-20 h-24 rounded-xl overflow-hidden bg-[#EFECE4] shrink-0"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/product/${item.slug}`}
                              onClick={closeDrawer}
                              className="text-sm font-semibold text-[#141413] hover:text-[#C85A32] line-clamp-1"
                            >
                              {item.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.key)}
                              className="text-[#5C5A55] hover:text-[#C85A32] p-0.5"
                              aria-label={`Remove ${item.name}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="flex items-center gap-2 mt-1 text-xs text-[#5C5A55]">
                            <span
                              className="w-3 h-3 rounded-full border border-black/15"
                              style={{ backgroundColor: item.colorHex }}
                            />
                            <span>{item.colorName}</span>
                            <span>•</span>
                            <span>Size {item.size}</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center rounded-full border border-[#DDD7CB] bg-[#F7F5F0]">
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                              className="p-1.5 hover:text-[#C85A32]"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                              className="p-1.5 hover:text-[#C85A32]"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <p className="text-sm font-bold tabular-nums">
                            {formatPrice(item.price * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && !demoOrderPlaced && (
              <div className="border-t border-[#DDD7CB] bg-white px-6 py-5 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#5C5A55]">Subtotal</span>
                  <span className="font-display font-bold text-lg">
                    {formatPrice(cartSubtotal)}
                  </span>
                </div>
                <p className="text-[11px] font-mono-spec text-[#5C5A55]">
                  Simulated Demo Checkout — No real payment or card data is collected.
                </p>
                <button
                  type="button"
                  onClick={handleSimulatedCheckout}
                  className="btn-brand-primary w-full py-3.5 rounded-full text-sm font-semibold inline-flex items-center justify-center gap-2"
                >
                  <span>Complete Demo Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
