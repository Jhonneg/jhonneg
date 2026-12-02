"use client";

import type { ProjectCardProps } from "@/constants/projects";
import { useLanguage } from "./language-provider.client";
import ProjectVideo from "./project-video.client";

/**
 * Homepage project window: the video plays behind a details overlay, hover
 * reveals the video and a click opens the demo (or source) in a new tab.
 */
export default function VideoWindow({
  project,
  className = "",
  mediaClassName = "min-h-72",
  fit = "cover",
}: {
  project: ProjectCardProps;
  className?: string;
  mediaClassName?: string;
  fit?: "cover" | "contain";
}) {
  const { t } = useLanguage();
  const sourceOnly = project.linkKind === "source";
  return (
    <div className={`window flex flex-col text-cream ${className}`}>
      <div className="window-bar">
        <span className="truncate">{project.name}</span>
        <span className="text-cream/60">{sourceOnly ? "src" : "demo"} ↗</span>
      </div>
      <a
        href={project.anchorLink}
        target="_blank"
        rel="noreferrer"
        aria-label={`${sourceOnly ? t.featured.source : t.featured.demo}: ${project.name} (${t.featured.newTab})`}
        className={`featured-project-card group relative flex flex-1 items-end overflow-hidden bg-plum-950 text-left focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-sun ${mediaClassName}`}
      >
        <ProjectVideo
          name={project.name}
          className={`pointer-events-none absolute inset-0 size-full ${fit === "cover" ? "object-cover" : "object-contain"}`}
          mediaUrl={project.mediaUrl}
        />
        <div className="project-overlay dots pointer-events-none absolute inset-0 bg-plum-950/55 transition-opacity duration-300 group-hover:opacity-0 group-focus-visible:opacity-100" />
        <div className="project-overlay relative z-10 m-3 w-[calc(100%-1.5rem)] border border-cream/20 bg-plum-950/90 p-4 transition-opacity duration-300 group-hover:opacity-0 group-focus-visible:opacity-100">
          <h3 className="font-display text-2xl font-semibold text-amber">
            {project.name}
          </h3>
          <p className="mt-2 text-sm leading-6 text-cream">
            {t.projects[project.name]}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span key={tech} className="chip">
                {tech}
              </span>
            ))}
          </div>
          {sourceOnly && (
            <p className="mt-4 text-xs text-amber underline">
              {t.featured.source}
            </p>
          )}
        </div>
      </a>
    </div>
  );
}
