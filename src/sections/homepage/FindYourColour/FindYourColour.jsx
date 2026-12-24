import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '../../../components/common/Container';
import { useStore } from '../../../context/StoreContext';
import {
  GARMENT_SILHOUETTE_MAP,
  SHOWROOM_PRODUCT_IDS,
} from './railAssetManifest';
import { ClothingRail } from './components/ClothingRail';
import { SelectedProductDetails } from './components/SelectedProductDetails';
import { RailNavigation } from './components/RailNavigation';
import './FindYourColour.css';

export function FindYourColour() {
  const { products } = useStore();
  const scrollerRef = useRef(null);

  const showroomProducts = useMemo(() => {
    return SHOWROOM_PRODUCT_IDS.map((id) => products.find((p) => p.id === id)).filter(
      Boolean
    );
  }, [products]);

  const [selectedId, setSelectedId] = useState(showroomProducts[0]?.id || 'ka-001');
  const [selectedColors, setSelectedColors] = useState(() => {
    const initial = {};
    SHOWROOM_PRODUCT_IDS.forEach((id) => {
      const prod = products.find((p) => p.id === id);
      const preferred = GARMENT_SILHOUETTE_MAP[id]?.defaultColor;
      const hasPreferred = prod?.variants?.some((v) => v.colorName === preferred);
      initial[id] = hasPreferred
        ? preferred
        : prod?.variants?.[0]?.colorName || 'White';
    });
    return initial;
  });

  if (!showroomProducts.length) return null;

  const selectedProduct =
    showroomProducts.find((p) => p.id === selectedId) || showroomProducts[0];
  const activeColorName =
    selectedColors[selectedProduct.id] ||
    selectedProduct.variants?.[0]?.colorName ||
    'White';

  const handleSelectColor = (colorName) => {
    setSelectedColors((prev) => ({
      ...prev,
      [selectedProduct.id]: colorName,
    }));
  };

  const stepSelection = (dir) => {
    const idx = showroomProducts.findIndex((p) => p.id === selectedProduct.id);
    const nextIdx =
      (idx + dir + showroomProducts.length) % showroomProducts.length;
    const nextProd = showroomProducts[nextIdx];
    setSelectedId(nextProd.id);

    if (scrollerRef.current) {
      const targetEl = scrollerRef.current.querySelector(
        `[data-product-id="${nextProd.id}"]`
      );
      targetEl?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  };

  return (
    <section
      id="garment-rail"
      className="fyc-section py-14 sm:py-20 border-b border-[#E4E7EC] overflow-hidden"
    >
      <Container>
        {/* DESKTOP SHOWROOM (lg+): Left Header/Controls | Center Rail | Right Details */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-8 items-center">
          {/* LEFT */}
          <div className="lg:col-span-3 space-y-4">
            <span className="font-mono-spec text-[11px] uppercase tracking-[0.22em] text-[#6B35DB] font-bold block">
              FIND YOUR COLOUR
            </span>
            <h2 className="font-sans font-extrabold text-4xl leading-[1.05] text-[#101426]">
              One Tee.
              <br />
              Endless Vibes.
            </h2>
            <p className="text-sm text-[#667085]">Switch. Explore. Choose.</p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                to={`/shop?color=${encodeURIComponent(activeColorName)}`}
                className="btn-brand-secondary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold"
              >
                <span>Explore Colours</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <RailNavigation
                onPrev={() => stepSelection(-1)}
                onNext={() => stepSelection(1)}
              />
            </div>
          </div>

          {/* CENTER: Continuous Clothing Rail */}
          <div className="lg:col-span-6">
            <ClothingRail
              products={showroomProducts}
              selectedId={selectedProduct.id}
              selectedColors={selectedColors}
              onSelectProduct={setSelectedId}
              scrollerRef={scrollerRef}
            />
          </div>

          {/* RIGHT: Selected Garment Info & Real Colour Switcher */}
          <div className="lg:col-span-3">
            <SelectedProductDetails
              product={selectedProduct}
              activeColorName={activeColorName}
              onSelectColor={handleSelectColor}
            />
          </div>
        </div>

        {/* MOBILE SHOWROOM (< lg): Rethought Vertical Sequence */}
        <div className="lg:hidden space-y-6">
          {/* 1. Eyebrow & Headline + 2. Supporting Text */}
          <div className="space-y-2">
            <span className="font-mono-spec text-[11px] uppercase tracking-[0.22em] text-[#6B35DB] font-bold block">
              FIND YOUR COLOUR
            </span>
            <h2 className="font-sans font-extrabold text-3xl sm:text-4xl leading-[1.05] text-[#101426]">
              One Tee. Endless Vibes.
            </h2>
            <p className="text-sm text-[#667085]">Switch. Explore. Choose.</p>
          </div>

          {/* 3 & 4. Large Interactive Garment Display + Horizontal Swipe */}
          <ClothingRail
            products={showroomProducts}
            selectedId={selectedProduct.id}
            selectedColors={selectedColors}
            onSelectProduct={setSelectedId}
            scrollerRef={scrollerRef}
          />

          {/* 5 & 6. Selected Product Information + Colourway Selector */}
          <SelectedProductDetails
            product={selectedProduct}
            activeColorName={activeColorName}
            onSelectColor={handleSelectColor}
          />

          {/* 7. Explore Colours CTA */}
          <Link
            to={`/shop?color=${encodeURIComponent(activeColorName)}`}
            className="btn-brand-secondary w-full py-3 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-2"
          >
            <span>Explore Colours</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
