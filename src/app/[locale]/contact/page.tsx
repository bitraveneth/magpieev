import { ContactCTA } from "@/components/contact-cta";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");

  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">
        <ContactCTA locale={locale} />
        <Card className="mt-8">
          <dl className="space-y-6">
            <div>
              <dt className="text-sm font-semibold text-foreground">{t("hours")}</dt>
              <dd className="mt-1 text-muted">{t("hoursValue")}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-foreground">{t("address")}</dt>
              <dd className="mt-1 text-muted">{t("addressValue")}</dd>
            </div>
          </dl>
        </Card>
      </div>
    </>
  );
}
