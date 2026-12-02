import Link from "next/link";
import { stack } from "@/constants/stack";
import { PageHeader, Window } from "@/components/retro";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { getLocale } from "@/lib/i18n/server";
import { portfolioMetadata } from "@/lib/seo";

export function generateMetadata() {
  return portfolioMetadata("/about", "about");
}

function Command({ id, children }: { id: string; children: string }) {
  return (
    <h2 id={id} className="font-pixel text-2xl text-amber">
      <span aria-hidden="true">$ </span>
      {children}
    </h2>
  );
}

export default function Page() {
  const { about } = dictionaries[getLocale()];
  const projectLinks = [
    ["/projects/js", about.projects.planets],
    ["/projects/js", about.projects.pong],
    ["/projects/python", about.projects.rag],
  ] as const;

  return (
    <article className="shell pb-16 text-left" aria-labelledby="about-title">
      <PageHeader id="about-title" label="whoami" title={about.title}>
        <p>{about.intro}</p>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-12">
        <Window
          as="section"
          labelledBy="whoami-command"
          title="jhonne@portfolio:~"
          meta="bash"
          className="lg:col-span-7"
          bodyClassName="p-5 sm:p-8"
        >
          <Command id="whoami-command">{about.whoami.heading}</Command>
          <div className="mt-4 max-w-reading space-y-4 text-base leading-8 text-cream">
            <p>{about.whoami.story}</p>
            <p>{about.whoami.built}</p>
            <p>{about.whoami.goal}</p>
          </div>
        </Window>

        <div className="grid content-start gap-6 lg:col-span-5">
          <Window
            as="section"
            labelledBy="stack-command"
            title="stack.json"
            meta="cat"
            bodyClassName="dots p-5 sm:p-6"
          >
            <Command id="stack-command">{about.stack.heading}</Command>
            <dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {stack.map(({ key, technologies }) => (
                <div
                  key={key}
                  className="min-w-0 border border-cream/15 bg-plum-950/80 p-4"
                >
                  <dt className="font-pixel text-pixel text-gold">
                    {about.stack[key]}
                  </dt>
                  <dd className="mt-2 break-words text-sm leading-7 text-cream">
                    {technologies.join(" · ")}
                  </dd>
                </div>
              ))}
            </dl>
          </Window>

          <Window
            as="section"
            labelledBy="education-command"
            title="education.txt"
            meta="cat"
            bodyClassName="p-5 sm:p-6"
          >
            <Command id="education-command">{about.education.heading}</Command>
            <p className="mt-4 text-base leading-8 text-cream">
              {about.education.course} · {about.education.school}
            </p>
            <p className="mt-1 text-sm text-cream/80">
              {about.education.date}
            </p>
          </Window>
        </div>

        <Window
          as="section"
          labelledBy="projects-command"
          title="~/projects"
          meta="ls"
          className="lg:col-span-12"
          bodyClassName="p-5 sm:p-8"
        >
          <Command id="projects-command">{about.projects.heading}</Command>
          <p className="mt-4 text-cream">{about.projects.intro}</p>
          <ul className="mt-3 space-y-2 text-sm leading-7 text-cream sm:text-base">
            {projectLinks.map(([href, label]) => (
              <li key={label}>
                <span aria-hidden="true" className="text-cream/50">
                  ▸{" "}
                </span>
                <Link href={href} className="link-amber">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/projects/js"
            className="mega-link mt-8 text-cream"
          >
            {about.projects.view} →
          </Link>
        </Window>
      </div>
    </article>
  );
}
