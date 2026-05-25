"use client";

import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/cn";

const TYPE_MS = 58;
const DELETE_MS = 34;
const PAUSE_MS = 2400;

function longestPhrase(phrases: string[]) {
  return phrases.reduce(
    (longest, phrase) => (phrase.length > longest.length ? phrase : longest),
    phrases[0] ?? ""
  );
}

export function HeroAnimatedHeadline({
  prefix,
  phrases,
  singleLine = false,
}: {
  prefix: string;
  phrases: string[];
  singleLine?: boolean;
}) {
  const titleClass = cn(
    "font-display font-extrabold text-white",
    singleLine
      ? "text-[clamp(1.65rem,4.2vw,3.25rem)] whitespace-nowrap leading-[1.05] md:text-[clamp(2rem,3.8vw,3.5rem)]"
      : "text-[clamp(1.75rem,7vw,3rem)] leading-[1.15] md:text-[clamp(2.35rem,4.5vw,3.5rem)] md:leading-[1.05]"
  );

  const capsClass = "uppercase tracking-tight";
  const prefixText = prefix.trimEnd();
  const widestPhrase = useMemo(() => longestPhrase(phrases), [phrases]);

  const layoutClass = cn(
    "inline-flex items-baseline gap-x-[0.2em]",
    singleLine ? "flex-nowrap" : "flex-wrap justify-center gap-y-1"
  );

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [phase, setPhase] = useState<"typing" | "deleting">("typing");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mounted, setMounted] = useState(false);

  const phrase = phrases[phraseIndex] ?? phrases[0] ?? "";
  const displayed = phrase.slice(0, charCount);

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion || phrases.length <= 1) return;

    if (phase === "typing") {
      if (charCount < phrase.length) {
        const id = setTimeout(() => setCharCount((c) => c + 1), TYPE_MS);
        return () => clearTimeout(id);
      }
      const id = setTimeout(() => setPhase("deleting"), PAUSE_MS);
      return () => clearTimeout(id);
    }

    if (charCount > 0) {
      const id = setTimeout(() => setCharCount((c) => c - 1), DELETE_MS);
      return () => clearTimeout(id);
    }

    setPhraseIndex((i) => (i + 1) % phrases.length);
    setPhase("typing");
  }, [phase, charCount, phrase.length, phrases.length, reducedMotion, phraseIndex]);

  useEffect(() => {
    if (!reducedMotion || phrases.length <= 1) return;
    const id = setInterval(() => {
      setPhraseIndex((i) => (i + 1) % phrases.length);
    }, PAUSE_MS + 800);
    return () => clearInterval(id);
  }, [phrases.length, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) {
      setCharCount(phrase.length);
    }
  }, [phraseIndex, phrase.length, reducedMotion]);

  const rotateSlot = (
    <span
      className={cn("relative inline-block align-baseline text-left", capsClass)}
      aria-live="polite"
    >
      <span className="invisible whitespace-nowrap" aria-hidden>
        {widestPhrase}
      </span>
      <span className="absolute left-0 top-0 whitespace-nowrap text-white">
        {reducedMotion ? phrase : displayed}
        {!reducedMotion ? (
          <span className="hero-typewriter-caret ml-px inline-block" aria-hidden />
        ) : null}
      </span>
    </span>
  );

  return (
    <h1
      className={cn(titleClass, layoutClass, mounted && "hero-headline-reveal")}
    >
      <span className={capsClass}>{prefixText}</span>
      {rotateSlot}
    </h1>
  );
}
