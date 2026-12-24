import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '../../components/common/Container';

const FIT_OPTIONS = [
  { id: 'Regular', label: 'Regular', desc: 'Clean everyday shoulder & straight hem' },
  { id: 'Oversized', label: 'Oversized', desc: 'Dropped shoulder & boxy drape' },
  { id: 'Slim', label: 'Slim', desc: 'Contoured body line & tailored trim' },
  { id: 'Relaxed', label: 'Relaxed', desc: 'Eased room for effortless movement' },
];

/**
 * SECTION 05: PERFECT FIT
 * Horizontal warm beige panel with vertical fit selector and model in black oversized T-shirt.
 */
export function FitFinderSection() {
  const [selectedFit, setSelectedFit] = useState('Oversized');
  const active = FIT_OPTIONS.find((f) => f.id === selectedFit) || FIT_OPTIONS[1];

  return (
    <section className="py-12 sm:py-16 bg-[#FAF7F2]">
      <Container>
        <div className="rounded-[2rem] bg-[#EBE4D8] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Left Copy & Vertical Selector */}
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 grid grid-cols-1 sm:grid-cols-12 gap-8 items-center">
            <div className="sm:col-span-6 space-y-5">
              <span className="font-mono-spec text-xs uppercase tracking-[0.22em] text-[#5B5750] font-semibold block">
                04. PERFECT FIT
              </span>

              <h2 className="font-display uppercase text-5xl sm:text-6xl leading-[0.9] text-[#141414]">
                PERFECT
                <br />
                FIT
              </h2>

              <p className="text-base text-[#5B5750] leading-relaxed">
                For every mood. For every you.
              </p>

              <Link
                to={`/shop?fit=${encodeURIComponent(active.id)}`}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#141414] text-[#FAF7F2] hover:bg-[#C9A45C] hover:text-[#141414] text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <span>Find Your Fit</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Vertical Fit Selector */}
            <div className="sm:col-span-6 flex flex-col gap-2">
              {FIT_OPTIONS.map((opt) => {
                const isSelected = opt.id === selectedFit;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedFit(opt.id)}
                    className={`w-full px-4 py-3 rounded-2xl border text-left transition-all flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-[#141414] text-[#FAF7F2] border-[#141414] shadow-md'
                        : 'bg-[#FAF7F2]/80 text-[#141414] border-[#D8D0C2] hover:border-[#141414]'
                    }`}
                  >
                    <div>
                      <p className="font-display uppercase tracking-wide text-lg leading-none">
                        {opt.label}
                      </p>
                      <p
                        className={`text-[11px] mt-1 ${
                          isSelected ? 'text-[#FAF7F2]/75' : 'text-[#5B5750]'
                        }`}
                      >
                        {opt.desc}
                      </p>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 ${
                        isSelected ? 'text-[#C9A45C]' : 'text-[#5B5750]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Model Visual */}
          <div className="lg:col-span-5 relative aspect-[4/4] sm:aspect-[16/10] lg:aspect-[4/5] overflow-hidden bg-[#D9D0C1]">
            <img
              src="https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=950&q=85"
              alt="Fashion model wearing black oversized T-shirt"
              loading="lazy"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
