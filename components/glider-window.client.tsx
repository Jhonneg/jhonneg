"use client";

import { useLife } from "@/lib/use-life";
import { useLanguage } from "./language-provider.client";
import DraggableWindow from "./draggable-window.client";

const W = 28;
const H = 18;

/**
 * Small old-OS window running Conway's Game of Life with gliders, styled like
 * the other desktop cards. Drag it by the title bar (mouse/trackpad); it
 * springs back when released. Position it with `className`.
 */
export default function GliderWindow({
  className = "relative",
}: {
  className?: string;
}) {
  const { t } = useLanguage();
  const { grid, gen, running, toggle } = useLife(W, H);

  return (
    <DraggableWindow className={`w-[190px] ${className}`}>
      <article aria-label="Game of Life" className="os-window">
        <div className="window-bar flex justify-between gap-2">
          <span>Glider 1.1</span>
          <span className="text-cream/60">
            GEN {String(gen).padStart(4, "0")}
          </span>
        </div>
        <div className="os-inset">
          <div
            aria-hidden="true"
            className="grid gap-px"
            style={{ gridTemplateColumns: `repeat(${W}, minmax(0, 1fr))` }}
          >
            {Array.from(grid, (cell, i) => (
              <div
                key={i}
                className={`aspect-square ${cell ? "bg-amber" : "bg-amber/10"}`}
              />
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between gap-2">
            <span className="font-pixel text-pixel leading-tight text-gold">
              Game of Life
            </span>
            <button type="button" onClick={toggle} className="os-chip">
              {running ? t.glider.pause : t.glider.play}
            </button>
          </div>
        </div>
      </article>
    </DraggableWindow>
  );
}
