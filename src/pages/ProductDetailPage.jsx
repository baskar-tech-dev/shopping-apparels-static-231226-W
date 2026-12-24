import React, { useState, useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ChevronRight,
  Heart,
  ShoppingBag,
  Ruler,
  Building2,
  Check,
  Minus,
  Plus,
  ZoomIn,
  X,
  ShieldCheck,
} from 'lucide-react';
import { Container } from '../components/common/Container';
import { ProductGrid } from '../components/products/ProductGrid';
import { ShareButton } from '../components/common/ShareButton';
import { usePageMeta } from '../hooks/usePageMeta';
import { useStore } from '../context/StoreContext';
import { formatPrice, getDiscountPercent } from '../utils/formatters';

const SIZE_CHART_DATA = [
  { size: 'XS', chest: '36"', length: '26"', shoulder: '16.5"' },
  { size: 'S', chest: '38"', length: '27"', shoulder: '17.5"' },
  { size: 'M', chest: '40"', length: '28"', shoulder: '18.5"' },
  { size: 'L', chest: '42"', length: '29"', shoulder: '19.5"' },
  { size: 'XL', chest: '44"', length: '30"', shoulder: '20.5"' },
  { size: 'XXL', chest: '46"', length: '31"', shoulder: '21.5"' },
  { size: '3XL', chest: '48"', length: '31.5"', shoulder: '22.5"' },
];

