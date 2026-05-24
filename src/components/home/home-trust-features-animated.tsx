"use client";

import { cn } from "@/lib/cn";
import {
  ClipboardList,
  Handshake,
  MessageCircle,
  Ship,
  SlidersHorizontal,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const FEATURE_ICONS: LucideIcon[] = [
  ClipboardList,
  Ship,
  MessageCircle,
  Handshake,
  SlidersHorizontal,
];

function TrustFeatureRow({
  text,
  index,
  active,
}: {
  text: string;
  index: number;
  active: boolean;
}) {
  const delayMs = 90 + index * 120;
  const Icon = FEATURE_ICONS[index] ?? ClipboardList;

  return (
    <li
      className={cn("home-trust-feature", active && "home-trust-feature--in")}
      style={active ? { animationDelay: `${delayMs}ms` } : undefined}
    >
      <span className="home-trust-feature__icon" aria-hidden>
        <Icon className="home-trust-feature__icon-svg" strokeWidth={2} />
      </span>
      <span className="home-trust-feature__text">{text}</span>
    </li>
  );
}

export function HomeTrustFeaturesAnimated({ items }: { items: string[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <ul ref={ref} className="home-trust-features list-none p-0">
      {items.map((text, index) => (
        <TrustFeatureRow key={text} text={text} index={index} active={active} />
      ))}
    </ul>
  );
}
