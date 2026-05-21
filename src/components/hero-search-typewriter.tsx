"use client";

import { cn } from "@/lib/cn";
import { useEffect, useState } from "react";

const TYPE_MS = 55;
const DELETE_MS = 32;
const PAUSE_MS = 2200;

export function HeroSearchTypewriter({
  phrases,
  active,
  className,
}: {
  phrases: string[];
  active: boolean;
  className?: string;
}) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!active || phrases.length === 0) return;

    const phrase = phrases[phraseIndex] ?? phrases[0];
    if (reducedMotion) return;

    let delay = deleting ? DELETE_MS : TYPE_MS;
    if (!deleting && charIndex >= phrase.length) delay = PAUSE_MS;

    const id = setTimeout(() => {
      if (!deleting) {
        if (charIndex < phrase.length) {
          setCharIndex((c) => c + 1);
          return;
        }
        setDeleting(true);
        return;
      }

      if (charIndex > 0) {
        setCharIndex((c) => c - 1);
        return;
      }

      setDeleting(false);
      setPhraseIndex((i) => (i + 1) % phrases.length);
    }, delay);

    return () => clearTimeout(id);
  }, [active, charIndex, deleting, phraseIndex, phrases, reducedMotion]);

  if (!active || phrases.length === 0) return null;

  const phrase = phrases[phraseIndex] ?? phrases[0];
  const text = reducedMotion ? phrases[0] : phrase.slice(0, charIndex);

  return (
    <span
      className={cn(
        "pointer-events-none absolute left-5 top-1/2 z-0 -translate-y-1/2 truncate pr-4 text-muted sm:left-6",
        className
      )}
      aria-hidden
    >
      {text}
      {!reducedMotion ? (
        <span className="hero-search-caret ml-px inline-block w-[2px] bg-muted/70" />
      ) : null}
    </span>
  );
}
