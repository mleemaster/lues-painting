/*
  Testimonials carousel — horizontal scroll cards with dark theme,
  gold star ratings, and painting/handyman client details.
*/
"use client";

import { useRef, useState, useCallback, useEffect } from "react";

const testimonials = [
  {
    id: 1,
    name: "Sarah & Mike Thompson",
    project: "Whole-Home Interior Paint",
    quote:
      "Kevin and his team transformed our entire first floor. They were meticulous with the taping, covered every piece of furniture, and the color matching was spot-on. Our home feels brand new.",
    stars: 5,
  },
  {
    id: 2,
    name: "James Rodriguez",
    project: "Exterior House Painting",
    quote:
      "We got three quotes and Kevin's was the most reasonable by far — but the quality was top-notch. He power-washed everything first, repaired some rotted trim, and the paint job has held up beautifully.",
    stars: 5,
  },
  {
    id: 3,
    name: "Angela & David Park",
    project: "Kitchen Cabinet Refinish",
    quote:
      "Instead of replacing our dated oak cabinets, Kevin refinished them in a modern white. Saved us thousands and they look like brand new custom cabinets. Couldn't be happier.",
    stars: 5,
  },
  {
    id: 4,
    name: "Patricia Nguyen",
    project: "Handyman Repairs",
    quote:
      "I had a long list of small repairs — leaky faucet, squeaky doors, drywall patches, shelf mounting. Kevin knocked them all out in one visit. So nice to finally have everything working right.",
    stars: 5,
  },
  {
    id: 5,
    name: "The Martinez Family",
    project: "Deck Staining & Repair",
    quote:
      "Our deck was in rough shape after years of neglect. Kevin replaced a few boards, sanded everything down, and applied a gorgeous stain. It's become our favorite hangout spot again.",
    stars: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="currentColor"
          className="text-gold-500"
        >
          <path d="M7 1l1.76 3.57 3.94.57-2.85 2.78.67 3.93L7 10.27l-3.52 1.58.67-3.93L1.3 5.14l3.94-.57z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const getCards = useCallback(() => {
    const container = scrollRef.current;
    if (!container) return [];
    return Array.from(container.querySelectorAll<HTMLElement>("[data-index]"));
  }, []);

  const scrollTo = useCallback(
    (index: number) => {
      const container = scrollRef.current;
      const cards = getCards();
      if (!container || !cards[index]) return;

      const card = cards[index];
      const containerRect = container.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      const scrollLeft =
        card.offsetLeft -
        container.offsetLeft -
        containerRect.width / 2 +
        cardRect.width / 2;

      container.scrollTo({ left: scrollLeft, behavior: "smooth" });
    },
    [getCards]
  );

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const onScroll = () => {
      const cards = getCards();
      if (!cards.length) return;

      const containerCenter =
        container.scrollLeft + container.offsetWidth / 2;

      let closest = 0;
      let minDist = Infinity;
      cards.forEach((card, i) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const dist = Math.abs(containerCenter - cardCenter);
        if (dist < minDist) {
          minDist = dist;
          closest = i;
        }
      });

      setActiveIndex(closest);
    };

    container.addEventListener("scroll", onScroll, { passive: true });
    return () => container.removeEventListener("scroll", onScroll);
  }, [getCards]);

  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <h2 className="text-3xl md:text-4xl font-light tracking-tight text-center mb-4 text-white">
          What Our Clients Say
        </h2>
        <p className="text-gold-500/60 text-center max-w-lg mx-auto">
          Real stories from homeowners who trusted us with their projects.
        </p>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto snap-x snap-proximity scroll-smooth pb-4 no-scrollbar"
        style={{ paddingInline: "max(1.5rem, calc(50vw - 250px))" }}
      >
        {testimonials.map((t, i) => (
          <div
            key={t.id}
            data-index={i}
            className="flex-none w-[min(500px,85vw)] snap-center"
          >
            <div className="h-full bg-dark-800/50 border border-dark-700/40 rounded-2xl p-8 md:p-10 flex flex-col justify-between">
              <div>
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                  fill="none"
                  className="text-gold-500/30 mb-6"
                >
                  <path
                    d="M10.5 18.5C10.5 21.54 8.04 24 5 24V26C9.14 26 12.5 22.64 12.5 18.5V6H4V14H10.5V18.5ZM25.5 18.5C25.5 21.54 23.04 24 20 24V26C24.14 26 27.5 22.64 27.5 18.5V6H19V14H25.5V18.5Z"
                    fill="currentColor"
                  />
                </svg>
                <p className="text-gold-200/60 leading-relaxed mb-8">
                  {t.quote}
                </p>
              </div>
              <div>
                <Stars count={t.stars} />
                <div className="mt-4">
                  <p className="text-sm font-medium text-white">
                    {t.name}
                  </p>
                  <p className="text-xs text-gold-500/40 mt-0.5">
                    {t.project}
                  </p>
                </div>
              </div>
            </div>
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
            <path
              d="M8.5 3L4.5 7L8.5 11"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              aria-label={`Go to testimonial ${i + 1}`}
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
            scrollTo(Math.min(testimonials.length - 1, activeIndex + 1))
          }
          className="w-9 h-9 rounded-full border border-gold-500/30 flex items-center justify-center text-gold-500/60 hover:text-gold-400 hover:border-gold-500/60 transition-colors"
          aria-label="Next"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M5.5 3L9.5 7L5.5 11"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </section>
  );
}
