"use client";

import { useEffect, useRef } from "react";

export type Blob = {
  /** Centre as a fraction of the field's width / height. */
  x: number;
  y: number;
  /** Radius as a fraction of the field's shorter side. */
  r: number;
  /** Peak density, 0–1. */
  a?: number;
};

type DitherFieldProps = {
  blobs: Blob[];
  /** Dot colour as "r g b". */
  rgb?: string;
  /** Distance between dot centres in CSS pixels. */
  cell?: number;
  className?: string;
};

// 8×8 Bayer matrix: ordered-dither thresholds for a halftone look.
const BAYER = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36,
  14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41,
  51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55,
  23, 61, 29, 53, 21,
].map((v) => (v + 0.5) / 64);
const FLOOR = 0.18;

/**
 * Decorative dithered blobs drawn on a canvas. Blobs drift slowly while the
 * field is visible; with reduced motion they are drawn once and stay still.
 */
export default function DitherField({
  blobs,
  rgb = "219 146 75",
  cell = 4,
  className = "",
}: DitherFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const [r, g, b] = rgb.split(" ").map(Number);
    let cols = 0;
    let rows = 0;
    let image: ImageData | null = null;
    let frame = 0;
    let visible = false;
    let last = 0;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      cols = Math.max(1, Math.ceil(box.width / cell));
      rows = Math.max(1, Math.ceil(box.height / cell));
      // Each dot occupies one pixel of a 2×2 block, so dots keep a gap.
      canvas.width = cols * 2;
      canvas.height = rows * 2;
      image = ctx.createImageData(canvas.width, canvas.height);
    };

    const draw = (time: number) => {
      if (!image) return;
      const data = image.data;
      data.fill(0);
      const short = Math.min(cols, rows);
      const t = time / 9000;
      const live = blobs.map((blob, i) => ({
        x: (blob.x + Math.sin(t + i * 1.7) * 0.025) * cols,
        y: (blob.y + Math.cos(t * 0.8 + i * 2.3) * 0.035) * rows,
        r2: (blob.r * short) ** 2,
        a: blob.a ?? 1,
      }));
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          let v = 0;
          for (const blob of live) {
            const dx = x - blob.x;
            const dy = y - blob.y;
            v += blob.a * Math.exp(-(dx * dx + dy * dy) / blob.r2);
          }
          // Cut the faint tails so blobs keep a shape instead of speckling
          // the whole field.
          if ((v - FLOOR) / (1 - FLOOR) > BAYER[(x & 7) + (y & 7) * 8]) {
            const o = (y * 2 * canvas.width + x * 2) * 4;
            data[o] = r;
            data[o + 1] = g;
            data[o + 2] = b;
            data[o + 3] = 255;
          }
        }
      }
      ctx.putImageData(image, 0, 0);
    };

    const loop = (time: number) => {
      frame = 0;
      if (!visible || motion.matches) return;
      // About 12 frames a second is plenty for a slow drift.
      if (time - last > 80) {
        last = time;
        draw(time);
      }
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      if (!frame && visible && !motion.matches) {
        frame = requestAnimationFrame(loop);
      }
    };

    resize();
    draw(0);

    const sizeObserver = new ResizeObserver(() => {
      resize();
      draw(last);
    });
    sizeObserver.observe(canvas);

    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    viewObserver.observe(canvas);

    const onMotion = () => {
      draw(last);
      start();
    };
    motion.addEventListener("change", onMotion);

    return () => {
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      viewObserver.disconnect();
      motion.removeEventListener("change", onMotion);
    };
  }, [blobs, rgb, cell]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none [image-rendering:pixelated] ${className}`}
    />
  );
}
