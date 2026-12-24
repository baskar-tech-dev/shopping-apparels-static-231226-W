import React from 'react';
import { GarmentHanger } from './GarmentHanger';
import { GarmentPriceTag } from './GarmentPriceTag';
import { GarmentRenderer } from './GarmentRenderer';
import { GARMENT_SILHOUETTE_MAP } from '../railAssetManifest';

export function ClothingRailItem({
  product,
  isSelected,
  activeColorName,
  activeColorHex,
  onSelect,
  swingRef,
}) {
  const cfg = GARMENT_SILHOUETTE_MAP[product.id] || {
    silhouette: 'classic-tee',
    allowMultiplyTint: false,
    restAngleDeg: 14,
  };

  const isOversized = cfg.silhouette === 'oversized-tee';

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(product.id);
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      aria-label={`${product.name}, ${activeColorName}, ₹${product.retailPrice}`}
      data-product-id={product.id}
      onClick={() => onSelect(product.id)}
      onKeyDown={handleKeyDown}
      className={`fyc-item ${isOversized ? 'fyc-item--oversized' : ''} ${
        isSelected ? 'is-selected' : ''
      }`}
    >
      <div ref={swingRef} className="fyc-swing-pivot">
        <GarmentHanger isSelected={isSelected} />

        {/* Non-rotating price tag */}
        <GarmentPriceTag price={product.retailPrice} isSelected={isSelected} />

        {/* Shaped garment (never a rectangular frame) */}
        <div
          className="fyc-garment-rotator"
          style={{
            transform: isSelected
              ? 'rotateY(0deg) scale(1.05) translateZ(16px)'
              : `rotateY(${cfg.restAngleDeg}deg)`,
          }}
        >
          <GarmentRenderer
            product={product}
            silhouetteKey={cfg.silhouette}
            activeColorName={activeColorName}
            activeColorHex={activeColorHex}
            allowMultiplyTint={cfg.allowMultiplyTint}
          />
        </div>
      </div>
    </div>
  );
}
