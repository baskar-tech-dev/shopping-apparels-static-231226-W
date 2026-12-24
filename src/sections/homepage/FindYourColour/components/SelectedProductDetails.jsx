import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { formatPrice } from '../../../../utils/formatters';
import { ColourwaySelector } from './ColourwaySelector';

export function SelectedProductDetails({
  product,
  activeColorName,
  onSelectColor,
}) {
  if (!product) return null;

  return (
    <div className="bg-white rounded-2xl border border-[#E4E7EC] p-5 sm:p-6 space-y-4 shadow-sm">
      <div>
        <div className="flex items-center justify-between gap-2 text-[11px] font-mono-spec uppercase tracking-wider text-[#667085]">
          <span>{product.category}</span>
          <span>{product.fit} Fit</span>
        </div>
        <h3 className="font-sans font-bold text-lg text-[#101426] mt-1 leading-snug">
          {product.name}
        </h3>
      </div>

      <div className="flex items-baseline gap-2.5">
        <span className="font-sans font-extrabold text-xl text-[#101426]">
          {formatPrice(product.retailPrice)}
        </span>
        {product.originalPrice && product.originalPrice > product.retailPrice && (
          <span className="text-xs text-[#667085] line-through">
            {formatPrice(product.originalPrice)}
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 py-3 border-y border-[#E4E7EC] text-xs">
        <div>
          <span className="text-[#667085] block">Fabric</span>
          <span className="font-semibold text-[#101426]">{product.fabric}</span>
        </div>
        <div>
          <span className="text-[#667085] block">Weight</span>
          <span className="font-semibold text-[#101426]">{product.gsm} GSM</span>
        </div>
      </div>

      <ColourwaySelector
        variants={product.variants || []}
        activeColorName={activeColorName}
        onSelectColor={onSelectColor}
      />

      <Link
        to={`/product/${product.slug}`}
        className="btn-brand-primary w-full py-3 px-5 rounded-full text-xs font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2"
      >
        <span>View Product</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
}
