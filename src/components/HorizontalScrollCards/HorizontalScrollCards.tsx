import Image from "next/image";
import React, { useState, forwardRef, useRef, useEffect } from "react";
import { motion } from "framer-motion";

export const HorizontalScrollCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const CARD_GAP = 16;

  const cardRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [metrics, setMetrics] = useState({
    step: 0,
    maxScroll: 0,
    maxIndex: 0,
  });

  useEffect(() => {
    const card = cardRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!card || !viewport || !track) return;

    const measure = () => {
      const step = card.offsetWidth + CARD_GAP;
      const maxScroll = Math.max(0, track.scrollWidth - viewport.clientWidth);
      const maxIndex = step > 0 ? Math.ceil(maxScroll / step) : 0;

      setMetrics((current) => {
        if (
          current.step === step &&
          current.maxScroll === maxScroll &&
          current.maxIndex === maxIndex
        ) {
          return current;
        }

        return { step, maxScroll, maxIndex };
      });
      setCurrentIndex((index) => Math.min(index, maxIndex));
    };

    const observer = new ResizeObserver(measure);
    observer.observe(card);
    observer.observe(viewport);
    observer.observe(track);

    return () => observer.disconnect();
  }, []);

  const translateX = -Math.min(currentIndex * metrics.step, metrics.maxScroll);

  const handleNext = () => {
    setCurrentIndex((index) => Math.min(index + 1, metrics.maxIndex));
  };

  const handlePrev = () => {
    setCurrentIndex((index) => Math.max(index - 1, 0));
  };

  return (
    <div className="render-lazy relative mx-auto w-full md:p-20">
      <motion.h2
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.4,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="bg-gradient-to-br from-slate-300 to-slate-500 bg-clip-text pb-10 text-center text-4xl font-medium tracking-tight text-transparent lg:text-6xl"
      >
        Project Experience (IBM)
      </motion.h2>

      <div className="relative flex items-center justify-center">
        <button
          type="button"
          aria-label="Previous project"
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="absolute left-0 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black disabled:opacity-50"
        >
          ◀
        </button>

        <div ref={viewportRef} className="mx-10 overflow-hidden">
          <div
            ref={trackRef}
            className="flex will-change-transform motion-reduce:transition-none"
            style={{
              gap: CARD_GAP,
              transform: `translate3d(${translateX}px, 0, 0)`,
              transition: "transform 450ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {cards.map((card, index) => (
              <Card
                key={card.id}
                card={card}
                ref={index === 0 ? cardRef : null}
              />
            ))}
          </div>
        </div>

        <button
          type="button"
          aria-label="Next project"
          onClick={handleNext}
          disabled={metrics.maxIndex === 0 || currentIndex >= metrics.maxIndex}
          className="absolute right-0 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black disabled:opacity-50"
        >
          ▶
        </button>
      </div>
    </div>
  );
};

interface CardProps {
  card: {
    id: number;
    url: string;
    title: string;
    year: string;
  };
}

const Card = forwardRef<HTMLDivElement, CardProps>(({ card }, ref) => {
  return (
    <div
      ref={ref}
      className="group relative mb-10 h-[50vh] min-w-[calc(100vw-5rem)] shrink-0 overflow-hidden bg-neutral-200 p-10 sm:min-w-[450px]"
    >
      <Image
        src={card.url}
        alt=""
        fill
        loading="lazy"
        sizes="(max-width: 640px) calc(100vw - 5rem), 450px"
        className="object-cover transition-transform duration-300 group-hover:scale-110"
      />
      <div className="absolute inset-0 z-10 grid place-content-center">
        <p className="bg-gradient-to-br from-white/20 to-white/0 p-8 text-2xl font-black text-white uppercase backdrop-blur-lg">
          {card.title}
        </p>
      </div>
      <div className="absolute inset-0 z-10 grid place-content-end">
        <p className="mb-16 bg-gradient-to-br from-white/20 to-white/0 p-8 text-xl font-black text-white uppercase backdrop-blur-lg">
          {card.year}
        </p>
      </div>
    </div>
  );
});

Card.displayName = "Card";

export default HorizontalScrollCarousel;

const cards = [
  {
    id: 1,
    url: "/agenticaiworkshop.jpg",
    title: "GenAI Solution architecture for government customer",
    year: "2025 - Now",
  },
  {
    id: 2,
    url: "/flying.jpg",
    title: "Cloud architecture & microservices dev for German telco",
    year: "2020 - Now",
  },
  {
    id: 3,
    url: "/laptop.jpg",
    title: "Azure consulting & DevSecOps for Swiss company",
    year: "2023 - 2024",
  },
  {
    id: 4,
    url: "/boat.jpg",
    title: "Container-ready architecture",
    year: "2023 - 2024",
  },
  {
    id: 5,
    url: "/phone.jpg",
    title: "DevOps engineer for German finance",
    year: "2020 - 2021",
  },
  {
    id: 6,
    url: "/desk.jpg",
    title: "App Modernisation to Cloud",
    year: "2017 - 2023",
  },
  {
    id: 7,
    url: "/learning.jpg",
    title: "Frontend dev and consulting",
    year: "2020 - 2020",
  },
];
