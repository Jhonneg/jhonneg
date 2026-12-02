# Milestones 7–8 — retro-desktop visual redesign

Reference: typesafe.ai (structure and textures only). The plum/amber palette,
video cards, PT-BR/EN toggle, Bento Grid and all route URLs are unchanged.

## Milestone 7 — design foundation

- Removed daisyUI. `tailwind.config.ts` defines plum/amber/gold/sun/cream
  tokens taken from the old "coffee" theme and body colours, a display type
  scale, and display/mono/pixel font families.
- `app/layout.tsx`: Space Grotesk (display), Roboto Mono (body, unchanged),
  VT323 (pixel labels) via `next/font`. Pages are full width so sections can
  run edge to edge; `.shell` centres content.
- `app/globals.css`: reusable `window`, `window-bar`, `tag`, `chip`,
  `btn-solid`, `btn-line`, `link-amber`, `mega-link`, `dots` (halftone grid),
  `corners` (bracket frame) and `rule-col` classes.
- `components/retro.tsx`: `Window`, `PageHeader`, `LabelledColumn`, `DataStrip`.
- `components/dither-field.client.tsx`: Bayer-dithered blobs on a canvas;
  drifts at about 12 fps only while visible, static under reduced motion.
- `components/navbar.server.tsx`, `language-toggle.client.tsx`: boxy tabs;
  same links, labels, placement and touch targets.
- `components/footer.client.tsx`: new shared footer (GitHub, LinkedIn, email).
- Gallery, project cards, About, Contact and the chat page moved to the new
  classes. Card overlay/hover/click/source-link behaviour is unchanged.

## Milestone 8 — homepage

- `components/home-hero.client.tsx` (replaces `typer.client.tsx`): status
  window, name/role leader line, large headline, typed stack line, large CTAs.
- `components/featured-projects.server.tsx`: amber "desktop" band; the three
  featured video cards are windows, plus `stack.json` and a São Paulo clock.
- `components/evidence.client.tsx`: "From endpoint to deploy" columns, using
  only facts already in the About copy, project descriptions and CV.
- New PT-BR/EN copy: `hero.status`, `hero.headline`, `evidence.*`, `clock`,
  `footer`. Decorative base64 strips encode real phrases and are aria-hidden.

## Checks

- typecheck, lint, production build: pass.
- check-localization, check-seo, check-navigation (1440–320px), check-bento,
  check-media, check-about-contact: pass. check-about-contact now scopes its
  LinkedIn lookup to `main` because the footer adds a second LinkedIn link.
- Homepage at 1440px: overlay 1 → 0 on hover, video plays, opens demo in new
  tab; with reduced motion the overlay stays, no video loads, canvas is static.
- Screenshots at 1440 and 390px in both languages: no overflow or errors.

## Milestone 9 — Python & AI on the homepage

- Owner decisions: keep square-cornered windows (replaces the "rounded cards"
  requirement), keep the new headline copy, remove the unused 3D blob.
- Removed `components/blob.client.tsx` and the `three`, `@react-three/fiber`,
  `@react-three/drei` and `@types/three` packages.
- `components/video-window.client.tsx`: shared homepage video window
  (overlay, hover reveal, click-through) used by the featured band and the
  new section.
- `components/ai-lab.client.tsx`: "Applied AI, in Python" section after the
  featured band. RAG pipeline steps follow the py-rag README; RAG App and
  ReAct Agent video cards; a "~/lab" list of public study repositories
  (py-langgragh, interview-py, py-mcp, py-langchain, py-rubber-ducky), each
  described from its own README and labelled as study notebooks.
- `constants/stack.ts`: Python & AI stack adds LangGraph, CrewAI and Pinecone,
  each used in a public repository.
- `scripts/check-localization.mjs`: the homepage now has five lazy videos.
- Checks: typecheck, lint, build and all six browser checks pass; all six new
  GitHub links returned HTTP 200.

## Milestone 10 — hero greeting and draggable Contact windows

- Hero: removed the "Olá, sou Jhonne" line; the h1 is now the headline. The
  greeting key stays because the social preview image uses it.
- Visible copy no longer says "junior"; requirement docs still target junior
  roles (owner decision).
- `components/draggable-window.client.tsx`: windows drag by their title bar
  with mouse/trackpad only (off on touch), stay inside their area
  (`[data-drag-bounds]`), come to the front, and spring back to their place
  on release (instant with reduced motion).
- Contact: an amber "contact.os" desktop with compact old-OS windows
  (inverted label, bevelled body, ✣ action chips) for email, LinkedIn,
  WhatsApp, Discord and a São Paulo clock. Scattered and overlapping from
  1024px; stacked grid below. Group headings are kept for screen readers.
- Footer "jhonne.sys" window (every page) and the homepage "status.txt"
  window are draggable too, limited to the footer and hero respectively.
- Checks: typecheck, lint, build and all browser checks pass; a separate
  browser test covered dragging, staying in bounds and snap-back for the
  Contact and footer windows.

## Milestone 11 — Contact board only

- Contact header is just the title; the intro paragraph and CV link were
  removed (the unused `contact.intro` copy is gone from both dictionaries).
- The board adds `github.com` and `cv.pdf` windows (download keeps the
  PT-BR file name); seven windows, re-spaced for 1024px and 1440px.
- The shared footer is hidden on /contact because the board already holds
  every link and the CV; it stays on all other pages.
- Checks: lint, typecheck and all six browser checks pass; board links,
  CV download (HTTP 200, application/pdf) and drag/snap-back verified.
