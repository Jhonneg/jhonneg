"use client";

import { useState } from "react";
import { setLocale } from "@/app/actions/locale";
import type { Locale } from "@/lib/i18n/config";
import { useLanguage } from "./language-provider.client";

export default function LanguageToggle() {
  const { locale, t } = useLanguage();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(false);

  async function switchLanguage(next: Locale) {
    if (next === locale) return;
    setPending(true);
    setError(false);
    try {
      // Setting the cookie re-renders the server layout and its locale provider.
      await setLocale(next);
    } catch {
      setError(true);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="relative">
      <div
        role="group"
        aria-label={t.language.label}
        aria-busy={pending}
        className="flex border border-cream/15"
      >
        {(
          [
            ["pt-BR", "PT", t.language.portuguese],
            ["en", "EN", t.language.english],
          ] as const
        ).map(([value, label, name]) => (
          <button
            key={value}
            type="button"
            lang={value}
            aria-label={name}
            aria-pressed={locale === value}
            disabled={pending}
            onClick={() => switchLanguage(value)}
            className={`min-h-11 min-w-11 px-3 font-pixel text-pixel transition focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sun disabled:cursor-wait ${locale === value ? "bg-amber text-plum-950" : "bg-plum-850 text-cream hover:text-amber"}`}
          >
            {label}
          </button>
        ))}
      </div>
      {error && (
        <p
          role="alert"
          className="absolute bottom-full right-0 z-10 mb-2 w-52 border border-amber/60 bg-plum-950 p-3 text-sm text-amber shadow-lg md:bottom-auto md:top-full md:mb-0 md:mt-2"
        >
          {t.language.error}
        </p>
      )}
    </div>
  );
}
