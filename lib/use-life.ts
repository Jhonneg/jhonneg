"use client";

import { useCallback, useEffect, useState } from "react";

/** Glider shape as [x, y] offsets. */
const GLIDER: ReadonlyArray<readonly [number, number]> = [
  [1, 0],
  [2, 1],
  [0, 2],
  [1, 2],
  [2, 2],
];
const TICK_MS = 450;
const RESEED_EVERY = 400;
const MIN_ALIVE = 3;

type Life = { grid: Uint8Array; gen: number };

/** An empty grid with two gliders at random spots, each randomly mirrored. */
function seed(width: number, height: number): Uint8Array {
  const grid = new Uint8Array(width * height);
  for (let n = 0; n < 2; n++) {
    const ox = Math.floor(Math.random() * width);
    const oy = Math.floor(Math.random() * height);
    const flipX = Math.random() < 0.5;
    const flipY = Math.random() < 0.5;
    for (const [gx, gy] of GLIDER) {
      const x = (ox + (flipX ? 2 - gx : gx)) % width;
      const y = (oy + (flipY ? 2 - gy : gy)) % height;
      grid[y * width + x] = 1;
    }
  }
  return grid;
}

/** One generation of B3/S23 on a toroidal grid (edges wrap around). */
function step(grid: Uint8Array, width: number, height: number): Uint8Array {
  const next = new Uint8Array(grid.length);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let neighbours = 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (dx === 0 && dy === 0) continue;
          const nx = (x + dx + width) % width;
          const ny = (y + dy + height) % height;
          neighbours += grid[ny * width + nx];
        }
      }
      const alive = grid[y * width + x] === 1;
      next[y * width + x] =
        neighbours === 3 || (alive && neighbours === 2) ? 1 : 0;
    }
  }
  return next;
}

function sameGrid(a: Uint8Array, b: Uint8Array) {
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
  return true;
}

function countAlive(grid: Uint8Array) {
  let alive = 0;
  for (let i = 0; i < grid.length; i++) alive += grid[i];
  return alive;
}

/**
 * Conway's Game of Life seeded with two gliders. Ticks every 450 ms while
 * running and reseeds (keeping the generation count) when the board stops
 * changing, drops below 3 live cells, or every 400 generations. Starts paused
 * when the user prefers reduced motion.
 */
export function useLife(width: number, height: number) {
  // Seeded after mount: a random grid on the server would not match the client.
  const [life, setLife] = useState<Life>(() => ({
    grid: new Uint8Array(width * height),
    gen: 0,
  }));
  const [running, setRunning] = useState(false);

  useEffect(() => {
    setLife({ grid: seed(width, height), gen: 0 });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    setRunning(!reduce.matches);
  }, [width, height]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setLife(({ grid, gen }) => {
        const next = step(grid, width, height);
        const nextGen = gen + 1;
        const reseed =
          sameGrid(grid, next) ||
          countAlive(next) < MIN_ALIVE ||
          nextGen % RESEED_EVERY === 0;
        return { grid: reseed ? seed(width, height) : next, gen: nextGen };
      });
    }, TICK_MS);
    return () => clearInterval(id);
  }, [running, width, height]);

  const toggle = useCallback(() => setRunning((value) => !value), []);

  return { grid: life.grid, gen: life.gen, running, toggle };
}
