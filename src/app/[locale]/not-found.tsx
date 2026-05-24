import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";

export default async function NotFound() {
  const t = await getTranslations("common");

  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
      <p className="font-display text-6xl font-bold text-accent">404</p>
      <h1 className="mt-4 font-display text-2xl font-semibold text-foreground">
        {t("notFoundTitle")}
      </h1>
      <p className="mt-2 text-muted">{t("notFoundDesc")}</p>
      <Link
        href="/"
        className="mt-8 text-sm font-medium text-accent hover:underline"
      >
        {t("backHome")}
      </Link>
    </div>
  );
}
