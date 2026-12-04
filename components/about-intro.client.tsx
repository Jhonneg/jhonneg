"use client";

import Link from "next/link";
import { useLanguage } from "./language-provider.client";
import { Window } from "./retro";

/** Short "about me" teaser on the home page, linking to the full About page. */
export default function AboutIntro() {
  const { t } = useLanguage();
  const facts = [
    [t.aboutIntro.location, t.contact.location],
    [
      t.aboutIntro.education,
      `${t.about.education.course} · ${t.about.education.school}`,
    ],
    [t.aboutIntro.status, t.hero.status],
  ] as const;

  return (
    <section
      aria-labelledby="about-intro-title"
      className="shell pb-16 md:pb-24"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <span className="tag">{t.aboutIntro.eyebrow}</span>
          <h2
            id="about-intro-title"
            className="mt-4 font-display text-display font-semibold text-cream"
          >
            {t.aboutIntro.title}
          </h2>
        </div>

        <Window
          title="about.txt"
          meta="cat"
          className="lg:col-span-7"
          bodyClassName="p-5 sm:p-8"
        >
          <p className="max-w-reading text-base leading-8 text-cream">
            {t.aboutIntro.text}
          </p>
          <dl className="mt-6 grid gap-4 border-t border-cream/15 pt-6 font-mono text-sm sm:grid-cols-3">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="font-pixel text-pixel text-gold">{label}</dt>
                <dd className="mt-1 leading-6 text-cream/90">{value}</dd>
              </div>
            ))}
          </dl>
          <Link
            href="/about"
            className="group mt-6 inline-flex min-h-11 w-fit items-center font-pixel text-xl text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber"
          >
            <span className="-mx-2 px-2 py-1 underline decoration-1 underline-offset-4 transition group-hover:bg-amber group-hover:text-plum-950 group-hover:no-underline">
              {t.aboutIntro.more} →
            </span>
          </Link>
        </Window>
      </div>
    </section>
  );
}
