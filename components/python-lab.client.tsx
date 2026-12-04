"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "./language-provider.client";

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

/** Heading and intro for the Python & AI part of the Python projects page. */
export function LabHeading() {
  const { t } = useLanguage();
  return (
    <div className="mb-8">
      <span className="tag">{t.lab.eyebrow}</span>
      <h2
        id="lab-title"
        className="mt-4 font-display text-display font-semibold text-cream"
      >
        {t.lab.title}
      </h2>
      <p className="mt-4 max-w-reading leading-8 text-cream/85">
        {t.lab.intro}
      </p>
    </div>
  );
}

/** RAG pipeline steps; the progress bars fill once it scrolls into view. */
export function RagPipeline({ className = "" }: { className?: string }) {
  const { t } = useLanguage();
  const pipelineRef = useRef<HTMLOListElement>(null);
  const [run, setRun] = useState(false);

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
    <div className={`window flex flex-col ${className}`}>
      <div className="window-bar">
        <span>py-rag/pipeline</span>
        <span className="text-cream/60">{t.lab.pipeline}</span>
      </div>
      <ol
        ref={pipelineRef}
        className="flex-1 divide-y divide-cream/10 px-4 py-2"
      >
        {steps.map((step, i) => (
          <li key={step} className="py-2.5">
            <div className="flex items-baseline gap-2">
              <span className="font-pixel text-pixel text-cream/50">
                [{String(i + 1).padStart(2, "0")}]
              </span>
              <span className="shrink-0 bg-plum-800 px-1.5 font-pixel text-pixel text-amber">
                {step}()
              </span>
              <p className="text-sm leading-6 text-cream/90">
                {t.lab.steps[step]}
              </p>
            </div>
            <div
              aria-hidden="true"
              className="mt-1.5 h-1.5 border border-cream/20 bg-plum-900"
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
  );
}

/** Study notebooks on GitHub. */
export function LabNotebooks({ className = "" }: { className?: string }) {
  const { t } = useLanguage();
  return (
    <div className={`window ${className}`}>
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
  );
}
