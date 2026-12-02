"use client";

import { usePathname } from "next/navigation";
import { contact } from "@/constants/contact";
import { useLanguage } from "./language-provider.client";
import { DataStrip } from "./retro";
import DraggableWindow from "./draggable-window.client";

// base64 of "Full-Stack Developer · Backend Focused · Diadema, SP".
const strip =
  "RnVsbC1TdGFjayBEZXZlbG9wZXIgwrcgQmFja2VuZCBGb2N1c2VkIMK3IERpYWRlbWEsIFNQ";

export default function Footer() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const links = [
    ["GitHub", "https://github.com/jhonneg"],
    ["LinkedIn", contact.linkedIn],
    ["Email", `mailto:${contact.email}`],
  ] as const;

  // The Contact page already shows every link and the CV on its desktop board.
  if (pathname === "/contact") return null;

  return (
    <footer data-drag-bounds className="border-t border-cream/15 bg-plum-950">
      <div className="shell grid gap-10 py-12 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="font-display text-section font-semibold text-cream">
            {t.footer.cta}
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            {links.map(([label, href]) => (
              <li key={label}>
                <a
                  href={href}
                  {...(href.startsWith("http")
                    ? {
                        target: "_blank",
                        rel: "noopener noreferrer",
                        "aria-label": `${label} (${t.featured.newTab})`,
                      }
                    : {})}
                  className="link-amber inline-flex min-h-11 items-center font-pixel text-pixel"
                >
                  {label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
        <DraggableWindow className="relative w-full max-w-xs">
          <div className="window">
            <div className="window-bar">
              <span>jhonne.sys</span>
              <span className="text-cream/60">v2026</span>
            </div>
            <div className="space-y-1 p-3 font-pixel text-pixel text-cream/80">
              <p>© 2026 Jhonne Guerra</p>
              <p>{t.contact.location}</p>
              <p>{t.footer.built}</p>
            </div>
          </div>
        </DraggableWindow>
      </div>
      <DataStrip text={strip} className="shell pb-6" />
    </footer>
  );
}
