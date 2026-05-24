import { HomeBlogCards } from "@/components/home/home-blog-cards";
import { HomeSectionHead } from "@/components/home/home-section-head";
import { HOME_BLOG_POSTS } from "@/data/home-blog-posts";
import { getTranslations } from "next-intl/server";

export async function HomeBlogSection() {
  const t = await getTranslations("blog");

  const posts = HOME_BLOG_POSTS.map((post) => ({
    slug: post.slug,
    image: post.image,
    category: t(`${post.key}Category`),
    title: t(`${post.key}Title`),
    excerpt: t(`${post.key}Excerpt`),
    date: t(`${post.key}Date`),
    readMinutes: t(`${post.key}ReadMinutes`),
  }));

  return (
    <section className="home-section home-blog-section scroll-mt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <HomeSectionHead
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
          ctaHref="/blog"
          ctaLabel={t("viewAll")}
        />

        <HomeBlogCards posts={posts} readLabel={t("readReview")} />
      </div>
    </section>
  );
}
