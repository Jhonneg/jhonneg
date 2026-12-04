"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Shared stacking order: the window grabbed last is drawn on top.
let topZ = 30;

/**
 * Lets a `Window` be dragged by its title bar, like a desktop window. On
 * release it springs back to where it started. Mouse/trackpad only: on touch
 * screens dragging would fight page scrolling. Movement is limited to the
 * nearest `[data-drag-bounds]` ancestor (or section/footer). Dragging is
 * decorative, so the content works the same without it.
 */
export default function DraggableWindow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [z, setZ] = useState<number | undefined>();
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => {
      setEnabled(fine.matches);
      if (!fine.matches) setOffset({ x: 0, y: 0 });
    };
    update();
    fine.addEventListener("change", update);
    return () => fine.removeEventListener("change", update);
  }, []);

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    const node = ref.current;
    const target = event.target;
    if (!enabled || !node || event.button !== 0) return;
    if (!(target instanceof Element) || !target.closest(".window-bar")) return;
    const area =
      node.parentElement?.closest("[data-drag-bounds]") ??
      node.closest("section, footer");
    if (!area) return;

    event.preventDefault();
    node.setPointerCapture(event.pointerId);
    setZ(++topZ);
    setDragging(true);

    const bounds = area.getBoundingClientRect();
    const box = node.getBoundingClientRect();
    const start = { x: event.clientX, y: event.clientY };
    const clamp = (value: number, min: number, max: number) =>
      Math.min(Math.max(value, min), Math.max(min, max));

    const move = (e: PointerEvent) => {
      setOffset({
        x: clamp(
          e.clientX - start.x,
          bounds.left - box.left,
          bounds.right - box.right,
        ),
        y: clamp(
          e.clientY - start.y,
          bounds.top - box.top,
          bounds.bottom - box.bottom,
        ),
      });
    };
    const stop = () => {
      setDragging(false);
      setOffset({ x: 0, y: 0 });
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerup", stop);
      node.removeEventListener("pointercancel", stop);
      node.removeEventListener("lostpointercapture", stop);
    };
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerup", stop);
    node.addEventListener("pointercancel", stop);
    // Capture can be lost without a pointerup (e.g. the window loses focus
    // mid-drag); end the drag then too, or the window stays stuck.
    node.addEventListener("lostpointercapture", stop);
  }

  return (
    <div
      ref={ref}
      onPointerDown={onPointerDown}
      data-draggable={enabled || undefined}
      data-dragging={dragging || undefined}
      className={className}
      style={{
        transform:
          offset.x || offset.y
            ? `translate(${offset.x}px, ${offset.y}px)`
            : undefined,
        // Follow the pointer while dragging; spring back when released.
        transition: dragging
          ? "none"
          : "transform 550ms cubic-bezier(0.34, 1.56, 0.64, 1)",
        zIndex: z,
      }}
    >
      {children}
    </div>
  );
}
