"use client";

import { useEffect, useRef, useState } from "react";
import { projectsDataPython } from "@/constants/projects";
import { useLanguage } from "./language-provider.client";
import DitherField, { type Blob } from "./dither-field.client";
import VideoWindow from "./video-window.client";

const steps = ["load", "chunk", "embed", "store", "ask"] as const;
const ragStack = [
  "Python",
  "LangChain",
  "OpenAI",
  "ChromaDB",
  "Pinecone",
  "Streamlit",
];
// Public study repositories; descriptions in the dictionaries follow each README.
const repos = [
  "py-langgragh",
  "interview-py",
  "py-mcp",
  "py-langchain",
  "py-rubber-ducky",
] as const;

const labBlobs: Blob[] = [
  { x: 1.0, y: 0.15, r: 0.32, a: 0.9 },
  { x: 0.9, y: 0.95, r: 0.28, a: 0.7 },
  { x: -0.02, y: 0.6, r: 0.2, a: 0.6 },
];

export default function AiLab() {
  const { t } = useLanguage();
  const pipelineRef = useRef<HTMLOListElement>(null);
  const [run, setRun] = useState(false);
  const rag = projectsDataPython.find((p) => p.name === "RAG App");
  const react = projectsDataPython.find((p) => p.name === "ReAct Agent");

  // Fill the pipeline bars once the window scrolls into view.
  useEffect(() => {
    const list = pipelineRef.current;
    if (!list) return;
    if (!("IntersectionObserver" in window)) {
      setRun(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRun(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      aria-labelledby="lab-title"
      className="relative overflow-hidden border-y border-cream/10 bg-plum-950"
    >
      <div className="dots absolute inset-0 [--dot:rgb(197_159_96/0.12)]" />
      <DitherField
        blobs={labBlobs}
        rgb="197 159 96"
        className="absolute inset-0 size-full opacity-50"
      />

      <div className="shell relative py-16 md:py-24">
        <div className="corners px-4 py-6 text-cream/40 md:px-8 md:py-10">
          <span className="tag">{t.lab.eyebrow}</span>
          <h2
            id="lab-title"
            className="mt-4 font-display text-display font-semibold text-cream"
          >
            {t.lab.title}
          </h2>
          <p className="mt-6 max-w-reading leading-8 text-cream/85">
            {t.lab.intro}
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          <div className="window flex flex-col lg:col-span-5">
            <div className="window-bar">
              <span>py-rag/pipeline</span>
              <span className="text-cream/60">{t.lab.pipeline}</span>
            </div>
            <ol ref={pipelineRef} className="flex-1 divide-y divide-cream/10 p-4">
              {steps.map((step, i) => (
                <li key={step} className="py-3">
                  <div className="flex items-baseline gap-3">
                    <span className="font-pixel text-pixel text-cream/50">
                      [{String(i + 1).padStart(2, "0")}]
                    </span>
                    <span className="bg-plum-800 px-1.5 font-pixel text-pixel text-amber">
                      {step}()
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-cream/90">
                    {t.lab.steps[step]}
                  </p>
                  <div
                    aria-hidden="true"
                    className="mt-2 h-2 border border-cream/20 bg-plum-900"
                  >
                    <div
                      className="h-full origin-left bg-gold transition-transform duration-700 ease-out"
                      style={{
                        transform: `scaleX(${run ? 1 : 0})`,
                        transitionDelay: `${i * 450}ms`,
                      }}
                    />
                  </div>
                </li>
              ))}
            </ol>
            <div className="flex flex-wrap items-center gap-2 border-t border-cream/20 p-3">
              {ragStack.map((tech) => (
                <span key={tech} className="chip">
                  {tech}
                </span>
              ))}
              <a
                href="https://github.com/Jhonneg/py-rag"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t.gallery.source}: py-rag (${t.featured.newTab})`}
                className="link-amber ml-auto inline-flex min-h-11 items-center font-pixel text-pixel"
              >
                py-rag ↗
              </a>
            </div>
          </div>

          <div className="grid gap-5 lg:col-span-7">
            {rag && (
              <VideoWindow
                project={rag}
                fit="contain"
                mediaClassName="min-h-80 lg:min-h-[22rem]"
              />
            )}
            {react && (
              <VideoWindow project={react} fit="contain" mediaClassName="min-h-72" />
            )}
          </div>

          <div className="window lg:col-span-12">
            <div className="window-bar">
              <span>~/lab</span>
              <span className="text-cream/60">{t.lab.notebooks}</span>
            </div>
            <div className="p-4 sm:p-6">
              <p className="font-pixel text-pixel text-gold">
                <span aria-hidden="true">$ ls ~/lab · </span>
                {t.lab.notebooksIntro}
              </p>
              <ul className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
                {repos.map((repo) => (
                  <li key={repo} className="rule-col border-cream/30">
                    <a
                      href={`https://github.com/Jhonneg/${repo}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${repo} — GitHub (${t.featured.newTab})`}
                      className="link-amber inline-flex min-h-11 items-center font-pixel text-pixel"
                    >
                      {repo} ↗
                    </a>
                    <p className="text-sm leading-6 text-cream/85">
                      {t.lab.repos[repo]}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
