# Frontend

## Structure

- `public/` – Static assets and entry HTML
- `src/components/` – HTML fragments loaded per route
- `src/js/` – ES modules for pages, router, utilities
- `src/styles/` – Global and page-specific CSS
- `src/config/` – i18n strings (EN/FA)

## Routing

- Hash-based routing handled by `src/js/router.js`
- Default route: `#home`
- Page modules expose `loadContent()` and `initializePage()`

## i18n

- Strings: `src/config/strings.json`, `src/config/strings-fa.json`
- Use `data-i18n` attributes in HTML

## Theming

- Light/Dark via `body.dark-theme` toggled in `src/js/theme.js`
- Logo visibility handled by CSS classes `light-logo`/`dark-logo`

## Development Notes

- All scripts are ES modules and loaded with `defer` in `public/index.html`
- Respect accessibility: `alt`, `aria-label`
