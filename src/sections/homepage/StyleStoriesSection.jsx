import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '../../components/common/Container';

const COLLAGE_ITEMS = [
  {
    id: 'story-green-tee',
    title: 'Dark Green Tee',
    collection: 'Streetwear',
    image:
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=700&q=85',
    path: '/shop?collection=Streetwear',
    tilt: '-rotate-2',
  },
  {
    id: 'story-graphic-hoodie',
    title: 'Wear The Difference',
    collection: 'COLOR NOVA Campaign',
    image: '/assets/campaigns/posters/poster-wear-the-difference.jpg',
    path: '/shop?category=Hoodies',
    tilt: 'rotate-2',
    isPoster: true,
  },
  {
    id: 'story-colour-mood',
    title: 'Colour Mood Drop',
    collection: 'COLOR NOVA Campaign',
    image: '/assets/campaigns/posters/poster-colour-mood-drop.jpg',
    path: '/shop?collection=Streetwear',
    tilt: '-rotate-1',
    isPoster: true,
  },
  {
    id: 'story-shorts',
    title: 'Utility Shorts',
    collection: 'Everyday Wear',
    image:
      'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=700&q=85',
    path: '/shop?category=Shorts',
    tilt: 'rotate-3',
  },
];

/**
 * SECTION 06: CURATED COLLECTIONS / STYLE STORIES
 * Asymmetric tilted editorial collage with handwritten accent and horizontal mobile swipe.
 */
export function StyleStoriesSection() {
  return (
    <section id="style-stories" className="py-16 sm:py-24 bg-[#FAF7F2] border-b border-[#E2DDD2] overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Side Editorial Copy */}
          <div className="lg:col-span-4 space-y-5">
            <span className="font-mono-spec text-xs uppercase tracking-[0.22em] text-[#C9A45C] font-semibold block">
              05. CURATED COLLECTIONS
            </span>

            <h2 className="font-display uppercase text-5xl sm:text-6xl leading-[0.9] text-[#141414]">
              STYLE
              <br />
              STORIES
            </h2>

            <p className="text-base text-[#5B5750] max-w-xs leading-relaxed">
              Discover looks, not just products.
            </p>

            <div className="pt-2">
              <Link
                to="/collections"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#141414] text-[#FAF7F2] hover:bg-[#C9A45C] hover:text-[#141414] text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <span>Explore Collections</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <p className="font-handwritten text-3xl sm:text-4xl text-[#C9A45C] leading-[0.95] pt-3">
              More Styles
              <br />
              Await...
            </p>
          </div>

          {/* Right Side Tilted Collage (Horizontal Swipe on Mobile) */}
          <div className="lg:col-span-8">
            <div className="flex lg:grid lg:grid-cols-2 gap-5 overflow-x-auto no-scrollbar py-4 px-1 snap-x snap-mandatory lg:snap-none">
              {COLLAGE_ITEMS.map((item) => (
                <Link
                  key={item.id}
                  to={item.path}
                  className={`group shrink-0 w-[230px] sm:w-[260px] lg:w-auto snap-center rounded-3xl overflow-hidden bg-white p-2.5 border border-[#E2DDD2] shadow-md hover:shadow-xl transition-all duration-300 lg:${item.tilt} hover:rotate-0`}
                >
                  <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-[#F3EFE6] relative">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white flex items-end justify-between gap-2">
                      <div>
                        <span className="font-mono-spec text-[10px] uppercase tracking-widest text-[#DEC07C]">
                          {item.collection}
                        </span>
                        <h3 className="font-display uppercase text-xl tracking-wide leading-tight">
                          {item.title}
                        </h3>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#DEC07C] shrink-0" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
