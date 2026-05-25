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

export type TrustFeatureItem = {
  title: string;
  text: string;
};

const FEATURE_ICONS: LucideIcon[] = [
  ClipboardList,
  Ship,
  MessageCircle,
  Handshake,
  SlidersHorizontal,
];

function TrustFeatureRow({
  item,
  index,
  active,
}: {
  item: TrustFeatureItem;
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
      <div className="min-w-0">
        <p className="text-sm font-bold text-brand-navy">{item.title}</p>
        <p className="mt-0.5 text-sm leading-relaxed text-muted">{item.text}</p>
      </div>
    </li>
  );
}

export function HomeTrustFeaturesAnimated({ items }: { items: TrustFeatureItem[] }) {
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
      {items.map((item, index) => (
        <TrustFeatureRow key={item.title} item={item} index={index} active={active} />
      ))}
    </ul>
  );
}
