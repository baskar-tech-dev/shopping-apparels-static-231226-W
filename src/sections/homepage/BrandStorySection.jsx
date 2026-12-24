import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '../../components/common/Container';
import { RevealSection } from '../../components/common/RevealSection';
import { BRAND_STORY } from '../../config/homepage.config';

/**
 * SECTION 12: BRAND STORY — "More Than Just Apparel."
 */
export function BrandStorySection() {
  return (
    <section
      id="brand-story"
      className="py-14 sm:py-20 bg-[#FFFFFF] border-b border-[#E4E7EC]"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <RevealSection className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2">
              <span className="h-[2px] w-8 bg-gradient-brand rounded-full" aria-hidden="true" />
              <span className="font-mono-spec text-[11px] uppercase tracking-[0.22em] text-[#6B35DB] font-bold">
                {BRAND_STORY.eyebrow}
              </span>
            </div>

            <h2 className="font-sans font-extrabold text-3xl sm:text-4xl lg:text-[42px] leading-[1.06] text-[#101426]">
              {BRAND_STORY.title}
            </h2>

            <div className="space-y-3 text-sm sm:text-base text-[#667085] leading-relaxed max-w-xl">
              {BRAND_STORY.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div className="pt-2">
              <Link
                to={BRAND_STORY.cta.to}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#101426] text-[#101426] hover:bg-[#101426] hover:text-white text-xs sm:text-sm font-bold transition-colors"
              >
                <span>{BRAND_STORY.cta.label}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </RevealSection>

          <RevealSection delay={0.08} className="lg:col-span-6">
            <div className="aspect-[4/3] sm:aspect-[16/11] rounded-3xl overflow-hidden bg-[#F5F6FA] border border-[#E4E7EC]">
              <img
                src={BRAND_STORY.image}
                alt={BRAND_STORY.alt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </RevealSection>
        </div>
      </Container>
    </section>
  );
}
