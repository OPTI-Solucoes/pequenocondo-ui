# @goopti/pequenocondo-ui

shadcn/ui components for React 19 + Tailwind 4, built on the PequenoCondo design system (green, burnt orange and cream; Bricolage Grotesque and Manrope).

> **0.2.0 changes the look for every consumer** (colours, corner radius, fonts, focus ring). See [CHANGELOG.md](./CHANGELOG.md).

## Install and use

```bash
npm install @goopti/pequenocondo-ui
```

```tsx
import "@goopti/pequenocondo-ui/styles.css"
import { Button, Logo } from "@goopti/pequenocondo-ui"

<Logo variant="horizontal" tone="on-dark" />
<Button>Cadastrar unidade</Button>
```

`styles.css` carries the theme tokens and the `@font-face` rules. The font files sit next to it (`dist-lib/fonts`) and the CSS refers to them as `./fonts/*.woff2`, so your bundler must resolve `url()` in CSS from `node_modules`. Dark theme: add the `dark` class (the design system's own look is the dark one, green-900 surface).

## Design tokens

| Group | Variables |
| --- | --- |
| Palette | `--green-950..600`, `--orange-700..400`, `--orange-100`, `--cream-200/100/50`, `--red-600/500/300` |
| Surfaces and text | `--surface-app`, `--surface-card`, `--surface-tile-*`, `--text-on-dark(-muted)`, `--text-on-light(-muted)`, `--border-on-dark/light`, `--focus-ring` |
| Shape | `--radius-sm` 6px, `--radius-md` 10px, `--radius-lg` 16px, `--radius-xl` 24px, `--radius-pill` |
| Depth | `--shadow-card`, `--shadow-tile`, `--shadow-raised` |
| Spacing and type | `--space-1..16`, `--text-*`, `--tracking-wide/wider` |
| Motion | `--ease-standard`, `--duration-fast` 120ms, `--duration-standard` 200ms (both 0 with `prefers-reduced-motion`) |

The shadcn variables (`--background`, `--primary`, `--ring`, `--sidebar`, `--chart-*`, ...) keep their names and point to these tokens. The palette is also available as Tailwind colours (`bg-green-900`, `text-orange-700`, `bg-surface-app`, `text-text-on-dark`) and the shapes as `rounded-md`, `rounded-lg`, `shadow-card`.

Rules: no blue, no purple, no gradients; primary buttons sit on `orange-700`; focus is an `orange-400` ring; Syne is only for the wordmark (it is inside the logo files).

## Brand components

- `Logo` (`variant`: `horizontal` | `mark`, `tone`: `on-dark` | `on-light`). Pick the tone by the ground. Keep clear space of half the mark's width; the mark alone is at least 24px tall, the horizontal lockup at least 28px. The SVG files are also published: `@goopti/pequenocondo-ui/logos/pequenocondo-horizontal.svg` (and `-on-light`, `pequenocondo-mark*.svg`).
- `Icon` (`name` from `iconNames`), `IconTile`, `AppHeader`, `BottomNav`.
- `Button`, `Badge`, `Card`, `Input` follow the design system (uppercase Bricolage labels, `radius-md`, hover `brightness(1.1)`, press `scale(0.97)`).

## Fonts and licenses

Syne, Bricolage Grotesque and Manrope (Latin subset, woff2) are published under `fonts/*` and licensed under the SIL Open Font License; the texts are in `licenses/`.

## Development

```bash
npm run dev          # showcase
npm run lint && npm run typecheck && npm run build && npm run build:lib
```
