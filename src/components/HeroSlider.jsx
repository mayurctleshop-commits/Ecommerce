import { useState, useEffect, useCallback } from 'react';

// TODO: replace these placeholder images with real Mayur banners.
// A slide previously hotlinked a *different* business's own S3 asset
// (visible as "knoti" branding on the live homepage) — removed since
// displaying another company's promotional content on this storefront
// was actively wrong, not just a placeholder. These picsum.photos stock
// images are still generic placeholders and still need replacing.
const slides = [
  { id: 1, image: 'https://picsum.photos/seed/mavur-hero-1/1600/500', alt: 'Promo banner 1' },
  { id: 2, image: 'https://picsum.photos/seed/mavur-hero-2/1600/500', alt: 'Promo banner 2' },
  { id: 3, image: 'https://picsum.photos/seed/mavur-hero-3/1600/500', alt: 'Promo banner 3' },
];

const AUTO_SCROLL_MS = 4000;

function HeroSlider() {
  const [index, setIndex] = useState(0);

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % slides.length);
  }, []);

  const goPrev = () => {
    setIndex((i) => (i - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const id = setInterval(goNext, AUTO_SCROLL_MS);
    return () => clearInterval(id);
  }, [goNext]);

  return (
    <div className="relative w-full overflow-hidden bg-gray-100">
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((slide) => (
          <img
            key={slide.id}
            src={slide.image}
            alt={slide.alt}
            className="w-full flex-shrink-0 h-[220px] sm:h-[340px] md:h-[440px] object-cover"
            draggable={false}
          />
        ))}
      </div>

      {/* Prev */}
      <button
        onClick={goPrev}
        aria-label="Previous slide"
        className="hidden sm:flex absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 items-center justify-center rounded-full bg-white/80 hover:bg-white text-gray-800 shadow-md backdrop-blur-sm transition-colors"
      >
        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Next */}
      <button
        onClick={goNext}
        aria-label="Next slide"
        className="hidden sm:flex absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 items-center justify-center rounded-full bg-white/80 hover:bg-white text-gray-800 shadow-md backdrop-blur-sm transition-colors"
      >
        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots */}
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
    </div>
  );
}

export default HeroSlider;
