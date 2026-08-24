import { useState, useEffect, useCallback } from 'react';

const AUTO_SCROLL_MS = 4000;

/**
 * Homepage hero slider. Accepts slides from a parent (Home.jsx fetches from
 * Supabase). If no slides are passed, renders a skeleton placeholder.
 * All existing animation (auto-scroll, dots, prev/next) is preserved.
 *
 * @param {{ slides: SliderSlide[] }} props
 */
function HeroSlider({ slides = [] }) {
  const [index, setIndex] = useState(0);

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % Math.max(slides.length, 1));
  }, [slides.length]);

  const goPrev = () => {
    setIndex((i) => (i - 1 + Math.max(slides.length, 1)) % Math.max(slides.length, 1));
  };

  // Reset to first slide whenever the slide list changes (e.g. live reload)
  useEffect(() => {
    setIndex(0);
  }, [slides.length]);

  useEffect(() => {
    if (slides.length < 2) return; // no need to auto-scroll for 0 or 1 slides
    const id = setInterval(goNext, AUTO_SCROLL_MS);
    return () => clearInterval(id);
  }, [goNext, slides.length]);

  // ── Skeleton while slides haven't loaded yet ──────────────────────────────
  if (slides.length === 0) {
    return (
      <div className="relative w-full bg-gray-100 aspect-[16/9] sm:aspect-[21/9] md:aspect-[21/8] animate-pulse" />
    );
  }

  const current = slides[index];

  return (
    <div className="relative w-full overflow-hidden bg-gray-100">
      {/* ── Slide track ────────────────────────────────────────────────── */}
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((slide) => (
          <div key={slide.id} className="relative w-full flex-shrink-0">
            <img
              src={slide.cloudinary_url}
              alt="Promo banner"
              className="w-full aspect-[16/9] sm:aspect-[21/9] md:aspect-[21/8] object-cover object-top"
              draggable={false}
            />
          </div>
        ))}
      </div>

      {/* ── Prev button ────────────────────────────────────────────────── */}
      {slides.length > 1 && (
        <button
          onClick={goPrev}
          aria-label="Previous slide"
          className="hidden sm:flex absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 items-center justify-center rounded-full bg-white/80 hover:bg-white text-gray-800 shadow-md backdrop-blur-sm transition-colors"
        >
          <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      )}

      {/* ── Next button ────────────────────────────────────────────────── */}
      {slides.length > 1 && (
        <button
          onClick={goNext}
          aria-label="Next slide"
          className="hidden sm:flex absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 items-center justify-center rounded-full bg-white/80 hover:bg-white text-gray-800 shadow-md backdrop-blur-sm transition-colors"
        >
          <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      )}

      {/* ── Dot indicators ─────────────────────────────────────────────── */}
      {slides.length > 1 && (
        <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? 'w-6 bg-white' : 'w-1.5 bg-white/60 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default HeroSlider;
