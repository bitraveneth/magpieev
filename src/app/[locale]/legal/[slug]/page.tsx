import { PageHeader } from "@/components/page-header";
import { isLegalPageSlug, LEGAL_PAGE_SLUGS } from "@/lib/legal-pages";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return LEGAL_PAGE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLegalPageSlug(slug)) return {};
  const t = await getTranslations({ locale, namespace: "legal" });
  return { title: t(`${slug}Title`), description: t(`${slug}Subtitle`) };
}

export default async function LegalPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  if (!isLegalPageSlug(slug)) notFound();

  const t = await getTranslations("legal");
  const sections = [1, 2, 3, 4] as const;
  const paragraphs = sections
    .map((n) => {
      const heading = t(`${slug}Section${n}Title`);
      const body = t(`${slug}Section${n}Body`);
      if (!heading && !body) return null;
      return { heading, body };
    })
    .filter(Boolean) as { heading: string; body: string }[];

  return (
    <>
      <PageHeader title={t(`${slug}Title`)} subtitle={t(`${slug}Subtitle`)} />
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-sm text-muted">{t("lastUpdated")}</p>
        <div className="mt-8 space-y-8">
          {paragraphs.map((section, i) => (
            <section key={i}>
              <h2 className="font-display text-lg font-bold text-brand-navy">{section.heading}</h2>
              <p className="mt-3 text-base leading-relaxed text-muted">{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
