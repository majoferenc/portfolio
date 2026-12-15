"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

export const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const animationFrame = useRef(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const updateVisibility = () => {
      if (animationFrame.current) return;

      animationFrame.current = requestAnimationFrame(() => {
        const nextIsVisible = window.scrollY > 300;
        setIsVisible((current) =>
          current === nextIsVisible ? current : nextIsVisible,
        );
        animationFrame.current = 0;
      });
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateVisibility);
      cancelAnimationFrame(animationFrame.current);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <div className="fixed right-2 bottom-2 z-40">
      <button
        type="button"
        aria-label="Scroll to top"
        onClick={scrollToTop}
        className={`${
          isVisible ? "flex opacity-100" : "hidden opacity-0"
        } items-center rounded-full bg-yellow-600 p-3 text-white shadow-sm transition-opacity hover:bg-yellow-700 focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 focus:outline-none`}
      >
        <Image
          src="/arrowup.png"
          alt=""
          width={24}
          height={24}
          className="h-6 w-6"
        />
      </button>
    </div>
  );
};

export default ScrollToTop;
