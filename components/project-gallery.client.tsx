"use client";

import Link from "next/link";
import { projectsData, projectsDataPython } from "@/constants/projects";
import { useLanguage } from "./language-provider.client";
import ProjectCard from "./project-card.server";
import { PageHeader } from "./retro";

export default function ProjectGallery({
  category,
}: {
  category: "js" | "python";
}) {
  const { t } = useLanguage();
  const priority =
    category === "js"
      ? [
          "Planets Express",
          "Multiplayer Pong",
          "Lain Chatbot",
          "Lina",
          "Discord weather bot",
          "Face Recognition App",
        ]
      : ["RAG App", "ReAct Agent", "Commandline Quiz game"];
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
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
        {projects.map((project, index) => {
          const lastUnpaired =
            index === projects.length - 1 && projects.length % 2 === 1;
          const span = lastUnpaired
            ? "sm:col-span-2 lg:col-span-12"
            : [
                "lg:col-span-8",
                "lg:col-span-4",
                "lg:col-span-4",
                "lg:col-span-8",
                "lg:col-span-6",
                "lg:col-span-6",
              ][index % 6];
          return (
            <ProjectCard key={project.name} {...project} className={span} />
          );
        })}
      </div>
      {projects.length === 0 && (
        <p role="status" className="py-8">
          {t.gallery.empty}
        </p>
      )}
    </section>
  );
}
