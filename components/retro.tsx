import type { ReactNode } from "react";

/** Retro desktop window: a title bar over framed content. */
export function Window({
  title,
  meta,
  children,
  className = "",
  bodyClassName = "",
  as: Tag = "div",
  labelledBy,
}: {
  title: ReactNode;
  meta?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  as?: "div" | "section" | "article" | "aside";
  labelledBy?: string;
}) {
  return (
    <Tag className={`window ${className}`} aria-labelledby={labelledBy}>
      <div className="window-bar">
        <span className="truncate">{title}</span>
        {meta && <span className="shrink-0 text-cream/60">{meta}</span>}
      </div>
      <div className={bodyClassName}>{children}</div>
    </Tag>
  );
}

/** Mono label above a block of text, with a dashed rule on the left. */
export function LabelledColumn({
  label,
  children,
  className = "",
}: {
  label: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rule-col border-cream/30 ${className}`}>
      <p className="font-pixel text-pixel text-gold">{label}</p>
      <div className="mt-6">{children}</div>
    </div>
  );
}

/**
 * Page header in the big-type style: a pixel label, a huge headline framed by
 * bracket corners, and an optional intro.
 */
export function PageHeader({
  id,
  label,
  title,
  children,
}: {
  id: string;
  label: ReactNode;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="pb-10 pt-6 md:pb-14 md:pt-10">
      <span className="tag">{label}</span>
      <div className="corners mt-4 px-4 py-6 text-cream/40 md:px-8 md:py-10">
        <h1
          id={id}
          className="font-display text-display font-semibold text-cream"
        >
          {title}
        </h1>
      </div>
      {children && (
        <div className="mt-6 max-w-reading text-base leading-8 text-cream/85">
          {children}
        </div>
      )}
    </header>
  );
}

/**
 * Decorative column of base64 text, like a data readout. The string is the
 * base64 of a real phrase, and it is hidden from assistive technology.
 */
export function DataStrip({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <p
      aria-hidden="true"
      className={`select-none break-all font-mono text-[10px] leading-[1.35] text-cream/30 ${className}`}
    >
      {text}
    </p>
  );
}
