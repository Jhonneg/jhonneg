"use client";

import { useEffect, useState } from "react";
import { ReactTyped } from "react-typed";
import Link from "next/link";
import DitherField, { type Blob } from "./dither-field.client";
import { useLanguage } from "./language-provider.client";
import { DataStrip } from "./retro";
import DraggableWindow from "./draggable-window.client";

const stackLines = [
  "Node.js · React · Docker · AWS",
  "Python · RAG · LLM APIs",
];

// Amber "clouds" in the upper corners, fading into plum.
const heroBlobs: Blob[] = [
  { x: 0.02, y: 0.02, r: 0.34, a: 1.1 },
  { x: 0.22, y: -0.1, r: 0.24, a: 0.9 },
  { x: 0.98, y: 0.06, r: 0.36, a: 1.1 },
  { x: 0.78, y: -0.08, r: 0.2, a: 0.8 },
  { x: 1.04, y: 0.58, r: 0.2, a: 0.7 },
];

// base64 of "Node.js Express MongoDB Docker AWS Socket.io Jest React".
const strip =
  "Tm9kZS5qcyBFeHByZXNzIE1vbmdvREIgRG9ja2VyIEFXUyBTb2NrZXQuaW8gSmVzdCBSZWFjdA==";

export default function HomeHero() {
  const { locale, t } = useLanguage();
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(motion.matches);
    updateMotion();
    motion.addEventListener("change", updateMotion);
    return () => motion.removeEventListener("change", updateMotion);
  }, []);

  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-title">
      <div className="dots absolute inset-0" />
      <DitherField
        blobs={heroBlobs}
        className="absolute inset-0 size-full opacity-90"
      />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-plum-900 to-transparent" />
      {/* Calm the texture behind the text column so copy stays readable. */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_60%_at_50%_55%,theme(colors.plum.900)_30%,transparent_75%)]" />

      <DataStrip
        text={strip}
        className="absolute left-4 top-1/2 hidden w-3 -translate-y-1/2 lg:block xl:left-10"
      />

      <div className="shell relative pb-16 pt-10 text-center md:pb-24 md:pt-14">
        <DraggableWindow className="relative z-10 mx-auto w-full max-w-sm">
          <div className="window text-left">
            <div className="window-bar">
              <span>status.txt</span>
              <span className="text-cream/60">2026</span>
            </div>
            <div className="px-4 py-3 text-center font-pixel text-pixel text-cream">
              <p>
                <span
                  aria-hidden="true"
                  className="mr-2 inline-block size-2 animate-blink bg-amber align-middle"
                />
                {t.hero.status}
              </p>
              <Link
                href="/contact"
                className="link-amber mt-1 inline-flex min-h-11 items-center"
              >
                {t.hero.contact}
              </Link>
            </div>
          </div>
        </DraggableWindow>

        <p className="mx-auto mt-10 flex max-w-2xl items-baseline gap-2 bg-plum-900/85 px-3 py-1 text-sm text-cream/85 sm:text-base">
          <span className="shrink-0">Jhonne Guerra</span>
          <span
            aria-hidden="true"
            className="min-w-6 flex-1 border-b border-dotted border-cream/50"
          />
          <span className="text-right text-amber">{t.hero.role}</span>
        </p>

        <h1
          id="hero-title"
          className="mt-10 font-display text-mega font-semibold text-cream"
        >
          {t.hero.headline}
        </h1>

        <p className="mx-auto mt-6 min-h-6 font-pixel text-pixel text-amber">
          <span aria-hidden="true">$ stack --list </span>
          <span aria-hidden="true">
            {reducedMotion ? (
              stackLines.join(" / ")
            ) : (
              <ReactTyped
                key={locale}
                strings={stackLines}
                typeSpeed={45}
                backSpeed={20}
                backDelay={1800}
                loop
                cursorChar="▌"
              />
            )}
          </span>
          <span className="sr-only">{stackLines.join(", ")}</span>
        </p>

        <p className="mx-auto mt-8 max-w-reading text-left leading-8 text-cream/90 sm:text-center sm:text-lg">
          {t.hero.description}
        </p>

        <div className="mt-12 flex flex-col items-center justify-center gap-6 text-cream sm:flex-row sm:gap-14">
          <Link href="/projects/js" className="mega-link">
            {t.hero.projects}
          </Link>
          <a
            href="/CVWEB2027.pdf"
            download="Jhonne-Guerra-CV-PT-BR.pdf"
            className="mega-link"
          >
            {t.hero.cv}
          </a>
        </div>
      </div>
    </section>
  );
}
