"use client";

import { useState } from "react";
import type { ProjectCardProps } from "@/constants/projects";
import { useLanguage } from "./language-provider.client";
import ProjectVideo from "./project-video.client";

export default function ProjectCard({
  name,
  anchorLink,
  mediaUrl,
  techStack,
  sourceLink,
  linkKind = "demo",
  className = "",
}: ProjectCardProps & { className?: string }) {
  const { t } = useLanguage();
  const [failed, setFailed] = useState(false);

  return (
    <article
      className={`project-card window flex min-w-0 flex-col ${className}`}
      data-failed={failed}
    >
      <div className="window-bar" aria-hidden="true">
        <span className="truncate">{name}</span>
        <span className="text-cream/60">
          {linkKind === "source" ? "src" : "demo"} ↗
        </span>
      </div>
      <a
        href={anchorLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${linkKind === "source" ? t.gallery.source : t.gallery.demo}: ${name} (${t.featured.newTab})`}
        className="project-media relative flex min-h-96 flex-1 items-end bg-plum-950 p-4 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-sun sm:p-5"
      >
        <ProjectVideo
          name={name}
          className="pointer-events-none absolute inset-0 size-full object-contain"
          mediaUrl={mediaUrl}
          onError={() => {
            setFailed(true);
          }}
        />
        <div className="project-overlay dots pointer-events-none absolute inset-0 bg-plum-950/55" />
        <div className="project-overlay project-panel relative w-full max-w-xl border border-cream/20 bg-plum-950/90 p-5 text-left">
          <h2 className="break-words font-display text-2xl font-semibold text-amber sm:text-3xl">
            {name}
          </h2>
          <p className="mt-3 text-sm leading-6 text-cream">
            {t.projects[name]}
          </p>
          <ul aria-label={name} className="mt-4 flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <li key={tech} className="chip">
                {tech}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-amber underline">
            {linkKind === "source" ? t.gallery.sourceOnly : t.gallery.demo} ↗
          </p>
        </div>
      </a>
      {failed && (
        <p role="status" className="px-5 pt-4 text-sm text-amber">
          {t.gallery.unavailable}
        </p>
      )}
      {sourceLink !== anchorLink && (
        <div className="flex flex-wrap items-center gap-2 border-t border-cream/20 bg-plum-950 px-3 py-1">
          <span aria-hidden="true" className="font-pixel text-pixel text-cream/50">
            git
          </span>
          <a
            href={sourceLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t.gallery.source}: ${name} (${t.featured.newTab})`}
            className="link-amber ml-auto inline-flex min-h-11 items-center px-2 font-pixel text-pixel"
          >
            {t.gallery.source} ↗
          </a>
        </div>
      )}
    </article>
  );
}
