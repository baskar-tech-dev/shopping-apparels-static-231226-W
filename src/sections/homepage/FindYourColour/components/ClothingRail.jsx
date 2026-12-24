import React, { useEffect, useRef } from 'react';
import { ClothingRailItem } from './ClothingRailItem';
import { GARMENT_SILHOUETTE_MAP } from '../railAssetManifest';

/**
 * Continuous dark-metal showroom clothing rail with subtle requestAnimationFrame
 * pendulum sway during horizontal scrolling and mouse drag.
 */
export function ClothingRail({
  products,
  selectedId,
  selectedColors,
  onSelectProduct,
  scrollerRef,
}) {
  const pivotRefs = useRef({});
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;

    let rafId = 0;
    let running = false;
    let lastTime = 0;
    let lastLeft = scroller.scrollLeft;
    let railV = 0;

    const stateById = {};
    products.forEach((p) => {
      stateById[p.id] = { s: 0, v: 0 };
    });

    const tick = (now) => {
      const dt = Math.min(Math.max((now - lastTime) / 1000, 0.001), 0.05);
      lastTime = now;

      const curLeft = scroller.scrollLeft;
      const speed = -(curLeft - lastLeft) / dt;
      lastLeft = curLeft;
      railV = 0.55 * railV + 0.45 * speed;

      let settled = Math.abs(railV) < 1;

      products.forEach((p) => {
        const st = stateById[p.id];
        const k = GARMENT_SILHOUETTE_MAP[p.id]?.swingK || 1.0;
        st.v += (-26 * k * Math.sin(st.s) - 3.2 * st.v + 0.0022 * railV * Math.cos(st.s)) * dt;
        st.s = Math.max(-0.18, Math.min(0.18, st.s + st.v * dt));

        const el = pivotRefs.current[p.id];
        if (el) {
          el.style.transform = `rotate(${st.s.toFixed(4)}rad)`;
        }

        if (Math.abs(st.s) > 0.001 || Math.abs(st.v) > 0.004) {
          settled = false;
        }
      });

      if (settled) {
        products.forEach((p) => {
          const el = pivotRefs.current[p.id];
          if (el) el.style.transform = '';
          stateById[p.id] = { s: 0, v: 0 };
        });
        railV = 0;
        running = false;
        rafId = 0;
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (running) return;
      running = true;
      lastTime = performance.now();
      lastLeft = scroller.scrollLeft;
      rafId = requestAnimationFrame(tick);
    };

    scroller.addEventListener('scroll', wake, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      scroller.removeEventListener('scroll', wake);
    };
  }, [products, scrollerRef]);

  const handlePointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !scrollerRef.current) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: scrollerRef.current.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e) => {
    if (!dragState.current.active || !scrollerRef.current) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 5) dragState.current.moved = true;
    if (dragState.current.moved) {
      scrollerRef.current.scrollLeft = dragState.current.scrollLeft - dx;
    }
  };

  const endDrag = () => {
    dragState.current.active = false;
  };

  const handleSelect = (id) => {
    if (dragState.current.moved) {
      dragState.current.moved = false;
      return;
    }
    onSelectProduct(id);
  };

  return (
    <div className="relative w-full py-2">
      {/* Continuous dark-metal horizontal clothing rail */}
      <div className="relative mx-2 sm:mx-4">
        <div className="fyc-rail-bar w-full relative z-10" aria-hidden="true" />
      </div>

      {/* Hanging garments track */}
      <div
        ref={scrollerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        className="fyc-rail-viewport no-scrollbar flex items-start gap-2 sm:gap-4 px-4 sm:px-8 -mt-2 pb-4 select-none cursor-grab active:cursor-grabbing"
      >
        {products.map((product) => {
          const activeColorName =
            selectedColors[product.id] ||
            product.variants?.[0]?.colorName ||
            'White';
          const variantObj =
            product.variants?.find((v) => v.colorName === activeColorName) ||
            product.variants?.[0];

          return (
            <ClothingRailItem
              key={product.id}
              product={product}
              isSelected={product.id === selectedId}
              activeColorName={activeColorName}
              activeColorHex={variantObj?.colorHex || '#F5F4F0'}
              onSelect={handleSelect}
              swingRef={(el) => {
                pivotRefs.current[product.id] = el;
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
