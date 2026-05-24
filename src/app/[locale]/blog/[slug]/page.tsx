import { PageHeader } from "@/components/page-header";
import { HOME_BLOG_POSTS } from "@/data/home-blog-posts";
import { Link } from "@/i18n/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowUpRight, Clock } from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return HOME_BLOG_POSTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const post = HOME_BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};
  const t = await getTranslations({ locale, namespace: "blog" });
  return {
    title: t(`${post.key}Title`),
    description: t(`${post.key}Excerpt`),
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const post = HOME_BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const t = await getTranslations("blog");
  const key = post.key;
  const paragraphs = [t(`${key}P1`), t(`${key}P2`), t(`${key}P3`)];

  return (
    <>
      <PageHeader title={t(`${key}Title`)} subtitle={t(`${key}Excerpt`)} />
      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
          <Image
            src={post.image}
            alt=""
            width={960}
            height={540}
            className="aspect-[16/9] w-full object-cover"
            priority
          />
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-muted">
          <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-bold text-accent">
            {t(`${key}Category`)}
          </span>
          <time>{t(`${key}Date`)}</time>
          <span aria-hidden>·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden />
            {t(`${key}ReadMinutes`)}
          </span>
        </div>
        <div className="prose-blog mt-8 space-y-5 text-base leading-relaxed text-muted">
          {paragraphs.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
        <Link
          href="/blog"
          className="mt-10 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
        >
          {t("backToBlog")}
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </Link>
      </article>
    </>
  );
}
