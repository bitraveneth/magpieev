"use client";

import { HomeSectionHeading } from "@/components/home/home-section-heading";
import { Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

export function HomeNewsletter() {
  const t = useTranslations("home");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("success");
    setEmail("");
  };

  return (
    <section className="home-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-accent/20 bg-gradient-to-br from-accent/[0.08] via-surface to-background p-6 shadow-[0_12px_40px_rgba(99,91,255,0.1)] sm:p-10 lg:p-12">
          <div className="mx-auto max-w-2xl">
            <HomeSectionHeading
              icon={Mail}
              title={t("newsletterTitle")}
              subtitle={t("newsletterSubtitle")}
            />

            {status === "success" ? (
              <p
                className="mt-8 rounded-2xl border border-accent/25 bg-accent/10 px-5 py-4 text-center text-sm font-semibold text-accent"
                role="status"
              >
                {t("newsletterSuccess")}
              </p>
            ) : (
              <form
                onSubmit={submit}
                className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-stretch"
              >
                <label className="sr-only" htmlFor="newsletter-email">
                  {t("newsletterPlaceholder")}
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t("newsletterPlaceholder")}
                  className="h-12 flex-1 rounded-full border border-border bg-surface px-5 text-sm text-brand-navy outline-none transition-shadow focus:border-accent focus:ring-2 focus:ring-accent/25 sm:h-14 sm:px-6 sm:text-base"
                />
                <button
                  type="submit"
                  className="btn-brand-hover h-12 shrink-0 rounded-full border border-transparent bg-accent px-8 text-sm font-bold text-white shadow-[0_8px_24px_rgba(99,91,255,0.35)] transition-all active:scale-[0.98] sm:h-14 sm:px-10 sm:text-base"
                >
                  {t("newsletterCta")}
                </button>
              </form>
            )}

            <p className="mt-4 text-center text-xs text-muted">{t("newsletterHint")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
