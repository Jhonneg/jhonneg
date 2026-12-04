"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useLanguage } from "./language-provider.client";
import DraggableWindow from "./draggable-window.client";
import GliderWindow from "./glider-window.client";
import DitherField, { type Blob } from "./dither-field.client";

const desktopBlobs: Blob[] = [
  { x: 0.0, y: 0.1, r: 0.4, a: 1 },
  { x: 0.55, y: 1.1, r: 0.32, a: 0.8 },
  { x: 1.02, y: 0.85, r: 0.42, a: 1 },
];

/** Compact old-OS window, as on the contact page: draggable by its title bar. */
function OsCard({
  title,
  label,
  heading,
  className,
  children,
}: {
  title: string;
  label: string;
  heading: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <DraggableWindow className={className}>
      <article className="os-window">
        <div className="window-bar">{title}</div>
        <div className="os-inset">
          <div className="flex items-start gap-2.5">
            <span aria-hidden="true" className="os-label">
              {label}
            </span>
            <h3 className="font-pixel text-pixel leading-tight text-gold">
              {heading}
            </h3>
          </div>
          <div className="mt-2.5">{children}</div>
        </div>
      </article>
    </DraggableWindow>
  );
}

/**
 * Short "about me" teaser on the home page, linking to the full About page.
 * Cards are scattered on an amber desktop on xl screens and laid out in a grid below.
 */
export default function AboutIntro() {
  const { t } = useLanguage();
  const copy = t.aboutIntro;

  return (
    <section
      aria-labelledby="about-intro-title"
      className="shell pb-16 md:pb-24"
    >
      <span className="tag">{copy.eyebrow}</span>
      <h2
        id="about-intro-title"
        className="mt-4 font-display text-display font-semibold text-cream"
      >
        {copy.title}
      </h2>

      <div
        data-drag-bounds
        className="relative mt-8 overflow-hidden border border-plum-950 bg-amber p-3 [--dot:rgb(18_12_18/0.25)] sm:p-5 xl:h-[34rem] xl:p-0"
      >
        <div className="dots absolute inset-0" />
        <DitherField
          blobs={desktopBlobs}
          rgb="18 12 18"
          className="absolute inset-0 size-full opacity-70"
        />

        <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:static xl:block">
          <OsCard
            title="about.txt"
            label="ME"
            heading="whoami"
            className="relative z-20 sm:col-span-2 lg:col-span-3 xl:absolute xl:left-[3%] xl:top-[7%] xl:w-[32rem]"
          >
            <p className="text-sm leading-7 text-cream">{copy.text}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <Link href="/about" className="os-chip">
                <span aria-hidden="true">✣</span>
                {copy.more} →
              </Link>
            </div>
          </OsCard>

          <OsCard
            title="location.txt"
            label="SP"
            heading={copy.location}
            className="relative z-10 xl:absolute xl:right-[27%] xl:top-[9%] xl:w-60"
          >
            <p className="font-mono text-sm text-cream">{t.contact.location}</p>
          </OsCard>

          <GliderWindow className="relative z-30 justify-self-center xl:absolute xl:right-[3%] xl:top-[7%]" />

          <OsCard
            title="education.txt"
            label="ED"
            heading={copy.education}
            className="relative z-10 sm:col-span-2 lg:col-span-1 xl:absolute xl:bottom-[8%] xl:left-[47%] xl:w-72"
          >
            <p className="font-mono text-sm text-cream">
              {t.about.education.course}
            </p>
            <p className="mt-1 font-mono text-sm text-cream/70">
              {t.about.education.school}
            </p>
          </OsCard>
        </div>
      </div>
    </section>
  );
}
