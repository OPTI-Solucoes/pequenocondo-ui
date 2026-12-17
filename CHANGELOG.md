# Changelog

## Unreleased

### Fixed
- `Logo` no longer imports SVGs from `public/` (Vite warned in dev for each file). The four logos now live in `src/assets/logos/` and are still published as `dist-lib/logos/*` and the `./logos/*` export.
- `Logo` size: the default height is now the `h-10` class instead of the HTML `height` attribute, which Tailwind's preflight (`img { height: auto }`) overrode, and `max-w-none` is gone. A `height` prop sets an inline height; an `h-*` class still overrides the default. Fixes the oversized logo in the showcase sidebar and Foundations.

## 0.2.0

> **Visual change for every consumer.** Colours, corner radius, fonts and the focus ring change. Review your screens before upgrading.

### Changed
- Theme tokens now come from the PequenoCondo design system. Variable names are unchanged; values are new (palette: green, orange, cream). The terracotta/sand palette and every blue are gone: `info`, `ring` and the charts use brand colours.
- Corner radius: `--radius-md` 10px, `--radius-lg` 16px, `--radius-xl` 24px, badges stay pill. Buttons and inputs go from pill/20px to 10px; cards from 28px to 16px.
- Fonts are shipped in the package (`@font-face`, woff2) instead of the Google Fonts `@import`. Syne is only for the wordmark.
- `font-display` (Tailwind) now resolves to Bricolage Grotesque, as in the design system. Use `font-wordmark` for Syne.
- `Button`: uppercase Bricolage label, `radius-md`, hover `brightness(1.1)`, press `scale(0.97)`, orange-400 focus ring, motion 120ms. All variants and sizes remain; `outline` is now an orange outline.
- `Badge`: uppercase pill; `success`, `destructive`, `warning` and `info` are solid fills instead of tints. All variants remain.
- `Card`: 16px radius and `shadow-card`. `Input`: 10px radius, orange focus.
- Every `focus-visible:ring-ring/50` is now a solid `orange-400` ring.
- Motion respects `prefers-reduced-motion` through `--duration-*`.

### Added
- `Logo` component and the four logo SVGs (`./logos/*`).
- `Icon`, `IconTile`, `AppHeader`, `BottomNav`.
- Brand tokens as CSS variables and Tailwind theme values (`green-*`, `orange-*`, `cream-*`, `surface-*`, `text-on-*`, `shadow-card/tile/raised`, `radius-pill`, `ease-standard`).
- Font files (`./fonts/*`) and OFL licenses (`./licenses/*`).
- Showcase sections for the logo, tokens and brand components.

### Notes
- `Logo` embeds the SVGs in the JS bundle (about 80 kB more in `index.mjs`); tree-shaking drops it when unused.

## 0.1.0

- First publication as `@goopti/pequenocondo-ui`.
