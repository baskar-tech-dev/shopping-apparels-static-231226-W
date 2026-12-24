import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '../components/common/Container';
import { usePageMeta } from '../hooks/usePageMeta';
import { COLLECTIONS } from '../data/collections';

export function CollectionsPage() {
  usePageMeta({
    title: 'Studio Collections | Color Nova',
    description:
      'Explore Color Nova fabric-driven apparel capsules, from 240 GSM everyday essentials to 420 GSM streetwear fleece.',
    image: '/assets/campaigns/hero-editorial.jpg',
    imageAlt: 'Color Nova studio apparel collections',
    path: '/collections',
  });

  return (
    <div className="bg-[#F5F6FA] min-h-screen py-12 sm:py-16">
      <Container>
        <div className="max-w-2xl mb-10">
          <p className="font-mono-spec text-xs uppercase tracking-widest text-[#6B35DB] mb-2">
            Seasonal &amp; Core Capsules
          </p>
          <h1 className="font-display uppercase tracking-wide text-3xl sm:text-5xl text-[#101426]">
            Studio Collections
          </h1>
          <p className="text-sm sm:text-base text-[#667085] mt-3">
            Explore our fabric-driven apparel capsules, from 240 GSM everyday essentials to 420 GSM streetwear fleece.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COLLECTIONS.map((col) => (
            <Link
              key={col.id}
              to={col.shopPath}
              className="group rounded-3xl overflow-hidden bg-white border border-[#E4E7EC] flex flex-col hover:border-[#6B35DB] transition-colors shadow-2xs"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#F5F6FA]">
                <img
                  src={col.image}
                  alt={col.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <span className="font-mono-spec text-[11px] uppercase text-[#087CF0]">
                    {col.subtitle}
                  </span>
                  <h2 className="font-sans font-bold text-2xl text-[#101426] mt-1">
                    {col.title}
                  </h2>
                  <p className="text-sm text-[#667085] mt-2 leading-relaxed">
                    {col.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101426] group-hover:text-[#6B35DB]">
                  <span>Shop Collection</span>
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
