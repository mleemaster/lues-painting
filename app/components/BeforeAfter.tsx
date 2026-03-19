/*
  Before & After section — horizontal scroll carousel of comparison sliders
  for painting transformations. Dark theme with gold accents.
*/
"use client";

import Image from "next/image";
import { useRef, useState, useCallback, useEffect } from "react";

const transformations = [
  {
    id: 1,
    title: "Living Room Refresh",
    before:
      "https://images.pexels.com/photos/7031406/pexels-photo-7031406.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=2",
    after:
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=2",
  },
  {
    id: 2,
    title: "Exterior Makeover",
    before:
      "https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=2",
    after:
      "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=2",
  },
  {
    id: 3,
    title: "Kitchen Cabinet Repaint",
    before:
      "https://images.pexels.com/photos/3935350/pexels-photo-3935350.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=2",
    after:
      "https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=2",
  },
];

function ComparisonSlider({
  before,
  after,
  title,
}: {
  before: string;
  after: string;
  title: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const isDragging = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setPosition(pct);
  }, []);

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      isDragging.current = true;
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
      updatePosition(e.clientX);
    },
    [updatePosition]
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!isDragging.current) return;
      updatePosition(e.clientX);
    },
    [updatePosition]
  );

  const onPointerUp = useCallback(() => {
    isDragging.current = false;
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleTouch = (e: TouchEvent) => {
      if (isDragging.current) e.preventDefault();
    };

    container.addEventListener("touchmove", handleTouch, { passive: false });
    return () => container.removeEventListener("touchmove", handleTouch);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl cursor-col-resize select-none"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
    >
      <Image
        src={before}
        alt={`${title} — before`}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 85vw, 75vw"
      />

      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 0 0 ${position}%)` }}
      >
        <Image
          src={after}
          alt={`${title} — after`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 85vw, 75vw"
        />
      </div>

      <span className="absolute top-4 left-4 z-10 bg-dark-800/90 text-white text-xs font-medium px-3 py-1 rounded-full tracking-wide uppercase pointer-events-none">
        Before
      </span>
      <span className="absolute top-4 right-4 z-10 bg-gold-600 text-white text-xs font-medium px-3 py-1 rounded-full tracking-wide uppercase pointer-events-none">
        After
      </span>

      <div
        className="absolute top-0 bottom-0 z-20 pointer-events-none"
        style={{ left: `${position}%` }}
      >
        <div className="absolute inset-y-0 -translate-x-1/2 w-0.5 bg-white shadow-sm" />
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center pointer-events-auto">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className="text-gold-600"
          >
            <path
              d="M4 8L1 5M4 8L1 11M4 8H12M12 8L15 5M12 8L15 11"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function BeforeAfter() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(1);
  const hasScrolledToCenter = useRef(false);

  const scrollTo = useCallback((index: number) => {
    const container = scrollRef.current;
    if (!container) return;
    const cards = container.children;
    if (cards[index]) {
      (cards[index] as HTMLElement).scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, []);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container || hasScrolledToCenter.current) return;
    hasScrolledToCenter.current = true;

    const middleCard = container.children[1] as HTMLElement | undefined;
    if (middleCard) {
      const containerRect = container.getBoundingClientRect();
      const scrollLeft =
        middleCard.offsetLeft -
        container.offsetLeft -
        containerRect.width / 2 +
        middleCard.offsetWidth / 2;
      container.scrollLeft = scrollLeft;
    }
  }, []);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(
              (entry.target as HTMLElement).dataset.index
            );
            if (!isNaN(index)) setActiveIndex(index);
          }
        });
      },
      { root: container, threshold: 0.6 }
    );

    Array.from(container.children).forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="transformations" className="py-24 md:py-32 bg-dark-900/50">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <h2 className="text-3xl md:text-4xl font-light tracking-tight text-center mb-4 text-white">
          Transformations
        </h2>
        <p className="text-gold-500/60 text-center max-w-lg mx-auto">
          Drag the slider to reveal. Scroll sideways to explore.
        </p>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth px-[8vw] pb-4 no-scrollbar"
      >
        {transformations.map((item, i) => (
          <div
            key={item.id}
            data-index={i}
            className="flex-none w-[85vw] md:w-[75vw] lg:w-[60vw] snap-center"
          >
            <h3 className="text-lg font-medium text-center mb-4 text-gold-300">
              {item.title}
            </h3>
            <ComparisonSlider
              before={item.before}
              after={item.after}
              title={item.title}
            />
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center gap-4 mt-8">
        <button
          onClick={() => scrollTo(Math.max(0, activeIndex - 1))}
          className="w-9 h-9 rounded-full border border-gold-500/30 flex items-center justify-center text-gold-500/60 hover:text-gold-400 hover:border-gold-500/60 transition-colors"
          aria-label="Previous"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M8.5 3L4.5 7L8.5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="flex gap-2">
          {transformations.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === activeIndex
                  ? "w-6 bg-gold-500"
                  : "w-2 bg-dark-600 hover:bg-dark-500"
              }`}
            />
          ))}
        </div>

        <button
          onClick={() =>
            scrollTo(Math.min(transformations.length - 1, activeIndex + 1))
          }
          className="w-9 h-9 rounded-full border border-gold-500/30 flex items-center justify-center text-gold-500/60 hover:text-gold-400 hover:border-gold-500/60 transition-colors"
          aria-label="Next"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M5.5 3L9.5 7L5.5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </section>
  );
}
