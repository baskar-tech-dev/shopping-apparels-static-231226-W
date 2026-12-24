import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '../../components/common/Container';

/**
 * SECTION 03: THE COLOUR MOOD
 * Large left-side editorial photography panel with warm ivory and soft lavender accents.
 */
export function ColourMoodSection() {
  return (
    <section className="py-12 sm:py-20 bg-[#FAF7F2]">
      <Container>
        <div className="rounded-[2rem] bg-[#DFD5EC] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Left Large Editorial Photography */}
          <div className="lg:col-span-7 relative aspect-[4/4] sm:aspect-[16/11] lg:aspect-[5/4] overflow-hidden bg-[#CFC2E0]">
            <img
              src="/assets/campaigns/colour-mood-lavender.jpg"
              alt="Young Indian woman in vibrant purple oversized T-shirt"
              loading="lazy"
              className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#3B2654]/35 via-transparent to-transparent" />
          </div>

          {/* Right Editorial Copy */}
          <div className="lg:col-span-5 p-8 sm:p-12 lg:p-14 space-y-6 text-[#141414]">
            <span className="font-mono-spec text-xs uppercase tracking-[0.22em] text-[#4E3B68] font-semibold block">
              02. THE COLOUR MOOD
            </span>

            <h2 className="font-display uppercase text-5xl sm:text-6xl leading-[0.9] tracking-wide">
              COLOUR
              <br />
              MOOD
            </h2>

            <p className="text-base sm:text-lg text-[#2E2738] max-w-sm leading-relaxed">
              Find your vibe in every shade.
            </p>

            <div className="pt-2">
              <Link
                to="/shop?color=Navy,Green,Blue,Beige"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#141414] text-[#FAF7F2] hover:bg-[#C9A45C] hover:text-[#141414] text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <span>Explore Colours</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
