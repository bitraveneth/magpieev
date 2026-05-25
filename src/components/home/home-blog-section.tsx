import { HomeBlogCards } from "@/components/home/home-blog-cards";
import { HomeSectionHead } from "@/components/home/home-section-head";
import { ButtonLink } from "@/components/ui/button";
import { HOME_BLOG_POSTS } from "@/data/home-blog-posts";
import { ArrowRight } from "lucide-react";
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
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <HomeBlogCards posts={posts} readLabel={t("readReview")} />

        <div className="mt-8 flex justify-center sm:mt-10">
          <ButtonLink
            href="/blog"
            variant="outline"
            size="md"
            className="gap-2"
          >
            {t("viewAll")}
            <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
