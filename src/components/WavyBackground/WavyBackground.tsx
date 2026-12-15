"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { createNoise3D } from "simplex-noise";
import { useTheme } from "@/components/theme-provider";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/utils/cn";

const DEFAULT_COLORS = ["#FFEDCC", "#FFDAB9", "#FFCC99", "#FFB380", "#FFAA66"];

const subscribeToBrowser = () => () => undefined;
const getServerSnapshot = () => false;
const getSafariSnapshot = () =>
  navigator.userAgent.includes("Safari") &&
  !navigator.userAgent.includes("Chrome");
const getWeakBrowserSnapshot = () =>
  /LinkedIn|FBAN|FBAV|Instagram|WebView/.test(navigator.userAgent);

interface WavyBackgroundProps extends HTMLAttributes<HTMLDivElement> {
  backgroundFill?: string;
  blur?: number;
  children?: ReactNode;
  colors?: string[];
  containerClassName?: string;
  speed?: "slow" | "fast";
  waveOpacity?: number;
  waveWidth?: number;
}

export const WavyBackground = ({
  children,
  className,
  containerClassName,
  colors,
  waveWidth = 50,
  backgroundFill,
  blur = 10,
  speed = "fast",
  waveOpacity = 0.5,
  ...props
}: WavyBackgroundProps) => {
  const { theme } = useTheme();
  const [noise] = useState(() => createNoise3D());
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const backgroundColorRef = useRef(backgroundFill || "black");
  const waveColors = useMemo(() => colors ?? DEFAULT_COLORS, [colors]);
  const prefersReducedMotion = usePrefersReducedMotion();
  const isSafari = useSyncExternalStore(
    subscribeToBrowser,
    getSafariSnapshot,
    getServerSnapshot,
  );
  const isWeakBrowser = useSyncExternalStore(
    subscribeToBrowser,
    getWeakBrowserSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      const computedStyle = getComputedStyle(document.documentElement);
      backgroundColorRef.current =
        backgroundFill ||
        computedStyle.getPropertyValue("--background").trim() ||
        "black";
    });

    return () => window.clearTimeout(timeout);
  }, [theme, backgroundFill]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: false });
    if (!canvas || !context) return;

    const scaleFactor = isWeakBrowser ? 0.5 : 1;
    const frameInterval = 1000 / (isWeakBrowser ? 20 : 30);
    const sampleStep = isWeakBrowser ? 12 : 8;
    const noiseSpeed = speed === "fast" ? 0.0035 : 0.00175;
    let animationId = 0;
    let resizeId = 0;
    let idleCallbackId = 0;
    let idleTimeoutId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let noiseTime = 0;
    let lastTime = performance.now();
    let pageIsVisible = !document.hidden;
    let canvasIsVisible = true;
    let animationIsReady = false;

    const updateCanvasDimensions = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * scaleFactor));
      canvas.height = Math.max(1, Math.floor(height * scaleFactor));
      context.setTransform(scaleFactor, 0, 0, scaleFactor, 0, 0);
    };

    const drawWaves = () => {
      for (let index = 0; index < 5; index += 1) {
        context.beginPath();
        context.lineWidth = waveWidth;
        context.strokeStyle = waveColors[index % waveColors.length];

        for (let x = 0; x < width; x += sampleStep) {
          const y = noise(x / 800, 0.3 * index, noiseTime) * 100;
          context.lineTo(x, y + height * 0.5);
        }

        context.stroke();
        context.closePath();
      }
    };

    const drawFrame = (advance: boolean) => {
      if (advance) noiseTime += noiseSpeed;
      context.globalAlpha = 1;
      context.fillStyle = backgroundColorRef.current;
      context.fillRect(0, 0, width, height);
      context.globalAlpha = waveOpacity;
      drawWaves();
    };

    const renderFrame = (currentTime: number) => {
      if (!pageIsVisible || !canvasIsVisible || prefersReducedMotion) {
        animationId = 0;
        return;
      }

      const deltaTime = currentTime - lastTime;
      if (deltaTime >= frameInterval) {
        drawFrame(true);
        lastTime = currentTime - (deltaTime % frameInterval);
      }

      animationId = requestAnimationFrame(renderFrame);
    };

    const updateAnimation = () => {
      const shouldRun =
        animationIsReady &&
        pageIsVisible &&
        canvasIsVisible &&
        !prefersReducedMotion;

      if (shouldRun && animationId === 0) {
        lastTime = performance.now();
        animationId = requestAnimationFrame(renderFrame);
      } else if (!shouldRun && animationId !== 0) {
        cancelAnimationFrame(animationId);
        animationId = 0;
      }
    };

    const handleVisibilityChange = () => {
      pageIsVisible = !document.hidden;
      updateAnimation();
    };

    const handleResize = () => {
      cancelAnimationFrame(resizeId);
      resizeId = requestAnimationFrame(() => {
        updateCanvasDimensions();
        drawFrame(false);
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        canvasIsVisible = entry?.isIntersecting ?? true;
        updateAnimation();
      },
      { rootMargin: "200px" },
    );

    const beginAnimation = () => {
      animationIsReady = true;
      updateAnimation();
    };

    updateCanvasDimensions();
    drawFrame(false);
    observer.observe(canvas);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("resize", handleResize, { passive: true });

    const idleWindow = window as unknown as {
      requestIdleCallback?: (
        callback: IdleRequestCallback,
        options?: IdleRequestOptions,
      ) => number;
      cancelIdleCallback?: (handle: number) => void;
    };

    if (idleWindow.requestIdleCallback) {
      idleCallbackId = idleWindow.requestIdleCallback(beginAnimation, {
        timeout: 1200,
      });
    } else {
      idleTimeoutId = window.setTimeout(beginAnimation, 400);
    }

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
      cancelAnimationFrame(resizeId);
      if (idleCallbackId) idleWindow.cancelIdleCallback?.(idleCallbackId);
      if (idleTimeoutId) window.clearTimeout(idleTimeoutId);
    };
  }, [
    isWeakBrowser,
    noise,
    prefersReducedMotion,
    speed,
    waveColors,
    waveOpacity,
    waveWidth,
  ]);

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center",
        containerClassName,
      )}
    >
      <canvas
        aria-hidden="true"
        className="absolute inset-0 z-0 h-full w-full"
        ref={canvasRef}
        id="canvas"
        style={{
          filter: `blur(${isWeakBrowser ? Math.min(blur, 4) : blur}px)`,
          transform: "translateZ(0)",
          ...(isSafari ? { WebkitTransform: "translateZ(0)" } : {}),
        }}
      />
      <div className={cn("relative z-10", className)} {...props}>
        {children}
      </div>
    </div>
  );
};

export default WavyBackground;
