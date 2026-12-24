import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '../../components/common/Container';
import { RevealSection } from '../../components/common/RevealSection';
import { FEATURED_CAMPAIGN } from '../../config/homepage.config';

/**
 * SECTION 06: FEATURED COLLECTION / EDITORIAL CAMPAIGN
 */
export function FeaturedCampaignSection() {
  return (
    <section
      id="featured-campaign"
      className="relative bg-[#101426] text-white overflow-hidden border-b border-white/10"
    >
      <img
        src={FEATURED_CAMPAIGN.image}
        alt={FEATURED_CAMPAIGN.alt}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#101426]/95 via-[#101426]/75 to-[#6B35DB]/30" />

      <Container className="relative z-10 py-16 sm:py-24 lg:py-28">
        <RevealSection className="max-w-2xl space-y-5">
          <div className="inline-flex items-center gap-2">
            <span className="h-[2px] w-8 bg-gradient-brand rounded-full" aria-hidden="true" />
            <span className="font-mono-spec text-[11px] uppercase tracking-[0.22em] text-[#00C6F7] font-bold">
              {FEATURED_CAMPAIGN.eyebrow}
            </span>
          </div>

          <h2 className="font-display uppercase text-4xl sm:text-5xl lg:text-6xl leading-[0.95] tracking-wide">
            {FEATURED_CAMPAIGN.title}
          </h2>

          <p className="text-sm sm:text-base text-white/80 max-w-lg leading-relaxed">
            {FEATURED_CAMPAIGN.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to={FEATURED_CAMPAIGN.primaryCta.to}
              className="btn-brand-primary inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold shadow-lg"
            >
              <span>{FEATURED_CAMPAIGN.primaryCta.label}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to={FEATURED_CAMPAIGN.secondaryCta.to}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/35 bg-white/10 hover:bg-white hover:text-[#101426] text-xs sm:text-sm font-semibold transition-colors"
            >
              <span>{FEATURED_CAMPAIGN.secondaryCta.label}</span>
            </Link>
          </div>
        </RevealSection>
      </Container>
    </section>
  );
}
