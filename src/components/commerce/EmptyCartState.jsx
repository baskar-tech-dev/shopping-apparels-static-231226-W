import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Truck, ShieldCheck, Headphones } from 'lucide-react';
import { CATEGORY_CARDS } from '../../config/homepage.config';

const POPULAR_CATEGORIES = CATEGORY_CARDS.slice(0, 4);

const TRUST_ITEMS = [
  {
    icon: Truck,
    title: 'Free Shipping',
    subtitle: 'On orders above ₹1,499',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Payments',
    subtitle: 'Safe & protected checkout',
  },
  {
    icon: Headphones,
    title: 'Customer Support',
    subtitle: 'Mon – Sat, 10AM – 7PM IST',
  },
];

function EmptyBagIllustration() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-40 h-40 sm:w-44 sm:h-44 lg:w-52 lg:h-52 mx-auto lg:mx-0 flex items-center justify-center shrink-0"
      aria-hidden="true"
    >
      {/* Soft lavender halo */}
      <div className="absolute inset-2 rounded-full bg-gradient-to-br from-[#F3EEFF] via-[#EDE5FF] to-[#E5ECFF]" />
      <div className="absolute -top-1 right-4 w-5 h-5 rounded-full bg-[#6B35DB]/15" />
      <div className="absolute bottom-3 left-2 w-3.5 h-3.5 rounded-full bg-[#F22A91]/20" />

      <svg
        viewBox="0 0 180 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-32 h-32 sm:w-36 sm:h-36 lg:w-44 lg:h-44 drop-shadow-sm"
      >
        {/* Ground shadow */}
        <ellipse cx="90" cy="150" rx="48" ry="8" fill="#101426" fillOpacity="0.08" />

        {/* Back bag handle */}
        <path
          d="M68 68C68 50 77.5 38 90 38C102.5 38 112 50 112 68"
          stroke="#6B35DB"
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* Bag body */}
        <path
          d="M44 68C44 62.4772 48.4772 58 54 58H126C131.523 58 136 62.4772 136 68L142 132C142.5 138 137.8 143 131.8 143H48.2C42.2 143 37.5 138 38 132L44 68Z"
          fill="#FFFFFF"
          stroke="#101426"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Top lavender cuff */}
        <path
          d="M43.5 68C43.5 62.4772 48 58 53.5 58H126.5C132 58 136.5 62.4772 136.5 68V74H43.5V68Z"
          fill="#EDE5FF"
          stroke="#101426"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Handle eyelets */}
        <circle cx="68" cy="68" r="4" fill="#101426" />
        <circle cx="112" cy="68" r="4" fill="#101426" />

        {/* Subtle geometric color nova accent lines inside bag */}
        <path
          d="M72 103C76 112 83 116 90 116C97 116 104 112 108 103"
          stroke="#6B35DB"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="72" cy="96" r="2.5" fill="#101426" />
        <circle cx="108" cy="96" r="2.5" fill="#101426" />

        {/* Floating sparkle */}
        <path
          d="M144 40L146.5 47.5L154 50L146.5 52.5L144 60L141.5 52.5L134 50L141.5 47.5L144 40Z"
          fill="#6B35DB"
        />
        <path
          d="M34 48L35.6 52.4L40 54L35.6 55.6L34 60L32.4 55.6L28 54L32.4 52.4L34 48Z"
          fill="#F22A91"
        />
      </svg>
    </motion.div>
  );
}

/**
 * Reusable Empty Shopping Bag State
 * White, lavender, and deep navy editorial layout — responsive for mobile, tablet, and desktop.
 */
export function EmptyCartState({ onNavigate }) {
  return (
    <div className="min-h-full flex flex-col justify-center py-4 sm:py-6 lg:py-10 px-1 sm:px-2 lg:px-4 space-y-8 lg:space-y-10">
      {/* Hero Row: Stacked on mobile, Illustration Left / Content Right on desktop */}
      <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-10 text-center lg:text-left">
        <EmptyBagIllustration />

        <div className="space-y-3.5 max-w-sm">
          <span className="inline-block px-3 py-1 rounded-full bg-[#F3EEFF] text-[#6B35DB] font-mono-spec text-[10px] font-bold uppercase tracking-[0.2em]">
            Shopping Bag
          </span>
          <h3 className="font-sans font-extrabold text-2xl sm:text-3xl text-[#101426] leading-tight">
            Your bag is empty
          </h3>
          <p className="text-sm text-[#667085] leading-relaxed">
            Looks like you haven&apos;t added anything yet. Discover combed cotton tees, piqué polos, and heavyweight fleece essentials crafted for everyday style.
          </p>
          <div className="pt-2">
            <Link
              to="/shop"
              onClick={onNavigate}
              className="btn-brand-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold shadow-md group"
            >
              <span>Browse Shop</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </div>

      {/* Popular Categories Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="font-mono-spec text-[11px] font-bold uppercase tracking-[0.18em] text-[#101426]">
            Popular Categories
          </h4>
          <Link
            to="/collections"
            onClick={onNavigate}
            className="text-xs font-semibold text-[#6B35DB] hover:underline"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {POPULAR_CATEGORIES.map((cat) => (
            <Link
              key={cat.label}
              to={cat.path}
              onClick={onNavigate}
              className="group flex flex-col rounded-2xl overflow-hidden bg-white border border-[#E4E7EC] hover:border-[#6B35DB]/50 hover:shadow-md transition-all duration-300"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#F5F6FA]">
                <img
                  src={cat.image}
                  alt={cat.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="px-3 py-2.5 flex items-center justify-between gap-1 bg-white">
                <span className="text-xs font-bold text-[#101426] group-hover:text-[#6B35DB] transition-colors truncate">
                  {cat.label}
                </span>
                <ArrowRight className="w-3 h-3 shrink-0 text-[#667085] group-hover:text-[#6B35DB] group-hover:translate-x-0.5 transition-all" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Trust Indicators */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-5 border-t border-[#E4E7EC]">
        {TRUST_ITEMS.map(({ icon: Icon, title, subtitle }) => (
          <div
            key={title}
            className="flex items-center gap-3 p-3 rounded-2xl bg-[#F8F6FF] border border-[#EDE5FF]"
          >
            <div className="w-9 h-9 rounded-full bg-[#EDE5FF] text-[#6B35DB] flex items-center justify-center shrink-0">
              <Icon className="w-4 h-4" />
            </div>
            <div className="min-w-0 text-left">
              <p className="text-xs font-bold text-[#101426] truncate">{title}</p>
              <p className="text-[11px] text-[#667085] truncate">{subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
