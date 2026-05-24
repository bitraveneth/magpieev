"use client";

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
    <section className="home-section home-newsletter-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="home-newsletter-panel">
          <span className="home-newsletter-panel__glow" aria-hidden />

          <div className="home-newsletter-panel__inner">
            <header className="home-newsletter-panel__head">
              <p className="home-newsletter-panel__eyebrow">{t("newsletterEyebrow")}</p>
              <h2 className="home-newsletter-panel__title">{t("newsletterTitle")}</h2>
              <p className="home-newsletter-panel__subtitle">{t("newsletterSubtitle")}</p>
            </header>

            {status === "success" ? (
              <p className="home-newsletter-panel__success" role="status">
                {t("newsletterSuccess")}
              </p>
            ) : (
              <form onSubmit={submit} className="home-newsletter-form">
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
                  className="home-newsletter-form__input"
                />
                <button type="submit" className="home-newsletter-form__btn">
                  {t("newsletterCta")}
                </button>
              </form>
            )}

            <p className="home-newsletter-panel__hint">{t("newsletterHint")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
