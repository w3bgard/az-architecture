# Styles (CSS)

## Overview

This folder contains global styles, page-level styles, navigation/utility layers, and shared design tokens. The system is minimal, theme-aware (light/dark), and supports RTL.

## Files

- `variables.css` – Design tokens (colors, gradients, shadows, spacing, type scale, radii, grid)
- `global.css` – Resets, scroll containers, main layout, architectural grid background, utilities
- `navigation.css` – Header, main menu, mobile navigation, footer, theme-aware logo visibility
- `utility-controls.css` – Floating controls (search, theme, fullscreen, language) positioned in all four corners, includes search input field styles
- `content.css` – App content container sizing and responsive adjustments
- `typography-overrides.css` – Typography tweaks/overrides
- `home.css` – Homepage hero and sections
- `timeline.css` – Timeline components
- `team.css` – Team grid and profile cards
- `archive.css` – Archive page styles (filters, results, subsections)
- `network.css` – Network page styles (filters, results, subsections, including events)
- `settings.css` – Settings page styles (sections, options, info)

## Theming

- Toggle with `body.dark-theme` (see `src/js/theme.js`).
- Color variables are defined in `:root` and overridden under `body.dark-theme` in `variables.css`.
- Theme-aware logos: elements with `light-logo`/`dark-logo` classes are shown/hidden via CSS.

## Layout & Containers

- Main frame: `#main-container` fills the viewport; a subtle grid is drawn via `#main-container::before`.
- Scroll area: `#app-content` is the only scrollable region; the `body` overflow is hidden in `global.css`.
- Content wrapper: `.main-content` and `.content-container` centralize and bound content width.

## Scroll Lock Utilities

- For single-screen views:
  - Add `no-scroll` to `html` and `body`.
  - Add `cs-locked` to `#app-content`.
- Corresponding rules live in `global.css`.

## RTL Support

- Use `html[dir="rtl"]` for direction-specific styles.
- Keep text alignment and spacing symmetric to LTR where possible.

## Utilities

- Global utilities in `global.css`: `.container`, `.text-center`, `.flex`, `.grid`, `.hidden`.
- Custom scrollbars are themed subtly.

## Responsive

- Use rem-based spacing and type scale from `variables.css`.
- Common breakpoints: `@media (max-width: 1024px)`, `768px`, `480px`.

## Conventions

- Semantic, component-oriented class names (e.g., `hero-logo`, `section-nav`, `cs-link`).
- Keep specificity low; avoid deep selectors.
- Prefer state via classes; avoid inline styles.

## Adding New Styles

1. Add/extend tokens in `variables.css` if introducing new primitives.
2. Create a new stylesheet and import it in `public/index.html` if page-level/global.
3. Mirror light/dark and RTL patterns.
4. Keep animations and shadows subtle and performant.
