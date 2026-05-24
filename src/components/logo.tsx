"use client";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { useCallback, useRef, useState } from "react";

const ANIMATION_MS = 500;

export function Logo({
  className,
  light = false,
}: {
  className?: string;
  /** White wordmark for purple hero */
  light?: boolean;
}) {
  const [animating, setAnimating] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const playAnimation = useCallback(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setAnimating(false);
    requestAnimationFrame(() => {
      setAnimating(true);
      timeoutRef.current = setTimeout(() => setAnimating(false), ANIMATION_MS);
    });
  }, []);

  return (
    <Link
      href="/"
      onClick={playAnimation}
      className={cn(
        "group rounded-lg outline-none transition-opacity hover:opacity-90 focus-visible:ring-2",
        light
          ? "text-white focus-visible:ring-white/40"
          : "text-foreground focus-visible:ring-accent/50",
        className
      )}
      aria-label="Magpie EV — home"
    >
      <span
        className={cn(
          "logo-wordmark-stack inline-block whitespace-nowrap leading-none",
          "font-[family-name:var(--font-logo-racing)] text-[1.5rem] tracking-wide sm:text-[1.75rem]",
          animating && "logo-is-animating",
          light ? "text-white" : "text-foreground"
        )}
        style={{ fontFamily: "var(--font-logo-racing), sans-serif" }}
      >
        Magpie{" "}
        <span className={light ? "text-white" : "text-accent"}>EV</span>
      </span>
    </Link>
  );
}
