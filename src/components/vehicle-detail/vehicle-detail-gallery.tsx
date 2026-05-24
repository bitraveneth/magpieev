"use client";

import Image from "next/image";
import { cn } from "@/lib/cn";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

export function VehicleDetailGallery({
  images,
  alt,
  className,
}: {
  images: string[];
  alt: string;
  className?: string;
}) {
  const [active, setActive] = useState(0);
  const count = images.length;

  const go = (dir: -1 | 1) => setActive((i) => (i + dir + count) % count);

  return (
    <div className={cn("flex h-full min-h-0 flex-col", className)}>
      <div className="relative min-h-[280px] flex-1 bg-[#f8f9fb] sm:min-h-[340px] lg:min-h-[400px]">
        <Image
          src={images[active]}
          alt={alt}
          fill
          className="object-contain object-center p-5 sm:p-8"
          sizes="(max-width: 1024px) 100vw, 560px"
          priority
        />
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand-navy shadow-md ring-1 ring-black/5 sm:left-4"
              aria-label="Previous"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand-navy shadow-md ring-1 ring-black/5 sm:right-4"
              aria-label="Next"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <span className="absolute bottom-3 right-3 rounded-full bg-brand-navy/75 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
              {active + 1} / {count}
            </span>
          </>
        )}
      </div>
      {count > 1 && (
        <div className="flex shrink-0 gap-2 overflow-x-auto border-t border-border/60 px-4 py-3 scrollbar-none">
          {images.map((src, i) => (
            <button
              key={`${src}-${i}`}
              type="button"
              onClick={() => setActive(i)}
              className={cn(
                "relative h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-zinc-100 sm:h-16 sm:w-24",
                i === active ? "ring-2 ring-accent" : "opacity-45 hover:opacity-100"
              )}
            >
              <Image src={src} alt="" fill className="object-cover" sizes="96px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
