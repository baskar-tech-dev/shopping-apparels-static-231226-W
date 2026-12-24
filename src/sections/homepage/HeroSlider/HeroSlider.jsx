import React, { useState, useEffect, useRef, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Container } from '../../../components/common/Container';
import { useStore } from '../../../context/StoreContext';
import { HERO_AUTOPLAY_MS, HERO_SLIDES } from './heroSlides.config';
import { HeroProgressBar } from './components/HeroProgressBar';
import { HeroControls } from './components/HeroControls';
import { Slide01ShoppingAddiction } from './components/slides/Slide01ShoppingAddiction';
import { Slide02EditorialLook } from './components/slides/Slide02EditorialLook';
import { Slide03ProductDrop } from './components/slides/Slide03ProductDrop';
import { Slide04CustomWholesale } from './components/slides/Slide04CustomWholesale';
import { Slide05EverydayComfort } from './components/slides/Slide05EverydayComfort';
import './HeroSlider.css';

const SLIDE_COMPONENTS = [
  Slide01ShoppingAddiction,
  Slide02EditorialLook,
  Slide03ProductDrop,
  Slide04CustomWholesale,
  Slide05EverydayComfort,
];

export function HeroSlider() {
  const { products } = useStore();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(
    typeof document !== 'undefined' ? document.hidden : false
  );

  const lockRef = useRef(false);
  const dragRef = useRef({ active: false, startX: 0, deltaX: 0 });

  const goToSlide = useCallback((nextIdx) => {
    if (lockRef.current) return;
    lockRef.current = true;
    setActiveIndex(((nextIdx % HERO_SLIDES.length) + HERO_SLIDES.length) % HERO_SLIDES.length);
    setTimeout(() => {
      lockRef.current = false;
    }, 550);
  }, []);

  const handleNext = useCallback(() => goToSlide(activeIndex + 1), [activeIndex, goToSlide]);
  const handlePrev = useCallback(() => goToSlide(activeIndex - 1), [activeIndex, goToSlide]);

  // Pause autoplay when browser tab is inactive
  useEffect(() => {
    const onVisibilityChange = () => setIsTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  // Autoplay progression (6s per slide)
  useEffect(() => {
    if (isPaused || isTabHidden) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, HERO_AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [isPaused, isTabHidden, activeIndex]);

  const handlePointerDown = (e) => {
    if (e.target.closest('a, button')) return;
    dragRef.current = { active: true, startX: e.clientX, deltaX: 0 };
    setIsPaused(true);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    dragRef.current.deltaX = e.clientX - dragRef.current.startX;
  };

  const handlePointerUp = () => {
    if (!dragRef.current.active) return;
    const dx = dragRef.current.deltaX;
    dragRef.current.active = false;
    if (Math.abs(dx) > 45) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
    setIsPaused(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  const currentSlide = HERO_SLIDES[activeIndex];
  const ActiveSlideComponent = SLIDE_COMPONENTS[activeIndex];
  const isDarkSlide = activeIndex === 1 || activeIndex === 3;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Color Nova Featured Campaigns"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        dragRef.current.active = false;
      }}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="cn-hero-slider border-b border-[#E4E7EC] focus:outline-none"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={currentSlide.id}
          initial={{ opacity: 0.7 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0.7 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 w-full h-full min-h-0"
        >
          <ActiveSlideComponent slide={currentSlide} products={products} />
        </motion.div>
      </AnimatePresence>

      {/* Bottom Progress Indicators & Desktop Controls */}
      <div className="absolute inset-x-0 bottom-4 sm:bottom-6 z-20 pointer-events-none">
        <Container className="flex items-center justify-between gap-4">
          <div className="pointer-events-auto flex-1">
            <HeroProgressBar
              slides={HERO_SLIDES}
              activeIndex={activeIndex}
              isPaused={isPaused || isTabHidden}
              isDarkSlide={isDarkSlide}
              onSelectSlide={goToSlide}
            />
          </div>
          <div className="pointer-events-auto">
            <HeroControls
              onPrev={handlePrev}
              onNext={handleNext}
              isDarkSlide={isDarkSlide}
            />
          </div>
        </Container>
      </div>
    </section>
  );
}
