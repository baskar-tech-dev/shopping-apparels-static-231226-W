import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '../../components/common/Container';
import { STYLE_JOURNAL_LOOKS } from '../../data/editorial';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatters';

export function StyleJournalSection() {
  const { products } = useStore();

  return (
    <section className="py-16 sm:py-24 bg-[#F7F5F0] border-b border-[#DDD7CB]">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono-spec text-[11px] uppercase tracking-widest text-[#C85A32] mb-2">
              Outfit Architecture
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#141413]">
              The Style Journal
            </h2>
          </div>
          <p className="text-sm text-[#5C5A55] max-w-md">
            Curated garment pairings across tees, hoodies, polos, and track pants—shop the complete look directly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STYLE_JOURNAL_LOOKS.map((look) => {
            const linkedProducts = look.productIds
              .map((id) => products.find((p) => p.id === id))
              .filter(Boolean);

            return (
              <article
                key={look.id}
                className="flex flex-col rounded-3xl bg-white border border-[#DDD7CB] overflow-hidden group"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#E6E1D6]">
                  <img
                    src={look.image}
                    alt={look.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 text-[#141413] font-mono-spec text-[10px] uppercase tracking-wider">
                    {look.season}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <h3 className="font-display font-bold text-xl text-[#141413]">
                      {look.title}
                    </h3>
                    <p className="text-sm text-[#5C5A55] mt-1.5 leading-relaxed">
                      {look.description}
                    </p>
                  </div>

                  {/* Linked Garments in the Look */}
                  <div className="space-y-2 pt-3 border-t border-[#EFECE4]">
                    <p className="font-mono-spec text-[10px] uppercase tracking-wider text-[#5C5A55]">
                      Featured Pieces
                    </p>
                    {linkedProducts.map((prod) => (
                      <Link
                        key={prod.id}
                        to={`/product/${prod.slug}`}
                        className="flex items-center justify-between gap-2 p-2 rounded-xl hover:bg-[#F7F5F0] transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={prod.images[0]}
                            alt={prod.name}
                            className="w-9 h-10 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-[#141413] truncate">
                              {prod.name}
                            </p>
                            <p className="text-[11px] text-[#5C5A55]">
                              {formatPrice(prod.retailPrice)}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#5C5A55] shrink-0" />
                      </Link>
                    ))}
                  </div>

                  <Link
                    to={look.shopPath}
                    className="w-full py-2.5 rounded-full bg-[#EFECE4] hover:bg-[#141413] hover:text-[#F7F5F0] text-[#141413] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>Shop the Look</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
