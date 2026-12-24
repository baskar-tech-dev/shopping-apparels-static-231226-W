import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '../../components/common/Container';
import { RevealSection } from '../../components/common/RevealSection';
import { STYLE_GALLERY_ITEMS } from '../../config/homepage.config';

/**
 * SECTION 13: SOCIAL MEDIA / STYLE GALLERY — "Style It. Share It. Be Color Nova."
 */
export function CommunityGallerySection() {
  return (
    <section
      id="style-gallery"
      className="py-14 sm:py-20 bg-[#FFFFFF]"
    >
      <Container>
        <RevealSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-2">
            <span className="font-mono-spec text-[11px] uppercase tracking-[0.22em] text-[#087CF0] font-bold block">
              STYLE GALLERY
            </span>
            <h2 className="font-sans font-extrabold text-3xl sm:text-4xl leading-[1.05] text-[#101426]">
              Style It. Share It. Be Color Nova.
            </h2>
            <p className="text-sm text-[#667085] max-w-md leading-relaxed">
              Campaign visuals and product styling inspiration from the Color Nova catalog.
            </p>
          </div>
          <Link
            to="/shop"
            className="text-xs font-bold text-[#101426] border-b border-[#101426] pb-0.5 hover:text-[#6B35DB] hover:border-[#6B35DB] transition-colors w-fit shrink-0"
          >
            Shop the Gallery
          </Link>
        </RevealSection>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {STYLE_GALLERY_ITEMS.map((item, idx) => (
            <RevealSection key={item.id} delay={idx * 0.03}>
              <Link
                to={item.to}
                className="group relative block aspect-[3/4] rounded-2xl overflow-hidden bg-[#F5F6FA] border border-[#E4E7EC]"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101426]/80 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2 text-white">
                  <span className="text-[11px] font-semibold leading-tight line-clamp-2">
                    {item.label}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[#00C6F7]" />
                </div>
              </Link>
            </RevealSection>
          ))}
        </div>
      </Container>
    </section>
  );
}
