import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '../../components/common/Container';
import { COLLECTIONS } from '../../data/collections';

export function CollectionDiscoverySection() {
  return (
    <section className="py-16 sm:py-24 bg-[#F7F5F0] border-b border-[#DDD7CB]">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono-spec text-[11px] uppercase tracking-widest text-[#C85A32] mb-2">
              Curated Edits
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#141413]">
              Collection Discovery
            </h2>
          </div>
          <Link
            to="/collections"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#141413] hover:text-[#C85A32] transition-colors"
          >
            <span>View All Collections</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {COLLECTIONS.map((col, idx) => {
            const isBanner = idx === COLLECTIONS.length - 1;
            return (
              <Link
                key={col.id}
                to={col.shopPath}
                className={`group relative overflow-hidden rounded-3xl bg-[#E6E1D6] ${col.layoutSpan} ${
                  isBanner ? 'min-h-[260px] sm:min-h-[300px]' : 'min-h-[320px] sm:min-h-[380px]'
                }`}
              >
                <img
                  src={col.image}
                  alt={col.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

                <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4 text-white">
                  <div className="max-w-md">
                    <span className="font-mono-spec text-[10px] uppercase tracking-widest text-[#E6E1D6]">
                      {col.subtitle}
                    </span>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl mt-1">
                      {col.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/80 mt-1.5 line-clamp-2">
                      {col.description}
                    </p>
                  </div>

                  <span className="w-10 h-10 rounded-full bg-white text-[#141413] group-hover:bg-[#C85A32] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <ArrowUpRight className="w-5 h-5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
