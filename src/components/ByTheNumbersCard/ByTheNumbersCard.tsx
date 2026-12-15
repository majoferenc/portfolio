"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

interface Card {
  number: number;
  text: string;
}

interface ByTheNumbersCardProps {
  cards: readonly Card[];
}

export function ByTheNumbersCard({ cards }: ByTheNumbersCardProps) {
  const [animatedNumbers, setAnimatedNumbers] = useState<number[]>(() =>
    Array(cards.length).fill(0),
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrame = 0;

    const startAnimation = () => {
      if (prefersReducedMotion) {
        setAnimatedNumbers(cards.map(({ number }) => number));
        return;
      }

      const duration = 1400;
      const startedAt = performance.now();

      const animate = (timestamp: number) => {
        const progress = Math.min((timestamp - startedAt) / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);

        setAnimatedNumbers(
          cards.map(({ number }) => Math.floor(easedProgress * number)),
        );

        if (progress < 1) animationFrame = requestAnimationFrame(animate);
      };

      animationFrame = requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [cards, prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      className="container mx-auto -mt-20 flex items-center justify-center md:-mt-28"
    >
      <div className="grid grid-cols-2 gap-x-2 gap-y-2 md:grid-cols-2 md:gap-x-6 md:gap-y-6 lg:grid-cols-4 lg:gap-x-6">
        {cards.map((card, index) => (
          <div
            key={card.text}
            className="flex h-36 w-36 flex-col items-center justify-center rounded-2xl bg-white shadow md:h-48 md:w-44 lg:h-56 lg:w-56"
          >
            <h2 className="text-center text-2xl leading-10 font-extrabold text-gray-800 md:text-4xl lg:text-5xl">
              {animatedNumbers[index]}
            </h2>
            <p className="mt-4 text-center text-sm leading-none text-gray-600 md:text-base lg:text-lg">
              {card.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ByTheNumbersCard;
