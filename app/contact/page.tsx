import type { ReactNode } from "react";
import Image from "next/image";
import discordSvg from "@/public/icons8-discord.svg";
import { WhatsAppButton } from "@/components/whatsappbutton.client";
import { PageHeader } from "@/components/retro";
import DraggableWindow from "@/components/draggable-window.client";
import DitherField, { type Blob } from "@/components/dither-field.client";
import Clock from "@/components/clock.client";
import { contact } from "@/constants/contact";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { getLocale } from "@/lib/i18n/server";
import { portfolioMetadata } from "@/lib/seo";

export function generateMetadata() {
  return portfolioMetadata("/contact", "contact");
}

const desktopBlobs: Blob[] = [
  { x: 0.02, y: 0.95, r: 0.45, a: 1 },
  { x: 0.5, y: 1.08, r: 0.35, a: 0.8 },
  { x: 1.0, y: 0.3, r: 0.42, a: 1 },
];

/** Compact old-OS window: title bar, inverted label, bevelled body. */
function OsWindow({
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

export default function Page() {
  const { contact: copy } = dictionaries[getLocale()];

  return (
    <section className="shell pb-16 text-left" aria-labelledby="contact-title">
      <PageHeader id="contact-title" label={copy.location} title={copy.title} />

      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <span className="tag">contact.os</span>
        <p className="drag-hint items-center gap-2 font-pixel text-pixel text-cream/60">
          <span aria-hidden="true" className="text-amber">
            ✥
          </span>
          {copy.dragHint}
        </p>
      </div>

      {/* Amber desktop: windows are scattered on wide screens, stacked below. */}
      <div
        data-drag-bounds
        className="relative overflow-hidden border border-plum-950 bg-amber p-3 [--dot:rgb(18_12_18/0.25)] sm:p-5 lg:h-[38rem] lg:p-0"
      >
        <div className="dots absolute inset-0" />
        <DitherField
          blobs={desktopBlobs}
          rgb="18 12 18"
          className="absolute inset-0 size-full opacity-70"
        />

        <div className="relative grid gap-4 sm:grid-cols-2 lg:static lg:block">
          <h2 className="sr-only">{copy.primary}</h2>
          <OsWindow
            title="mail.app"
            label="@"
            heading={copy.email}
            className="relative z-10 lg:absolute lg:left-[3%] lg:top-[6%] lg:w-72"
          >
            <p className="break-all font-mono text-sm text-cream">
              {contact.email}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <a href={`mailto:${contact.email}`} className="os-chip">
                <span aria-hidden="true">✣</span>
                {copy.emailAction}
              </a>
            </div>
          </OsWindow>

          <OsWindow
            title="linkedin.url"
            label="in"
            heading={copy.linkedIn}
            className="relative z-30 lg:absolute lg:left-[27%] lg:top-[34%] lg:w-[21rem] xl:w-[25rem]"
          >
            <p className="break-words font-mono text-sm text-cream">
              linkedin.com/in/jhonne-guerra-505494197
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <a
                href={contact.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${copy.linkedInAction}: LinkedIn (${copy.newTab})`}
                className="os-chip"
              >
                <span aria-hidden="true">✣</span>
                {copy.linkedInAction} ↗
              </a>
            </div>
          </OsWindow>

          <OsWindow
            title="github.com"
            label="GH"
            heading={copy.github}
            className="relative z-10 lg:absolute lg:bottom-[7%] lg:left-[3%] lg:w-72"
          >
            <p className="font-mono text-sm text-cream">github.com/Jhonneg</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <a
                href="https://github.com/jhonneg"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${copy.githubAction}: GitHub (${copy.newTab})`}
                className="os-chip"
              >
                <span aria-hidden="true">✣</span>
                {copy.githubAction} ↗
              </a>
            </div>
          </OsWindow>

          <OsWindow
            title="cv.pdf"
            label="CV"
            heading={copy.cvTitle}
            className="relative z-10 lg:absolute lg:right-[24%] lg:top-[9%] lg:w-56 xl:right-[22%]"
          >
            <p className="font-mono text-sm text-cream">{copy.cvNote}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <a
                href="/CVWEB2026.pdf"
                download="Jhonne-Guerra-CV-PT-BR.pdf"
                className="os-chip"
              >
                <span aria-hidden="true">✣</span>
                {copy.cvAction} ↓
              </a>
            </div>
          </OsWindow>

          <h2 className="sr-only">{copy.other}</h2>
          <OsWindow
            title="whatsapp"
            label="WA"
            heading={copy.whatsapp}
            className="relative z-20 lg:absolute lg:left-[28%] lg:top-[5%] lg:w-56 xl:left-[31%] xl:w-60"
          >
            <WhatsAppButton className="os-chip">
              <span aria-hidden="true">✣</span>
              {copy.whatsappAction} ↗
            </WhatsAppButton>
          </OsWindow>

          <OsWindow
            title="discord"
            label="DC"
            heading={copy.discord}
            className="relative z-20 lg:absolute lg:bottom-[8%] lg:right-[3%] lg:w-72"
          >
            <p className="text-sm text-cream/85">{copy.discordHelp}</p>
            <div className="mt-2 flex items-center gap-2">
              <Image width={22} height={22} src={discordSvg} alt="" />
              <span className="font-pixel text-2xl text-amber">
                {contact.discord}
              </span>
            </div>
          </OsWindow>

          <DraggableWindow className="relative z-20 sm:col-span-2 lg:absolute lg:right-[3%] lg:top-[4%] lg:w-52">
            <Clock className="os-window" />
          </DraggableWindow>
        </div>
      </div>
    </section>
  );
}
