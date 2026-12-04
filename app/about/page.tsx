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
  const { about, contact } = dictionaries[getLocale()];
  return (
    <article className="shell pb-16 text-left" aria-labelledby="about-title">
      <PageHeader id="about-title" label="whoami" title={about.title}>
        <p>{about.intro}</p>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="grid content-start gap-6 lg:col-span-7">
          <Window
            as="section"
            labelledBy="whoami-command"
            title="jhonne@portfolio:~"
            meta="bash"
            bodyClassName="p-5 sm:p-8"
          >
            <Command id="whoami-command">{about.whoami.heading}</Command>
            <div className="mt-4 max-w-reading space-y-4 text-base leading-8 text-cream">
              <p>{about.whoami.story}</p>
              <p>{about.whoami.built}</p>
              <p>{about.whoami.goal}</p>
            </div>
          </Window>

          <Window
            as="section"
            labelledBy="experience-command"
            title="experience.txt"
            meta="cat"
            bodyClassName="p-5 sm:p-8"
          >
            <Command id="experience-command">
              {about.experience.heading}
            </Command>
            <div className="mt-4 border-l-2 border-amber pl-4">
              <h3 className="flex flex-wrap items-baseline justify-between gap-x-4 text-lg font-semibold text-cream">
                <span>{about.experience.role}</span>
                <span className="font-mono text-sm font-normal text-cream/70">
                  {about.experience.year}
                </span>
              </h3>
              <p className="mt-1 font-mono text-sm text-amber">
                {about.experience.company} · {about.experience.kind}
              </p>
              <p className="mt-3 max-w-reading text-base leading-8 text-cream">
                {about.experience.text}
              </p>
              <a
                href="https://tupilimpeza.com.br/"
                target="_blank"
                rel="noopener noreferrer"
                className="link-amber mt-2 inline-block"
              >
                {about.experience.site} ↗
                <span className="sr-only"> ({contact.newTab})</span>
              </a>
            </div>
          </Window>
        </div>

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
            <p className="mt-1 text-sm text-cream/80">{about.education.date}</p>
          </Window>
        </div>
      </div>
    </article>
  );
}
