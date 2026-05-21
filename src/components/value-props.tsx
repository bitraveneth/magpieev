import { Card } from "@/components/ui/card";
import { getTranslations } from "next-intl/server";

export async function ValueProps() {
  const t = await getTranslations("home");

  const items = [
    { title: t("value1Title"), desc: t("value1Desc") },
    { title: t("value2Title"), desc: t("value2Desc") },
    { title: t("value3Title"), desc: t("value3Desc") },
  ];

  return (
    <section className="home-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
          {t("valueTitle")}
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((item, i) => (
            <Card key={item.title} className="border-0 bg-surface">
              <span className="font-display text-3xl font-bold text-accent/30">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
