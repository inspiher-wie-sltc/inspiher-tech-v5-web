# Site Implementation Structure

## Runtime flow

1. `index.html` provides the app mount point and document metadata.
2. `src/main.jsx` mounts the React app and catches render errors.
3. `src/App.jsx` loads `public/data/site-content.json`, renders the page, and coordinates scroll-linked effects.
4. Components render the shared header, hero, page sections, and footer.
5. `src/styles/global.css` contains the global visual system, responsive layouts, and motion styles.

## Source map

| Path | Responsibility |
|---|---|
| `src/main.jsx` | React entry point and render-error fallback |
| `src/App.jsx` | JSON loading, page composition, reveal observer, scroll progress, and timeline motion |
| `src/components/Brand.jsx` | Shared header and footer brand mark |
| `src/components/Header.jsx` | Persistent responsive navigation |
| `src/components/Hero.jsx` | Hero portrait, actions, and live countdown |
| `src/components/sections/PageSections.jsx` | About, roadmap, guidelines, sponsors, contact cards, registration, FAQ, and footer |
| `src/assets/images/logo.png` | Imported header and footer logo |
| `public/assets/dragon-girl-cutout.png` | Transparent hero portrait referenced by JSON |
| `public/data/site-content.json` | Editable event copy, dates, session details, FAQs, and image metadata |
| `src/styles/global.css` | Shared design tokens, components, responsive rules, and animation styles |

## Content and motion behavior

- Confirmed public copy and event facts live in `public/data/site-content.json`.
- The hero countdown reads `hero.countdownTarget`, falling back to `event.dates.start`.
- Scroll reveals use `IntersectionObserver`; the page progress and timeline fill follow the scroll position.
- The hero portrait shifts slightly while scrolling on desktop. Reduced-motion preferences disable that movement.
- The header remains fixed and visible while scrolling. The mobile menu closes after navigation or Escape.
- Sponsor and organizer cards are configured from the `partners` and `contacts` arrays in the JSON file.

See [sitemap-v5.md](sitemap-v5.md) for the visitor-facing page order and [integrations.md](../specs/integrations.md) for launch inputs.
