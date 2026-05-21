"use client";

import Image from "next/image";
import { cn } from "@/lib/cn";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

export function VehicleDetailGallery({
  images,
  alt,
}: {
  images: string[];
  alt: string;
}) {
  const [active, setActive] = useState(0);
  const count = images.length;

  const go = (dir: -1 | 1) => setActive((i) => (i + dir + count) % count);

  return (
    <div className="vehicle-detail-gallery flex flex-col overflow-hidden bg-gradient-to-b from-white to-surface-elevated">
      <div className="relative w-full aspect-[4/3] max-h-[min(22rem,52vh)] shrink-0 sm:max-h-[min(24rem,55vh)] lg:aspect-[5/4] lg:max-h-[26rem]">
        <Image
          src={images[active]}
          alt={alt}
          fill
          className="object-contain object-center p-4 sm:p-5"
          sizes="(max-width: 1280px) 55vw, 640px"
          priority
        />
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-surface/95 text-brand-navy shadow-md ring-1 ring-border sm:left-4 sm:h-10 sm:w-10"
              aria-label="Previous"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-surface/95 text-brand-navy shadow-md ring-1 ring-border sm:right-4 sm:h-10 sm:w-10"
              aria-label="Next"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>
      {count > 1 && (
        <div className="flex shrink-0 gap-2 overflow-x-auto border-t border-border bg-surface px-4 py-2.5 scrollbar-none sm:px-5">
          {images.map((src, i) => (
            <button
              key={`${src}-${i}`}
              type="button"
              onClick={() => setActive(i)}
              className={cn(
                "relative h-12 w-[4.25rem] shrink-0 overflow-hidden rounded-md transition sm:h-14 sm:w-20",
                i === active ? "ring-2 ring-accent" : "opacity-50 hover:opacity-100"
              )}
            >
              <Image src={src} alt="" fill className="object-cover" sizes="80px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
