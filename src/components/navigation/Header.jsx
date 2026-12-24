import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  ArrowUpRight,
  Building2,
  Truck,
  ArrowRight,
} from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { Container } from '../common/Container';
import { navigationConfig } from '../../config/navigation.config';
import { useStore } from '../../context/StoreContext';

export function Header() {
  const {
    cartCount,
    wishlistCount,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsSearchOpen,
    showToast,
  } = useStore();

  const [isScrolled, setIsScrolled] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileGroup, setExpandedMobileGroup] = useState('Tees & Polos');
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E4E7EC] ${
          isScrolled ? 'shadow-sm' : ''
        }`}
        onMouseLeave={() => setMegaMenuOpen(false)}
      >
        {/* Top Announcement Utility Strip */}
        {!isScrolled && (
          <div className="hidden lg:block bg-[#101426] text-white relative">
            <div className="h-[2px] w-full bg-gradient-brand" aria-hidden="true" />
            <Container className="flex items-center justify-between text-[11px] py-2">
              <span className="inline-flex items-center gap-1.5 font-medium text-white">
                <Truck className="w-3.5 h-3.5 text-[#00C6F7]" />
                Free Shipping on Orders Above{' '}
                <span className="text-[#FFD500] font-semibold">₹999</span>
              </span>

              <span className="tracking-wide text-white/80">
                Premium Cotton &nbsp;|&nbsp; Modern Fit &nbsp;|&nbsp; Everyday Comfort
              </span>

              <button
                type="button"
                onClick={() =>
                  showToast('Order tracking is simulated in this interactive demo.', 'info')
                }
                className="inline-flex items-center gap-1 font-medium text-white/90 hover:text-[#00C6F7] transition-colors"
              >
                <span>Track Order</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </Container>
          </div>
        )}

        <Container className="flex items-center justify-between gap-2 sm:gap-4 py-3">
          {/* Left: Mobile Menu + COLOR NOVA Logo */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-1.5 sm:p-2 -ml-1.5 rounded-lg text-[#101426] hover:bg-[#F5F6FA] transition-colors shrink-0"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <BrandLogo compact={isScrolled} />
          </div>

          {/* Center: Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
            {navigationConfig.primaryLinks.map((item) => {
              if (item.hasMegaMenu) {
                return (
                  <div
                    key={item.path}
                    className="relative"
                    onMouseEnter={() => setMegaMenuOpen(true)}
                  >
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        `inline-flex items-center gap-1 px-3.5 py-2 text-sm font-medium transition-colors border-b-2 ${
                          isActive
                            ? 'text-[#6B35DB] border-[#6B35DB]'
                            : 'text-[#101426] border-transparent hover:text-[#6B35DB] hover:border-[#6B35DB]/50'
                        }`
                      }
                    >
                      {item.label}
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          megaMenuOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </NavLink>
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium transition-colors border-b-2 ${
                      isActive
                        ? 'text-[#6B35DB] border-[#6B35DB]'
                        : 'text-[#101426] border-transparent hover:text-[#6B35DB] hover:border-[#6B35DB]/50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Right: Action Icons */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="p-2 rounded-full text-[#101426] hover:bg-[#F5F6FA] hover:text-[#6B35DB] transition-colors"
              aria-label="Search garments"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <button
              type="button"
              onClick={() =>
                showToast('Demo Account: Guest Retail & B2B Buyer Mode active', 'info')
              }
              className="hidden sm:inline-flex p-2 rounded-full text-[#101426] hover:bg-[#F5F6FA] hover:text-[#6B35DB] transition-colors"
              aria-label="Account"
              title="Demo Account"
            >
              <User className="w-[18px] h-[18px]" />
            </button>

            <button
              type="button"
              onClick={() => setIsWishlistOpen(true)}
              className="relative p-2 rounded-full text-[#101426] hover:bg-[#F5F6FA] hover:text-[#F22A91] transition-colors"
              aria-label={`Wishlist (${wishlistCount} items)`}
            >
              <Heart className="w-[18px] h-[18px]" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#6B35DB] text-white text-[10px] font-bold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="relative inline-flex items-center gap-1.5 p-2 rounded-full text-[#101426] hover:bg-[#F5F6FA] hover:text-[#6B35DB] transition-colors"
              aria-label={`Shopping bag (${cartCount} items)`}
            >
              <ShoppingBag className="w-[18px] h-[18px]" />
              <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#F22A91] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            </button>
          </div>
        </Container>

        {/* Desktop Mega Menu */}
        <AnimatePresence>
          {megaMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="hidden lg:block absolute left-0 right-0 top-full bg-[#FFFFFF] text-[#101426] border-b border-[#E4E7EC] shadow-xl z-50"
            >
              <Container className="py-8">
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-8 grid grid-cols-3 gap-6">
                    {navigationConfig.megaMenu.categories.map((group) => (
                      <div key={group.title}>
                        <h3 className="font-mono-spec text-[11px] uppercase tracking-widest text-[#6B35DB] mb-3 font-semibold">
                          {group.title}
                        </h3>
                        <ul className="space-y-2">
                          {group.items.map((link) => (
                            <li key={link.path}>
                              <Link
                                to={link.path}
                                className="text-sm text-[#101426] hover:text-[#6B35DB] transition-colors inline-flex items-center gap-1 group"
                              >
                                <span>{link.label}</span>
                                <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div className="col-span-4 border-l border-[#E4E7EC] pl-8 flex flex-col justify-between gap-4">
                    {navigationConfig.megaMenu.featuredCollections.map((fc) => (
                      <Link
                        key={fc.path}
                        to={fc.path}
                        className="p-4 rounded-xl bg-[#F5F6FA] hover:border-[#6B35DB]/40 border border-transparent transition-colors group flex items-center justify-between"
                      >
                        <div>
                          <p className="font-semibold text-sm text-[#101426]">
                            {fc.title}
                          </p>
                          <p className="text-xs text-[#667085] mt-0.5">{fc.subtitle}</p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#101426] group-hover:text-[#6B35DB] transition-colors" />
                      </Link>
                    ))}
                  </div>
                </div>
              </Container>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Full-Height Slide-In Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#101426]/55 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="relative w-full max-w-[360px] h-full bg-[#FFFFFF] text-[#101426] flex flex-col shadow-2xl overflow-hidden"
              aria-label="Mobile Navigation"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#E4E7EC]">
                <BrandLogo compact />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-lg hover:bg-[#F5F6FA]"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
                <div className="space-y-1">
                  {navigationConfig.primaryLinks.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="flex items-center justify-between py-2.5 text-base font-semibold border-b border-[#E4E7EC] hover:text-[#6B35DB]"
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="w-4 h-4 text-[#667085]" />
                    </Link>
                  ))}
                </div>

                <div>
                  <p className="font-mono-spec text-[11px] uppercase tracking-widest text-[#6B35DB] mb-3">
                    Garment Categories
                  </p>
                  <div className="space-y-2">
                    {navigationConfig.megaMenu.categories.map((group) => {
                      const isExpanded = expandedMobileGroup === group.title;
                      return (
                        <div
                          key={group.title}
                          className="rounded-xl border border-[#E4E7EC] bg-[#F5F6FA]/70 overflow-hidden"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedMobileGroup(isExpanded ? '' : group.title)
                            }
                            className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-left"
                          >
                            <span>{group.title}</span>
                            <ChevronDown
                              className={`w-4 h-4 transition-transform ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                          {isExpanded && (
                            <div className="px-4 pb-3 space-y-2 border-t border-[#E4E7EC] pt-2.5 bg-white">
                              {group.items.map((link) => (
                                <Link
                                  key={link.path}
                                  to={link.path}
                                  className="block text-sm text-[#667085] hover:text-[#6B35DB] py-1"
                                >
                                  {link.label}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <Link
                  to="/wholesale"
                  className="block p-4 rounded-2xl bg-[#101426] text-white"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono-spec text-[10px] uppercase tracking-widest text-[#00C6F7]">
                      B2B Bulk Portal
                    </span>
                    <Building2 className="w-4 h-4 text-[#00C6F7]" />
                  </div>
                  <p className="font-bold text-base">Wholesale Solutions</p>
                  <p className="text-xs text-white/75 mt-1">
                    Bulk orders, custom options &amp; quote requests.
                  </p>
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