export function ProductDetailPage() {
  const { slug } = useParams();
  const { products, addToCart, toggleWishlist, isInWishlist, setIsCartOpen } = useStore();

  const product = useMemo(
    () => products.find((p) => p.slug === slug),
    [products, slug]
  );

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState('50% 50%');
  const [sizeChartOpen, setSizeChartOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!product) return;
    setActiveImageIdx(0);
    const firstVar = product.variants?.[0];
    setSelectedColor(firstVar?.colorName || '');
    const firstSize = Object.entries(firstVar?.stockBySize || {}).find(([, q]) => q > 0)?.[0];
    setSelectedSize(firstSize || '');
    setQuantity(1);
  }, [product]);

  usePageMeta({
    title: product?.seoTitle || (product ? `${product.name} | Color Nova` : undefined),
    description: product?.metaDescription || product?.description,
    image: product?.images?.[0],
    imageAlt: product?.imageAlt || product?.name,
    path: product ? `/product/${product.slug}` : '/shop',
    type: product ? 'product' : 'website',
  });

  if (!product) {
    return (
      <Container className="py-24 text-center">
        <h1 className="font-display font-bold text-3xl">Garment Not Found</h1>
        <p className="text-sm text-[#5C5A55] mt-2">
          The requested garment could not be located in our catalogue.
        </p>
        <Link
          to="/shop"
          className="inline-block mt-6 px-6 py-3 rounded-full bg-[#141413] text-[#F7F5F0] text-sm font-semibold"
        >
          Back to Shop
        </Link>
      </Container>
    );
  }

  const activeVariant =
    product.variants?.find((v) => v.colorName === selectedColor) || product.variants?.[0];
  const sizeEntries = Object.entries(activeVariant?.stockBySize || {});
  const selectedStock = activeVariant?.stockBySize?.[selectedSize] || 0;
  const discount = getDiscountPercent(product.retailPrice, product.originalPrice);
  const wishlisted = isInWishlist(product.id);

  const relatedProducts = products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.collection === product.collection))
    .slice(0, 4);

  const handleColorChange = (colorName) => {
    setSelectedColor(colorName);
    const nextVar = product.variants?.find((v) => v.colorName === colorName);
    if (!nextVar?.stockBySize?.[selectedSize]) {
      const nextValid = Object.entries(nextVar?.stockBySize || {}).find(([, q]) => q > 0)?.[0];
      setSelectedSize(nextValid || '');
    }
    setQuantity(1);
  };

  const handleMouseMoveZoom = (e) => {
    if (!isZoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin(`${x}% ${y}%`);
  };

  const handleAddToBag = () => {
    if (!selectedSize || selectedStock <= 0) return;
    const ok = addToCart(product, selectedColor, selectedSize, quantity);
    if (ok) setIsCartOpen(true);
  };

  return (
    <div className="bg-[#FFFFFF] min-h-screen pb-20">
      <Container className="py-6 sm:py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-[#667085] mb-6" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-[#6B35DB]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/shop" className="hover:text-[#6B35DB]">Shop</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-[#6B35DB]">
            {product.category}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#101426] font-medium truncate">{product.name}</span>
        </nav>

        {/* Main Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Gallery */}
          <div className="lg:col-span-7 space-y-3">
            <div
              className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-[#EFECE4] border border-[#DDD7CB] cursor-zoom-in"
              onClick={() => setIsZoomed(!isZoomed)}
              onMouseMove={handleMouseMoveZoom}
              onMouseLeave={() => setIsZoomed(false)}
            >
              <img
                src={product.images?.[activeImageIdx] || product.images?.[0]}
                alt={
                  activeImageIdx === 0 && product.imageAlt
                    ? product.imageAlt
                    : `${product.name} view ${activeImageIdx + 1}`
                }
                style={{
                  transformOrigin: zoomOrigin,
                  transform: isZoomed ? 'scale(1.65)' : 'scale(1)',
                }}
                className="w-full h-full object-cover transition-transform duration-200"
              />
              <span className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-white/90 text-[#141413] text-xs font-medium inline-flex items-center gap-1.5 shadow-sm pointer-events-none">
                <ZoomIn className="w-3.5 h-3.5" />
                {isZoomed ? 'Click to reset' : 'Click to zoom'}
              </span>
            </div>

            {product.images?.length > 1 && (
              <div className="flex gap-3 overflow-x-auto no-scrollbar">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`w-20 h-24 rounded-2xl overflow-hidden border-2 shrink-0 transition-all ${
                      activeImageIdx === idx
                        ? 'border-[#141413]'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={idx === 0 && product.imageAlt ? product.imageAlt : `${product.name} thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Product Info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="flex items-center gap-2 font-mono-spec text-[11px] uppercase tracking-wider text-[#6B35DB]">
                <span>{product.category}</span>
                <span>•</span>
                <span>{product.subcategory}</span>
                <span>•</span>
                <span>{product.sku}</span>
              </div>

              <h1 className="font-display uppercase tracking-wide text-2xl sm:text-4xl text-[#101426] mt-2">
                {product.name}
              </h1>

              <div className="flex items-baseline gap-3 mt-4">
                <span className="font-sans font-extrabold text-2xl sm:text-3xl text-[#101426]">
                  {formatPrice(product.retailPrice)}
                </span>
                {discount > 0 && (
                  <>
                    <span className="text-base text-[#667085] line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F22A91]/10 text-[#F22A91] text-xs font-bold">
                      {discount}% OFF
                    </span>
                  </>
                )}
              </div>

              <p className="text-sm text-[#5C5A55] mt-4 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Colour Variant Selector */}
            <div className="pt-4 border-t border-[#DDD7CB]">
              <p className="text-xs font-semibold uppercase tracking-wider mb-2.5">
                Colour: <span className="text-[#5C5A55] font-normal">{selectedColor}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.variants?.map((v) => {
                  const active = v.colorName === selectedColor;
                  return (
                    <button
                      key={v.colorName}
                      type="button"
                      onClick={() => handleColorChange(v.colorName)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs font-medium transition-all ${
                        active
                          ? 'border-[#141413] bg-white shadow-xs'
                          : 'border-[#DDD7CB] hover:border-[#141413]/50'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-black/20 flex items-center justify-center"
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

            {/* Size Selector + Size Chart */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider">Select Size</p>
                <button
                  type="button"
                  onClick={() => setSizeChartOpen(true)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#C85A32] hover:underline"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Size Chart</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {sizeEntries.map(([size, qty]) => {
                  const inStock = qty > 0;
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      disabled={!inStock}
                      onClick={() => {
                        setSelectedSize(size);
                        setQuantity(1);
                      }}
                      className={`min-w-[48px] px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-all ${
                        !inStock
                          ? 'border-[#DDD7CB]/60 text-[#5C5A55]/40 line-through cursor-not-allowed'
                          : active
                          ? 'border-[#141413] bg-[#141413] text-[#F7F5F0]'
                          : 'border-[#DDD7CB] bg-white hover:border-[#141413]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              <p className="text-xs font-mono-spec text-[#5C5A55] mt-2">
                {selectedStock > 0
                  ? `In Stock — ${selectedStock} units available in ${selectedColor} / ${selectedSize}`
                  : 'Currently out of stock in this variant'}
              </p>
            </div>

            {/* Quantity + Add to Bag + Wishlist */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="inline-flex items-center rounded-full border border-[#DDD7CB] bg-white px-2 py-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-2 hover:text-[#C85A32]"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-3 text-sm font-bold tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(selectedStock || 1, q + 1))}
                  className="p-2 hover:text-[#C85A32]"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={!selectedSize || selectedStock <= 0}
                onClick={handleAddToBag}
                className="btn-brand-primary flex-1 py-3.5 px-6 rounded-full disabled:opacity-40 disabled:cursor-not-allowed text-sm font-semibold inline-flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{selectedStock > 0 ? 'Add to Shopping Bag' : 'Out of Stock'}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`p-3.5 rounded-full border transition-colors ${
                  wishlisted
                    ? 'border-[#F22A91] bg-[#F22A91] text-white'
                    : 'border-[#E4E7EC] bg-white hover:border-[#F22A91]'
                }`}
                aria-label="Toggle wishlist"
              >
                <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
              </button>

              <ShareButton
                compact
                title={product.seoTitle || `${product.name} | Color Nova`}
                text={product.metaDescription || product.description}
                path={`/product/${product.slug}`}
              />
            </div>

            {/* Technical Spec Table */}
            <div className="rounded-2xl bg-white border border-[#DDD7CB] p-5 space-y-3">
              <h2 className="font-mono-spec text-xs uppercase tracking-widest text-[#5C5A55]">
                Garment Specifications
              </h2>
              <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
                <div>
                  <span className="text-xs text-[#5C5A55] block">Material</span>
                  <span className="font-semibold">{product.fabric}</span>
                </div>
                <div>
                  <span className="text-xs text-[#5C5A55] block">Fabric Weight</span>
                  <span className="font-semibold">{product.gsm} GSM</span>
                </div>
                <div>
                  <span className="text-xs text-[#5C5A55] block">Fit Profile</span>
                  <span className="font-semibold">{product.fit} Fit</span>
                </div>
                <div>
                  <span className="text-xs text-[#5C5A55] block">Pattern</span>
                  <span className="font-semibold">{product.pattern}</span>
                </div>
                {product.neckType && (
                  <div>
                    <span className="text-xs text-[#5C5A55] block">Neck Type</span>
                    <span className="font-semibold">{product.neckType}</span>
                  </div>
                )}
                {product.sleeveType && (
                  <div>
                    <span className="text-xs text-[#5C5A55] block">Sleeve</span>
                    <span className="font-semibold">{product.sleeveType}</span>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-[#EFECE4] flex items-start gap-2 text-xs text-[#5C5A55]">
                <ShieldCheck className="w-4 h-4 text-[#C85A32] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#141413]">Care:</strong> {product.careInstructions}
                </span>
              </div>
            </div>

            {/* Wholesale Enquiry Access */}
            {product.wholesaleEligible && (
              <div className="p-5 rounded-2xl bg-[#101426] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 font-mono-spec text-[10px] uppercase tracking-widest text-[#00C6F7]">
                    <Building2 className="w-3.5 h-3.5" />
                    <span>B2B Wholesale Eligible</span>
                  </div>
                  <p className="text-sm font-semibold mt-1">
                    Need bulk quantities? Sample MOQ: {product.moq} pcs
                  </p>
                </div>
                <Link
                  to={`/wholesale?product=${product.id}`}
                  className="btn-brand-primary px-4 py-2.5 rounded-full text-xs font-semibold shrink-0 text-center"
                >
                  Request B2B Quote
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-20 pt-12 border-t border-[#DDD7CB]">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#141413] mb-6">
              Related Garments
            </h2>
            <ProductGrid products={relatedProducts} columns="related" />
          </section>
        )}
      </Container>

      {/* Size Chart Modal */}
      {sizeChartOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setSizeChartOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
          />
          <div className="relative z-10 w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl border border-[#DDD7CB]">
            <div className="flex items-center justify-between pb-3 border-b border-[#EFECE4]">
              <h3 className="font-display font-bold text-lg">Garment Size Chart (Inches)</h3>
              <button
                type="button"
                onClick={() => setSizeChartOpen(false)}
                className="p-1.5 rounded-full hover:bg-[#EFECE4]"
                aria-label="Close size chart"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-[#DDD7CB] font-mono-spec text-xs uppercase text-[#5C5A55]">
                    <th className="py-2">Size</th>
                    <th className="py-2">Chest</th>
                    <th className="py-2">Length</th>
                    <th className="py-2">Shoulder</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFECE4]">
                  {SIZE_CHART_DATA.map((row) => (
                    <tr key={row.size}>
                      <td className="py-2.5 font-bold">{row.size}</td>
                      <td className="py-2.5">{row.chest}</td>
                      <td className="py-2.5">{row.length}</td>
                      <td className="py-2.5">{row.shoulder}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
