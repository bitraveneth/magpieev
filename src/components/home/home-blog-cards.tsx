"use client";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { ArrowUpRight, Clock } from "lucide-react";
import Image from "next/image";

export type HomeBlogCardData = {
  slug: string;
  image: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readMinutes: string;
};

export function HomeBlogCards({
  posts,
  readLabel,
  className,
}: {
  posts: HomeBlogCardData[];
  readLabel: string;
  className?: string;
}) {
  return (
    <div className={cn("home-blog-grid", className)}>
      {posts.map((post) => (
        <Link
          key={post.slug}
          href={`/blog/${post.slug}`}
          className="home-blog-card group hero-glass-card hero-glass-card-glow"
        >
          <div className="home-blog-card__media">
            <Image
              src={post.image}
              alt=""
              width={640}
              height={360}
              className="home-blog-card__image"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <span className="home-blog-card__category">{post.category}</span>
          </div>
          <div className="home-blog-card__body">
            <div className="home-blog-card__meta">
              <time className="home-blog-card__date">{post.date}</time>
              <span className="home-blog-card__dot" aria-hidden>
                ·
              </span>
              <span className="home-blog-card__read">
                <Clock className="h-3 w-3" strokeWidth={2} aria-hidden />
                {post.readMinutes}
              </span>
            </div>
            <h3 className="home-blog-card__title">{post.title}</h3>
            <p className="home-blog-card__excerpt">{post.excerpt}</p>
            <span className="home-blog-card__cta">
              {readLabel}
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={2}
                aria-hidden
              />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
