import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Shirt, ShieldCheck, Sparkles } from 'lucide-react';
import { Container } from '../../components/common/Container';

/**
 * SECTION 05: 50/50 SPLIT — "FEEL THE FABRIC" + "PREMIUM QUALITY / All Day Comfort."
 */
export function MaterialExperienceSection() {
  return (
    <section className="bg-[#FFFFFF] border-b border-[#E4E7EC]">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left 50%: Midnight Navy/Indigo Tactile Cotton Panel */}
        <div className="relative min-h-[300px] sm:min-h-[340px] bg-[#101426] text-white overflow-hidden flex items-center">
          <img
            src="/assets/campaigns/fabric-cotton-macro.jpg"
            alt="Close-up combed cotton texture"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover opacity-55 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#101426]/95 via-[#101426]/80 to-[#087CF0]/30" />

          <div className="relative z-10 w-full px-6 sm:px-10 lg:px-14 py-10 flex items-center justify-between gap-6">
            <div className="space-y-4 max-w-sm">
              <h2 className="font-display uppercase text-3xl sm:text-4xl leading-[0.95] tracking-wide">
                FEEL THE
                <br />
                DIFFERENCE.
              </h2>
              <p className="text-sm text-white/80">
                Combed cotton, loopback French terry, and 420 GSM brushed fleece engineered to hold shape.
              </p>
              <Link
                to="/shop?fabric=Cotton"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 border border-white/35 hover:bg-white hover:text-[#101426] text-xs font-semibold transition-colors"
              >
                <span>Learn More</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Circular 100% COTTON Badge */}
            <div className="hidden sm:flex w-28 h-28 rounded-full border border-[#00C6F7]/60 bg-[#101426]/80 backdrop-blur-xs flex-col items-center justify-center text-center shrink-0 shadow-lg">
              <Sparkles className="w-6 h-6 text-[#00C6F7] mb-1" />
              <span className="font-mono-spec text-[10px] uppercase tracking-widest text-white font-semibold">
                100% COTTON
              </span>
            </div>
          </div>
        </div>

        {/* Right 50%: Soft Surface "PREMIUM QUALITY / All Day Comfort." + Folded Stack */}
        <div className="bg-[#F5F6FA] px-6 sm:px-10 lg:px-12 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-4 max-w-sm">
            <div>
              <span className="font-mono-spec text-[11px] uppercase tracking-[0.22em] text-[#6B35DB] font-bold block">
                PREMIUM QUALITY
              </span>
              <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-[#101426] mt-1">
                All Day Comfort.
              </h2>
              <p className="text-xs sm:text-sm text-[#667085] mt-1.5 leading-relaxed">
                Crafted with the finest cotton for unmatched softness and durability.
              </p>
            </div>

            <div className="grid grid-cols-4 gap-3 pt-2 text-center">
              <div className="flex flex-col items-center gap-1">
                <Sparkles className="w-4 h-4 text-[#6B35DB]" />
                <span className="text-[10px] font-medium text-[#667085]">100% Cotton</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Layers className="w-4 h-4 text-[#087CF0]" />
                <span className="text-[10px] font-medium text-[#667085]">180+ GSM</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Shirt className="w-4 h-4 text-[#F22A91]" />
                <span className="text-[10px] font-medium text-[#667085]">Perfect Fit</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-[#101426]" />
                <span className="text-[10px] font-medium text-[#667085]">Long Lasting</span>
              </div>
            </div>
          </div>

          <div className="w-full sm:w-44 lg:w-52 aspect-[4/3] rounded-2xl overflow-hidden bg-white border border-[#E4E7EC] shrink-0 shadow-sm">
            <img
              src="/assets/campaigns/wholesale-folded-stack.jpg"
              alt="Neatly folded cotton T-shirts"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
