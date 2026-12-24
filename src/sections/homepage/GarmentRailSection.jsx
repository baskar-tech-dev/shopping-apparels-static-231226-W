import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight, Hand } from 'lucide-react';
import { Container } from '../../components/common/Container';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatters';
import { initClothesRack } from '../../utils/clothesRackPhysics';

const DEPTH_SLICE_OFFSETS = [-11, -9, -7, -5, -3, -1, 1, 3, 5, 8];

/**
 * SECTION 03: FIND YOUR COLOUR / ONE TEE. ENDLESS VIBES. (Arched ClothesRack)
 */
export function GarmentRailSection() {
  const { products } = useStore();
  const sectionRef = useRef(null);
  const scrollerRef = useRef(null);
  const navigate = useNavigate();

  const railProducts = useMemo(
    () => products.filter((p) => p.rail?.enabled),
    [products]
  );

  const [focusedId, setFocusedId] = useState(railProducts[0]?.id || '');

  useEffect(() => {
    if (!railProducts.length) return;
    if (!railProducts.some((p) => p.id === focusedId)) {
      setFocusedId(railProducts[0].id);
    }
  }, [railProducts, focusedId]);

  useEffect(() => {
    if (!railProducts.length) return undefined;
    const cleanup = initClothesRack({
      sectionEl: sectionRef.current,
      scrollerEl: scrollerRef.current,
      onFocusChange: (id) => {
        if (id) setFocusedId(id);
      },
      onNavigate: (destination) => {
        navigate(destination);
      },
    });
    return cleanup;
  }, [navigate, railProducts]);

  const scrollByStep = (direction) => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = el.clientWidth * 0.6;
    el.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  if (!railProducts.length) return null;

  const focusedProduct =
    railProducts.find((p) => p.id === focusedId) || railProducts[0];

  return (
    <section
      id="garment-rail"
      ref={sectionRef}
      className="rack--css relative py-14 sm:py-20 bg-gradient-to-b from-[#FAF4EB] to-[#F3E9DD] border-b border-[#E2DDD2] overflow-hidden"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Panel */}
          <div className="lg:col-span-3 space-y-4">
            <span className="font-mono-spec text-[11px] uppercase tracking-[0.22em] text-[#D9AE68] font-bold block">
              FIND YOUR COLOUR
            </span>

            <h2 className="font-sans font-extrabold text-3xl sm:text-4xl leading-[1.05] text-[#141414]">
              One Tee.
              <br />
              Endless Vibes.
            </h2>

            <p className="text-sm text-[#5B5750] leading-relaxed">
              Switch. Explore. Choose.
            </p>

            <div className="pt-1 flex items-center gap-3">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#141414]/25 hover:border-[#141414] text-xs font-semibold text-[#141414] transition-colors"
              >
                <span>Explore Colours</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollByStep('left')}
                  className="w-8 h-8 rounded-full bg-white border border-[#E2DDD2] hover:border-[#141414] flex items-center justify-center transition-colors"
                  aria-label="Scroll garment rail left"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByStep('right')}
                  className="w-8 h-8 rounded-full bg-white border border-[#E2DDD2] hover:border-[#141414] flex items-center justify-center transition-colors"
                  aria-label="Scroll garment rail right"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Center Arched Clothes-Rack Rail */}
          <div className="lg:col-span-7 relative">
            <div
              className="pointer-events-none absolute inset-x-0 top-1 h-[38px] z-0"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 1000 38"
                preserveAspectRatio="none"
                className="w-full h-full overflow-visible"
              >
                <defs>
                  <linearGradient id="railMetalGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#D8D2C5" />
                    <stop offset="50%" stopColor="#726D64" />
                    <stop offset="100%" stopColor="#262420" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 36 Q500 0 1000 36"
                  fill="none"
                  stroke="url(#railMetalGrad)"
                  strokeWidth="10"
                  vectorEffect="non-scaling-stroke"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div
              ref={scrollerRef}
              className="clothes-rack-scroller no-scrollbar relative z-10 flex items-start px-10 sm:px-14 pt-2 pb-12 select-none"
            >
              {railProducts.map((product) => {
                const frontSrc = product.railImages?.front || product.images?.[0];
                const sideSrc = product.railImages?.side;
                const backSrc = product.railImages?.back;
                const hasFullViews = Boolean(frontSrc && sideSrc && backSrc);

                const restDeg = hasFullViews
                  ? product.rail?.restAngleDeg ?? 88
                  : Math.min(65, Math.max(55, product.rail?.restAngleDeg ?? 60));
                const swingK = product.rail?.swingWeight ?? 1.0;
                const destination = `/product/${product.slug}`;
                const formattedPrice = formatPrice(product.retailPrice);

                return (
                  <Link
                    key={product.id}
                    to={destination}
                    aria-label={`${product.name}, ${formattedPrice}`}
                    data-rail-id={product.id}
                    data-product-id={product.id}
                    data-destination={destination}
                    data-rest-deg={restDeg}
                    data-swing-k={swingK}
                    style={{ '--rest': `${restDeg}deg` }}
                    className="hanger group"
                  >
                    <span className="hanger__hit" aria-hidden="true" />

                    <div className="hanger__swing" aria-hidden="true">
                      <div className="relative z-20 flex justify-center pointer-events-none">
                        <svg
                          width="110"
                          height="48"
                          viewBox="0 0 110 48"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          className="drop-shadow-sm"
                        >
                          <path
                            d="M55 2C60.5 2 63 6.5 61 11C59.5 14 55 15.5 55 20V24"
                            stroke="#262420"
                            strokeWidth="3.2"
                            strokeLinecap="round"
                          />
                          <path
                            d="M55 23L10 43C7.5 44.1 8.2 47 11 47H99C101.8 47 102.5 44.1 100 43L55 23Z"
                            fill="#8C6239"
                            stroke="#5C3D1E"
                            strokeWidth="1.2"
                          />
                        </svg>
                      </div>

                      <div className="hanger__spin">
                        {hasFullViews ? (
                          <>
                            <div className="face face--front has-full-views">
                              <img
                                src={frontSrc}
                                alt=""
                                draggable={false}
                                loading="lazy"
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="face face--back">
                              <img
                                src={backSrc}
                                alt=""
                                draggable={false}
                                loading="lazy"
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="face face--side">
                              <img
                                src={sideSrc}
                                alt=""
                                draggable={false}
                                loading="lazy"
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="face face--far">
                              <img
                                src={sideSrc}
                                alt=""
                                draggable={false}
                                loading="lazy"
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </>
                        ) : (
                          <>
                            {DEPTH_SLICE_OFFSETS.map((zOffset, sIdx) => (
                              <div
                                key={sIdx}
                                className="face__slice"
                                style={{
                                  transform: `translateZ(${zOffset}px)`,
                                  backgroundColor:
                                    sIdx < 4 ? '#181817' : sIdx < 7 ? '#2A2825' : '#3C3934',
                                }}
                              />
                            ))}

                            <div className="face face--front">
                              <img
                                src={frontSrc}
                                alt=""
                                draggable={false}
                                loading="lazy"
                                className="w-full h-full object-cover"
                              />
                              <div className="face__shade" />

                              <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/85 via-black/40 to-transparent text-white">
                                <p className="font-semibold text-xs leading-tight truncate">
                                  {product.name}
                                </p>
                                <p className="text-[10px] text-[#FAF7F2]/80 truncate mt-0.5">
                                  {product.category}
                                </p>
                              </div>
                            </div>
                          </>
                        )}
                      </div>

                      <div className="hanger__tag">
                        <div className="px-2 py-0.5 rounded-md bg-white/95 text-[#141414] border border-[#D9AE68]/50 shadow-md flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#D9AE68] shrink-0" />
                          <span className="font-mono-spec text-[10px] font-bold tracking-tight whitespace-nowrap">
                            {formattedPrice}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Drag to explore pill */}
            <div className="flex justify-center -mt-4 relative z-20 pointer-events-none">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#141414]/85 text-white text-[11px] font-medium shadow-md">
                <Hand className="w-3.5 h-3.5 text-[#D9AE68]" />
                <span>Drag to explore</span>
              </span>
            </div>
          </div>

          {/* Right Fabric & Colour Swatch Summary */}
          <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-end justify-between gap-4 text-left lg:text-right">
            <div className="flex items-center gap-2">
              {(focusedProduct.availableColors || []).slice(0, 4).map((c) => (
                <span
                  key={c.name}
                  title={c.name}
                  className="w-5 h-5 rounded-full border border-black/15 shadow-xs"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
            <div>
              <p className="text-xs font-bold text-[#141414]">{focusedProduct.fabric}</p>
              <p className="text-xs text-[#5B5750]">{focusedProduct.gsm} GSM</p>
              <p className="text-[11px] font-semibold text-[#D9AE68] mt-1 truncate max-w-[150px]">
                {focusedProduct.name}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
