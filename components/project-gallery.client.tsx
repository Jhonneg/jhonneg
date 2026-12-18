"use client";

import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import { projectsData, projectsDataPython } from "@/constants/projects";
import { useLanguage } from "./language-provider.client";
import ProjectCard from "./project-card.server";
import { PageHeader } from "./retro";

/**
 * Project gallery for one category. Optional slots: `heading` below the
 * category nav, `aside` in a right-hand column beside the cards, and `footer`
 * below everything.
 */
export default function ProjectGallery({
  category,
  heading,
  aside,
  footer,
}: {
  category: "js" | "python";
  heading?: ReactNode;
  aside?: ReactNode;
  footer?: ReactNode;
}) {
  const { t } = useLanguage();
  const priority =
    category === "js"
      ? [
          "Echoes",
          "Planets Express",
          "Multiplayer Pong",
          "Lina",
          "Discord weather bot",
          "Face Recognition App",
        ]
      : ["Job Agent", "RAG App", "ReAct Agent", "Commandline Quiz game"];
  const projects = [
    ...(category === "js" ? projectsData : projectsDataPython),
  ].sort((a, b) => priority.indexOf(a.name) - priority.indexOf(b.name));

  return (
    <section className="shell pb-16 text-left" aria-labelledby="gallery-title">
      <PageHeader
        id="gallery-title"
        label={`ls ~/projects/${category}`}
        title={t.gallery.title}
      >
        <p>{t.gallery.intro}</p>
      </PageHeader>
      <nav
        aria-label={t.gallery.categories}
        className="mb-8 flex flex-wrap gap-1.5"
      >
        {(
          [
            ["js", t.gallery.javascript],
            ["python", t.gallery.python],
          ] as const
        ).map(([value, label]) => (
          <Link
            key={value}
            href={`/projects/${value}`}
            aria-current={category === value ? "page" : undefined}
            className={`inline-flex min-h-11 items-center border px-5 font-pixel text-pixel transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sun ${category === value ? "border-amber bg-amber text-plum-950" : "border-cream/25 bg-plum-850 text-cream hover:border-amber hover:text-amber"}`}
          >
            {label}
          </Link>
        ))}
      </nav>
      {heading}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
        {projects.map((project, index) => {
          let span: string;
          if (aside) {
            // First card beside the aside; the rest pair up at half width.
            const rest = projects.length - 1;
            const lastAlone = index === projects.length - 1 && rest % 2 === 1;
            span =
              index === 0
                ? "sm:col-span-2 lg:col-span-7"
                : lastAlone
                  ? "sm:col-span-2 lg:col-span-12"
                  : "lg:col-span-6";
          } else {
            const lastUnpaired =
              index === projects.length - 1 && projects.length % 2 === 1;
            span = lastUnpaired
              ? "sm:col-span-2 lg:col-span-12"
              : [
                  "lg:col-span-8",
                  "lg:col-span-4",
                  "lg:col-span-4",
                  "lg:col-span-8",
                  "lg:col-span-6",
                  "lg:col-span-6",
                ][index % 6];
          }
          const card = (
            <ProjectCard key={project.name} {...project} className={span} />
          );
          return index === 0 && aside ? (
            <Fragment key={project.name}>
              {card}
              <div className="sm:col-span-2 lg:col-span-5">{aside}</div>
            </Fragment>
          ) : (
            card
          );
        })}
      </div>
      {footer}
      {projects.length === 0 && (
        <p role="status" className="py-8">
          {t.gallery.empty}
        </p>
      )}
    </section>
  );
}
