"use client";

import Image from "next/image";

interface TechItem {
  id: string;
  name: string;
  image: string;
}

interface InfiniteTechTickerProps {
  items: readonly TechItem[];
  speed?: number;
}

export function InfiniteTechTicker({
  items,
  speed = 25,
}: InfiniteTechTickerProps) {
  const tickerItems = [...items, ...items];

  return (
    <div className="relative w-full overflow-hidden sm:py-8">
      <div className="mx-auto w-full max-w-7xl overflow-hidden">
        <div
          className="animate-tech-ticker flex w-max items-center motion-reduce:animate-none"
          style={{ animationDuration: `${speed}s` }}
        >
          {tickerItems.map((item, index) => {
            const isDuplicate = index >= items.length;

            return (
              <div
                aria-hidden={isDuplicate || undefined}
                key={`${item.id}-${index}`}
                className="flex shrink-0 flex-col items-center px-4"
              >
                <div className="relative flex h-14 items-center overflow-hidden rounded-lg border border-zinc-700/50 bg-zinc-800/30 p-3 backdrop-blur-sm dark:shadow-[0_2px_8px_rgba(0,0,0,0.4),0_8px_16px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.1)]">
                  <div className="dark:o-transparent absolute top-0 right-0 h-16 w-16 translate-x-6 -translate-y-6 rounded-full bg-gradient-to-br blur-xl dark:from-white/20 dark:via-white/5" />
                  <div className="absolute top-0 right-0 h-8 w-8 translate-x-2 -translate-y-2 rounded-full bg-gradient-to-br to-transparent blur-sm dark:from-white/30 dark:via-white/10" />

                  <div className="relative z-10 mr-3 flex h-7 w-7 items-center justify-center">
                    <Image
                      src={item.image}
                      alt=""
                      width={28}
                      height={28}
                      className="object-contain"
                    />
                  </div>
                  <span className="light:text-white z-10 text-sm font-medium whitespace-nowrap">
                    {item.name}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
