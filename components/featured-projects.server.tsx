"use client";

import Link from "next/link";
import { projectsData, projectsDataPython } from "@/constants/projects";
import { stack } from "@/constants/stack";
import { useLanguage } from "./language-provider.client";
import type { FeaturedProjectName } from "@/lib/i18n/dictionaries";
import VideoWindow from "./video-window.client";
import DitherField, { type Blob } from "./dither-field.client";
import Clock from "./clock.client";

const featuredProjects: FeaturedProjectName[] = [
  "Lina",
  "Multiplayer Pong",
  "Face Recognition App",
];
const allProjects = [...projectsData, ...projectsDataPython];

// Desktop placement of the three project windows and two widgets.
const layout = [
  "lg:col-span-7 lg:row-span-2",
  "lg:col-span-5",
  "lg:col-span-5",
];

const bandBlobs: Blob[] = [
  { x: 0.08, y: 0.85, r: 0.35, a: 0.9 },
  { x: 0.55, y: 1.05, r: 0.3, a: 0.7 },
  { x: 0.97, y: 0.25, r: 0.32, a: 0.8 },
];

export default function FeaturedProjects() {
  const { t } = useLanguage();
  return (
    <section
      aria-labelledby="featured-projects-title"
      className="relative overflow-hidden bg-amber text-plum-950 [--dot:rgb(18_12_18/0.22)]"
    >
      <div className="dots absolute inset-0" />
      <DitherField
        blobs={bandBlobs}
        rgb="18 12 18"
        cell={4}
        className="absolute inset-0 size-full opacity-60"
      />

      <div className="shell relative py-16 md:py-24">
        <div className="corners flex flex-col gap-4 px-4 py-6 text-plum-950/60 sm:flex-row sm:items-end sm:justify-between md:px-8 md:py-10">
          <div>
            <span className="inline-block bg-plum-950 px-1.5 py-0.5 font-pixel text-pixel text-amber">
              {t.featured.eyebrow}
            </span>
            <h2
              id="featured-projects-title"
              className="mt-4 font-display text-display font-semibold text-plum-950"
            >
              {t.featured.title}
            </h2>
          </div>
          <Link
            href="/projects/js"
            className="group inline-flex min-h-11 w-fit items-center font-pixel text-xl text-plum-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-plum-950"
          >
            <span className="-mx-2 px-2 py-1 underline decoration-1 underline-offset-4 transition group-hover:bg-plum-950 group-hover:text-amber group-hover:no-underline">
              {t.featured.all} →
            </span>
          </Link>
        </div>

        <div className="mt-10 border border-plum-950 bg-amber/40 p-3 sm:p-5">
          <span className="inline-block bg-plum-950 px-1.5 py-0.5 font-pixel text-pixel text-amber">
            jhonne.os
          </span>
          <div className="mt-4 grid gap-5 lg:grid-cols-12">
            {featuredProjects.map((name, index) => {
              const project = allProjects.find((entry) => entry.name === name);
              if (!project) return null;
              return (
                <VideoWindow
                  key={project.name}
                  project={project}
                  className={layout[index]}
                  mediaClassName={
                    index === 0 ? "min-h-80 lg:min-h-[30rem]" : "min-h-72"
                  }
                />
              );
            })}
            <div className="window text-cream lg:col-span-8">
              <div className="window-bar">
                <span>stack.json</span>
                <span className="text-cream/60">cat</span>
              </div>
              <dl className="grid gap-x-6 gap-y-3 p-4 font-mono text-sm sm:grid-cols-2">
                {stack.map(({ key, technologies }) => (
                  <div key={key}>
                    <dt className="text-gold">&quot;{t.about.stack[key]}&quot;:</dt>
                    <dd className="mt-1 text-cream/90">
                      {technologies.join(" · ")}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <Clock className="text-cream lg:col-span-4" />
          </div>
        </div>
      </div>
    </section>
  );
}
