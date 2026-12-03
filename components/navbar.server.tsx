"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import ghSvg from "@/public/github-mark-white.svg";
import LanguageToggle from "./language-toggle.client";
import { useLanguage } from "./language-provider.client";

export default function Navbar() {
  const { t } = useLanguage();
  const pathname = usePathname();
  return (
    <nav
      aria-label={t.navigation.label}
      className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 border border-cream/25 bg-plum-950/95 p-1.5 shadow-[4px_4px_0_theme(colors.plum.950)] backdrop-blur md:sticky md:inset-x-auto md:top-0 md:flex md:items-stretch md:gap-1.5 md:border-0 md:border-b md:bg-plum-900/90 md:p-1.5 md:shadow-none"
    >
      <span
        aria-hidden="true"
        className="hidden items-center bg-cream px-3 font-display text-lg font-semibold tracking-tight text-plum-950 md:flex"
      >
        Jhonne Guerra
      </span>
      <ul className="grid grid-cols-4 gap-1 md:flex md:flex-1 md:items-stretch md:justify-center md:gap-1.5">
        {(
          [
            ["/", t.navigation.home, t.navigation.home],
            ["/projects/js", t.navigation.projects, t.navigation.projects],
            ["/about", t.navigation.about, t.navigation.aboutShort],
            ["/contact", t.navigation.contact, t.navigation.contact],
          ] as const
        ).map(([href, label, shortLabel]) => (
          <li key={href} className="min-w-0">
            <Link
              href={href}
              aria-label={label}
              aria-current={
                (
                  href === "/projects/js"
                    ? pathname.startsWith("/projects/")
                    : pathname === href
                )
                  ? "page"
                  : undefined
              }
              className="flex min-h-11 items-center justify-center border border-cream/15 bg-plum-850 px-1 text-center font-display text-sm leading-tight text-cream underline-offset-4 transition hover:border-cream hover:bg-cream hover:text-plum-950 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sun aria-[current=page]:border-amber aria-[current=page]:bg-amber aria-[current=page]:text-plum-950 aria-[current=page]:no-underline md:px-4 md:text-base"
            >
              <span className="md:hidden">{shortLabel}</span>
              <span className="hidden md:inline">{label}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-1 flex items-center justify-between gap-1.5 border-t border-cream/15 pt-1 md:mt-0 md:border-0 md:pt-0">
        <a
          href="https://github.com/jhonneg"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.navigation.github}
          className="flex size-11 items-center justify-center border border-cream/15 bg-plum-850 transition hover:border-amber focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sun"
        >
          <Image
            className="motion-safe:animate-spin-slow"
            width={24}
            height={24}
            src={ghSvg}
            alt=""
          />
        </a>
        <LanguageToggle />
      </div>
    </nav>
  );
}
