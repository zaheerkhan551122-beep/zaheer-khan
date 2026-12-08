import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export interface SlideItem {
  src: string;
  alt: string;
}

interface ShowcaseSliderProps {
  slides: SlideItem[];
}

export const ShowcaseSlider: React.FC<ShowcaseSliderProps> = ({ slides }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [failedSlides, setFailedSlides] = useState<Record<number, boolean>>({});
  const touchStartX = useRef<number | null>(null);

  const total = slides.length;

  useEffect(() => {
    if (total <= 1 || isPaused || hasInteracted) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [total, isPaused, hasInteracted]);

  const goToPrevious = () => {
    setHasInteracted(true);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goToNext = () => {
    setHasInteracted(true);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const selectSlide = (index: number) => {
    setHasInteracted(true);
    setActiveIndex(index);
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(deltaX) < 40) return;
    if (deltaX < 0) {
      goToNext();
    } else {
      goToPrevious();
    }
  };

  return (
    <div
      className="space-y-2.5"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Noor Lights and Decorating ki tasveerein"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-100 select-none"
      >
        <div
          className={`flex h-full w-full transition-transform duration-300 ease-out motion-reduce:transition-none ${
            activeIndex === 0 ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {slides.map((slide, index) => (
            <div key={slide.src} className="w-full h-full shrink-0">
              {failedSlides[index] ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-neutral-100 text-neutral-800">
                  <Sparkles className="w-8 h-8 mb-2 text-neutral-700" aria-hidden="true" />
                  <p className="text-sm font-semibold">Noor Lights and Decorating</p>
                  <p className="text-xs text-neutral-600 mt-1">
                    Shadi, ghar lighting aur stage sajawat
                  </p>
                </div>
              ) : (
                <img
                  src={slide.src}
                  alt={slide.alt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedSlides((prev) => ({ ...prev, [index]: true }))
                  }
                  className="w-full h-full object-cover"
                />
              )}
            </div>
          ))}
        </div>

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={goToPrevious}
              aria-label="Pichli tasveer"
              className="absolute left-3 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] rounded-full bg-white/90 text-neutral-950 border border-neutral-200 shadow-sm hover:bg-white active:scale-95 transition-all flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Agli tasveer"
              className="absolute right-3 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] rounded-full bg-white/90 text-neutral-950 border border-neutral-200 shadow-sm hover:bg-white active:scale-95 transition-all flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {total > 1 && (
        <div className="flex items-center justify-between gap-4">
          <span className="text-xs font-medium text-neutral-500 tabular-nums">
            Tasveer {activeIndex + 1} / {total}
          </span>
          <div className="flex items-center gap-2" role="tablist" aria-label="Tasveer chunein">
            {slides.map((slide, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={slide.src}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Tasveer ${index + 1} dekhein`}
                  onClick={() => selectSlide(index)}
                  className="min-h-[36px] px-1.5 flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 rounded"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all ${
                      isSelected ? 'w-7 bg-neutral-950' : 'w-4 bg-neutral-300 hover:bg-neutral-500'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
