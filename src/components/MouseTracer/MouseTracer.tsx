"use client";

import { useEffect, useRef, type CSSProperties } from "react";

const tracerStyle = {
  "--mouse-x": "-100px",
  "--mouse-y": "-100px",
  maskImage:
    "radial-gradient(circle 5rem at var(--mouse-x) var(--mouse-y), white 100%, transparent 100%)",
  WebkitMaskImage:
    "radial-gradient(circle 2rem at var(--mouse-x) var(--mouse-y), white 100%, transparent 100%)",
} as CSSProperties;

export default function AdvancedMouseTracer() {
  const tracerRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tracer = tracerRef.current;
    const cursor = cursorRef.current;
    if (!tracer || !cursor) return;

    let animationId = 0;
    let x = -100;
    let y = -100;

    const renderPosition = () => {
      tracer.style.setProperty("--mouse-x", `${x}px`);
      tracer.style.setProperty("--mouse-y", `${y}px`);
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      animationId = 0;
    };

    const handlePointerMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (animationId === 0)
        animationId = requestAnimationFrame(renderPosition);
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        ref={tracerRef}
        className="pointer-events-none fixed inset-0 z-[9999] mix-blend-difference motion-reduce:hidden"
        style={tracerStyle}
      >
        <div className="h-full w-full bg-white" />
      </div>
      <div
        aria-hidden="true"
        ref={cursorRef}
        className="pointer-events-none fixed top-0 left-0 z-[10000] h-4 w-4 rounded-full border-2 border-black mix-blend-hue will-change-transform motion-reduce:hidden"
      />
    </>
  );
}
