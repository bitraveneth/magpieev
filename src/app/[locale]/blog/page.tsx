import { HomeBlogCards } from "@/components/home/home-blog-cards";
import { PageHeader } from "@/components/page-header";
import { HOME_BLOG_POSTS } from "@/data/home-blog-posts";
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "blog" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function BlogPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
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
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />
      <div className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <HomeBlogCards posts={posts} readLabel={t("readReview")} />
      </div>
    </>
  );
}
