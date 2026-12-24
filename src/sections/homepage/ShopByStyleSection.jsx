import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '../../components/common/Container';
import { RevealSection } from '../../components/common/RevealSection';
import { STYLE_STORIES } from '../../config/homepage.config';

/**
 * SECTION 07: SHOP BY STYLE — Editorial Magazine Grid
 */
export function ShopByStyleSection() {
  return (
    <section
      id="shop-by-style"
      className="py-14 sm:py-20 bg-[#FFFFFF] border-b border-[#E4E7EC]"
    >
      <Container>
        <RevealSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-2">
            <span className="font-mono-spec text-[11px] uppercase tracking-[0.22em] text-[#6B35DB] font-bold block">
              SHOP BY STYLE
            </span>
            <h2 className="font-sans font-extrabold text-3xl sm:text-4xl leading-[1.05] text-[#101426]">
              Your Style. Your Statement.
            </h2>
            <p className="text-sm text-[#667085] max-w-md leading-relaxed">
              Curated silhouettes inspired by modern street, studio, and everyday wardrobes.
            </p>
          </div>
          <Link
            to="/collections"
            className="text-xs font-bold text-[#101426] border-b border-[#101426] pb-0.5 hover:text-[#6B35DB] hover:border-[#6B35DB] transition-colors w-fit shrink-0"
          >
            All Collections
          </Link>
        </RevealSection>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
          {STYLE_STORIES.map((story, idx) => (
            <RevealSection key={story.id} delay={idx * 0.05} className={story.span}>
              <Link
                to={story.path}
                className="group relative block h-[280px] sm:h-[340px] rounded-2xl overflow-hidden bg-[#101426]"
              >
                <img
                  src={story.image}
                  alt={story.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101426]/90 via-[#101426]/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 flex items-end justify-between gap-4 text-white">
                  <div className="space-y-1.5 max-w-md">
                    <h3 className="font-sans font-extrabold text-xl sm:text-2xl leading-tight">
                      {story.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/80 leading-relaxed line-clamp-2">
                      {story.description}
                    </p>
                  </div>
                  <span className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-xs border border-white/25 group-hover:bg-white group-hover:text-[#101426] flex items-center justify-center shrink-0 transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </RevealSection>
          ))}
        </div>
      </Container>
    </section>
  );
}
