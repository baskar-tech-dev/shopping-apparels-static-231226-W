import React from 'react';
import { ProductCard } from './ProductCard';

export function ProductGrid({ products, columns = 'shop' }) {
  const gridClass =
    columns === 'shop'
      ? 'grid-cols-2 md:grid-cols-3 xl:grid-cols-4'
      : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4';

  return (
    <div className={`grid ${gridClass} gap-3.5 sm:gap-5`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
